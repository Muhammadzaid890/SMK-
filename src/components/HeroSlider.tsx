"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Store } from "lucide-react";

const slides = [
  {
    id: 1,
    title: "Saddar Mall Karachi Official Launch",
    subtitle: "Karachi Ki Sab Se Bari Online Market",
    badge: "Special Offer",
    bgGradient: "from-[#0F2036]/90 to-[#237BFF]/90",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1400&q=80",
    buttonText: "Open Free Shop",
    buttonLink: "/open-shop",
  },
  {
    id: 2,
    title: "Mobile & Tech Wholesale Market",
    subtitle: "Direct Saddar Mobile Market Wholesalers",
    badge: "Electronics",
    bgGradient: "from-[#172B4D]/90 to-[#0F2036]/90",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1400&q=80",
    buttonText: "Browse Mobiles",
    buttonLink: "/category/electronics",
  },
  {
    id: 3,
    title: "Zainab Market Garments & Fashion",
    subtitle: "Latest Ladies, Gents & Kids Collection",
    badge: "Fashion Hub",
    bgGradient: "from-[#0F2036]/90 to-[#16834A]/90",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=80",
    buttonText: "Explore Fashion",
    buttonLink: "/category/fashion",
  },
  {
    id: 4,
    title: "Jewellery & Bridal Accessories",
    subtitle: "Bohri Bazaar & Sarafa Market Gold & Artificial",
    badge: "Jewellery",
    bgGradient: "from-[#172B4D]/90 to-[#0F2036]/90",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1400&q=80",
    buttonText: "View Jewellery",
    buttonLink: "/category/jewellery",
  },
  {
    id: 5,
    title: "Footwear & Leather Goods",
    subtitle: "Wholesale Shoes & Bags Directly From Saddar",
    badge: "Wholesale",
    bgGradient: "from-[#0F2036]/90 to-[#237BFF]/90",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1400&q=80",
    buttonText: "Shop Footwear",
    buttonLink: "/category/shoes",
  },
  {
    id: 6,
    title: "Home Appliances & Electronics",
    subtitle: "Refrigerators, ACs & Kitchen Electronics",
    badge: "Home",
    bgGradient: "from-[#172B4D]/90 to-[#237BFF]/90",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1400&q=80",
    buttonText: "Browse Appliances",
    buttonLink: "/category/appliances",
  },
  {
    id: 7,
    title: "Watch & Optical Market",
    subtitle: "Original Watches, Frames & Sunglasses",
    badge: "Accessories",
    bgGradient: "from-[#0F2036]/90 to-[#172B4D]/90",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1400&q=80",
    buttonText: "Check Watches",
    buttonLink: "/category/watches",
  },
  {
    id: 8,
    title: "Computer & Laptop Plaza",
    subtitle: "Gaming Rigs, Laptops & IT Hardware Hub",
    badge: "IT Hub",
    bgGradient: "from-[#172B4D]/90 to-[#237BFF]/90",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1400&q=80",
    buttonText: "View Laptops",
    buttonLink: "/category/computers",
  },
  {
    id: 9,
    title: "Perfumes & Attar Hub",
    subtitle: "Imported Scents & Traditional Saddar Fragrances",
    badge: "Beauty",
    bgGradient: "from-[#0F2036]/90 to-[#16834A]/90",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1400&q=80",
    buttonText: "Explore Scents",
    buttonLink: "/category/perfumes",
  },
  {
    id: 10,
    title: "Crockery & Kitchenware Market",
    subtitle: "Dinner Sets, Cookware & Wholesale Crockery",
    badge: "Kitchen",
    bgGradient: "from-[#172B4D]/90 to-[#0F2036]/90",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1400&q=80",
    buttonText: "Shop Kitchen",
    buttonLink: "/category/crockery",
  },
  {
    id: 11,
    title: "Sports & Fitness Equipment",
    subtitle: "Cricket Bats, Gym Gear & Sports Accessories",
    badge: "Sports",
    bgGradient: "from-[#0F2036]/90 to-[#237BFF]/90",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1400&q=80",
    buttonText: "View Sports",
    buttonLink: "/category/sports",
  },
  {
    id: 12,
    title: "Kids Toys & Stationery Market",
    subtitle: "Urdu Bazaar Wholesale Books & Educational Toys",
    badge: "Kids & Books",
    bgGradient: "from-[#172B4D]/90 to-[#0F2036]/90",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1400&q=80",
    buttonText: "Browse Toys",
    buttonLink: "/category/toys",
  },
  {
    id: 13,
    title: "Auto Parts & Motorcycle Accessories",
    subtitle: "Saddar Regal Auto Parts Direct Market",
    badge: "Automotive",
    bgGradient: "from-[#0F2036]/90 to-[#172B4D]/90",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1400&q=80",
    buttonText: "Check Auto Parts",
    buttonLink: "/category/auto-parts",
  },
  {
    id: 14,
    title: "Fabric & Unstitched Cloth Market",
    subtitle: "Lawn, Cotton & Luxury Silk Wholesale",
    badge: "Fabrics",
    bgGradient: "from-[#172B4D]/90 to-[#16834A]/90",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1400&q=80",
    buttonText: "View Fabrics",
    buttonLink: "/category/fabrics",
  },
  {
    id: 15,
    title: "Promote Your Business Here!",
    subtitle: "Hamari Marketing Space Reserve Karein",
    badge: "Ad Slot",
    bgGradient: "from-[#0F2036]/90 to-[#237BFF]/90",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1400&q=80",
    buttonText: "Contact Admin",
    buttonLink: "/contact",
  },
];

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  const current = slides[currentIndex];

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-[#E2E8F0] shadow-md bg-[#0F2036]">
      {/* Background Image Layer with Fallback */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out"
        style={{
          backgroundImage: `url(${current.image})`,
        }}
      />

      {/* Gradient Dark Overlay */}
      <div
        className={`relative h-[320px] sm:h-[380px] lg:h-[420px] w-full bg-gradient-to-r ${current.bgGradient} transition-all duration-700 ease-in-out p-6 sm:p-10 flex flex-col justify-between text-white backdrop-blur-[2px]`}
      >
        {/* Top Badge */}
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-white/20 backdrop-blur-md px-3.5 py-1 text-xs font-bold text-white border border-white/20">
            {current.badge}
          </span>
        </div>

        {/* Slide Content */}
        <div className="max-w-xl space-y-3">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-snug drop-shadow-sm">
            {current.title}
          </h2>
          <p className="text-sm sm:text-base text-[#E2E8F0] font-medium drop-shadow-sm">
            {current.subtitle}
          </p>

          <div className="pt-2">
            <Link
              href={current.buttonLink}
              className="inline-flex items-center gap-2 rounded-lg bg-[#237BFF] px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-[#16834A] active:scale-95"
            >
              <Store className="h-4 w-4" />
              <span>{current.buttonText}</span>
            </Link>
          </div>
        </div>

        {/* Bottom Pagination Dots Only */}
        <div className="flex items-center justify-center gap-1.5 pt-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? "w-7 bg-[#FFD84D]"
                  : "w-2 bg-white/40 hover:bg-white"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}