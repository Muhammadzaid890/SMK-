"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Store,
  MapPin,
  Search,
  ArrowRight,
  Layers,
  Sparkles,
  ArrowLeft,
  ShoppingBag,
} from "lucide-react";

const allPlazas = [
  {
    name: "Star City Mall",
    slug: "star-city-mall",
    category: "Smartphones, Laptops & Tech Gadgets Hub",
    filterType: "Tech & Mobiles",
    shopsCount: "120+ Shops",
    floorsCount: 5,
    popularFloors: "Ground & 1st Floor",
    location: "Abdullah Haroon Road, Saddar Karachi",
    description: "Karachi ka sab se mashhoor mobile plaza jahan new aur used smartphones, laptops aur accessories wholesale par milti hain.",
  },
  {
    name: "The Center Mall",
    slug: "the-center-mall",
    category: "Fashion Apparel, Footwear & Premium Brands",
    filterType: "Fashion & Lifestyle",
    shopsCount: "85+ Shops",
    floorsCount: 4,
    popularFloors: "Ground to 3rd Floor",
    location: "Saddar, Karachi",
    description: "Modern lifestyle mall jahan ladies, gents, kids wear, branded shoes aur leather goods ki certified dukanein mojood hain.",
  },
  {
    name: "Regal Trade Square",
    slug: "regal-trade-square",
    category: "Electronics, IT Hardware & Components",
    filterType: "Tech & Mobiles",
    shopsCount: "210+ Shops",
    floorsCount: 6,
    popularFloors: "Electronics Lane",
    location: "Regal Chowk, Saddar Karachi",
    description: "Desktop computers, gaming rigs, commercial laptops, CCTV aur electronic equipment ka sab se bara center.",
  },
  {
    name: "Zainab Market",
    slug: "zainab-market",
    category: "Export Garments, Leather Jackets & Denim",
    filterType: "Fashion & Lifestyle",
    shopsCount: "350+ Shops",
    floorsCount: 3,
    popularFloors: "Basement & Ground Floor",
    location: "Abdullah Haroon Road, Saddar Karachi",
    description: "Karachi ka historical garments center jahan export quality leather, hoodies, jeans aur unstitched kapray dastiyab hain.",
  },
  {
    name: "Amma Tower",
    slug: "amma-tower",
    category: "Mobile Accessories, Parts & Repair Labs",
    filterType: "Tech & Mobiles",
    shopsCount: "190+ Shops",
    floorsCount: 5,
    popularFloors: "Mezzanine & 1st Floor",
    location: "M.A Jinnah Road, Saddar Karachi",
    description: "Smartphone displays, batteries, motherboards aur expert repair service shops ka prime wholesale hub.",
  },
  {
    name: "Atrium Mall",
    slug: "atrium-mall",
    category: "Retail Brands, Shoes & Entertainment",
    filterType: "Fashion & Lifestyle",
    shopsCount: "75+ Shops",
    floorsCount: 4,
    popularFloors: "Shopping Arcade",
    location: "Fatima Jinnah Road, Saddar Karachi",
    description: "Family shopping center with branded outlets, perfumes, cosmetics, watches aur comfortable shopping atmosphere.",
  },
  {
    name: "Hashoo Centre",
    slug: "hashoo-centre",
    category: "Wholesale Watches, Clocks & Opticals",
    filterType: "Wholesale & Parts",
    shopsCount: "60+ Shops",
    floorsCount: 3,
    popularFloors: "Ground Floor",
    location: "Abdullah Haroon Road, Saddar Karachi",
    description: "Original branded wrist watches, wall clocks, optical frames aur sunglasses ka dedicated market lane.",
  },
  {
    name: "Bohri Bazaar Market",
    slug: "bohri-bazaar",
    category: "Crockery, Kitchenware & Home Essentials",
    filterType: "Wholesale & Parts",
    shopsCount: "400+ Shops",
    floorsCount: 2,
    popularFloors: "Heritage Saddar Lane",
    location: "Bohri Bazaar, Saddar Karachi",
    description: "Traditional dinner sets, non-stick cookware, wholesale crockery aur ghar ki tamam zarooriat ka markaz.",
  },
  {
    name: "Cooperative Market",
    slug: "cooperative-market",
    category: "Suits, Fabrics & Tailoring Accessories",
    filterType: "Fashion & Lifestyle",
    shopsCount: "150+ Shops",
    floorsCount: 2,
    popularFloors: "Ground Floor",
    location: "Preedy Street, Saddar Karachi",
    description: "Pure wool suits, coat-pant fabrics, shervani collection aur formal gents fabric dealers.",
  },
  {
    name: "International Market",
    slug: "international-market",
    category: "Imported Electronics, Cameras & Audio",
    filterType: "Tech & Mobiles",
    shopsCount: "90+ Shops",
    floorsCount: 3,
    popularFloors: "Electronics Market",
    location: "Regal, Saddar Karachi",
    description: "DSLR cameras, lenses, studio lights, audio mixers aur high-end electronic gadgets hub.",
  },
];

const filterTabs = [
  "All Plazas",
  "Tech & Mobiles",
  "Fashion & Lifestyle",
  "Wholesale & Parts",
];

export default function PlazasDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All Plazas");

  const filteredPlazas = allPlazas.filter((plaza) => {
    const matchesSearch =
      plaza.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plaza.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plaza.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTab =
      activeTab === "All Plazas" || plaza.filterType === activeTab;

    return matchesSearch && matchesTab;
  });

  return (
    <div className="min-h-screen bg-[#F5F9FF] py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#237BFF] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Homepage par Wapis Jayein</span>
          </Link>
          <div className="text-xs font-semibold text-[#64748B]">
            Official Saddar Commercial Directory
          </div>
        </div>

        {/* Directory Header Banner */}
        <div className="rounded-3xl bg-[#0F2036] text-white p-6 sm:p-10 shadow-sm mb-8 relative overflow-hidden">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E7F8EE] px-3.5 py-1 text-xs font-bold text-[#16834A]">
              <Sparkles className="h-3.5 w-3.5" />
              Saddar Karachi Commercial Hub
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Saddar Plazas & Malls Directory
            </h1>

            <p className="text-sm sm:text-base text-[#94A3B8] font-medium leading-relaxed">
              Saddar ke tamam mashhoor shopping malls, tech plazas aur wholesale markets ko floor-by-floor browse karein aur direct dukandaron se rabta karein.
            </p>
          </div>

          {/* Search Box */}
          <div className="mt-8 max-w-xl">
            <div className="relative">
              <input
                type="text"
                placeholder="Plaza ka naam ya market type search karein (e.g. Star City, Mobile, Leather)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-2xl bg-white px-4 py-3.5 pl-11 text-sm text-[#172B4D] placeholder-[#64748B] outline-none focus:ring-2 focus:ring-[#237BFF] shadow-md"
              />
              <Search className="absolute left-4 top-4 h-4 w-4 text-[#237BFF]" />
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                activeTab === tab
                  ? "bg-[#237BFF] text-white shadow-sm"
                  : "bg-white border border-[#E2E8F0] text-[#172B4D] hover:bg-[#EAF2FF]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Results Header Count */}
        <div className="flex items-center justify-between text-xs font-bold text-[#172B4D] mb-6 px-1">
          <span>{filteredPlazas.length} Plazas & Markets Mojood Hain</span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="text-[#237BFF] hover:underline"
            >
              Clear Search
            </button>
          )}
        </div>

        {/* Plazas Cards Grid */}
        {filteredPlazas.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-12 text-center text-sm font-bold text-[#64748B]">
            Aapki search ke mutabiq koi plaza nahi mila. Koi dusra keyword type karein.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlazas.map((plaza) => (
              <div
                key={plaza.slug}
                className="group rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-all duration-200 hover:border-[#237BFF] hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Icon & Badge */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F2036] text-white group-hover:bg-[#237BFF] transition-colors shadow-sm">
                      <Building2 className="h-6 w-6" />
                    </div>

                    <span className="rounded-lg bg-[#E7F8EE] px-2.5 py-1 text-xs font-bold text-[#16834A]">
                      {plaza.shopsCount}
                    </span>
                  </div>

                  {/* Plaza Title */}
                  <h3 className="mt-4 text-xl font-extrabold text-[#172B4D] group-hover:text-[#237BFF] transition-colors">
                    <Link href={`/plaza/${plaza.slug}`}>{plaza.name}</Link>
                  </h3>

                  <p className="mt-1 text-xs font-bold text-[#237BFF]">
                    {plaza.category}
                  </p>

                  <p className="mt-3 text-xs text-[#64748B] line-clamp-2 leading-relaxed">
                    {plaza.description}
                  </p>

                  {/* Plaza Specs */}
                  <div className="mt-5 pt-4 border-t border-[#E2E8F0] space-y-2 text-xs text-[#64748B]">
                    <div className="flex items-center gap-2">
                      <Layers className="h-3.5 w-3.5 text-[#237BFF] shrink-0" />
                      <span>{plaza.floorsCount} Commercial Floors ({plaza.popularFloors})</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#237BFF] shrink-0" />
                      <span className="line-clamp-1">{plaza.location}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
                  <Link
                    href={`/plaza/${plaza.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5F9FF] border border-[#237BFF] py-2.5 px-4 text-xs font-bold text-[#237BFF] transition group-hover:bg-[#237BFF] group-hover:text-white active:scale-95"
                  >
                    <span>Plaza Ki Shops Dekhein</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}