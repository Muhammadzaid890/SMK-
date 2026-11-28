import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import jwt from "jsonwebtoken";

// Auth helper
async function getCurrentUser(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) return null;
  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "default_secret"
    ) as { userId: string; role?: string };
    return await db.user.findUnique({
      where: { id: decoded.userId },
      include: { shop: true },
    });
  } catch {
    return null;
  }
}

// 1. DELETE Listing
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const listing = await db.listing.findUnique({
      where: { id },
      include: { shop: true },
    });

    if (!listing) {
      return NextResponse.json({ error: "Listing nahi mili." }, { status: 404 });
    }

    // Sirf shop owner ya admin delete kar sakta hai
    if (user.role !== "ADMIN" && listing.shop.userId !== user.id) {
      return NextResponse.json({ error: "Aap yeh ad delete nahi kar sakte." }, { status: 403 });
    }

    // Delete listing and adjust adsUsedCount
    await db.$transaction([
      db.listing.delete({ where: { id } }),
      db.shop.update({
        where: { id: listing.shopId },
        data: {
          adsUsedCount: { decrement: 1 },
        },
      }),
    ]);

    return NextResponse.json({ success: true, message: "Ad kamyabi se delete ho gaya!" });
  } catch (error) {
    console.error("Delete Listing Error:", error);
    return NextResponse.json({ error: "Ad delete karne mein masla hua." }, { status: 500 });
  }
}

// 2. PATCH (Edit) Listing
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();
    const { title, price, description, status } = body;

    const listing = await db.listing.findUnique({
      where: { id },
      include: { shop: true },
    });

    if (!listing) {
      return NextResponse.json({ error: "Listing nahi mili." }, { status: 404 });
    }

    if (user.role !== "ADMIN" && listing.shop.userId !== user.id) {
      return NextResponse.json({ error: "Aap yeh ad edit nahi kar sakte." }, { status: 403 });
    }

    const updated = await db.listing.update({
      where: { id },
      data: {
        ...(title ? { title } : {}),
        ...(price ? { price: parseFloat(price) } : {}),
        ...(description !== undefined ? { description } : {}),
        ...(status ? { status } : {}),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Ad update ho gaya!",
      listing: updated,
    });
  } catch (error) {
    console.error("Edit Listing Error:", error);
    return NextResponse.json({ error: "Ad edit karne mein masla hua." }, { status: 500 });
  }
}