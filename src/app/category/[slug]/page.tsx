"use client";

import { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Building2,
  Store,
  MapPin,
  Flame,
  Zap,
  Crown,
  Eye,
  CheckCircle2,
  PhoneCall,
  ArrowLeft,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

const categoryMeta: Record<
  string,
  { name: string; description: string; popularPlazas: string[] }
> = {
  electronics: {
    name: "Electronics & Tech",
    description: "Saddar Karachi ke verified wholesale aur retail mobile, tablet aur tech equipment deals.",
    popularPlazas: ["Star City Mall", "Regal Trade Square", "Amma Tower"],
  },
  "mobile-phones": {
    name: "Mobile Phones & Tabs",
    description: "New sealed pack aur counter tested pre-owned smartphones direct wholesale rates par.",
    popularPlazas: ["Star City Mall", "Amma Tower", "Hashoo Centre"],
  },
  fashion: {
    name: "Fashion & Garments",
    description: "Zainab Market aur The Center Mall ke export quality jackets, denim, ladies lawn aur stitched suits.",
    popularPlazas: ["Zainab Market", "The Center Mall", "Cooperative Market"],
  },
  computers: {
    name: "Computers & Laptops",
    description: "Corporate used laptops, high-performance gaming rigs, SSDs aur computer hardware.",
    popularPlazas: ["Regal Trade Square", "International Market"],
  },
  shoes: {
    name: "Shoes & Footwear",
    description: "Pure leather handmade Peshawari chappals, boots, formal shoes aur ladies bags.",
    popularPlazas: ["The Center Mall", "Preedy Street", "Atrium Mall"],
  },
  "mobile-accessories": {
    name: "Mobile Accessories",
    description: "Fast chargers, AirPods, wireless audio, protective glasses aur spare parts.",
    popularPlazas: ["Amma Tower", "Star City Mall"],
  },
  watches: {
    name: "Watches & Opticals",
    description: "Original branded wrist watches, wall clocks, optical frames aur polarized sunglasses.",
    popularPlazas: ["Hashoo Centre", "Bohri Bazaar"],
  },
  crockery: {
    name: "Kitchen & Crockery",
    description: "Wholesale dinner sets, non-stick cooking pots, blenders aur household appliances.",
    popularPlazas: ["Bohri Bazaar Market"],
  },
};

function CategoryContent() {
  const params = useParams();
  const slug = (params?.slug as string) || "electronics";

  const category = categoryMeta[slug] || {
    name: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    description: "Saddar Karachi ki verified shops ke active classified ads.",
    popularPlazas: ["Star City Mall", "Regal Trade Square", "Zainab Market"],
  };

  const [selectedPlaza, setSelectedPlaza] = useState("All Plazas");

  const [rawListings] = useState([
    {
      id: "1",
      title: "iPhone 15 Pro Max 256GB Dual Physical SIM Titanium",
      slug: "iphone-15-pro-max-256gb",
      price: 365000,
      originalPrice: 385000,
      boostLevel: "SUPER_HOT" as const,
      viewsCount: 1420,
      shop: {
        name: "Al-Rehman Mobile Zone",
        slug: "al-rehman-mobile-zone",
        shopNumber: "Shop # 112, 1st Floor",
        isMonetized: true,
        isVerified: true,
        plaza: { name: "Star City Mall", slug: "star-city-mall" },
      },
    },
    {
      id: "2",
      title: "Samsung Galaxy S24 Ultra 512GB Titanium Grey PTA",
      slug: "samsung-galaxy-s24-ultra",
      price: 380000,
      originalPrice: 395000,
      boostLevel: "SUPER_HOT" as const,
      viewsCount: 890,
      shop: {
        name: "Crown Gadgets Hub",
        slug: "crown-gadgets-hub",
        shopNumber: "Shop # G-18, Ground Floor",
        isMonetized: false,
        isVerified: true,
        plaza: { name: "Star City Mall", slug: "star-city-mall" },
      },
    },
    {
      id: "3",
      title: "AirPods Pro 2nd Gen Type-C ANC Sealed Pack",
      slug: "airpods-pro-2-anc-type-c",
      price: 52000,
      originalPrice: 56000,
      boostLevel: "HOT" as const,
      viewsCount: 712,
      shop: {
        name: "Karachi Tech Care",
        slug: "karachi-tech-care",
        shopNumber: "Shop # 204, 2nd Floor",
        isMonetized: false,
        isVerified: true,
        plaza: { name: "Amma Tower", slug: "amma-tower" },
      },
    },
    {
      id: "4",
      title: "Anker 65W GaN Fast Charger 3-Port Quick Charge",
      slug: "anker-65w-gan-fast-charger",
      price: 11500,
      originalPrice: 13000,
      boostLevel: "STANDARD" as const,
      viewsCount: 185,
      shop: {
        name: "Regal Tech Care",
        slug: "regal-tech-care",
        shopNumber: "Shop # 45, 1st Floor",
        isMonetized: false,
        isVerified: false,
        plaza: { name: "Regal Trade Square", slug: "regal-trade-square" },
      },
    },
  ]);

  const sortedAndFilteredListings = useMemo(() => {
    return rawListings
      .filter((item) => {
        if (selectedPlaza === "All Plazas") return true;
        return item.shop.plaza.name === selectedPlaza;
      })
      .sort((a, b) => {
        let scoreA = 0;
        let scoreB = 0;

        if (a.shop.isMonetized) scoreA += 1000;
        if (b.shop.isMonetized) scoreB += 1000;

        if (a.boostLevel === "SUPER_HOT") scoreA += 500;
        if (b.boostLevel === "SUPER_HOT") scoreB += 500;

        if (a.boostLevel === "HOT") scoreA += 200;
        if (b.boostLevel === "HOT") scoreB += 200;

        return scoreB - scoreA;
      });
  }, [rawListings, selectedPlaza]);

  return (
    <div className="min-h-screen bg-[#F5F9FF] py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#237BFF] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Tamam Categories par Wapis Jayein</span>
          </Link>
          <div className="text-xs font-semibold text-[#64748B]">
            Marketplace Category Hub • Saddar Karachi
          </div>
        </div>

        <div className="rounded-3xl bg-[#0F2036] text-white p-6 sm:p-10 shadow-sm mb-8 relative overflow-hidden">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E7F8EE] px-3.5 py-1 text-xs font-bold text-[#16834A]">
              <Sparkles className="h-3.5 w-3.5" />
              Verified Local Sellers
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              {category.name}
            </h1>

            <p className="text-sm sm:text-base text-[#94A3B8] font-medium leading-relaxed">
              {category.description}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#94A3B8] font-semibold mr-1 flex items-center gap-1">
              <Building2 className="h-3.5 w-3.5 text-[#237BFF]" />
              Mashhoor Plazas:
            </span>
            {category.popularPlazas.map((plaza, idx) => (
              <span
                key={idx}
                className="rounded-lg bg-white/10 px-3 py-1 font-bold text-white border border-white/10"
              >
                {plaza}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm mb-8">
          <div className="flex items-center gap-2 mb-3 px-1 text-xs font-bold text-[#172B4D] uppercase tracking-wider">
            <SlidersHorizontal className="h-4 w-4 text-[#237BFF]" />
            <span>Plaza Filter Karein:</span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {["All Plazas", ...category.popularPlazas].map((plaza) => (
              <button
                key={plaza}
                onClick={() => setSelectedPlaza(plaza)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                  selectedPlaza === plaza
                    ? "bg-[#237BFF] text-white shadow-sm"
                    : "bg-[#F5F9FF] text-[#172B4D] hover:bg-[#EAF2FF]"
                }`}
              >
                {plaza}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-bold text-[#172B4D] mb-6 px-1">
          <div>
            <span>{sortedAndFilteredListings.length} Active Ads Dikhaye Ja Rahe Hain</span>
            {selectedPlaza !== "All Plazas" && (
              <span className="text-[#237BFF] ml-1 font-semibold">({selectedPlaza})</span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="inline-flex items-center gap-1 rounded bg-[#FFD84D]/30 border border-[#FFD84D] px-2 py-0.5 text-[#0F2036]">
              <Crown className="h-3 w-3 fill-[#0F2036]" />
              Monetized Shop (#1)
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-rose-50 border border-rose-200 px-2 py-0.5 text-rose-700">
              <Zap className="h-3 w-3 fill-rose-600 text-rose-600" />
              Super Hot
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-amber-50 border border-amber-200 px-2 py-0.5 text-amber-700">
              <Flame className="h-3 w-3 fill-amber-500 text-amber-500" />
              Hot Deal
            </span>
          </div>
        </div>

        {sortedAndFilteredListings.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-12 text-center text-sm font-bold text-[#64748B]">
            Is plaza mein filhal koi ad mojood nahi hai. &quot;All Plazas&quot; select karein.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {sortedAndFilteredListings.map((item) => {
              const isMonetized = item.shop.isMonetized;
              const isSuperHot = item.boostLevel === "SUPER_HOT";
              const isHot = item.boostLevel === "HOT";

              return (
                <div
                  key={item.id}
                  className={`group rounded-2xl border bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md flex flex-col justify-between ${
                    isMonetized
                      ? "border-[#FFD84D] ring-2 ring-[#FFD84D]/40 bg-gradient-to-b from-[#FFFDF2] to-white"
                      : isSuperHot
                      ? "border-rose-400 ring-1 ring-rose-300"
                      : isHot
                      ? "border-amber-300"
                      : "border-[#E2E8F0] hover:border-[#237BFF]"
                  }`}
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F5F9FF] border border-[#E2E8F0] flex items-center justify-center">
                      <span className="text-xs text-[#64748B] font-medium">Product Photo</span>

                      <div className="absolute top-2 left-2 flex flex-col gap-1">
                        {isMonetized && (
                          <span className="inline-flex items-center gap-1 rounded bg-[#FFD84D] px-2 py-0.5 text-[10px] font-black text-[#0F2036] shadow-sm">
                            <Crown className="h-3 w-3 fill-[#0F2036]" />
                            TOP RANKED
                          </span>
                        )}
                        {isSuperHot && (
                          <span className="inline-flex items-center gap-1 rounded bg-rose-600 px-2 py-0.5 text-[10px] font-black text-white shadow-sm">
                            <Zap className="h-3 w-3 fill-white" />
                            SUPER HOT
                          </span>
                        )}
                        {isHot && !isSuperHot && (
                          <span className="inline-flex items-center gap-1 rounded bg-amber-500 px-2 py-0.5 text-[10px] font-black text-white shadow-sm">
                            <Flame className="h-3 w-3 fill-white" />
                            HOT DEAL
                          </span>
                        )}
                      </div>

                      <span className="absolute top-2 right-2 flex items-center gap-1 rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold text-[#172B4D] shadow-sm">
                        <Eye className="h-3 w-3 text-[#237BFF]" />
                        {item.viewsCount}
                      </span>
                    </div>

                    <div className="mt-3.5 flex items-baseline gap-2">
                      <span className="text-lg font-black text-[#172B4D]">
                        PKR {item.price.toLocaleString()}
                      </span>
                      {item.originalPrice && (
                        <span className="text-xs font-semibold text-[#64748B] line-through">
                          PKR {item.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-1 text-sm font-bold text-[#172B4D] group-hover:text-[#237BFF] transition-colors line-clamp-2 leading-snug">
                      <Link href={`/listing/${item.slug}`}>{item.title}</Link>
                    </h3>

                    <div className="mt-3 space-y-1 text-xs text-[#64748B]">
                      <div className="flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5 text-[#237BFF] shrink-0" />
                        <span className="font-bold text-[#172B4D]">
                          {item.shop.plaza.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <Store className="h-3.5 w-3.5 text-[#64748B] shrink-0" />
                        <Link
                          href={`/shop/${item.shop.slug}`}
                          className="line-clamp-1 font-semibold text-[#237BFF] hover:underline"
                        >
                          {item.shop.name}
                        </Link>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#64748B] shrink-0" />
                        <span>{item.shop.shopNumber}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#E2E8F0] grid grid-cols-2 gap-2">
                    <Link
                      href={`/listing/${item.slug}`}
                      className="w-full text-center rounded-lg border border-[#237BFF] bg-white py-2 text-xs font-bold text-[#237BFF] hover:bg-[#EAF2FF] transition"
                    >
                      Details
                    </Link>
                    <Link
                      href={`/listing/${item.slug}`}
                      className="w-full inline-flex items-center justify-center gap-1 rounded-lg bg-[#237BFF] py-2 text-xs font-bold text-white hover:bg-[#16834A] transition"
                    >
                      <PhoneCall className="h-3 w-3" />
                      <span>Contact</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SpecificCategoryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F9FF] py-12 text-center text-sm font-bold text-[#64748B]">
          Category Load Ho Rahi Hai...
        </div>
      }
    >
      <CategoryContent />
    </Suspense>
  );
}