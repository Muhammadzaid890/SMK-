import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import jwt from "jsonwebtoken";

async function verifyAdmin(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) return null;

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "default_secret"
    ) as { userId: string };

    const user = await db.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, email: true, role: true },
    });

    if (!user || user.role !== "ADMIN") return null;
    return user;
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  try {
    const admin = await verifyAdmin(req);
    if (!admin) {
      return NextResponse.json({ error: "Access Denied. Admin privilege required." }, { status: 403 });
    }

    const [shops, totalListings, viewsAgg] = await Promise.all([
      db.shop.findMany({
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true,
              cnicNumber: true,
              cnicFrontUrl: true,
              cnicBackUrl: true,
            },
          },
          plaza: {
            select: { name: true, slug: true },
          },
          listings: {
            select: { id: true, viewsCount: true, status: true, boostLevel: true },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
      db.listing.count({ where: { status: "ACTIVE" } }),
      db.listing.aggregate({
        _sum: { viewsCount: true },
      }),
    ]);

    const totalViews = viewsAgg._sum.viewsCount || 0;
    const monetizedCount = shops.filter((s) => s.isMonetized).length;
    const verifiedCount = shops.filter((s) => s.isVerified).length;

    return NextResponse.json({
      success: true,
      stats: {
        totalShops: shops.length,
        verifiedShops: verifiedCount,
        monetizedShops: monetizedCount,
        totalActiveListings: totalListings,
        totalMarketTraffic: totalViews,
      },
      shops,
    });
  } catch (error) {
    console.error("Admin API Error:", error);
    return NextResponse.json({ error: "Failed to fetch admin data." }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const admin = await verifyAdmin(req);
    if (!admin) {
      return NextResponse.json({ error: "Access Denied." }, { status: 403 });
    }

    const body = await req.json();
    const {
      shopId,
      isVerified,
      isMonetized,
      totalAdsAllowed,
      hotCredits,
      superHotCredits,
    } = body;

    if (!shopId) {
      return NextResponse.json({ error: "Shop ID is required." }, { status: 400 });
    }

    const updated = await db.shop.update({
      where: { id: shopId },
      data: {
        ...(typeof isVerified === "boolean" ? { isVerified } : {}),
        ...(typeof isMonetized === "boolean" ? { isMonetized } : {}),
        ...(typeof totalAdsAllowed === "number" ? { totalAdsAllowed } : {}),
        ...(typeof hotCredits === "number" ? { hotCredits } : {}),
        ...(typeof superHotCredits === "number" ? { superHotCredits } : {}),
      },
    });

    return NextResponse.json({ success: true, shop: updated });
  } catch (error) {
    console.error("Shop update failed:", error);
    return NextResponse.json({ error: "Update failed." }, { status: 500 });
  }
}