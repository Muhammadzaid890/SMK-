import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { uploadToCloudinary } from "@/lib/cloudinary";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const title = formData.get("title") as string;
    const categorySlug = formData.get("categorySlug") as string;
    const priceStr = formData.get("price") as string;
    const description = (formData.get("description") as string) || "";
    const boostType = (formData.get("boostType") as string) || "STANDARD";
    const shopId = formData.get("shopId") as string;

    if (!title || !categorySlug || !priceStr || !shopId) {
      return NextResponse.json(
        { error: "Product title, category, price aur shop info lazmi hain." },
        { status: 400 }
      );
    }

    const price = parseFloat(priceStr);
    if (isNaN(price) || price < 0) {
      return NextResponse.json({ error: "Price durust darj karein." }, { status: 400 });
    }

    const shop = await db.shop.findUnique({ where: { id: shopId } });
    if (!shop) {
      return NextResponse.json({ error: "Shop record nahi mila." }, { status: 404 });
    }

    if (shop.adsUsedCount >= shop.totalAdsAllowed) {
      return NextResponse.json(
        { error: "Aapke 45 Free Weekly Ads ka quota mukammal ho chuka hai!" },
        { status: 400 }
      );
    }

    let finalBoostLevel: "STANDARD" | "HOT" | "SUPER_HOT" = "STANDARD";
    let hotDeduction = 0;
    let superHotDeduction = 0;
    let boostExpiry: Date | null = null;

    if (boostType === "HOT") {
      if (shop.hotCredits < 1) {
        return NextResponse.json({ error: "Hot Credits khatam hain." }, { status: 400 });
      }
      finalBoostLevel = "HOT";
      hotDeduction = 1;
      boostExpiry = new Date();
      boostExpiry.setDate(boostExpiry.getDate() + 7);
    } else if (boostType === "SUPER_HOT") {
      if (shop.superHotCredits < 1) {
        return NextResponse.json({ error: "Super Hot Credits khatam hain." }, { status: 400 });
      }
      finalBoostLevel = "SUPER_HOT";
      superHotDeduction = 1;
      boostExpiry = new Date();
      boostExpiry.setDate(boostExpiry.getDate() + 14);
    }

    // Upload all product gallery images to Cloudinary
    const imageFiles = formData.getAll("images") as File[];
    const uploadPromises = imageFiles.map((file) => uploadToCloudinary(file, "products"));
    const uploadedResults = await Promise.all(uploadPromises);
    const imageUrls = uploadedResults.filter((url): url is string => Boolean(url));

    const categoryName = categorySlug
      .replace(/-/g, " ")
      .replace(/\b\w/g, (l) => l.toUpperCase());

    const category = await db.category.upsert({
      where: { slug: categorySlug },
      update: {},
      create: {
        name: categoryName,
        slug: categorySlug,
      },
    });

    const cleanSlug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const uniqueSlug = `${cleanSlug}-${Date.now().toString().slice(-4)}`;

    const [newListing] = await db.$transaction([
      db.listing.create({
        data: {
          title,
          slug: uniqueSlug,
          description,
          price,
          images: imageUrls,
          categoryId: category.id,
          shopId: shop.id,
          boostLevel: finalBoostLevel,
          boostExpiresAt: boostExpiry,
          status: "ACTIVE",
        },
      }),
      db.shop.update({
        where: { id: shop.id },
        data: {
          adsUsedCount: { increment: 1 },
          hotCredits: { decrement: hotDeduction },
          superHotCredits: { decrement: superHotDeduction },
        },
      }),
    ]);

    return NextResponse.json(
      {
        success: true,
        message: "Product Cloudinary par upload aur live ho gaya!",
        listing: newListing,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Listing creation error:", error);
    return NextResponse.json({ error: "Ad post karne mein masla hua." }, { status: 500 });
  }
}
