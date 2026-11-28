import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q") || "";
    const categorySlug = searchParams.get("category") || "";
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");

    // Dynamic Filter condition
    const whereCondition: any = {
      status: "ACTIVE",
    };

    if (q) {
      whereCondition.OR = [
        { title: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } },
      ];
    }

    if (categorySlug && categorySlug !== "all") {
      whereCondition.category = {
        slug: categorySlug,
      };
    }

    if (minPrice || maxPrice) {
      whereCondition.price = {};
      if (minPrice) whereCondition.price.gte = parseFloat(minPrice);
      if (maxPrice) whereCondition.price.lte = parseFloat(maxPrice);
    }

    // 1. Fetch live listings
    const listings = await db.listing.findMany({
      where: whereCondition,
      include: {
        category: { select: { id: true, name: true, slug: true } },
        shop: { select: { id: true, name: true, slug: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    // 2. Fetch live category counts direct from database
    const categoriesWithCount = await db.category.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
        _count: {
          select: {
            listings: {
              where: { status: "ACTIVE" },
            },
          },
        },
      },
      orderBy: { name: "asc" },
    });

    const totalActiveAds = await db.listing.count({
      where: { status: "ACTIVE" },
    });

    return NextResponse.json({
      success: true,
      totalActiveAds,
      categories: categoriesWithCount.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        count: c._count.listings,
      })),
      listings,
    });
  } catch (error) {
    console.error("Search API Error:", error);
    return NextResponse.json(
      { error: "Search failed", listings: [], categories: [] },
      { status: 500 }
    );
  }
}