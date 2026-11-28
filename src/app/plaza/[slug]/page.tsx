"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Store,
  MapPin,
  CheckCircle2,
  Crown,
  Layers,
  ArrowLeft,
  ArrowRight,
  Phone,
  Video,
  ShoppingBag,
} from "lucide-react";

const plazaFloors = [
  "All Floors",
  "Basement",
  "Lower Ground",
  "Ground Floor",
  "Mezzanine Floor",
  "1st Floor",
  "2nd Floor",
  "3rd Floor",
];

export default function PlazaShowcasePage() {
  const [selectedFloor, setSelectedFloor] = useState("All Floors");

  // Demo Plaza State (Neon DB / Prisma query se pluggable)
  const [plaza] = useState({
    name: "Star City Mall",
    slug: "star-city-mall",
    area: "Abdullah Haroon Road, Saddar, Karachi",
    category: "Smartphones, Laptops & Tech Accessories Hub",
    description: `Star City Mall Saddar Karachi ka sab se bara aur jadeed mobile phone aur IT hardware center hai. Yahan imported smartphones, wholesale parts, laptop accessories aur certified repair lab shops mojood hain.`,
    totalFloors: 5,
    registeredShopsCount: 48,
  });

  // Demo Shops under this Plaza
  const [shops] = useState([
    {
      id: "1",
      name: "Al-Rehman Mobile Zone",
      slug: "al-rehman-mobile-zone",
      shopNumber: "Shop # 112",
      floor: "1st Floor",
      category: "Smartphones & Tablets",
      isMonetized: true,
      isVerified: true,
      hasVideo: true,
      adsCount: 14,
      phone: "03162802558",
      description: "Direct importer flagship smartphones, iPhones, Samsung series aur accessories.",
    },
    {
      id: "2",
      name: "Karachi Tech Care",
      slug: "karachi-tech-care",
      shopNumber: "Shop # G-24",
      floor: "Ground Floor",
      category: "Laptops & Corporate Gear",
      isMonetized: true,
      isVerified: true,
      hasVideo: false,
      adsCount: 22,
      phone: "03001234567",
      description: "Dell, HP, Lenovo corporate used laptops wholesale aur retail rates par.",
    },
    {
      id: "3",
      name: "Crown Mobile Accessories",
      slug: "crown-mobile-accessories",
      shopNumber: "Shop # B-08",
      floor: "Basement",
      category: "Chargers, Cables & Audio",
      isMonetized: false,
      isVerified: true,
      hasVideo: true,
      adsCount: 35,
      phone: "03219876543",
      description: "Anker, Audionic, Ronin original chargers, earbuds aur tempered glass.",
    },
    {
      id: "4",
      name: "Saddar Mac Hub",
      slug: "saddar-mac-hub",
      shopNumber: "Shop # 204",
      floor: "2nd Floor",
      category: "Apple MacBooks & iPads",
      isMonetized: false,
      isVerified: true,
      hasVideo: false,
      adsCount: 9,
      phone: "03335554433",
      description: "M1, M2, M3 MacBooks, iPad Pro accessories aur genuine Apple parts.",
    },
  ]);

  // Filter shops by floor
  const filteredShops = shops
    .filter((shop) => selectedFloor === "All Floors" || shop.floor === selectedFloor)
    .sort((a, b) => (b.isMonetized ? 1 : 0) - (a.isMonetized ? 1 : 0)); // Monetized shops #1

  return (
    <div className="min-h-screen bg-[#F5F9FF] py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/browse"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#237BFF] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Marketplace Directory par Wapis Jayein</span>
          </Link>
          <div className="text-xs font-semibold text-[#64748B]">
            Official Plaza Directory • Saddar Karachi
          </div>
        </div>

        {/* Plaza Hero Header Banner */}
        <div className="rounded-3xl bg-[#0F2036] text-white p-6 sm:p-10 shadow-sm mb-8 relative overflow-hidden">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-[#FFD84D] border border-white/10">
              <Building2 className="h-4 w-4 text-[#237BFF]" />
              <span>Saddar Plaza Directory</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              {plaza.name}
            </h1>

            <p className="text-sm sm:text-base text-[#94A3B8] font-medium leading-relaxed">
              {plaza.category}
            </p>

            <div className="flex items-center gap-2 text-xs text-[#E2E8F0] pt-1">
              <MapPin className="h-4 w-4 text-[#237BFF] shrink-0" />
              <span>{plaza.area}</span>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
            <div className="rounded-xl bg-white/5 p-3.5 border border-white/10">
              <span className="text-[#94A3B8] block">Registered Shops</span>
              <span className="text-2xl font-black text-white mt-0.5 block">
                {plaza.registeredShopsCount}+ Shops
              </span>
            </div>

            <div className="rounded-xl bg-white/5 p-3.5 border border-white/10">
              <span className="text-[#94A3B8] block">Floors Count</span>
              <span className="text-2xl font-black text-[#FFD84D] mt-0.5 block">
                {plaza.totalFloors} Floors
              </span>
            </div>

            <div className="col-span-2 sm:col-span-1 rounded-xl bg-white/5 p-3.5 border border-white/10">
              <span className="text-[#94A3B8] block">Market Type</span>
              <span className="text-sm font-bold text-[#16834A] mt-1 block">
                Wholesale & Retail
              </span>
            </div>
          </div>
        </div>

        {/* Floor Selection Bar */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm mb-8">
          <div className="flex items-center gap-2 mb-3 px-1 text-xs font-bold text-[#172B4D] uppercase tracking-wider">
            <Layers className="h-4 w-4 text-[#237BFF]" />
            <span>Select Floor (Manzil Chunein):</span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {plazaFloors.map((floor) => (
              <button
                key={floor}
                onClick={() => setSelectedFloor(floor)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                  selectedFloor === floor
                    ? "bg-[#237BFF] text-white shadow-sm"
                    : "bg-[#F5F9FF] text-[#172B4D] hover:bg-[#EAF2FF]"
                }`}
              >
                {floor}
              </button>
            ))}
          </div>
        </div>

        {/* Shops Directory Section */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-[#172B4D]">
                {plaza.name} ke Andar Mojood Shops ({filteredShops.length})
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Current filter: <strong className="text-[#237BFF]">{selectedFloor}</strong>
              </p>
            </div>
            <div className="text-xs font-semibold text-[#16834A] bg-[#E7F8EE] px-3 py-1.5 rounded-lg border border-[#16834A]/20">
              Verified local Saddar merchants
            </div>
          </div>

          {filteredShops.length === 0 ? (
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-12 text-center text-sm font-bold text-[#64748B]">
              Is floor par abhi koi shop registered nahi hai. Dusra floor select karein.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredShops.map((shop) => (
                <div
                  key={shop.id}
                  className={`group rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-md flex flex-col justify-between ${
                    shop.isMonetized
                      ? "border-[#FFD84D] ring-2 ring-[#FFD84D]/40 bg-gradient-to-b from-[#FFFDF2] to-white"
                      : "border-[#E2E8F0] hover:border-[#237BFF]"
                  }`}
                >
                  <div>
                    {/* Top: Initial Letter & Badges */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F2036] text-white font-extrabold text-lg shadow-sm">
                        {shop.name.charAt(0)}
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        {shop.isMonetized && (
                          <span className="inline-flex items-center gap-1 rounded bg-[#FFD84D] px-2 py-0.5 text-[10px] font-black text-[#0F2036] shadow-sm">
                            <Crown className="h-3 w-3 fill-[#0F2036]" />
                            TOP RANKED
                          </span>
                        )}
                        {shop.isVerified && (
                          <span className="inline-flex items-center gap-1 rounded bg-[#E7F8EE] px-2 py-0.5 text-[10px] font-bold text-[#16834A]">
                            <CheckCircle2 className="h-3 w-3" />
                            Verified
                          </span>
                        )}
                        {shop.hasVideo && (
                          <span className="inline-flex items-center gap-1 rounded bg-[#F5F9FF] border border-[#E2E8F0] px-1.5 py-0.5 text-[9px] font-bold text-[#237BFF]">
                            <Video className="h-2.5 w-2.5" />
                            Video
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Shop Name & Floor */}
                    <h3 className="mt-4 text-base font-bold text-[#172B4D] group-hover:text-[#237BFF] transition-colors line-clamp-1">
                      <Link href={`/shop/${shop.slug}`}>{shop.name}</Link>
                    </h3>

                    <p className="mt-1 text-xs font-bold text-[#237BFF]">
                      {shop.shopNumber} • {shop.floor}
                    </p>

                    <p className="text-xs font-medium text-[#64748B] mt-0.5">
                      {shop.category}
                    </p>

                    <p className="mt-3 text-xs text-[#64748B] line-clamp-2 leading-relaxed">
                      {shop.description}
                    </p>
                  </div>

                  {/* Bottom: Ads count & CTA Button */}
                  <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                    <div className="flex items-center justify-between text-xs mb-3 text-[#64748B]">
                      <span className="flex items-center gap-1">
                        <ShoppingBag className="h-3.5 w-3.5 text-[#237BFF]" />
                        Active Ads
                      </span>
                      <span className="font-bold text-[#172B4D]">
                        {shop.adsCount} Listings
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={`tel:${shop.phone}`}
                        className="w-full inline-flex items-center justify-center gap-1 rounded-lg border border-[#E2E8F0] bg-white py-2 text-xs font-bold text-[#172B4D] hover:bg-[#F5F9FF] transition"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#237BFF]" />
                        <span>Call</span>
                      </a>
                      <Link
                        href={`/shop/${shop.slug}`}
                        className="w-full inline-flex items-center justify-center gap-1 rounded-lg bg-[#237BFF] py-2 text-xs font-bold text-white hover:bg-[#16834A] transition"
                      >
                        <span>Visit Shop</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}