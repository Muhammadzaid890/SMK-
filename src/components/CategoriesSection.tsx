import Link from "next/link";
import {
  ChevronRight,
  Smartphone,
  Shirt,
  Flame,
  Sparkles,
  ShoppingBag,
  Footprints,
  Laptop,
  Watch,
  Car,
  LayoutGrid,
} from "lucide-react";

const categoryChips = [
  { name: "Fashion", slug: "fashion", icon: Shirt },
  { name: "Electronics", slug: "electronics", icon: Smartphone },
  { name: "Home & Living", slug: "home-furniture", icon: Flame },
  { name: "Beauty & Health", slug: "beauty", icon: Sparkles },
  { name: "Grocery", slug: "grocery", icon: ShoppingBag },
  { name: "Sports & Fitness", slug: "sports", icon: Footprints },
  { name: "Laptops & IT", slug: "computers", icon: Laptop },
  { name: "Watches", slug: "watches", icon: Watch },
  { name: "Auto Parts", slug: "auto-parts", icon: Car },
  { name: "More", slug: "categories", icon: LayoutGrid },
];

export default function CategoriesSection() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black text-[#0F2036]">
            Shop by Category
          </h2>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#237BFF] hover:underline"
          >
            <span>View All</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-3">
          {categoryChips.map((cat) => {
            const IconComp = cat.icon;
            return (
              <Link
                key={cat.slug}
                href={`/browse?category=${cat.slug}`}
                className="group flex flex-col items-center justify-center p-3.5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm hover:border-[#237BFF] hover:shadow-md transition text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1F6FD] text-[#237BFF] group-hover:bg-[#237BFF] group-hover:text-white transition shadow-sm mb-2">
                  <IconComp className="h-6 w-6" />
                </div>
                <span className="text-xs font-bold text-[#1E293B] group-hover:text-[#237BFF] transition line-clamp-1">
                  {cat.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}