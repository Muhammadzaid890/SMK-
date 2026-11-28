"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronRight, Star, ShoppingCart } from "lucide-react";

interface ListingItem {
  id: string;
  title: string;
  slug: string;
  price: number;
  badge?: string;
  boostLevel?: string;
  images?: string[];
  image?: string;
  rating?: string;
  shop?: { name: string } | string;
}

const defaultProducts: ListingItem[] = [
  {
    id: "1",
    title: "Nike Air Max Sneakers Leather Edition",
    price: 12499,
    shop: "Zainab Fashion Hub",
    rating: "4.8",
    badge: "Bestseller",
    slug: "nike-air-max",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
  },
  {
    id: "2",
    title: "Samsung Galaxy S24 Ultra Titanium Grey",
    price: 365000,
    shop: "Star Tech World",
    rating: "4.9",
    badge: "Hot",
    slug: "samsung-s24-ultra",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80",
  },
  {
    id: "3",
    title: "Modern 3-Piece Luxury Living Sofa Set",
    price: 45000,
    shop: "Bohri Home Center",
    rating: "4.6",
    slug: "luxury-sofa-set",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
  },
  {
    id: "4",
    title: "Original Dell Core i7 Commercial Laptop",
    price: 68500,
    shop: "Regal IT Essentials",
    rating: "4.7",
    slug: "dell-laptop-i7",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80",
  },
  {
    id: "5",
    title: "Imported Luxury French Fragrance 100ml",
    price: 4999,
    shop: "Hashoo Perfume Zone",
    rating: "4.8",
    slug: "luxury-perfume",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80",
  },
  {
    id: "6",
    title: "Series 9 Waterproof Smart Watch AMOLED",
    price: 8999,
    shop: "Star Tech World",
    rating: "4.7",
    slug: "smart-watch-series-9",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80",
  },
];

export default function PopularProductsSection() {
  const [products, setProducts] = useState<ListingItem[]>(defaultProducts);

  useEffect(() => {
    fetch("/api/search")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.listings && data.listings.length > 0) {
          setProducts(data.listings.slice(0, 6));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black text-[#0F2036]">
            Popular Products
          </h2>
          <Link
            href="/browse"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#237BFF] hover:underline"
          >
            <span>View All</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {products.map((item) => {
            const productImg =
              item.images && item.images.length > 0
                ? item.images[0]
                : item.image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80";

            const shopName =
              typeof item.shop === "object" && item.shop !== null
                ? item.shop.name
                : item.shop || "Saddar Seller";

            return (
              <div
                key={item.id}
                className="group rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-sm hover:shadow-md hover:border-[#237BFF] transition flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-square w-full rounded-xl bg-gray-50 overflow-hidden mb-3">
                    <img
                      src={productImg}
                      alt={item.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    {(item.badge || item.boostLevel === "HOT" || item.boostLevel === "SUPER_HOT") && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-black text-white bg-rose-500">
                        {item.boostLevel === "SUPER_HOT"
                          ? "Super Hot"
                          : item.boostLevel === "HOT"
                          ? "Hot Deal"
                          : item.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xs font-bold text-[#0F2036] group-hover:text-[#237BFF] transition line-clamp-2 leading-snug">
                    <Link href={`/listing/${item.slug || item.id}`}>
                      {item.title}
                    </Link>
                  </h3>

                  <div className="mt-2 text-sm font-black text-[#0F2036]">
                    Rs. {item.price.toLocaleString()}
                  </div>

                  <p className="text-[11px] text-[#64748B] mt-0.5 line-clamp-1">
                    {shopName}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-[#F1F5F9] flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[11px] text-amber-500 font-bold">
                    <Star className="h-3 w-3 fill-amber-400" />
                    <span>{item.rating || "4.8"}</span>
                  </div>

                  <Link
                    href={`/listing/${item.slug || item.id}`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1F6FD] text-[#237BFF] hover:bg-[#237BFF] hover:text-white transition"
                  >
                    <ShoppingCart className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}