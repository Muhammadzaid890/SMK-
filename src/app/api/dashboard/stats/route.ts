import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "saddar-mall-super-secret-key-2026";

interface CustomJwtPayload {
  userId?: string;
  id?: string;
  email?: string;
  role?: string;
}

export async function GET(req: NextRequest) {
  try {
    // 1. Next.js 14/15 safe cookie extraction
    const cookieStore = await Promise.resolve(cookies());
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Safe JWT Verification
    let decoded: CustomJwtPayload;
    try {
      decoded = jwt.verify(token, JWT_SECRET) as CustomJwtPayload;
    } catch {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const userId = decoded.userId || decoded.id;

    if (!userId) {
      return NextResponse.json({ error: "Invalid user session" }, { status: 401 });
    }

    // 3. Fetch user shop with safe fallback fields
    const shop: any = await db.shop.findFirst({
      where: { userId },
      include: {
        plaza: { select: { name: true } },
      },
    });

    if (shop) {
      const oneWeekMs = 7 * 24 * 60 * 60 * 1000;
      const now = new Date();
      const lastReset = shop.quotaResetAt ? new Date(shop.quotaResetAt) : new Date(shop.createdAt);
      if (now.getTime() - lastReset.getTime() >= oneWeekMs || shop.totalAdsAllowed !== 45) {
        const isExpired = now.getTime() - lastReset.getTime() >= oneWeekMs;
        await db.shop.update({
          where: { id: shop.id },
          data: {
            adsUsedCount: isExpired ? 0 : shop.adsUsedCount,
            totalAdsAllowed: 45,
            ...(isExpired && { quotaResetAt: now }),
          },
        });
        if (isExpired) shop.adsUsedCount = 0;
        shop.totalAdsAllowed = 45;
      }
    }

    if (!shop) {
      return NextResponse.json({
        hasShop: false,
        stats: {
          totalListings: 0,
          maxListings: 45,
          remainingListings: 45,
          totalViews: 0,
          totalOrders: 0,
          totalSales: 0,
          credits: 50,
          usedQuota: 0,
          maxQuota: 50,
        },
        listings: [],
      });
    }

    // 4. Fetch real listings for this shop
    const listings: any[] = await db.listing.findMany({
      where: { shopId: shop.id },
      include: {
        category: { select: { name: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    // 5. Safe Calculations without undefined crashes
    const totalViews = listings.reduce((sum, item) => {
      const v = item.viewsCount ?? item.views ?? 0;
      return sum + Number(v);
    }, 0);

    const totalListings = listings.length;
    const maxListings = Number(shop.adQuota || shop.quota || 45);
    const shopCredits = Number(shop.boostCredits ?? shop.credits ?? 50);
    const usedQuota = listings.filter((l) => l.boostLevel && l.boostLevel !== "FREE").length;

    return NextResponse.json({
      hasShop: true,
      shop: {
        id: shop.id,
        name: shop.name,
        shopNo: shop.shopNumber || shop.shopNo || "N/A",
        plazaName: shop.plaza?.name || "Saddar, Karachi",
        status: shop.status || "ACTIVE",
        logo: shop.logo || null,
        description: shop.description || "Welcome to our Saddar online shop.",
      },
      stats: {
        totalListings,
        maxListings,
        remainingListings: Math.max(0, maxListings - totalListings),
        totalViews,
        totalOrders: 0,
        totalSales: 0,
        credits: shopCredits,
        usedQuota,
        maxQuota: shopCredits,
      },
      listings: listings.slice(0, 5).map((l) => ({
        id: l.id,
        title: l.title,
        category: l.category?.name || "General",
        price: Number(l.price || 0),
        status: l.status || "ACTIVE",
        views: Number(l.viewsCount ?? l.views ?? 0),
        image:
          Array.isArray(l.images) && l.images.length > 0
            ? l.images[0]
            : "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&q=80",
      })),
    });
  } catch (error) {
    console.error("Dashboard Stats Error:", error);
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}
