"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Store,
  MapPin,
  Phone,
  MessageCircle,
  Eye,
  CheckCircle2,
  Crown,
  Flame,
  Zap,
  ArrowLeft,
  Video,
  Share2,
  ShoppingBag,
} from "lucide-react";

export default function ShopProfilePage() {
  // Demo Shop Profile State (Neon DB / Prisma query se pluggable)
  const [shop] = useState({
    name: "Al-Rehman Mobile Zone",
    slug: "al-rehman-mobile-zone",
    shopNumber: "Shop # 112, 1st Floor",
    shopAddress: "Star City Mall, Abdullah Haroon Road, Saddar Karachi",
    phone: "03162802558",
    whatsapp: "923162802558",
    isMonetized: true,
    isVerified: true,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Embeddable video URL
    logoUrl: null, // Fallback to initial letter
    description: `Hum Star City Mall Saddar Karachi ke verified wholesale aur retail mobile dealers hain. Tamam imported iPhones, Samsung flagship series, sealed accessories aur corporate laptops wholesale rates par dastiyab hain.

Counter testing facility aur warranty slips har purchase ke sath provide ki jati hain. Karachi ke tamam ilaqon ke liye fast cash on delivery mojood hai.`,
    plaza: {
      name: "Star City Mall",
      slug: "star-city-mall",
      area: "Saddar, Karachi",
    },
    totalListings: 14,
  });

  // Demo Shop Listings Data
  const [listings] = useState([
    {
      id: "1",
      title: "iPhone 15 Pro Max 256GB Dual Physical SIM",
      slug: "iphone-15-pro-max-256gb",
      price: 365000,
      boostLevel: "SUPER_HOT",
      viewsCount: 1420,
      category: "Mobile Phones",
      image: null,
    },
    {
      id: "2",
      title: "AirPods Pro 2nd Gen Type-C Original Sealed",
      slug: "airpods-pro-2-anc-type-c",
      price: 52000,
      boostLevel: "HOT",
      viewsCount: 712,
      category: "Accessories",
      image: null,
    },
    {
      id: "3",
      title: "Samsung S24 Ultra 512GB Titanium Grey PTA",
      slug: "samsung-s24-ultra-512gb",
      price: 380000,
      boostLevel: "STANDARD",
      viewsCount: 189,
      category: "Mobile Phones",
      image: null,
    },
    {
      id: "4",
      title: "Anker 65W GaN Fast Charger 3-Port",
      slug: "anker-65w-gan-fast-charger",
      price: 11500,
      boostLevel: "STANDARD",
      viewsCount: 85,
      category: "Accessories",
      image: null,
    },
  ]);

  const whatsappUrl = `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(
    `As-salamu alaykum! Mein Saddar Mall par aapki verified shop *${shop.name}* dekh raha hun. Mujhe aapke products ke hawale se maloomat chahiye.`
  )}`;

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
            <span>Marketplace Browse par Wapis Jayein</span>
          </Link>
          <div className="text-xs font-semibold text-[#64748B]">
            Official Storefront • Saddar Karachi
          </div>
        </div>

        {/* Storefront Hero Header */}
        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-10 shadow-sm mb-8 relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-[#E2E8F0] pb-8">
            <div className="flex items-start sm:items-center gap-5">
              {/* Logo / Initial */}
              <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-2xl bg-[#0F2036] text-white font-black text-3xl sm:text-4xl shadow-md shrink-0 border-4 border-white">
                {shop.logoUrl ? (
                  <img src={shop.logoUrl} alt={shop.name} className="h-full w-full object-cover rounded-2xl" />
                ) : (
                  shop.name.charAt(0)
                )}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {shop.isMonetized && (
                    <span className="inline-flex items-center gap-1 rounded bg-[#FFD84D] px-2.5 py-0.5 text-xs font-black text-[#0F2036] shadow-sm">
                      <Crown className="h-3.5 w-3.5 fill-[#0F2036]" />
                      MONETIZED #1 STORE
                    </span>
                  )}
                  {shop.isVerified && (
                    <span className="inline-flex items-center gap-1 rounded bg-[#E7F8EE] px-2.5 py-0.5 text-xs font-bold text-[#16834A]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified Seller
                    </span>
                  )}
                </div>

                <h1 className="text-2xl sm:text-4xl font-extrabold text-[#172B4D] tracking-tight">
                  {shop.name}
                </h1>

                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#64748B]">
                  <span className="flex items-center gap-1 text-[#172B4D]">
                    <Building2 className="h-4 w-4 text-[#237BFF]" />
                    {shop.plaza.name}
                  </span>
                  <span>•</span>
                  <span>{shop.shopNumber}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <ShoppingBag className="h-4 w-4 text-[#16834A]" />
                    {listings.length} Active Listings
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Contact CTAs */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full md:w-auto">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#16834A] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#136e3e] active:scale-95"
              >
                <MessageCircle className="h-4 w-4 fill-white" />
                <span>WhatsApp Store</span>
              </a>

              <a
                href={`tel:${shop.phone}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-[#237BFF] bg-white px-5 py-3.5 text-sm font-bold text-[#237BFF] transition hover:bg-[#F5F9FF] active:scale-95"
              >
                <Phone className="h-4 w-4" />
                <span>Call ({shop.phone})</span>
              </a>
            </div>
          </div>

          {/* Address & Description */}
          <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2">
                Dukan Ki Maloomaat
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed whitespace-pre-line">
                {shop.description}
              </p>
            </div>

            <div className="lg:col-span-4 rounded-xl bg-[#F5F9FF] p-4 border border-[#E2E8F0] space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#237BFF] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#172B4D] block">Physical Shop Address:</span>
                  <span className="text-[#64748B]">{shop.shopAddress}</span>
                </div>
              </div>
              <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-[#16834A] font-semibold">
                <span>Working Days:</span>
                <span>Monday - Saturday (11 AM - 10 PM)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Video Showcase Section (Agar Dukandar ne YouTube video link di ho) */}
        {shop.videoUrl && (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm mb-10">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3 mb-4">
              <Video className="h-5 w-5 text-[#237BFF]" />
              <h2 className="text-base font-extrabold text-[#172B4D]">
                Shop Video Showcase & Virtual Tour
              </h2>
            </div>
            <div className="relative aspect-video w-full max-w-4xl mx-auto overflow-hidden rounded-xl border border-[#E2E8F0] shadow-inner bg-black">
              <iframe
                src={shop.videoUrl}
                title={`${shop.name} Promotional Video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        )}

        {/* Shop Listings Grid */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-[#172B4D]">
                {shop.name} ke Tamam Products ({listings.length})
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Is dukan ke tamam verified active classified ads
              </p>
            </div>
            <div className="text-xs font-semibold text-[#16834A] bg-[#E7F8EE] px-3 py-1.5 rounded-lg border border-[#16834A]/20">
              Direct counter rates • Zero commission
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {listings.map((item) => (
              <div
                key={item.id}
                className={`group rounded-2xl border bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md flex flex-col justify-between ${
                  item.boostLevel === "SUPER_HOT"
                    ? "border-rose-400 ring-1 ring-rose-300"
                    : item.boostLevel === "HOT"
                    ? "border-amber-300"
                    : "border-[#E2E8F0] hover:border-[#237BFF]"
                }`}
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F5F9FF] border border-[#E2E8F0] flex items-center justify-center">
                    <span className="text-xs text-[#64748B] font-medium">Product Photo</span>

                    {/* Boost Badges */}
                    <div className="absolute top-2 left-2 flex flex-col gap-1">
                      {item.boostLevel === "SUPER_HOT" && (
                        <span className="inline-flex items-center gap-1 rounded bg-rose-600 px-2 py-0.5 text-[10px] font-black text-white shadow-sm">
                          <Zap className="h-3 w-3 fill-white" />
                          SUPER HOT
                        </span>
                      )}
                      {item.boostLevel === "HOT" && (
                        <span className="inline-flex items-center gap-1 rounded bg-amber-500 px-2 py-0.5 text-[10px] font-black text-white shadow-sm">
                          <Flame className="h-3 w-3 fill-white" />
                          HOT DEAL
                        </span>
                      )}
                    </div>

                    <span className="absolute bottom-2 left-2 rounded bg-[#0F2036]/80 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                      {item.category}
                    </span>

                    <span className="absolute top-2 right-2 flex items-center gap-1 rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold text-[#172B4D] shadow-sm">
                      <Eye className="h-3 w-3 text-[#237BFF]" />
                      {item.viewsCount}
                    </span>
                  </div>

                  <div className="mt-3.5">
                    <span className="text-lg font-black text-[#172B4D]">
                      PKR {item.price.toLocaleString()}
                    </span>
                  </div>

                  <h3 className="mt-1 text-sm font-bold text-[#172B4D] group-hover:text-[#237BFF] transition-colors line-clamp-2 leading-snug">
                    <Link href={`/listing/${item.slug}`}>{item.title}</Link>
                  </h3>
                </div>

                <div className="mt-5 pt-3 border-t border-[#E2E8F0] grid grid-cols-2 gap-2">
                  <Link
                    href={`/listing/${item.slug}`}
                    className="w-full text-center rounded-lg border border-[#237BFF] bg-white py-2 text-xs font-bold text-[#237BFF] hover:bg-[#EAF2FF] transition"
                  >
                    Details
                  </Link>
                  <a
                    href={`https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(
                      `As-salamu alaykum! Mein Saddar Mall par aapka yeh ad dekh raha hun: *${item.title}* (PKR ${item.price.toLocaleString()}). Kya yeh available hai?`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1 rounded-lg bg-[#16834A] py-2 text-xs font-bold text-white hover:bg-[#136e3e] transition"
                  >
                    <MessageCircle className="h-3.5 w-3.5 fill-white" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}