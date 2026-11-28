"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Heart,
  Star,
  Truck,
  ChevronRight,
  ChevronDown,
  Smartphone,
  Shirt,
  Footprints,
  Flame,
  Sparkles,
  ShoppingBag,
  SlidersHorizontal,
  Car,
  BookOpen,
  HeartPulse,
  MoreHorizontal,
  PackageOpen,
  RotateCcw,
} from "lucide-react";

interface ListingItem {
  id: string;
  title: string;
  slug?: string;
  price: number;
  images?: string[];
  boostLevel?: string;
  viewsCount?: number;
  category?: { name: string; slug: string };
  shop?: { name: string; slug: string };
}

// Top Banner Promotion Slides (10 Slides)
const promoSlides = [
  {
    id: 1,
    title: "Best Deals on Electronics",
    subtitle: "Top brands | Best prices | Fast delivery",
    badge: "Up to 50% OFF",
    ctaText: "Shop Now",
    ctaLink: "/browse?category=electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    bgGradient: "from-[#D7E9FE] via-[#E8F1FC] to-[#F3F7FD]",
  },
  {
    id: 2,
    title: "Zainab Market Export Garments",
    subtitle: "Winter leather jackets & premium export collection",
    badge: "Flat 40% OFF",
    ctaText: "View Collection",
    ctaLink: "/browse?category=fashion",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    bgGradient: "from-[#FCE7F3] via-[#FDF2F8] to-[#FFF1F2]",
  },
  {
    id: 3,
    title: "Star City Mobile Wholesale",
    subtitle: "Original PTA approved smartphones & genuine gadgets",
    badge: "Wholesale Deals",
    ctaText: "Explore Mobiles",
    ctaLink: "/browse?category=mobile-phones",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
    bgGradient: "from-[#E0E7FF] via-[#EEF2FF] to-[#F5F3FF]",
  },
  {
    id: 4,
    title: "Regal Trade IT & Gaming PCs",
    subtitle: "Commercial laptops, high-end graphics cards & gaming rigs",
    badge: "IT Hardware",
    ctaText: "Browse Laptops",
    ctaLink: "/browse?category=computers",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&q=80",
    bgGradient: "from-[#DCFCE7] via-[#F0FDF4] to-[#F0FDF4]",
  },
  {
    id: 5,
    title: "Hashoo Centre Watches & Opticals",
    subtitle: "Imported luxury watches, branded frames & polarized shades",
    badge: "Original Brands",
    ctaText: "Check Watches",
    ctaLink: "/browse?category=watches",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
    bgGradient: "from-[#FEF3C7] via-[#FFFBEB] to-[#FEF3C7]",
  },
  {
    id: 6,
    title: "Bohri Bazaar Crockery & Home",
    subtitle: "Dinner sets, non-stick cookware & wholesale home essentials",
    badge: "Kitchen Specials",
    ctaText: "View Crockery",
    ctaLink: "/browse?category=crockery",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&q=80",
    bgGradient: "from-[#FFE4E6] via-[#FFF1F2] to-[#FFE4E6]",
  },
  {
    id: 7,
    title: "Wholesale Footwear & Leather",
    subtitle: "Genuine leather shoes, boots & everyday comfort sneakers",
    badge: "Wholesale Stock",
    ctaText: "Shop Shoes",
    ctaLink: "/browse?category=shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    bgGradient: "from-[#E0F2FE] via-[#F0F9FF] to-[#E0F2FE]",
  },
  {
    id: 8,
    title: "Imported Fragrances & Attar",
    subtitle: "Traditional Saddar scents & long-lasting French perfumes",
    badge: "Best Fragrance",
    ctaText: "Explore Scents",
    ctaLink: "/browse?category=beauty",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
    bgGradient: "from-[#F3E8FF] via-[#FAF5FF] to-[#F3E8FF]",
  },
  {
    id: 9,
    title: "Sports Gears & Gym Fitness",
    subtitle: "Cricket hardball bats, sportswear & workout accessories",
    badge: "Sports Hub",
    ctaText: "View Sports",
    ctaLink: "/browse?category=sports",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&q=80",
    bgGradient: "from-[#CCFBF1] via-[#F0FDFA] to-[#CCFBF1]",
  },
  {
    id: 10,
    title: "Saddar Regal Auto Parts",
    subtitle: "Motorcycle accessories, bike spare parts & modification lights",
    badge: "Auto Spares",
    ctaText: "Browse Parts",
    ctaLink: "/browse?category=auto-parts",
    image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=800&q=80",
    bgGradient: "from-[#E2E8F0] via-[#F8FAFC] to-[#E2E8F0]",
  },
];

const allMarketplaceCategories = [
  { name: "Electronics", slug: "electronics", icon: Smartphone },
  { name: "Fashion & Clothing", slug: "fashion", icon: Shirt },
  { name: "Shoes & Footwear", slug: "shoes", icon: Footprints },
  { name: "Home & Furniture", slug: "home-furniture", icon: Flame },
  { name: "Beauty & Personal Care", slug: "beauty", icon: Sparkles },
  { name: "Grocery & Food", slug: "grocery", icon: ShoppingBag },
  { name: "Mobile Accessories", slug: "mobile-accessories", icon: Smartphone },
  { name: "Sports & Outdoors", slug: "sports", icon: Footprints },
  { name: "Toys & Games", slug: "toys", icon: Sparkles },
  { name: "Automotive", slug: "auto-parts", icon: Car },
  { name: "Books & Stationery", slug: "stationery", icon: BookOpen },
  { name: "Health & Wellness", slug: "health", icon: HeartPulse },
  { name: "Others", slug: "others", icon: MoreHorizontal },
];

const popularCategoryChips = [
  { name: "Electronics", icon: Smartphone, slug: "electronics" },
  { name: "Fashion", icon: Shirt, slug: "fashion" },
  { name: "Shoes", icon: Footprints, slug: "shoes" },
  { name: "Home & Living", icon: Flame, slug: "home-furniture" },
  { name: "Beauty", icon: Sparkles, slug: "beauty" },
  { name: "Grocery", icon: ShoppingBag, slug: "grocery" },
  { name: "Mobile Accessories", icon: Smartphone, slug: "mobile-accessories" },
  { name: "Sports", icon: Footprints, slug: "sports" },
];

function BrowseContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [listings, setListings] = useState<ListingItem[]>([]);
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>({});
  const [totalLiveAds, setTotalLiveAds] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  const currentCategory = searchParams.get("category") || "all";
  const currentFilter = searchParams.get("filter") || "";
  const [priceMax, setPriceMax] = useState<number>(200000);
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % promoSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const syncWishlistState = () => {
    const saved = localStorage.getItem("saddar_wishlist");
    if (saved) {
      try {
        setWishlist(JSON.parse(saved));
      } catch {
        setWishlist([]);
      }
    } else {
      setWishlist([]);
    }
  };

  useEffect(() => {
    syncWishlistState();
    window.addEventListener("saddar_wishlist_updated", syncWishlistState);
    window.addEventListener("storage", syncWishlistState);

    return () => {
      window.removeEventListener("saddar_wishlist_updated", syncWishlistState);
      window.removeEventListener("storage", syncWishlistState);
    };
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const q = searchParams.get("q") || "";
      const queryParams = new URLSearchParams();
      if (q) queryParams.set("q", q);
      if (currentCategory && currentCategory !== "all") queryParams.set("category", currentCategory);
      if (priceMax < 200000) queryParams.set("maxPrice", priceMax.toString());

      const res = await fetch(`/api/search?${queryParams.toString()}`);
      const data = await res.json();

      if (data.success) {
        let fetchedListings: ListingItem[] = data.listings || [];

        if (currentFilter === "wishlist") {
          const savedIds: string[] = JSON.parse(localStorage.getItem("saddar_wishlist") || "[]");
          fetchedListings = fetchedListings.filter((item: ListingItem) => savedIds.includes(item.id));
        }

        setListings(fetchedListings);
        setTotalLiveAds(data.totalActiveAds || 0);

        const countMap: Record<string, number> = {};
        if (Array.isArray(data.categories)) {
          data.categories.forEach((c: { slug: string; count?: number }) => {
            countMap[c.slug] = c.count || 0;
          });
        }
        setCategoryCounts(countMap);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [searchParams]);

  const handleCategorySelect = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("filter");
    if (slug === "all") {
      params.delete("category");
    } else {
      params.set("category", slug);
    }
    router.push(`/browse?${params.toString()}`);
  };

  const handleApplyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("maxPrice", priceMax.toString());
    router.push(`/browse?${params.toString()}`);
  };

  const handleResetFilters = () => {
    setPriceMax(200000);
    router.push("/browse");
  };

  const toggleWishlist = (item: ListingItem) => {
    const id = item.id;
    const isAdding = !wishlist.includes(id);
    const updated = isAdding
      ? [...wishlist, id]
      : wishlist.filter((wishId) => wishId !== id);

    setWishlist(updated);
    localStorage.setItem("saddar_wishlist", JSON.stringify(updated));

    if (currentFilter === "wishlist" && !isAdding) {
      setListings((prev) => prev.filter((l) => l.id !== id));
    }

    window.dispatchEvent(new Event("saddar_wishlist_updated"));

    if (isAdding) {
      try {
        const existingAlerts = JSON.parse(localStorage.getItem("saddar_alerts") || "[]");
        const newAlert = {
          id: `wish-${Date.now()}`,
          title: "Saved to Wishlist ❤️",
          message: `"${item.title}" aapki wishlist mein save ho gaya hai.`,
          time: "Just now",
          read: false,
          link: "/browse?filter=wishlist",
        };
        localStorage.setItem("saddar_alerts", JSON.stringify([newAlert, ...existingAlerts]));
        window.dispatchEvent(new Event("saddar_alerts_updated"));
      } catch (e) {
        console.error(e);
      }
    }
  };

  const currentPromo = promoSlides[activeSlide];

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-6 px-4 sm:px-6 lg:px-8 text-[#0F172A]">
      <div className="mx-auto max-w-[1440px]">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-[#64748B] mb-5">
          <Link href="/" className="hover:text-[#237BFF]">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-bold text-[#0F172A]">
            {currentFilter === "wishlist"
              ? "My Saved Wishlist"
              : currentCategory === "all"
              ? "Search Results"
              : `Category: ${currentCategory}`}
          </span>
        </div>

        {/* Parent Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT SIDEBAR */}
          <aside className="lg:col-span-3 flex flex-col gap-6">
            
            {/* All Categories Box */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-black text-[#0F172A] flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 text-[#237BFF]" />
                  <span>All Categories</span>
                </h3>
                {(currentCategory !== "all" || currentFilter === "wishlist") && (
                  <button
                    onClick={() => handleCategorySelect("all")}
                    className="text-[10px] font-bold text-[#237BFF] hover:underline flex items-center gap-1"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                )}
              </div>

              <div className="space-y-1">
                <button
                  onClick={() => handleCategorySelect("all")}
                  className={`w-full flex items-center justify-between p-2 rounded-xl text-xs font-bold transition ${
                    currentCategory === "all" && currentFilter !== "wishlist"
                      ? "bg-[#237BFF] text-white shadow-sm"
                      : "text-[#475569] hover:bg-[#F1F6FD] hover:text-[#237BFF]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <ShoppingBag className="h-4 w-4" />
                    <span>All Categories</span>
                  </div>
                  {totalLiveAds > 0 && (
                    <span className={`text-[11px] font-black ${currentCategory === "all" && currentFilter !== "wishlist" ? "text-white/90" : "text-[#237BFF]"}`}>
                      {totalLiveAds}
                    </span>
                  )}
                </button>

                {allMarketplaceCategories.map((cat) => {
                  const Icon = cat.icon;
                  const isActive = currentCategory === cat.slug;
                  const adCount = categoryCounts[cat.slug] || 0;

                  return (
                    <button
                      key={cat.slug}
                      onClick={() => handleCategorySelect(cat.slug)}
                      className={`w-full flex items-center justify-between p-2 rounded-xl text-xs font-bold transition ${
                        isActive
                          ? "bg-[#237BFF] text-white shadow-sm"
                          : "text-[#475569] hover:bg-[#F1F6FD] hover:text-[#237BFF]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 max-w-[170px] truncate">
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="truncate">{cat.name}</span>
                      </div>
                      
                      {adCount > 0 && (
                        <span className={`text-[11px] font-black px-1.5 py-0.5 rounded ${
                          isActive ? "bg-white/20 text-white" : "bg-[#F1F6FD] text-[#237BFF]"
                        }`}>
                          {adCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filter Products Box */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm space-y-5 text-xs">
              <h3 className="text-sm font-black text-[#0F172A]">Filter Products</h3>

              <div className="space-y-2">
                <span className="font-bold text-[#0F172A] block">Price Range</span>
                <input
                  type="range"
                  min="0"
                  max="200000"
                  step="2000"
                  value={priceMax}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                  className="w-full accent-[#237BFF] cursor-pointer"
                />
                <div className="flex justify-between text-[#64748B] text-[11px] font-semibold">
                  <span>Rs. 0</span>
                  <span>Rs. {priceMax.toLocaleString()}+</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={handleApplyFilters}
                  className="w-full rounded-xl bg-[#237BFF] py-3 text-xs font-bold text-white shadow-md hover:bg-[#16834A] transition active:scale-95"
                >
                  Apply Filters
                </button>

                <button
                  onClick={handleResetFilters}
                  className="w-full rounded-xl border border-[#CBD5E1] py-2 text-xs font-bold text-[#64748B] hover:bg-[#F1F5F9] transition"
                >
                  Clear Filters
                </button>
              </div>
            </div>

          </aside>

          {/* RIGHT COLUMN */}
          <main className="lg:col-span-9 flex flex-col gap-6">
            
            {/* 1. 10 Promotion Slides Banner */}
            <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${currentPromo.bgGradient} p-6 sm:p-10 border border-[#CBD5E1] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6 min-h-[240px] transition-all duration-700`}>
              
              <div className="space-y-3 z-10 max-w-md">
                <h2 className="text-2xl sm:text-4xl font-black text-[#0F2036] tracking-tight leading-tight">
                  {currentPromo.title}
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-[#475569]">
                  {currentPromo.subtitle}
                </p>
                <div className="pt-2">
                  <Link
                    href={currentPromo.ctaLink}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#237BFF] px-6 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#16834A] transition active:scale-95"
                  >
                    <span>{currentPromo.ctaText}</span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="relative shrink-0 flex items-center justify-center">
                <img
                  src={currentPromo.image}
                  alt={currentPromo.title}
                  className="h-36 sm:h-44 w-auto object-contain drop-shadow-xl transition-all duration-500"
                />
              </div>

              <div className="absolute top-4 right-4 bg-[#FFD84D] text-[#0F2036] font-black text-xs px-3.5 py-1.5 rounded-full shadow-md">
                {currentPromo.badge}
              </div>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
                {promoSlides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeSlide === idx
                        ? "w-6 bg-[#237BFF]"
                        : "w-2 bg-[#94A3B8]/60 hover:bg-[#94A3B8]"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* 2. Horizontal Category Chips */}
            <div>
              <h3 className="text-base font-black text-[#0F172A] mb-3">Popular Categories</h3>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
                {popularCategoryChips.map((chip) => {
                  const Icon = chip.icon;
                  const isActive = currentCategory === chip.slug;

                  return (
                    <button
                      key={chip.slug}
                      onClick={() => handleCategorySelect(chip.slug)}
                      className={`flex flex-col items-center justify-center p-3 rounded-2xl border shadow-sm transition text-center ${
                        isActive
                          ? "bg-[#237BFF] border-[#237BFF] text-white"
                          : "bg-white border-[#E2E8F0] hover:border-[#237BFF]"
                      }`}
                    >
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl mb-2 ${
                        isActive ? "bg-white/20 text-white" : "bg-[#F1F6FD] text-[#237BFF]"
                      }`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-[11px] font-bold line-clamp-1">
                        {chip.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Products Header with Live Count */}
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-black text-[#0F172A]">
                {currentFilter === "wishlist" ? "Saved Wishlist" : "Products"}{" "}
                <span className="text-xs text-[#64748B] font-normal">
                  ({listings.length.toLocaleString()} Results)
                </span>
              </h3>

              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#475569] bg-white border border-[#CBD5E1] px-3 py-1.5 rounded-xl cursor-pointer">
                <span>Sort by: Most Recent</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#94A3B8]" />
              </div>
            </div>

            {/* 4. Live Ads Grid / Empty State */}
            {loading ? (
              <div className="flex-1 min-h-[350px] flex items-center justify-center text-xs font-bold text-[#64748B]">
                Listings load ho rahi hain...
              </div>
            ) : listings.length === 0 ? (
              <div className="flex-1 w-full rounded-3xl bg-white border border-[#E2E8F0] p-8 flex flex-col justify-center items-center text-center space-y-4 shadow-sm">
                <div className="h-16 w-16 rounded-2xl bg-[#F1F6FD] text-[#237BFF] flex items-center justify-center shadow-inner">
                  {currentFilter === "wishlist" ? (
                    <Heart className="h-8 w-8 text-rose-500" />
                  ) : (
                    <PackageOpen className="h-8 w-8" />
                  )}
                </div>
                <div>
                  <h4 className="text-base font-black text-[#0F172A]">
                    {currentFilter === "wishlist"
                      ? "Aapki wishlist abhi khali hai"
                      : currentCategory !== "all"
                      ? `"${currentCategory}" category mein abhi koi live ad nahi hai`
                      : "Abhi marketplace par koi live ad nahi hai"}
                  </h4>
                  <p className="text-xs text-[#64748B] max-w-sm mx-auto mt-1">
                    {currentFilter === "wishlist"
                      ? "Products ke dil (❤️) icon par click karke unhein yahan save karein."
                      : "Seller dashboard se jaise hi koi ad post karega, woh foran yahan dikhega aur category count update ho jayega."}
                  </p>
                </div>
                <div>
                  {currentFilter === "wishlist" ? (
                    <button
                      onClick={() => handleCategorySelect("all")}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#237BFF] px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#16834A] transition"
                    >
                      <span>Products Browse Karein</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <Link
                      href="/dashboard/post-ad"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#237BFF] px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#16834A] transition"
                    >
                      <span>Naya Ad Lagayein</span>
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {listings.map((item) => {
                  const productImg =
                    item.images && item.images.length > 0
                      ? item.images[0]
                      : "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80";

                  const isFav = wishlist.includes(item.id);

                  return (
                    <div
                      key={item.id}
                      className="group rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-sm hover:shadow-md hover:border-[#237BFF] transition flex flex-col justify-between"
                    >
                      <div>
                        {/* Image Box */}
                        <div className="relative aspect-square w-full rounded-xl bg-gray-50 overflow-hidden mb-3">
                          <img
                            src={productImg}
                            alt={item.title}
                            className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                          />
                          {(item.boostLevel === "HOT" || item.boostLevel === "SUPER_HOT") && (
                            <span className="absolute top-2 left-2 bg-rose-500 text-white font-black text-[10px] px-2 py-0.5 rounded shadow-sm">
                              {item.boostLevel === "SUPER_HOT" ? "Super Hot" : "Hot Deal"}
                            </span>
                          )}
                          <button
                            onClick={() => toggleWishlist(item)}
                            className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 hover:bg-white text-gray-400 hover:text-rose-500 shadow-sm transition active:scale-90"
                            title={isFav ? "Remove from Wishlist" : "Save to Wishlist"}
                          >
                            <Heart
                              className={`h-3.5 w-3.5 transition-colors ${
                                isFav ? "fill-rose-500 text-rose-500" : ""
                              }`}
                            />
                          </button>
                        </div>

                        {/* Title & Category */}
                        <h4 className="text-xs font-black text-[#0F172A] group-hover:text-[#237BFF] transition line-clamp-1 leading-snug">
                          <Link href={`/listing/${item.slug || item.id}`}>{item.title}</Link>
                        </h4>
                        <p className="text-[11px] text-[#64748B] line-clamp-1 mt-0.5">
                          {item.category?.name || item.shop?.name || "General Marketplace"}
                        </p>

                        {/* Rating & Views */}
                        <div className="flex items-center gap-1 text-[11px] text-amber-500 font-bold mt-1.5">
                          <Star className="h-3.5 w-3.5 fill-amber-400" />
                          <span>4.5</span>
                          <span className="text-[#94A3B8] font-normal">
                            ({item.viewsCount || 0} views)
                          </span>
                        </div>

                        {/* Price */}
                        <div className="mt-2 text-sm font-black text-[#0F172A]">
                          Rs. {Number(item.price).toLocaleString()}
                        </div>
                      </div>

                      {/* Action Button & Direct Shop Badge */}
                      <div className="mt-3 pt-2 border-t border-[#F1F5F9] space-y-2">
                        <Link
                          href={`/listing/${item.slug || item.id}`}
                          className="w-full flex items-center justify-center rounded-xl bg-[#237BFF] py-2 text-xs font-bold text-white shadow-sm hover:bg-[#16834A] transition"
                        >
                          View Details
                        </Link>
                        <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                          <Truck className="h-3.5 w-3.5" />
                          <span>Direct Saddar Shop</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

          </main>

        </div>
      </div>
    </div>
  );
}

export default function BrowsePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center text-xs font-bold text-[#64748B]">
          Loading marketplace...
        </div>
      }
    >
      <BrowseContent />
    </Suspense>
  );
}