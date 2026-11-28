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
  Share2,
  ShieldAlert,
} from "lucide-react";

export default function ListingDetailsPage() {
  // Demo Listing Data (Neon DB fetch se pluggable)
  const [listing] = useState({
    id: "prod_1",
    title: "iPhone 15 Pro Max 256GB Dual Physical SIM (Non-Active)",
    slug: "iphone-15-pro-max-256gb",
    price: 365000,
    originalPrice: 385000,
    description: `Brand new sealed pack iPhone 15 Pro Max 256GB Dual Physical SIM model (ZA/A). 
    
Box packed, 100% genuine Apple accessories included inside the box. Official international warranty available. 

Direct shop pick-up available at Star City Mall Saddar Karachi. Checking warranty di jayegi on spot counter testing. Cash on delivery available across Karachi.`,
    category: "Mobile Phones & Tabs",
    boostLevel: "SUPER_HOT",
    viewsCount: 1420,
    createdAt: "28 Oct 2026",
    images: [
      "/uploads/products/demo-1.jpg",
      "/uploads/products/demo-2.jpg",
      "/uploads/products/demo-3.jpg",
    ],
    shop: {
      name: "Al-Rehman Mobile Zone",
      slug: "al-rehman-mobile-zone",
      shopNumber: "Shop # 112, 1st Floor",
      shopAddress: "Star City Mall, Abdullah Haroon Road, Saddar Karachi",
      phone: "03162802558",
      whatsapp: "923162802558",
      isMonetized: true,
      isVerified: true,
      plaza: {
        name: "Star City Mall",
        slug: "star-city-mall",
      },
    },
  });

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Pre-filled WhatsApp message generator
  const whatsappUrl = `https://wa.me/${listing.shop.whatsapp}?text=${encodeURIComponent(
    `As-salamu alaykum! Mein Saddar Mall par aapka yeh ad dekh raha hun:\n\n*${listing.title}*\nPrice: PKR ${listing.price.toLocaleString()}\nShop: ${listing.shop.name} (${listing.shop.shopNumber})\n\nKya yeh item available hai?`
  )}`;

  return (
    <div className="min-h-screen bg-[#F5F9FF] py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        
        {/* Top Breadcrumb & Back */}
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/browse"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#237BFF] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Search & Browse par Wapis Jayein</span>
          </Link>

          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <span className="flex items-center gap-1 font-semibold">
              <Eye className="h-3.5 w-3.5 text-[#237BFF]" />
              {listing.viewsCount} Views
            </span>
            <span>•</span>
            <span>Posted: {listing.createdAt}</span>
          </div>
        </div>

        {/* Main Grid: Left Gallery + Right Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Product Images Gallery (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white border border-[#E2E8F0] shadow-sm flex items-center justify-center">
              {listing.images && listing.images.length > 0 ? (
                <div className="w-full h-full bg-[#0F2036]/5 flex items-center justify-center text-sm font-semibold text-[#64748B]">
                  Product Image Preview ({activeImageIndex + 1})
                </div>
              ) : (
                <span className="text-sm font-semibold text-[#64748B]">No Image Available</span>
              )}

              {/* Status Badges on Image */}
              <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                {listing.shop.isMonetized && (
                  <span className="inline-flex items-center gap-1 rounded bg-[#FFD84D] px-2.5 py-1 text-xs font-black text-[#0F2036] shadow-sm">
                    <Crown className="h-3.5 w-3.5 fill-[#0F2036]" />
                    MONETIZED STORE
                  </span>
                )}
                {listing.boostLevel === "SUPER_HOT" && (
                  <span className="inline-flex items-center gap-1 rounded bg-rose-600 px-2.5 py-1 text-xs font-black text-white shadow-sm">
                    <Zap className="h-3.5 w-3.5 fill-white" />
                    SUPER HOT SPOTLIGHT
                  </span>
                )}
                {listing.boostLevel === "HOT" && (
                  <span className="inline-flex items-center gap-1 rounded bg-amber-500 px-2.5 py-1 text-xs font-black text-white shadow-sm">
                    <Flame className="h-3.5 w-3.5 fill-white" />
                    HOT DEAL
                  </span>
                )}
              </div>

              <span className="absolute bottom-3 left-3 rounded-lg bg-[#0F2036]/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                {listing.category}
              </span>
            </div>

            {/* Thumbnails */}
            {listing.images && listing.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {listing.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative h-20 w-20 shrink-0 rounded-xl overflow-hidden border-2 bg-white transition ${
                      activeImageIndex === idx
                        ? "border-[#237BFF] shadow-sm"
                        : "border-[#E2E8F0] opacity-70 hover:opacity-100"
                    }`}
                  >
                    <div className="w-full h-full bg-[#F5F9FF] flex items-center justify-center text-[11px] font-bold text-[#64748B]">
                      Img {idx + 1}
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Product Description */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm mt-6">
              <h2 className="text-base font-extrabold text-[#172B4D] border-b border-[#E2E8F0] pb-3 mb-4">
                Product Description & Tafseelat
              </h2>
              <div className="text-sm text-[#475569] leading-relaxed whitespace-pre-line">
                {listing.description}
              </div>
            </div>
          </div>

          {/* Right: Price, Contact CTAs & Shop Details (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Price & Action Card */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#172B4D] leading-tight">
                {listing.title}
              </h1>

              <div className="mt-4 flex items-baseline gap-3 border-b border-[#E2E8F0] pb-4">
                <span className="text-3xl font-black text-[#172B4D]">
                  PKR {listing.price.toLocaleString()}
                </span>
                {listing.originalPrice && (
                  <span className="text-sm font-semibold text-[#64748B] line-through">
                    PKR {listing.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>

              {/* Direct WhatsApp Click-to-Chat Button */}
              <div className="mt-5 space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#16834A] py-4 px-4 text-base font-bold text-white shadow-md transition hover:bg-[#136e3e] active:scale-95"
                >
                  <MessageCircle className="h-5 w-5 fill-white" />
                  <span>WhatsApp Par Rabta Karein</span>
                </a>

                <a
                  href={`tel:${listing.shop.phone}`}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#237BFF] bg-[#F5F9FF] py-3.5 px-4 text-sm font-bold text-[#237BFF] transition hover:bg-[#EAF2FF] active:scale-95"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Seller ({listing.shop.phone})</span>
                </a>
              </div>

              <div className="mt-4 rounded-lg bg-[#E7F8EE] p-3 text-xs text-[#16834A] font-medium flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Zero commission marketplace! Deal direct dukandar se karein.</span>
              </div>
            </div>

            {/* Shop & Location Information Card */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Seller & Plaza Profile
                </span>
                {listing.shop.isVerified && (
                  <span className="inline-flex items-center gap-1 rounded bg-[#E7F8EE] px-2 py-0.5 text-[11px] font-bold text-[#16834A]">
                    <CheckCircle2 className="h-3 w-3" />
                    Verified Seller
                  </span>
                )}
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F2036] text-white font-extrabold text-lg shrink-0">
                  {listing.shop.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-[#172B4D]">
                    {listing.shop.name}
                  </h3>
                  <Link
                    href={`/shop/${listing.shop.slug}`}
                    className="text-xs font-semibold text-[#237BFF] hover:underline"
                  >
                    Dukan ke baqi ads dekhein &rarr;
                  </Link>
                </div>
              </div>

              <div className="mt-5 space-y-2.5 text-xs text-[#475569] pt-4 border-t border-[#E2E8F0]">
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-[#237BFF] shrink-0" />
                  <span className="font-semibold text-[#172B4D]">
                    Plaza: {listing.shop.plaza.name}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Store className="h-4 w-4 text-[#237BFF] shrink-0" />
                  <span>{listing.shop.shopNumber}</span>
                </div>

                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-[#237BFF] shrink-0 mt-0.5" />
                  <span>{listing.shop.shopAddress}</span>
                </div>
              </div>
            </div>

            {/* Safety Tips Card */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-xs text-amber-900 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-amber-950">
                <ShieldAlert className="h-4 w-4 text-amber-600" />
                <span>Karachi Buyers Safety Advice</span>
              </div>
              <ul className="list-disc pl-4 space-y-1 text-[11px] text-amber-800">
                <li>Saddar Mall par payment dene se pehle dukan par ja kar item check karein.</li>
                <li>Kisi bhi seller ko advance payment transfer na karein.</li>
                <li>Warranty slips aur receipt dukan se lazmi hasil karein.</li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}