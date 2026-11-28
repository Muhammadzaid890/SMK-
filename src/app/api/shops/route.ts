import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { db } from "@/lib/db";
import { uploadToCloudinary } from "@/lib/cloudinary";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "saddar-mall-super-secret-key-2026";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const fullName = formData.get("fullName") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const phone = formData.get("phone") as string;
    const cnicNumber = formData.get("cnicNumber") as string;
    const shopName = formData.get("shopName") as string;
    const plazaName = formData.get("plazaName") as string;
    const floor = (formData.get("floor") as string) || "Ground Floor";
    const shopNumber = formData.get("shopNumber") as string;
    const shopAddress = formData.get("shopAddress") as string;
    const videoUrl = formData.get("videoUrl") as string;
    const description = formData.get("description") as string;

    const cnicFrontFile = formData.get("cnicFront") as File | null;
    const cnicBackFile = formData.get("cnicBack") as File | null;
    const shopPhotoFile = formData.get("shopPhoto") as File | null;
    const logoFile = formData.get("logo") as File | null;

    if (!fullName || !email || !password || !phone || !cnicNumber || !shopName || !shopAddress) {
      return NextResponse.json(
        { error: "Baraye meharbani tamam lazmi (*) fields mukammal karein." },
        { status: 400 }
      );
    }

    const existingUser = await db.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json(
        { error: "Yeh email pehle se registered hai. Baraye meharbani login karein." },
        { status: 400 }
      );
    }

    // Upload directly to Cloudinary (Parallel Uploads)
    const [cnicFrontUrl, cnicBackUrl, shopPhotoUrl, logoUrl] = await Promise.all([
      uploadToCloudinary(cnicFrontFile, "verification/cnic"),
      uploadToCloudinary(cnicBackFile, "verification/cnic"),
      uploadToCloudinary(shopPhotoFile, "shops/photos"),
      uploadToCloudinary(logoFile, "shops/logos"),
    ]);

    // Hash Password
    const hashedPassword = await bcrypt.hash(password, 10);

    const baseSlug = shopName.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    const uniqueSlug = `${baseSlug}-${Math.floor(1000 + Math.random() * 9000)}`;

    let targetPlazaId: string | null = null;
    if (plazaName) {
      const plazaSlug = plazaName.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      const plaza = await db.plaza.upsert({
        where: { slug: plazaSlug },
        update: {},
        create: {
          name: plazaName,
          slug: plazaSlug,
          area: "Saddar, Karachi",
        },
      });
      targetPlazaId = plaza.id;
    }

    // Create User & Shop with Cloudinary URLs & 45 Weekly Ads Quota
    const newUser = await db.user.create({
      data: {
        name: fullName,
        email,
        password: hashedPassword,
        phone,
        cnicNumber,
        cnicFrontUrl,
        cnicBackUrl,
        role: "SELLER",
        shop: {
          create: {
            name: shopName,
            slug: uniqueSlug,
            plazaId: targetPlazaId,
            floor,
            shopNumber: shopNumber || null,
            shopAddress,
            shopPhotoUrl,
            logoUrl,
            videoUrl: videoUrl || null,
            description: description || null,
            totalAdsAllowed: 45,
            adsUsedCount: 0,
            hotCredits: 50,
            superHotCredits: 25,
            isMonetized: false,
            isVerified: false,
          },
        },
      },
      include: {
        shop: true,
      },
    });

    // Auto-login session cookie after registration
    const token = jwt.sign(
      {
        userId: newUser.id,
        email: newUser.email,
        role: newUser.role,
        shopId: newUser.shop?.id,
      },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    const res = NextResponse.json(
      {
        success: true,
        message: "Shop register ho gayi aur images Cloudinary par upload ho chuki hain! 45 Free Weekly Ads activate kar diye gaye hain.",
        shop: newUser.shop,
      },
      { status: 201 }
    );

    res.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return res;
  } catch (error) {
    console.error("Shop registration error:", error);
    return NextResponse.json(
      { error: "Registration process mein masla hua. Dobara koshish karein." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const cookieStore = await Promise.resolve(cookies());
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded: any = jwt.verify(token, JWT_SECRET);
    const userId = decoded.userId || decoded.id;

    const body = await req.json();
    const { name, shopNo, description } = body;

    const existingShop = await db.shop.findFirst({
      where: { userId },
    });

    if (!existingShop) {
      return NextResponse.json({ error: "Shop not found" }, { status: 404 });
    }

    const updatedShop = await db.shop.update({
      where: { id: existingShop.id },
      data: {
        ...(name && { name }),
        ...(shopNo && { shopNumber: shopNo }),
        ...(description !== undefined && { description }),
      },
    });

    return NextResponse.json({ success: true, shop: updatedShop });
  } catch (error) {
    console.error("Shop Update Error:", error);
    return NextResponse.json({ error: "Failed to update shop" }, { status: 500 });
  }
}