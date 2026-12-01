"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SellerAICopilot from "@/components/SellerAICopilot";
import {
  Home,
  Store,
  FileText,
  ClipboardList,
  Package,
  Coins,
  Flame,
  Mail,
  Star,
  BarChart3,
  Settings,
  Megaphone,
  Eye,
  Plus,
  ShoppingCart,
  TrendingUp,
  ShieldCheck,
  Headphones,
  CheckCircle2,
  Calendar,
  Pencil,
  ChevronRight,
  Menu,
  X,
  PackageOpen,
  ArrowUpRight,
  Sparkles,
  Zap,
  Crown,
  Check,
  Loader2,
} from "lucide-react";

export default function SellerDashboardPage() {
  const router = useRouter();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [loading, setLoading] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);

  // Live Database States
  const [hasShop, setHasShop] = useState(false);
  const [shopDetails, setShopDetails] = useState<any>(null);
  const [stats, setStats] = useState({
    totalListings: 0,
    maxListings: 45,
    remainingListings: 45,
    totalViews: 0,
    totalOrders: 0,
    totalSales: 0,
    credits: 0,
    hotAdsUsed: 0,
    superHotAdsUsed: 0,
    maxQuota: 50,
  });
  const [listings, setListings] = useState<any[]>([]);

  const [currentDateTime, setCurrentDateTime] = useState({
    date: "",
    time: "",
  });

  const fetchDashboardData = () => {
    setLoading(true);
    fetch("/api/dashboard/stats")
      .then((res) => res.json())
      .then((data) => {
        if (!data.error) {
          setHasShop(data.hasShop);
          setShopDetails(data.shop);
          if (data.stats) {
            setStats({
              ...data.stats,
              hotAdsUsed: data.stats.hotAdsUsed || 0,
              superHotAdsUsed: data.stats.superHotAdsUsed || 0,
            });
          }
          if (data.listings) setListings(data.listings);
        }
      })
      .catch((err) => console.error("Error fetching live seller data:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" };
      const dateStr = now.toLocaleDateString("en-GB", options);
      const timeStr = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
      setCurrentDateTime({ date: dateStr, time: timeStr });
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);

    fetchDashboardData();

    return () => clearInterval(interval);
  }, []);

  const navMenuItems = [
    { name: "Dashboard", icon: Home, count: null },
    { name: "My Shop", icon: Store, count: null },
    { name: "Listings", icon: FileText, count: stats.totalListings > 0 ? stats.totalListings : null },
    { name: "Orders", icon: ClipboardList, count: stats.totalOrders > 0 ? stats.totalOrders : null },
    { name: "Products", icon: Package, count: null },
    { name: "Earnings", icon: Coins, count: null },
    { name: "Credits & Quota", icon: Flame, badge: "Hot" },
    { name: "Messages", icon: Mail, count: null },
    { name: "Reviews", icon: Star, count: null },
    { name: "Analytics", icon: BarChart3, count: null },
    { name: "Settings", icon: Settings, count: null },
  ];

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex text-[#0F172A] font-sans antialiased">
      
      {/* 1. LEFT SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0A1629] text-white flex flex-col justify-between p-4 transition-transform duration-300 lg:static lg:translate-x-0 shrink-0 ${
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between lg:hidden border-b border-white/10 pb-3">
            <span className="text-sm font-bold tracking-wider">SELLER MENU</span>
            <button
              onClick={() => setMobileSidebarOpen(false)}
              className="p-1 rounded-lg text-white/70 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="space-y-1">
            {navMenuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveTab(item.name);
                    setMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? "bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/25"
                      : "text-[#94A3B8] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`h-4 w-4 ${isActive ? "text-white" : "text-[#64748B]"}`} />
                    <span>{item.name}</span>
                  </div>

                  {item.count !== null && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2563EB] text-[10px] font-black text-white">
                      {item.count}
                    </span>
                  )}

                  {item.badge && (
                    <span className="rounded bg-rose-500/20 text-rose-400 border border-rose-500/30 px-2 py-0.5 text-[9px] font-black uppercase">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Promo Box */}
        <div className="pt-4">
          <div className="rounded-2xl bg-[#0F223D] border border-white/10 p-4 space-y-3 text-center shadow-lg">
            <div className="flex items-center justify-center gap-2 text-white">
              <Megaphone className="h-4 w-4 text-[#2563EB]" />
              <h5 className="text-xs font-black">Free Shop + 45 Free Weekly Ads</h5>
            </div>
            <p className="text-[10px] text-[#94A3B8] leading-relaxed">
              Apni shop banayein aur 45 Free Weekly Ads ka faida uthayein!
            </p>
            <Link
              href="/open-shop"
              className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-[#10B981] py-2 text-[11px] font-black text-white hover:bg-[#059669] transition shadow-md shadow-[#10B981]/20 active:scale-95"
            >
              <span>Create Your Shop</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </aside>

      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* 2. MAIN VIEW AREA */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-y-auto space-y-6">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] shadow-sm"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
                {activeTab === "Dashboard" ? "Seller Dashboard" : activeTab}
              </h1>
              <p className="text-xs text-[#64748B] font-medium mt-0.5">
                Saddar Mall Karachi Seller Suite & Inventory Control
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 py-2 text-xs font-bold text-[#475569] self-start sm:self-auto">
            <Calendar className="h-4 w-4 text-[#2563EB]" />
            <span>Today: {currentDateTime.date || "Loading..."}</span>
            <span className="text-[#94A3B8]">({currentDateTime.time})</span>
          </div>
        </div>

        {/* ========================================================= */}
        {/* TAB 1: MAIN DASHBOARD VIEW                                */}
        {/* ========================================================= */}
        {activeTab === "Dashboard" && (
          <div className="space-y-6">
            
            {/* 4 KPI CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/20 shrink-0">
                    <Store className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-[#64748B]">Total Listings</p>
                    <h3 className="text-lg font-black text-[#0F172A] truncate">
                      {stats.totalListings} <span className="text-xs text-[#94A3B8] font-normal">/ {stats.maxListings}</span>
                    </h3>
                  </div>
                </div>
                <div className="mt-3 space-y-1.5">
                  <div className="w-full bg-[#F1F5F9] rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-[#2563EB] h-1.5 rounded-full transition-all"
                      style={{ width: `${Math.min(100, (stats.totalListings / (stats.maxListings || 1)) * 100)}%` }}
                    />
                  </div>
                  <p className="text-[10px] font-bold text-[#94A3B8]">{stats.remainingListings} remaining</p>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#10B981] text-white shadow-md shadow-[#10B981]/20 shrink-0">
                    <Eye className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#64748B]">Total Views</p>
                    <h3 className="text-lg font-black text-[#0F172A]">{stats.totalViews.toLocaleString()}</h3>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-bold text-[#10B981] pt-3">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  <span>Real-time visitor views</span>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#8B5CF6] text-white shadow-md shadow-[#8B5CF6]/20 shrink-0">
                    <ShoppingCart className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#64748B]">Total Orders</p>
                    <h3 className="text-lg font-black text-[#0F172A]">{stats.totalOrders}</h3>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-bold text-[#64748B] pt-3">
                  <span>Customer checkouts</span>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F59E0B] text-white shadow-md shadow-[#F59E0B]/20 shrink-0">
                    <Coins className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#64748B]">Total Sales</p>
                    <h3 className="text-lg font-black text-[#0F172A]">Rs. {stats.totalSales.toLocaleString()}</h3>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-bold text-[#10B981] pt-3">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  <span>Net completed sales</span>
                </div>
              </div>

            </div>

            {/* 2-COLUMNS BALANCED GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* LEFT 8 COLUMNS */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* CREDITS & HOT/SUPER-HOT QUOTA CARD */}
                <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                        <Flame className="h-5 w-5 fill-rose-500 text-rose-500" />
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-[#0F172A]">Credits & Boost Quota</h3>
                        <p className="text-[11px] text-[#64748B]">Hot & Super-Hot Ads for maximum visibility</p>
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveTab("Credits & Quota")}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] hover:underline"
                    >
                      <span>Upgrade Plan</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* 3 Sub-Blocks */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] p-3.5 flex flex-col justify-between space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#64748B]">Available Credits</span>
                        <Coins className="h-4 w-4 text-amber-500" />
                      </div>
                      <div>
                        <h4 className="text-2xl font-black text-[#0F172A]">{stats.credits}</h4>
                        <p className="text-[10px] text-[#64748B]">Active wallet balance</p>
                      </div>
                      <button
                        onClick={() => setActiveTab("Credits & Quota")}
                        className="w-full text-center rounded-lg bg-[#2563EB] py-1.5 text-xs font-bold text-white hover:bg-[#1D4ED8] transition shadow-sm"
                      >
                        Buy Credits
                      </button>
                    </div>

                    <div className="rounded-xl border border-rose-100 bg-rose-50/30 p-3.5 flex flex-col justify-between space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-rose-700">Hot Ads (5x Reach)</span>
                        <span className="h-2 w-2 rounded-full bg-rose-500" />
                      </div>
                      <div>
                        <h4 className="text-2xl font-black text-rose-900">{stats.hotAdsUsed}</h4>
                        <p className="text-[10px] text-rose-600">Currently active Hot listings</p>
                      </div>
                      <span className="inline-block text-center rounded-lg bg-rose-100 text-rose-700 py-1 text-[10px] font-bold">
                        10 Credits / Ad
                      </span>
                    </div>

                    <div className="rounded-xl border border-purple-100 bg-purple-50/30 p-3.5 flex flex-col justify-between space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-purple-700">Super Hot (15x Top)</span>
                        <Zap className="h-4 w-4 text-purple-600 fill-purple-600" />
                      </div>
                      <div>
                        <h4 className="text-2xl font-black text-purple-900">{stats.superHotAdsUsed}</h4>
                        <p className="text-[10px] text-purple-600">Top carousel pinned ads</p>
                      </div>
                      <span className="inline-block text-center rounded-lg bg-purple-100 text-purple-700 py-1 text-[10px] font-bold">
                        25 Credits / Ad
                      </span>
                    </div>

                  </div>
                </div>

                {/* RECENT LISTINGS TABLE */}
                <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
                        <Package className="h-4 w-4" />
                      </div>
                      <h3 className="text-sm font-black text-[#0F172A]">Recent Listings</h3>
                    </div>

                    <button
                      onClick={() => setActiveTab("Listings")}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] hover:underline"
                    >
                      <span>View All ({stats.totalListings})</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {listings.length === 0 ? (
                    <div className="text-center py-10 space-y-3 bg-[#FAFBFD] rounded-xl border border-dashed border-[#E2E8F0]">
                      <PackageOpen className="h-8 w-8 text-[#94A3B8] mx-auto" />
                      <p className="text-xs font-bold text-[#0F172A]">Abhi koi ad post nahi hua</p>
                      <p className="text-[11px] text-[#64748B]">
                        Jab aap product post karenge, to views aur orders yahan live show honge.
                      </p>
                      <Link
                        href="/dashboard/post-ad"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8] transition"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Naya Ad Lagayein</span>
                      </Link>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs min-w-[500px]">
                        <thead>
                          <tr className="border-b border-[#F1F5F9] text-[#64748B] font-bold">
                            <th className="pb-3 w-1/2">Product</th>
                            <th className="pb-3">Price</th>
                            <th className="pb-3">Status</th>
                            <th className="pb-3">Views</th>
                            <th className="pb-3 text-center">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F1F5F9]">
                          {listings.map((item) => (
                            <tr key={item.id} className="hover:bg-[#F8FAFC] transition">
                              <td className="py-3 pr-3">
                                <div className="flex items-center gap-3">
                                  <img
                                    src={item.image}
                                    alt={item.title}
                                    className="h-10 w-10 rounded-xl object-cover bg-gray-100 border border-[#E2E8F0] shrink-0"
                                  />
                                  <div className="min-w-0">
                                    <p className="font-black text-[#0F172A] leading-tight truncate">{item.title}</p>
                                    <p className="text-[11px] text-[#94A3B8] leading-tight mt-0.5">{item.category}</p>
                                  </div>
                                </div>
                              </td>

                              <td className="py-3 font-black text-[#0F172A] whitespace-nowrap">
                                Rs. {item.price.toLocaleString()}
                              </td>

                              <td className="py-3 whitespace-nowrap">
                                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-600 px-2.5 py-0.5 text-[10px] font-black border border-emerald-200">
                                  ✓ {item.status}
                                </span>
                              </td>

                              <td className="py-3 font-bold text-[#64748B] whitespace-nowrap">
                                {item.views}
                              </td>

                              <td className="py-3 whitespace-nowrap text-center">
                                <div className="flex items-center justify-center gap-1.5">
                                  <Link
                                    href={`/listing/${item.id}`}
                                    className="p-1.5 rounded-lg text-[#64748B] hover:text-[#2563EB] hover:bg-[#F1F6FD] transition"
                                  >
                                    <Eye className="h-4 w-4" />
                                  </Link>
                                  <Link
                                    href={`/dashboard/post-ad?edit=${item.id}`}
                                    className="p-1.5 rounded-lg text-[#64748B] hover:text-[#2563EB] hover:bg-[#F1F6FD] transition"
                                  >
                                    <Pencil className="h-4 w-4" />
                                  </Link>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

              </div>

              {/* RIGHT 4 COLUMNS */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* SHOP PROFILE CARD */}
                <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 shadow-sm space-y-4">
                  {hasShop && shopDetails ? (
                    <>
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F172A] border-2 border-amber-400 text-amber-400 font-serif font-black text-xl shadow-md shrink-0 uppercase">
                          {shopDetails.name.substring(0, 2)}
                        </div>

                        <div className="space-y-0.5 min-w-0">
                          <div className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-600">
                            <CheckCircle2 className="h-3 w-3" />
                            <span>Verified Shop</span>
                          </div>
                          <h3 className="text-base font-black text-[#0F172A] truncate">{shopDetails.name}</h3>
                          <p className="text-xs text-[#64748B] font-semibold">Shop No: {shopDetails.shopNo}</p>
                          <p className="text-[11px] text-[#94A3B8] truncate">📍 {shopDetails.plazaName}</p>
                        </div>
                      </div>

                      <p className="text-xs text-[#64748B] leading-relaxed line-clamp-3">
                        {shopDetails.description}
                      </p>

                      <button
                        onClick={() => setActiveTab("Settings")}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] py-2.5 text-xs font-bold text-white hover:bg-[#1D4ED8] transition shadow-md shadow-[#2563EB]/20 active:scale-95"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit Shop Details</span>
                      </button>
                    </>
                  ) : (
                    <div className="py-4 text-center space-y-3">
                      <Store className="h-10 w-10 text-[#2563EB] mx-auto" />
                      <h4 className="text-sm font-black text-[#0F172A]">Shop Abhi Setup Nahi Hui</h4>
                      <p className="text-xs text-[#64748B]">
                        Apni dukan register karein taake 45 Free Weekly Ads aur custom shop page mil sake.
                      </p>
                      <Link
                        href="/open-shop"
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#10B981] py-2.5 text-xs font-bold text-white hover:bg-[#059669] transition shadow-sm"
                      >
                        <span>Open Free Shop</span>
                        <ChevronRight className="h-4 w-4" />
                      </Link>
                    </div>
                  )}
                </div>

                {/* QUICK ACTIONS */}
                <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 shadow-sm space-y-3">
                  <div className="flex items-center gap-2 pb-1 border-b border-[#F1F5F9]">
                    <Sparkles className="h-4 w-4 text-[#2563EB]" />
                    <h4 className="text-xs font-black text-[#0F172A] uppercase tracking-wider">Quick Actions</h4>
                  </div>

                  <div className="space-y-2">
                    {[
                      {
                        title: "Add New Listing",
                        desc: "Naya product add karein",
                        icon: Plus,
                        onClick: () => router.push("/dashboard/post-ad"),
                      },
                      {
                        title: "Manage Products",
                        desc: "Apne products manage karein",
                        icon: Package,
                        onClick: () => setActiveTab("Listings"),
                      },
                      {
                        title: "Manage Shop",
                        desc: "Shop details update karein",
                        icon: Store,
                        onClick: () => setActiveTab("Settings"),
                      },
                      {
                        title: "View Orders",
                        desc: "Customer orders check karein",
                        icon: ShoppingCart,
                        onClick: () => setActiveTab("Orders"),
                      },
                      {
                        title: "Shop Monetization",
                        desc: "Upgrade to VIP & Boost Packs",
                        icon: Crown,
                        onClick: () => setActiveTab("Credits & Quota"),
                      },
                    ].map((action) => {
                      const Icon = action.icon;
                      return (
                        <button
                          key={action.title}
                          onClick={action.onClick}
                          className="w-full group flex items-center justify-between p-2.5 rounded-xl border border-[#F1F5F9] hover:border-[#2563EB] hover:bg-[#F8FAFC] transition shadow-sm text-left"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-sm shrink-0 group-hover:scale-105 transition">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-xs font-black text-[#0F172A] group-hover:text-[#2563EB] transition leading-tight">
                                {action.title}
                              </p>
                              <p className="text-[10px] text-[#94A3B8] leading-tight mt-0.5">{action.desc}</p>
                            </div>
                          </div>
                          <ChevronRight className="h-4 w-4 text-[#94A3B8] group-hover:text-[#2563EB] transition" />
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: CREDITS, QUOTA & MONETIZATION PACKAGES             */}
        {/* ========================================================= */}
        {activeTab === "Credits & Quota" && (
          <div className="space-y-6">
            
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-sm space-y-4">
              <div>
                <h2 className="text-lg font-black text-[#0F172A]">Saddar Mall Boost Credits & Monetization</h2>
                <p className="text-xs text-[#64748B]">Apni listings ko top search rank aur carousel spotlight dein</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl border bg-[#F8FAFC] space-y-1">
                  <span className="text-xs font-bold text-[#64748B]">Available Credits</span>
                  <h3 className="text-2xl font-black text-[#2563EB]">{stats.credits} Credits</h3>
                  <p className="text-[11px] text-[#94A3B8]">1 Credit ≈ PKR 10 Boost Value</p>
                </div>

                <div className="p-4 rounded-xl border border-rose-100 bg-rose-50/40 space-y-1">
                  <span className="text-xs font-bold text-rose-800">Active Hot Ads</span>
                  <h3 className="text-2xl font-black text-rose-900">{stats.hotAdsUsed} Active</h3>
                  <p className="text-[11px] text-rose-600">Featured in search results with red badge</p>
                </div>

                <div className="p-4 rounded-xl border border-purple-100 bg-purple-50/40 space-y-1">
                  <span className="text-xs font-bold text-purple-800">Active Super-Hot Ads</span>
                  <h3 className="text-2xl font-black text-purple-900">{stats.superHotAdsUsed} Active</h3>
                  <p className="text-[11px] text-purple-600">Pinned on top of home page & category headers</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-sm flex flex-col justify-between space-y-6 hover:border-[#2563EB] transition">
                <div className="space-y-4">
                  <div className="inline-block p-2 rounded-xl bg-blue-50 text-[#2563EB]">
                    <Zap className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-[#0F172A]">Starter Boost Pack</h3>
                    <p className="text-xs text-[#64748B]">Single shop fast ranking</p>
                  </div>
                  <div className="pt-2">
                    <span className="text-3xl font-black text-[#0F172A]">Rs. 999</span>
                    <span className="text-xs text-[#94A3B8]"> / 100 Credits</span>
                  </div>

                  <ul className="space-y-2.5 text-xs text-[#475569] pt-2">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>10 Hot Classified Ads</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>4 Super Hot Pin Spots</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>Direct WhatsApp chat button</span>
                    </li>
                  </ul>
                </div>

                <button
                  onClick={() => router.push("/pricing")}
                  className="w-full py-2.5 rounded-xl bg-[#2563EB] text-white text-xs font-bold hover:bg-[#1D4ED8] transition shadow-md"
                >
                  Activate Starter Pack
                </button>
              </div>

              <div className="rounded-2xl bg-gradient-to-b from-[#0F223D] to-[#0A1629] text-white p-6 shadow-xl flex flex-col justify-between space-y-6 relative border-2 border-amber-400">
                <span className="absolute -top-3 right-6 rounded-full bg-amber-400 text-[#0F172A] px-3 py-0.5 text-[10px] font-black uppercase tracking-wider">
                  Most Popular
                </span>

                <div className="space-y-4">
                  <div className="inline-block p-2 rounded-xl bg-amber-400/20 text-amber-400">
                    <Crown className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-white">Pro Saddar Trader</h3>
                    <p className="text-xs text-[#94A3B8]">Full store monetization</p>
                  </div>
                  <div className="pt-2">
                    <span className="text-3xl font-black text-white">Rs. 2,499</span>
                    <span className="text-xs text-[#94A3B8]"> / 45 Weekly Ads</span>
                  </div>

                  <ul className="space-y-2.5 text-xs text-[#CBD5E1] pt-2">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-amber-400 shrink-0" />
                      <span>30 Hot Classified Ads</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-amber-400 shrink-0" />
                      <span>12 Super Hot Carousel Pinned Ads</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-amber-400 shrink-0" />
                      <span>Verified Shop Badge on Plaza Page</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-amber-400 shrink-0" />
                      <span>Priority support on WhatsApp</span>
                    </li>
                  </ul>
                </div>

                <button
                  onClick={() => router.push("/pricing")}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-[#0F172A] text-xs font-black hover:brightness-110 transition shadow-lg"
                >
                  Activate Pro Trader
                </button>
              </div>

              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-sm flex flex-col justify-between space-y-6 hover:border-[#2563EB] transition">
                <div className="space-y-4">
                  <div className="inline-block p-2 rounded-xl bg-purple-50 text-purple-600">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-[#0F172A]">Wholesale Enterprise</h3>
                    <p className="text-xs text-[#64748B]">Multi-category domination</p>
                  </div>
                  <div className="pt-2">
                    <span className="text-3xl font-black text-[#0F172A]">Rs. 5,999</span>
                    <span className="text-xs text-[#94A3B8]"> / 800 Credits</span>
                  </div>

                  <ul className="space-y-2.5 text-xs text-[#475569] pt-2">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>45 Free Weekly Classified Ads (Auto-Resets Weekly)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>Permanent Homepage Hero Banner rotation</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>Dedicated Plaza listing profile</span>
                    </li>
                  </ul>
                </div>

                <button
                  onClick={() => router.push("/pricing")}
                  className="w-full py-2.5 rounded-xl bg-[#0F172A] text-white text-xs font-bold hover:bg-[#1E293B] transition shadow-md"
                >
                  Activate Enterprise
                </button>
              </div>
            </div>

          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: LISTINGS & PRODUCTS                                */}
        {/* ========================================================= */}
        {(activeTab === "Listings" || activeTab === "Products") && (
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-4">
              <div>
                <h2 className="text-lg font-black text-[#0F172A]">All Shop Listings</h2>
                <p className="text-xs text-[#64748B]">Direct database products</p>
              </div>
              <Link
                href="/dashboard/post-ad"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
              >
                <Plus className="h-4 w-4" />
                <span>Naya Ad Lagayein</span>
              </Link>
            </div>

            {listings.length === 0 ? (
              <div className="text-center py-12 space-y-2 bg-[#FAFBFD] rounded-xl border border-dashed border-[#E2E8F0]">
                <PackageOpen className="h-10 w-10 text-[#94A3B8] mx-auto" />
                <p className="text-sm font-bold text-[#0F172A]">Abhi koi listing nahi hai</p>
                <p className="text-xs text-[#64748B]">Naya ad post karein taake marketplace par live ho sake.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[500px]">
                  <thead>
                    <tr className="border-b text-[#64748B] font-bold">
                      <th className="pb-3">Title</th>
                      <th className="pb-3">Price</th>
                      <th className="pb-3">Views</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {listings.map((item) => (
                      <tr key={item.id} className="hover:bg-[#F8FAFC]">
                        <td className="py-3 font-bold text-[#0F172A]">{item.title}</td>
                        <td className="py-3 font-black">Rs. {item.price.toLocaleString()}</td>
                        <td className="py-3 text-[#64748B]">{item.views}</td>
                        <td className="py-3">
                          <span className="rounded-full bg-emerald-50 text-emerald-600 px-2 py-0.5 text-[10px] font-black border border-emerald-200">
                            {item.status}
                          </span>
                        </td>
                        <td className="py-3 text-center">
                          <Link href={`/listing/${item.id}`} className="p-1.5 text-[#2563EB] hover:underline font-bold">
                            View Ad
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: MY SHOP STOREFRONT VIEW                            */}
        {/* ========================================================= */}
        {activeTab === "My Shop" && (
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b pb-4">
              <div>
                <h2 className="text-lg font-black text-[#0F172A]">My Online Shop</h2>
                <p className="text-xs text-[#64748B]">Aapki dukaan ka public storefront</p>
              </div>
              {hasShop && shopDetails && (
                <Link
                  href={`/shop/${shopDetails.slug || shopDetails.id}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8] transition"
                >
                  <Eye className="h-4 w-4" />
                  <span>Public Storefront Dekhein</span>
                </Link>
              )}
            </div>

            {hasShop && shopDetails ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1 rounded-2xl bg-[#FAFBFD] border p-5 text-center space-y-3">
                  <div className="h-20 w-20 rounded-2xl bg-[#0F172A] border-4 border-amber-400 text-amber-400 font-serif font-black text-2xl flex items-center justify-center mx-auto shadow-md uppercase">
                    {shopDetails.name.substring(0, 2)}
                  </div>
                  <div>
                    <h3 className="font-black text-base">{shopDetails.name}</h3>
                    <p className="text-xs text-[#64748B]">Shop #{shopDetails.shopNo}</p>
                    <p className="text-[11px] text-[#94A3B8]">📍 {shopDetails.plazaName}</p>
                  </div>
                </div>

                <div className="md:col-span-2 space-y-4">
                  <div className="rounded-xl border p-4 space-y-1">
                    <p className="text-xs font-bold text-[#64748B]">Shop Description</p>
                    <p className="text-xs text-[#0F172A] font-medium leading-relaxed">
                      {shopDetails.description}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl border p-4 bg-[#F8FAFC]">
                      <p className="text-xs text-[#64748B]">Active Products</p>
                      <h4 className="text-xl font-black text-[#0F172A] mt-1">{stats.totalListings}</h4>
                    </div>
                    <div className="rounded-xl border p-4 bg-[#F8FAFC]">
                      <p className="text-xs text-[#64748B]">Free Ads Quota</p>
                      <h4 className="text-xl font-black text-[#2563EB] mt-1">{stats.maxListings} Ads</h4>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 space-y-3">
                <Store className="h-12 w-12 text-[#2563EB] mx-auto" />
                <h3 className="text-base font-black">Shop Abhi Register Nahi Hai</h3>
                <Link
                  href="/open-shop"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-5 py-2.5 text-xs font-bold text-white"
                >
                  Open Free Shop
                </Link>
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 5: ORDERS, EARNINGS, MESSAGES, REVIEWS & ANALYTICS    */}
        {/* ========================================================= */}
        {(activeTab === "Orders" ||
          activeTab === "Earnings" ||
          activeTab === "Messages" ||
          activeTab === "Reviews" ||
          activeTab === "Analytics") && (
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-8 text-center space-y-3 shadow-sm">
            <BarChart3 className="h-10 w-10 text-[#2563EB] mx-auto" />
            <h3 className="text-base font-black">{activeTab} Overview</h3>
            <p className="text-xs text-[#64748B] max-w-md mx-auto">
              Jab customers aapke products par order place karenge ya WhatsApp/messages ke zariye rabta karenge, unka live data yahan update hoga.
            </p>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 6: SETTINGS (LIVE DATABASE SAVE)                      */}
        {/* ========================================================= */}
        {activeTab === "Settings" && (
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-sm space-y-6">
            <div>
              <h2 className="text-lg font-black text-[#0F172A]">Shop Settings & Profile</h2>
              <p className="text-xs text-[#64748B]">Apni dukaan ki maloomat update karein (Live Database Sync)</p>
            </div>

            {hasShop && shopDetails ? (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setSavingSettings(true);
                  const formData = new FormData(e.currentTarget);
                  const payload = {
                    name: formData.get("name"),
                    shopNo: formData.get("shopNo"),
                    description: formData.get("description"),
                  };

                  try {
                    const res = await fetch("/api/shops", {
                      method: "PATCH",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify(payload),
                    });
                    const data = await res.json();
                    if (data.success) {
                      fetchDashboardData();
                      setActiveTab("Dashboard");
                    } else {
                      alert(data.error || "Update failed");
                    }
                  } catch {
                    alert("Network error while saving shop details.");
                  } finally {
                    setSavingSettings(false);
                  }
                }}
                className="space-y-4 max-w-xl"
              >
                <div>
                  <label className="block text-xs font-bold text-[#64748B] mb-1">Shop Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    defaultValue={shopDetails?.name || ""}
                    className="w-full rounded-xl border border-[#CBD5E1] p-2.5 text-xs outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#64748B] mb-1">Shop Number</label>
                  <input
                    type="text"
                    name="shopNo"
                    defaultValue={shopDetails?.shopNo || ""}
                    className="w-full rounded-xl border border-[#CBD5E1] p-2.5 text-xs outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#64748B] mb-1">Description</label>
                  <textarea
                    rows={3}
                    name="description"
                    defaultValue={shopDetails?.description || ""}
                    className="w-full rounded-xl border border-[#CBD5E1] p-2.5 text-xs outline-none focus:border-[#2563EB]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={savingSettings}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-2.5 text-xs font-bold text-white shadow hover:bg-[#1D4ED8] transition disabled:opacity-60"
                >
                  {savingSettings && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>{savingSettings ? "Saving..." : "Save Live Changes"}</span>
                </button>
              </form>
            ) : (
              <div className="py-8 text-center space-y-3">
                <p className="text-xs text-[#64748B]">Settings edit karne ke liye pehle apni shop register karein.</p>
                <Link
                  href="/open-shop"
                  className="inline-block rounded-xl bg-[#2563EB] px-5 py-2.5 text-xs font-bold text-white"
                >
                  Open Free Shop
                </Link>
              </div>
            )}
          </div>
        )}

        {/* BOTTOM BENEFIT PILLS ROW */}
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 shadow-sm grid grid-cols-2 md:grid-cols-5 gap-4 text-xs font-bold text-[#0F172A]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] shrink-0">
              <Store className="h-5 w-5" />
            </div>
            <div>
              <p className="leading-tight">Free Shop</p>
              <p className="text-[10px] font-normal text-[#64748B]">Apni online shop banayein</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] shrink-0">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <p className="leading-tight">45 Free Weekly Ads</p>
              <p className="text-[10px] font-normal text-[#64748B]">Products list karein</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="leading-tight">Secure & Trusted</p>
              <p className="text-[10px] font-normal text-[#64748B]">Safe transactions</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] shrink-0">
              <Headphones className="h-5 w-5" />
            </div>
            <div>
              <p className="leading-tight">24/7 Support</p>
              <p className="text-[10px] font-normal text-[#64748B]">Hamesha aap ke saath</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 col-span-2 md:col-span-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] shrink-0">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="leading-tight">Grow Your Business</p>
              <p className="text-[10px] font-normal text-[#64748B]">Zyada sales, zyada kamai</p>
            </div>
          </div>
        </div>

      </main>

      <SellerAICopilot />
    </div>
  );
}