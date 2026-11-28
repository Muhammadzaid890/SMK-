"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Smartphone,
  Shirt,
  Footprints,
  ShoppingBasket,
  Armchair,
  Sparkles,
  Headphones,
  Watch,
  Laptop,
  Flame,
  Dumbbell,
  BookOpen,
  Search,
  ArrowRight,
  ArrowLeft,
  Building2,
} from "lucide-react";

const allCategories = [
  {
    name: "Electronics & Tech",
    slug: "electronics",
    count: "450+ Ads",
    icon: Smartphone,
    popularMarkets: "Regal Chowk & Star City Mall",
    description: "Smartphones, tablets, parts, smart gadgets aur wholesale electronic accessories.",
    subTags: ["Apple iPhones", "Samsung Galaxy", "Tablets", "Smart Watches"],
  },
  {
    name: "Fashion & Garments",
    slug: "fashion",
    count: "780+ Ads",
    icon: Shirt,
    popularMarkets: "Zainab Market & The Center Mall",
    description: "Export quality jeans, hoodies, leather jackets, ladies unstitched aur gents suits.",
    subTags: ["Denim Jeans", "Leather Jackets", "Lawn Suits", "Winter Wear"],
  },
  {
    name: "Computers & Laptops",
    slug: "computers",
    count: "280+ Ads",
    icon: Laptop,
    popularMarkets: "Regal Trade Square & Uni Plaza",
    description: "Gaming desktop rigs, commercial laptops, SSDs, graphic cards aur monitors.",
    subTags: ["Gaming Laptops", "Core i7 / i5", "MacBooks", "PC Parts"],
  },
  {
    name: "Shoes & Footwear",
    slug: "shoes",
    count: "320+ Ads",
    icon: Footprints,
    popularMarkets: "Preedy Street & Atrium Mall",
    description: "Pure leather handmade Peshawari chappals, casual sneakers, boots aur ladies heels.",
    subTags: ["Peshawari Chappal", "Leather Boots", "Sneakers", "Ladies Khussa"],
  },
  {
    name: "Mobile Accessories",
    slug: "mobile-accessories",
    count: "520+ Ads",
    icon: Headphones,
    popularMarkets: "Amma Tower & Star City",
    description: "AirPods, fast chargers, power banks, camera protectors aur mobile displays.",
    subTags: ["Earbuds", "65W Chargers", "Power Banks", "Mobile Cases"],
  },
  {
    name: "Watches & Opticals",
    slug: "watches",
    count: "160+ Ads",
    icon: Watch,
    popularMarkets: "Hashoo Centre & Bohri Bazaar",
    description: "Imported branded watches, formal leather strap watches, frames aur sunglasses.",
    subTags: ["Chronograph", "Optical Glasses", "Sun Glasses", "Automatic Watches"],
  },
  {
    name: "Kitchen & Crockery",
    slug: "crockery",
    count: "140+ Ads",
    icon: Flame,
    popularMarkets: "Bohri Bazaar Market",
    description: "Dinner sets, marble tea sets, non-stick cooking pots, blenders aur kitchen tools.",
    subTags: ["Dinner Sets", "Non-Stick Cookware", "Tea Sets", "Kitchen Appliances"],
  },
  {
    name: "Beauty & Cosmetics",
    slug: "beauty",
    count: "310+ Ads",
    icon: Sparkles,
    popularMarkets: "Bohri Bazaar & The Center",
    description: "Original imported perfumes, attar, skin care serums, bridal makeup aur haircare.",
    subTags: ["Imported Perfumes", "Oudh & Attar", "Skincare", "Makeup Kits"],
  },
  {
    name: "Home & Furniture",
    slug: "home-furniture",
    count: "240+ Ads",
    icon: Armchair,
    popularMarkets: "Preedy Street & Saddar Lane",
    description: "Office revolving chairs, study tables, curtains, sofa fabrics aur wall decors.",
    subTags: ["Office Chairs", "Sofa Fabrics", "Bedsheets", "Home Decor"],
  },
  {
    name: "Grocery & Wholesale",
    slug: "grocery",
    count: "190+ Ads",
    icon: ShoppingBasket,
    popularMarkets: "Empress Market & Bohri Bazaar",
    description: "Wholesale spices, dry fruits, imported chocolates, tea aur monthly ration packages.",
    subTags: ["Dry Fruits", "Spices", "Chocolates", "Wholesale Oils"],
  },
  {
    name: "Sports & Fitness",
    slug: "sports",
    count: "95+ Ads",
    icon: Dumbbell,
    popularMarkets: "Preedy Street Sports Market",
    description: "Hardball cricket bats, footballs, gym dumbbells, tracksuits aur sport shoes.",
    subTags: ["Cricket Bats", "Dumbbells", "Gym Gloves", "Tracksuits"],
  },
  {
    name: "Stationery & Books",
    slug: "stationery-books",
    count: "110+ Ads",
    icon: BookOpen,
    popularMarkets: "Urdu Bazaar & Regal Chowk",
    description: "School books, artist sketchpads, office registers, printers paper aur stationery.",
    subTags: ["Office Supplies", "Sketch Books", "Ball Pens", "Educational Books"],
  },
];

export default function CategoriesDirectoryPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCategories = allCategories.filter((cat) => {
    const term = searchTerm.toLowerCase();
    return (
      cat.name.toLowerCase().includes(term) ||
      cat.description.toLowerCase().includes(term) ||
      cat.popularMarkets.toLowerCase().includes(term) ||
      cat.subTags.some((tag) => tag.toLowerCase().includes(term))
    );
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
            Official Saddar Categories Directory
          </div>
        </div>

        {/* Directory Header Banner */}
        <div className="rounded-3xl bg-[#0F2036] text-white p-6 sm:p-10 shadow-sm mb-8 relative overflow-hidden">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E7F8EE] px-3.5 py-1 text-xs font-bold text-[#16834A]">
              <Sparkles className="h-3.5 w-3.5" />
              Saddar Mall Market Sectors
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Tamam Marketplace Categories
            </h1>

            <p className="text-sm sm:text-base text-[#94A3B8] font-medium leading-relaxed">
              Saddar Karachi ki wholesale aur retail market ke tamam shobajat. Apni matlooba category choose karein aur direct dukanon ke ads browse karein.
            </p>
          </div>

          {/* Search Category Box */}
          <div className="mt-8 max-w-xl">
            <div className="relative">
              <input
                type="text"
                placeholder="Category ya item type search karein (e.g. Mobiles, Jeans, Laptops, Crockery)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-2xl bg-white px-4 py-3.5 pl-11 text-sm text-[#172B4D] placeholder-[#64748B] outline-none focus:ring-2 focus:ring-[#237BFF] shadow-md"
              />
              <Search className="absolute left-4 top-4 h-4 w-4 text-[#237BFF]" />
            </div>
          </div>
        </div>

        {/* Results Header Count */}
        <div className="flex items-center justify-between text-xs font-bold text-[#172B4D] mb-6 px-1">
          <span>{filteredCategories.length} Categories Dastyab Hain</span>
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="text-[#237BFF] hover:underline"
            >
              Clear Search
            </button>
          )}
        </div>

        {/* Categories Grid */}
        {filteredCategories.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-12 text-center text-sm font-bold text-[#64748B]">
            Aapki search ke mutabiq koi category nahi mili. Dusra lafz search karein.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCategories.map((cat) => {
              const IconComp = cat.icon;

              return (
                <div
                  key={cat.slug}
                  className="group rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-all duration-200 hover:border-[#237BFF] hover:shadow-md flex flex-col justify-between"
                >
                  <div>
                    {/* Top: Icon & Count */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5F9FF] text-[#237BFF] group-hover:bg-[#237BFF] group-hover:text-white transition-colors shadow-sm">
                        <IconComp className="h-6 w-6" />
                      </div>

                      <span className="rounded-lg bg-[#E7F8EE] px-2.5 py-1 text-xs font-bold text-[#16834A]">
                        {cat.count}
                      </span>
                    </div>

                    {/* Category Title */}
                    <h3 className="mt-4 text-xl font-extrabold text-[#172B4D] group-hover:text-[#237BFF] transition-colors">
                      <Link href={`/browse?category=${cat.slug}`}>
                        {cat.name}
                      </Link>
                    </h3>

                    <p className="mt-1 flex items-center gap-1.5 text-xs font-bold text-[#237BFF]">
                      <Building2 className="h-3.5 w-3.5 shrink-0" />
                      <span>{cat.popularMarkets}</span>
                    </p>

                    <p className="mt-3 text-xs text-[#64748B] line-clamp-2 leading-relaxed">
                      {cat.description}
                    </p>

                    {/* Sub-tags Pill links */}
                    <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-[#E2E8F0]">
                      {cat.subTags.map((tag, idx) => (
                        <Link
                          key={idx}
                          href={`/browse?q=${encodeURIComponent(tag)}`}
                          className="rounded-md bg-[#F5F9FF] px-2 py-0.5 text-[11px] font-semibold text-[#172B4D] hover:bg-[#237BFF] hover:text-white transition"
                        >
                          {tag}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Bottom CTA Button */}
                  <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
                    <Link
                      href={`/browse?category=${cat.slug}`}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5F9FF] border border-[#237BFF] py-2.5 px-4 text-xs font-bold text-[#237BFF] transition group-hover:bg-[#237BFF] group-hover:text-white active:scale-95"
                    >
                      <span>Explore {cat.name} Ads</span>
                      <ArrowRight className="h-3.5 w-3.5" />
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