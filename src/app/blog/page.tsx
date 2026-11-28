"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  Search,
  Tag,
  Store,
  X,
  CheckCircle2,
} from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  content: string[];
}

const blogPosts: BlogPost[] = [
  {
    id: "star-city-mobile-guide",
    title: "Star City Mall Saddar: Wholesale Mobile & Accessories Buying Guide",
    excerpt:
      "PTA approved smartphones, original chargers, aur wholesale mobile parts kharidne se pehle kin baaton ka khayal rakhein.",
    category: "Market Guides",
    date: "25 Nov 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
    content: [
      "Star City Mall Saddar Karachi ka sab se bada mobile aur accessories hub hai jahan rozana hazaron retailers aur customers aate hain.",
      "Kharidari karte waqt hamesha shop ka number aur plaza floor verify karein, aur IMEI number ko PTA DIRBS system par zaroor check karein.",
      "Saddar Mall Karachi par ab aap ghar baithe verified shopkeepers ke live rates dekh sakte hain aur direct WhatsApp par rabta karke deal lock kar sakte hain.",
    ],
  },
  {
    id: "zainab-market-export-garments",
    title: "Zainab Market Export Garments & Winter Jackets Wholesale Rates",
    excerpt:
      "Export leftover jackets, hoodies, aur branded menswear wholesale rate par kaise aur kis waqt kharidein.",
    category: "Fashion & Wholesale",
    date: "20 Nov 2026",
    readTime: "3 min read",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    content: [
      "Zainab Market aur Cooperative Market Karachi mein export quality garments aur leather jackets ke liye mashhoor hain.",
      "Subah 12 baje se shaam 6 baje tak wholesale dealers naya stock open karte hain jahan bulk aur single piece dono dastiyab hote hain.",
      "Hamare platform par Fashion & Clothing category mein ja kar aap verified dukandaron ke latest arrivals check kar sakte hain.",
    ],
  },
  {
    id: "grow-saddar-shop-online",
    title: "Apni Saddar Ki Dukaan Ko Online Kaise Badhayein (45 Free Weekly Ads Guide)",
    excerpt:
      "Bina kisi monthly rent ke apni shop ka digital storefront banayein aur poore Karachi se direct orders hasil karein.",
    category: "Seller Tips",
    date: "15 Nov 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    content: [
      "Har dukandar ko Saddar Mall Karachi par register karte hi 45 Free Weekly Ads aur 50 Boost Credits milte hain.",
      "Apne products ki saaf roshni mein li gayi tasveerein aur mukammal price likhne se customers ka bharosa badhta hai aur views 3x tez hote hain.",
      "Hot aur Super-Hot Ads ka istemal karke aap apni shop ke best deals ko homepage ke top par pin kar sakte hain.",
    ],
  },
  {
    id: "regal-it-gaming-market",
    title: "Regal Trade Square: Gaming PCs, Laptops & IT Hardware Guide",
    excerpt:
      "Used aur box-packed commercial laptops, graphics cards, aur office IT setup ke liye behtareen plaza tips.",
    category: "Electronics & IT",
    date: "10 Nov 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&q=80",
    content: [
      "Regal Chowk aur Regal Trade Square IT hardware aur laptops ki kharidari ke liye Karachi ka markazi bazaar hai.",
      "Laptop kharidte waqt battery health, charger originality, aur kam az kam 7 din ki checking warranty zaroor hasil karein.",
      "Saddar Mall par listed IT shops ki ratings aur views dekh kar aap behtareen dealer ka intekhab kar sakte hain.",
    ],
  },
];

const categories = [
  "All",
  "Market Guides",
  "Fashion & Wholesale",
  "Seller Tips",
  "Electronics & IT",
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCat =
      selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10 px-4 sm:px-6 lg:px-8 text-[#0F172A]">
      <div className="mx-auto max-w-[1440px] space-y-8">
        
        {/* Top Hero Header */}
        <div className="rounded-3xl bg-gradient-to-r from-[#071324] via-[#0B1F3A] to-[#112D55] p-8 sm:p-12 text-white shadow-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#237BFF]/20 border border-[#237BFF]/40 px-3 py-1 text-xs font-black text-[#60A5FA]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Saddar Market Guides & News</span>
            </span>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              Saddar Mall <span className="text-[#237BFF]">Karachi</span> Blog & Wholesale Guides
            </h1>
            <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
              Karachi ke mashhoor plazas ke wholesale rates, kharidari ki tips, aur dukandaron ke liye business growth guides.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-80 relative">
            <Search className="h-4 w-4 text-[#94A3B8] absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles & guides..."
              className="w-full rounded-xl bg-white pl-10 pr-4 py-2.5 text-xs text-[#0F172A] placeholder-[#94A3B8] outline-none shadow-md"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                selectedCategory === cat
                  ? "bg-[#237BFF] text-white shadow-sm"
                  : "bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#237BFF]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {filteredPosts.length === 0 ? (
          <div className="rounded-3xl bg-white border border-[#E2E8F0] p-12 text-center space-y-2">
            <p className="text-sm font-black text-[#0F172A]">Koi article nahi mila</p>
            <p className="text-xs text-[#64748B]">Search keyword ya category tabdeel karke dekhein.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="group rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden shadow-sm hover:shadow-md hover:border-[#237BFF] transition flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 w-full bg-gray-100 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-lg bg-[#071324]/85 backdrop-blur-sm px-2.5 py-1 text-[10px] font-bold text-white">
                      <Tag className="h-3 w-3 text-[#237BFF]" />
                      {post.category}
                    </span>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center gap-3 text-[11px] text-[#94A3B8] font-semibold">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {post.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>

                    <h2 className="text-sm font-black text-[#0F172A] group-hover:text-[#237BFF] transition leading-snug line-clamp-2">
                      {post.title}
                    </h2>

                    <p className="text-xs text-[#64748B] leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2">
                  <button
                    onClick={() => setActivePost(post)}
                    className="inline-flex items-center gap-1.5 text-xs font-black text-[#237BFF] hover:underline"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom Seller CTA */}
        <div className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#237BFF]/10 text-[#237BFF] shrink-0">
              <Store className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-black text-[#0F172A]">
                Saddar Mein Aapki Dukaan Hai?
              </h3>
              <p className="text-xs text-[#64748B]">
                Apni shop register karein aur 45 Free Weekly Ads ke sath online customers hasil karein.
              </p>
            </div>
          </div>

          <Link
            href="/open-shop"
            className="inline-flex items-center gap-2 rounded-xl bg-[#237BFF] px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-[#16834A] transition shrink-0"
          >
            <span>Open Free Shop</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl space-y-5 relative">
            <button
              onClick={() => setActivePost(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={activePost.image}
              alt={activePost.title}
              className="h-56 w-full object-cover rounded-2xl"
            />

            <div className="space-y-2">
              <span className="inline-block rounded-lg bg-[#237BFF]/10 px-3 py-1 text-xs font-bold text-[#237BFF]">
                {activePost.category}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] leading-snug">
                {activePost.title}
              </h2>
              <p className="text-xs text-[#94A3B8] font-semibold">
                {activePost.date} • {activePost.readTime}
              </p>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[#475569] leading-relaxed border-t pt-4">
              {activePost.content.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            <div className="pt-4 border-t flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                <CheckCircle2 className="h-4 w-4" />
                <span>Verified Saddar Mall Guide</span>
              </div>
              <Link
                href="/browse"
                onClick={() => setActivePost(null)}
                className="rounded-xl bg-[#237BFF] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#16834A] transition"
              >
                Explore Products →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}