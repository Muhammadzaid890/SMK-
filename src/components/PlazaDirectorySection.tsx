import Link from "next/link";
import { Building2, Store, ArrowRight } from "lucide-react";

const famousPlazas = [
  {
    name: "Star City Mall",
    slug: "star-city-mall",
    category: "Smartphones & Gadgets Hub",
    shopsCount: "120+ Shops",
    popularFloor: "Ground & 1st Floor",
  },
  {
    name: "The Center Mall",
    slug: "the-center-mall",
    category: "Fashion & Premium Brands",
    shopsCount: "85+ Shops",
    popularFloor: "Ground to 3rd Floor",
  },
  {
    name: "Regal Trade Square",
    slug: "regal-trade-square",
    category: "Electronics & Tech Plaza",
    shopsCount: "210+ Shops",
    popularFloor: "Electronics Market",
  },
  {
    name: "Zainab Market",
    slug: "zainab-market",
    category: "Garments, Leather & Export",
    shopsCount: "350+ Shops",
    popularFloor: "Basement & Ground",
  },
  {
    name: "Amma Tower",
    slug: "amma-tower",
    category: "Mobile Accessories & Repairs",
    shopsCount: "190+ Shops",
    popularFloor: "Mezzanine & 1st Floor",
  },
  {
    name: "Atrium Mall",
    slug: "atrium-mall",
    category: "Retail, Food & Lifestyle",
    shopsCount: "75+ Shops",
    popularFloor: "Shopping Arcade",
  },
  {
    name: "Hashoo Centre",
    slug: "hashoo-centre",
    category: "Wholesale Watches & Opticals",
    shopsCount: "60+ Shops",
    popularFloor: "Abdullah Haroon Road",
  },
  {
    name: "Bohri Bazaar Market",
    slug: "bohri-bazaar",
    category: "Crockery, Spices & Household",
    shopsCount: "400+ Shops",
    popularFloor: "Heritage Saddar Lane",
  },
];

export default function PlazaDirectorySection() {
  return (
    <section className="bg-[#F5F9FF] py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#237BFF] block mb-1">
              Shop By Mall / Plaza
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#172B4D]">
              Saddar Famous Plazas & Malls
            </h2>
          </div>
          <Link
            href="/plazas"
            className="text-sm font-semibold text-[#237BFF] hover:underline flex items-center gap-1"
          >
            <span>Tamam Malls & Plazas Dekhein</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Plazas Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {famousPlazas.map((plaza) => (
            <Link
              key={plaza.slug}
              href={`/plaza/${plaza.slug}`}
              className="group rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition hover:border-[#237BFF] hover:shadow-md hover:bg-[#EAF2FF]"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0F2036] text-white group-hover:bg-[#237BFF] transition-colors">
                  <Building2 className="h-6 w-6" />
                </div>
                <span className="rounded bg-[#E7F8EE] px-2 py-0.5 text-[11px] font-bold text-[#16834A]">
                  {plaza.shopsCount}
                </span>
              </div>

              <h3 className="mt-4 text-base font-bold text-[#172B4D] group-hover:text-[#237BFF]">
                {plaza.name}
              </h3>
              
              <p className="text-xs font-semibold text-[#237BFF] mt-0.5">
                {plaza.category}
              </p>

              <div className="mt-3 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
                <span className="flex items-center gap-1">
                  <Store className="h-3.5 w-3.5 text-[#237BFF]" />
                  {plaza.popularFloor}
                </span>
                <span className="font-bold text-[#237BFF] group-hover:translate-x-0.5 transition-transform">
                  Explore &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}