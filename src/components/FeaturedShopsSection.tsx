import Link from "next/link";
import { ChevronRight, Star } from "lucide-react";

const featuredShops = [
  {
    id: "1",
    name: "Star Tech World",
    category: "Mobiles & Electronics",
    rating: "4.8",
    reviews: "142",
    initials: "TW",
    slug: "star-city-mall",
    color: "bg-blue-600",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
  },
  {
    id: "2",
    name: "Zainab Fashion Hub",
    category: "Export Garments & Leather",
    rating: "4.9",
    reviews: "210",
    initials: "ZH",
    slug: "zainab-market",
    color: "bg-emerald-600",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80",
  },
  {
    id: "3",
    name: "Regal IT Essentials",
    category: "Gaming Rigs & Laptops",
    rating: "4.7",
    reviews: "98",
    initials: "RE",
    slug: "regal-trade-square",
    color: "bg-amber-600",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&q=80",
  },
  {
    id: "4",
    name: "Bohri Crockery Mart",
    category: "Kitchen & Dinner Sets",
    rating: "4.6",
    reviews: "75",
    initials: "BM",
    slug: "bohri-bazaar",
    color: "bg-rose-600",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600&q=80",
  },
  {
    id: "5",
    name: "Hashoo Watches Care",
    category: "Luxury Watches & Opticals",
    rating: "4.8",
    reviews: "88",
    initials: "HW",
    slug: "hashoo-centre",
    color: "bg-purple-600",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
  },
];

export default function FeaturedShopsSection() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black text-[#0F2036]">
            Featured Shops
          </h2>
          <Link
            href="/plazas"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#237BFF] hover:underline"
          >
            <span>View All Shops</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {featuredShops.map((shop) => (
            <div
              key={shop.id}
              className="group rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden shadow-sm hover:shadow-md hover:border-[#237BFF] transition flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                  <img
                    src={shop.image}
                    alt={shop.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div
                    className={`absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-full ${shop.color} text-white font-extrabold text-xs shadow-md border-2 border-white`}
                  >
                    {shop.initials}
                  </div>
                </div>

                <div className="p-4 space-y-1">
                  <h3 className="text-sm font-bold text-[#0F2036] group-hover:text-[#237BFF] transition line-clamp-1">
                    {shop.name}
                  </h3>
                  <p className="text-xs text-[#64748B] line-clamp-1">
                    {shop.category}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-amber-500 font-bold pt-1">
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                    <span>{shop.rating}</span>
                    <span className="text-[#94A3B8] font-normal">
                      ({shop.reviews})
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 pt-0">
                <Link
                  href={`/plaza/${shop.slug}`}
                  className="w-full inline-flex items-center justify-center rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] py-2 text-xs font-bold text-[#0F2036] hover:bg-[#237BFF] hover:text-white hover:border-[#237BFF] transition"
                >
                  Visit Shop
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}