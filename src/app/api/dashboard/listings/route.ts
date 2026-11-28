import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import jwt from "jsonwebtoken";

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "default_secret"
    ) as { userId: string };

    const shop = await db.shop.findUnique({
      where: { userId: decoded.userId },
      include: {
        listings: {
          orderBy: { createdAt: "desc" },
          include: {
            category: { select: { name: true } },
          },
        },
      },
    });

    if (!shop) {
      return NextResponse.json({ error: "Shop nahi mili." }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      shop: {
        id: shop.id,
        name: shop.name,
        slug: shop.slug,
        totalAdsAllowed: shop.totalAdsAllowed,
        adsUsedCount: shop.adsUsedCount,
        hotCredits: shop.hotCredits,
        superHotCredits: shop.superHotCredits,
        isMonetized: shop.isMonetized,
      },
      listings: shop.listings,
    });
  } catch (error) {
    console.error("Dashboard Fetch Error:", error);
    return NextResponse.json({ error: "Data load karne mein masla hua." }, { status: 500 });
  }
}