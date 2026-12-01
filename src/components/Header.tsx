"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShoppingBag,
  Menu,
  X,
  Search,
  Home,
  Store,
  LayoutGrid,
  Tag,
  UserCheck,
  Building2,
  FileText,
  Mail,
  Gift,
  Heart,
  Bell,
  User,
  ChevronDown,
  MapPin,
  Sparkles,
  LogOut,
  LayoutDashboard,
  ShieldAlert,
  ArrowRight,
  CheckCheck,
  Trash2,
} from "lucide-react";

interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role: string;
  shop?: { id: string; name: string; slug: string } | null;
}

interface AlertItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  link?: string;
}

const saddarCategories = [
  { name: "All Categories", slug: "all" },
  { name: "Mobile & Accessories", slug: "electronics" },
  { name: "Export Garments & Fashion", slug: "fashion" },
  { name: "Gaming PCs & Laptops", slug: "computers" },
  { name: "Watches & Opticals", slug: "watches" },
  { name: "Home & Electronics", slug: "home-furniture" },
  { name: "Crockery & Kitchen", slug: "crockery" },
];

const karachiAreas = ["Saddar", "Regal", "Zainab Market", "Star City", "Bohri Bazaar", "Clifton", "DHA"];

const runningPlaceholders = [
  "Search 'iPhone 15 Pro Max'...",
  "Search 'Star City Mall mobile shops'...",
  "Search 'Leather Jackets in Zainab Market'...",
  "Search 'Gaming Laptops in Regal Trade Square'...",
  "Search 'AirPods & Fast Chargers'...",
  "Search 'Crockery sets in Bohri Bazaar'...",
  "Search 'Original Watches in Hashoo Centre'...",
  "Search 'Gents Winter Suits & Fabrics'...",
];

export default function Header() {
  const router = useRouter();

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [currentCityArea, setCurrentCityArea] = useState("Saddar, Karachi");

  // Running Typewriter States
  const [currentPlaceholder, setCurrentPlaceholder] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Dropdown Toggles
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [areaDropdownOpen, setAreaDropdownOpen] = useState(false);
  const [loginDropdownOpen, setLoginDropdownOpen] = useState(false);
  const [alertsDropdownOpen, setAlertsDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // User, Real-Time Wishlist & Real-Time Alerts State
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [alerts, setAlerts] = useState<AlertItem[]>([]);

  const loginRef = useRef<HTMLDivElement>(null);
  const searchCatRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const alertsRef = useRef<HTMLDivElement>(null);

  // Typewriter effect logic
  useEffect(() => {
    const currentPhrase = runningPlaceholders[phraseIndex];
    let typingSpeed = isDeleting ? 30 : 65;

    if (!isDeleting && charIndex === currentPhrase.length) {
      typingSpeed = 1600;
      const pauseTimer = setTimeout(() => setIsDeleting(true), typingSpeed);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % runningPlaceholders.length);
      return;
    }

    const timer = setTimeout(() => {
      setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
      setCurrentPlaceholder(currentPhrase.substring(0, charIndex + (isDeleting ? -1 : 1)));
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex]);

  // Real-time Wishlist & Alerts Sync Function
  const syncLiveCounts = () => {
    const savedWishlist = localStorage.getItem("saddar_wishlist");
    if (savedWishlist) {
      try {
        const parsed = JSON.parse(savedWishlist);
        setWishlistCount(Array.isArray(parsed) ? parsed.length : 0);
      } catch {
        setWishlistCount(0);
      }
    } else {
      setWishlistCount(0);
    }

    const savedAlerts = localStorage.getItem("saddar_alerts");
    if (savedAlerts) {
      try {
        setAlerts(JSON.parse(savedAlerts));
      } catch {
        setAlerts([]);
      }
    } else {
      const initialAlert: AlertItem[] = [
        {
          id: "welcome-1",
          title: "Saddar Mall Weekly Offer!",
          message: "Apni free shop banayein aur har haftay 45 free ads hasil karein.",
          time: "Just now",
          read: false,
          link: "/open-shop",
        },
      ];
      localStorage.setItem("saddar_alerts", JSON.stringify(initialAlert));
      setAlerts(initialAlert);
    }
  };

  // Re-fetch logged-in user on initial load & every route change
  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data?.user) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      })
      .catch(() => setUser(null));
  });

  useEffect(() => {
    syncLiveCounts();

    window.addEventListener("saddar_wishlist_updated", syncLiveCounts);
    window.addEventListener("saddar_alerts_updated", syncLiveCounts);
    window.addEventListener("storage", syncLiveCounts);

    return () => {
      window.removeEventListener("saddar_wishlist_updated", syncLiveCounts);
      window.removeEventListener("saddar_alerts_updated", syncLiveCounts);
      window.removeEventListener("storage", syncLiveCounts);
    };
  }, []);

  // Close drop menus when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (loginRef.current && !loginRef.current.contains(e.target as Node)) {
        setLoginDropdownOpen(false);
      }
      if (searchCatRef.current && !searchCatRef.current.contains(e.target as Node)) {
        setCategoryDropdownOpen(false);
      }
      if (areaRef.current && !areaRef.current.contains(e.target as Node)) {
        setAreaDropdownOpen(false);
      }
      if (alertsRef.current && !alertsRef.current.contains(e.target as Node)) {
        setAlertsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMarkAllRead = () => {
    const updated = alerts.map((a) => ({ ...a, read: true }));
    setAlerts(updated);
    localStorage.setItem("saddar_alerts", JSON.stringify(updated));
  };

  const handleClearAlerts = () => {
    setAlerts([]);
    localStorage.setItem("saddar_alerts", JSON.stringify([]));
  };

  const unreadAlertsCount = alerts.filter((a) => !a.read).length;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();
    const cat = selectedCategory !== "All Categories" ? selectedCategory.toLowerCase() : "";

    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (cat) params.set("category", cat);

    router.push(`/browse?${params.toString()}`);
    setMobileMenuOpen(false);
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setLoginDropdownOpen(false);
    setMobileMenuOpen(false);
    router.push("/login");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#071324] text-white shadow-xl">
      
      {/* 1. TOP ANNOUNCEMENT MICRO-BAR */}
      <div className="border-b border-white/[0.08] bg-[#040C18] px-4 py-1.5 text-[11px] text-[#94A3B8]">
        <div className="mx-auto max-w-[1440px] flex items-center justify-between">
          
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded bg-[#FFD84D] px-2 py-0.5 text-[10px] font-black text-[#040C18] shadow-sm">
              <Tag className="h-3 w-3 fill-current" />
              Saddar Special:
            </span>
            <span className="text-[#E2E8F0] font-medium hidden sm:inline">
              Har dukandar ke liye 45 Free Weekly Ads + 50 Hot Credits!
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold">
            {/* Location Selector */}
            <div className="relative" ref={areaRef}>
              <button
                onClick={() => setAreaDropdownOpen(!areaDropdownOpen)}
                className="flex items-center gap-1 text-[#E2E8F0] hover:text-[#237BFF] transition-colors duration-200"
              >
                <MapPin className="h-3.5 w-3.5 text-[#237BFF]" />
                <span>{currentCityArea}</span>
                <ChevronDown className="h-3 w-3 text-[#64748B]" />
              </button>

              {areaDropdownOpen && (
                <div className="absolute right-0 top-6 mt-1 w-40 rounded-xl border border-[#1E293B] bg-[#0B1A2F] p-1 text-xs text-white shadow-2xl z-50">
                  {karachiAreas.map((area) => (
                    <button
                      key={area}
                      onClick={() => {
                        setCurrentCityArea(`${area}, Karachi`);
                        setAreaDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-[#237BFF] transition text-[11px]"
                    >
                      {area}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <span className="text-white/20 hidden md:inline">|</span>

            <Link href="/plazas" className="hidden md:flex items-center gap-1 text-[#E2E8F0] hover:text-[#237BFF] transition-colors duration-200">
              <Building2 className="h-3.5 w-3.5 text-[#237BFF]" />
              <span>Plazas Directory</span>
            </Link>

            <span className="text-white/20 hidden md:inline">|</span>

            <Link href="/pricing" className="hidden md:flex items-center gap-1 text-[#FFD84D] hover:brightness-110 font-bold transition">
              <Sparkles className="h-3 w-3" />
              <span>Shop Monetization</span>
            </Link>

            <Link
              href="/open-shop"
              className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#237BFF] to-[#1E62D0] px-3 py-1 text-[11px] font-bold text-white shadow-sm hover:brightness-110 transition active:scale-95"
            >
              <Gift className="h-3 w-3 text-[#FFD84D]" />
              <span>Free Shop</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

        </div>
      </div>

      {/* 2. MAIN HEADER BAR */}
      <div className="border-b border-white/[0.08] px-4 py-3 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1440px] flex items-center justify-between gap-4">
          
          {/* Brand Logo & Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg text-[#CBD5E1] hover:bg-white/10 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#1E62D0] to-[#237BFF] text-white shadow-md shadow-[#237BFF]/20">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xl font-black tracking-tight leading-none text-white">
                  Saddar Mall <span className="text-[#237BFF]">Karachi</span>
                </div>
                <span className="text-[10px] text-[#94A3B8] font-bold tracking-wider uppercase block mt-1">
                  Karachi Ki Har Shop, Ab Online!
                </span>
              </div>
            </Link>
          </div>

          {/* Search Bar With Running Typewriter Placeholder */}
          <form
            onSubmit={handleSearch}
            className="flex-1 max-w-2xl relative hidden md:block"
          >
            <div className="flex items-center w-full rounded-full bg-white pl-4 pr-1.5 py-1.5 shadow-md focus-within:ring-2 focus-within:ring-[#237BFF] transition-all">
              <Search className="h-4 w-4 text-[#237BFF] mr-2 shrink-0" />
              <input
                type="text"
                placeholder={currentPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-xs text-[#0F172A] placeholder-[#94A3B8] outline-none font-medium transition-all"
              />

              {/* Inside Category Dropdown Selector */}
              <div className="relative border-l border-gray-200 pl-3 shrink-0" ref={searchCatRef}>
                <button
                  type="button"
                  onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                  className="flex items-center gap-1.5 py-1 text-xs font-semibold text-[#475569] hover:text-[#0F172A] transition-colors"
                >
                  <span className="max-w-[110px] truncate">{selectedCategory}</span>
                  <ChevronDown className="h-3 w-3 text-[#94A3B8]" />
                </button>

                {categoryDropdownOpen && (
                  <div className="absolute right-0 top-10 w-52 rounded-2xl border border-[#E2E8F0] bg-white p-2 text-xs text-[#0F172A] shadow-2xl z-50 font-medium">
                    {saddarCategories.map((c) => (
                      <button
                        key={c.slug}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(c.name);
                          setCategoryDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl transition ${
                          selectedCategory === c.name
                            ? "bg-[#237BFF] text-white font-bold"
                            : "hover:bg-[#F1F6FD] hover:text-[#237BFF]"
                        }`}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Search Button */}
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#237BFF] px-6 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#16834A] transition ml-2 shrink-0 active:scale-95"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Search</span>
              </button>
            </div>
          </form>

          {/* Right Action Icons: REAL-TIME WISHLIST, ALERTS & LOGGED-IN USER + LOGOUT */}
          <div className="flex items-center gap-3.5 shrink-0 text-xs font-bold">
            
            {/* 1. Real-Time Wishlist Button */}
            <Link
              href="/browse?filter=wishlist"
              className="flex items-center gap-1.5 text-[#CBD5E1] hover:text-[#FF4D6D] transition-colors duration-200 group"
            >
              <div className="relative p-1">
                <Heart
                  className={`h-5 w-5 group-hover:scale-110 transition-transform ${
                    wishlistCount > 0 ? "fill-rose-500 text-rose-500" : ""
                  }`}
                />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#237BFF] text-[9px] font-black text-white shadow-sm animate-bounce">
                    {wishlistCount}
                  </span>
                )}
              </div>
              <span className="hidden xl:inline">Wishlist</span>
            </Link>

            {/* 2. Real-Time Interactive Alerts Dropdown */}
            <div className="relative" ref={alertsRef}>
              <button
                onClick={() => setAlertsDropdownOpen(!alertsDropdownOpen)}
                className="flex items-center gap-1.5 text-[#CBD5E1] hover:text-[#FFD84D] transition-colors duration-200 group"
              >
                <div className="relative p-1">
                  <Bell className="h-5 w-5 group-hover:scale-110 transition-transform text-[#FFD84D]" />
                  {unreadAlertsCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-black text-white shadow-sm">
                      {unreadAlertsCount}
                    </span>
                  )}
                </div>
                <span className="hidden xl:inline">Alerts</span>
              </button>

              {alertsDropdownOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-[#E2E8F0] bg-white p-3 text-[#0F172A] shadow-2xl z-50 text-xs">
                  <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2 mb-2">
                    <span className="font-black text-[#0F172A]">
                      Notifications ({unreadAlertsCount})
                    </span>
                    {alerts.length > 0 && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={handleMarkAllRead}
                          className="text-[10px] font-bold text-[#237BFF] hover:underline flex items-center gap-0.5"
                        >
                          <CheckCheck className="h-3 w-3" />
                          Read all
                        </button>
                        <button
                          onClick={handleClearAlerts}
                          className="text-[10px] font-bold text-rose-500 hover:underline flex items-center gap-0.5"
                        >
                          <Trash2 className="h-3 w-3" />
                          Clear
                        </button>
                      </div>
                    )}
                  </div>

                  {alerts.length === 0 ? (
                    <div className="py-8 text-center text-[#94A3B8]">
                      <Bell className="h-6 w-6 mx-auto mb-1.5 opacity-40" />
                      <p className="font-semibold">Koi naya notification nahi hai</p>
                    </div>
                  ) : (
                    <div className="max-h-64 overflow-y-auto space-y-1.5">
                      {alerts.map((alert) => (
                        <div
                          key={alert.id}
                          onClick={() => {
                            const updated = alerts.map((a) =>
                              a.id === alert.id ? { ...a, read: true } : a
                            );
                            setAlerts(updated);
                            localStorage.setItem("saddar_alerts", JSON.stringify(updated));
                            setAlertsDropdownOpen(false);
                            if (alert.link) router.push(alert.link);
                          }}
                          className={`p-2.5 rounded-xl cursor-pointer transition border ${
                            alert.read
                              ? "bg-white border-transparent hover:bg-[#F8FAFC]"
                              : "bg-[#F1F6FD] border-[#237BFF]/20 hover:bg-[#E0EEFF]"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <p className="font-black text-[#0F172A] text-[11px]">{alert.title}</p>
                            {!alert.read && <span className="h-2 w-2 rounded-full bg-[#237BFF]" />}
                          </div>
                          <p className="text-[11px] text-[#475569] mt-0.5 leading-snug">
                            {alert.message}
                          </p>
                          <span className="text-[9px] text-[#94A3B8] mt-1 block">{alert.time}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 3. Account Menu (Shows User Name + Direct Logout when logged in) */}
            <div className="relative flex items-center gap-2" ref={loginRef}>
              {user ? (
                <>
                  <button
                    onClick={() => setLoginDropdownOpen(!loginDropdownOpen)}
                    className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 hover:bg-white/20 transition-all active:scale-95"
                  >
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#237BFF] text-[11px] font-black uppercase text-white shadow-sm">
                      {user.name.charAt(0)}
                    </div>
                    <span className="max-w-[110px] truncate text-white font-bold">
                      {user.name}
                    </span>
                    <ChevronDown className="h-3 w-3 text-[#94A3B8]" />
                  </button>

                  {/* Direct Visible Logout Button */}
                                {user?.role === "ADMIN" && (
                <Link
                  href="/admin"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 rounded-xl bg-amber-500/15 border border-amber-400/30 px-4 py-2.5 text-sm font-bold text-amber-300 hover:bg-amber-500/25 mb-2"
                >
                  ??? Admin Control Suite
                </Link>
              )}
              <button
                onClick={handleLogout}
                    title="Logout"
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 border border-rose-500/30 px-3 py-1.5 text-[11px] font-bold text-rose-400 hover:bg-rose-600 hover:text-white transition-all active:scale-95"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setLoginDropdownOpen(!loginDropdownOpen)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#237BFF] to-[#1E62D0] px-4 py-2 text-white shadow-md hover:brightness-110 transition-all active:scale-95"
                >
                  <User className="h-4 w-4" />
                  <span>Login / Register</span>
                  <ChevronDown className="h-3 w-3" />
                </button>
              )}

              {/* Login / User Card Dropdown */}
              {loginDropdownOpen && (
                <div className="absolute right-0 top-11 w-64 rounded-2xl border border-[#E2E8F0] bg-white p-3 text-[#0F172A] shadow-2xl z-50 text-xs">
                  {user ? (
                    <div className="space-y-1.5">
                      <div className="border-b pb-2 px-1">
                        <p className="font-bold truncate text-[#0F172A]">{user.name}</p>
                        <p className="text-[11px] text-[#64748B] truncate">{user.email}</p>
                      </div>

                      {user.role === "ADMIN" && (
                        <Link
                          href="/admin"
                          onClick={() => setLoginDropdownOpen(false)}
                          className="flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 font-bold text-amber-900 border border-amber-200 hover:bg-amber-100 transition-colors"
                        >
                          <ShieldAlert className="h-4 w-4 text-amber-600" />
                          <span>Admin Control Suite</span>
                        </Link>
                      )}

                      {(user.shop || user.role === "SELLER") && (
                        <Link
                          href="/dashboard"
                          onClick={() => setLoginDropdownOpen(false)}
                          className="flex items-center gap-2 rounded-xl bg-blue-50 px-3 py-2 font-bold text-[#237BFF] hover:bg-blue-100 transition-colors"
                        >
                          <LayoutDashboard className="h-4 w-4" />
                          <span>Seller Dashboard</span>
                        </Link>
                      )}

                                    {user?.role === "ADMIN" && (
                <Link
                  href="/admin"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 rounded-xl bg-amber-500/15 border border-amber-400/30 px-4 py-2.5 text-sm font-bold text-amber-300 hover:bg-amber-500/25 mb-2"
                >
                  ??? Admin Control Suite
                </Link>
              )}
              <button
                onClick={handleLogout}
                        className="w-full flex items-center gap-2 rounded-xl px-3 py-2 font-bold text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Logout Karein</span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2 p-1">
                      <p className="font-extrabold text-[#0F172A]">Welcome to Saddar Mall</p>
                      <Link
                        href="/login"
                        onClick={() => setLoginDropdownOpen(false)}
                        className="block w-full text-center rounded-xl bg-[#237BFF] py-2.5 text-white font-bold hover:bg-[#16834A] transition-all shadow-sm active:scale-95"
                      >
                        Login Karein
                      </Link>
                      <Link
                        href="/signup"
                        onClick={() => setLoginDropdownOpen(false)}
                        className="block w-full text-center rounded-xl border border-gray-200 bg-gray-50 py-2 text-[#0F172A] font-bold hover:bg-gray-100 transition-colors"
                      >
                        Naya Account Banayein
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>

          </div>

        </div>
      </div>

      {/* 3. SUB-NAVBAR */}
      <div className="hidden lg:block px-4 sm:px-6 lg:px-8 bg-[#050E1A]">
        <div className="mx-auto max-w-[1440px] flex items-center justify-between py-1.5 text-xs font-bold text-[#CBD5E1]">
          
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[#237BFF] hover:bg-white/10 hover:text-white transition-all duration-200"
            >
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Link>

            <Link
              href="/browse"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-white/10 hover:text-[#237BFF] transition-all duration-200"
            >
              <Store className="h-4 w-4 text-[#237BFF]" />
              <span>All Shops</span>
            </Link>

            <Link
              href="/categories"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-white/10 hover:text-[#237BFF] transition-all duration-200"
            >
              <LayoutGrid className="h-4 w-4 text-[#237BFF]" />
              <span>Browse Categories</span>
            </Link>

            <Link
              href="/browse?filter=deals"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-white/10 hover:text-[#FFD84D] transition-all duration-200"
            >
              <Tag className="h-4 w-4 text-[#FFD84D]" />
              <span>Wholesale Deals</span>
            </Link>

            <Link
              href="/open-shop"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-white/10 hover:text-[#237BFF] transition-all duration-200"
            >
              <UserCheck className="h-4 w-4 text-[#237BFF]" />
              <span>Become a Seller</span>
            </Link>

            <Link
              href="/blog"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-white/10 hover:text-[#237BFF] transition-all duration-200"
            >
              <FileText className="h-4 w-4 text-[#237BFF]" />
              <span>Blog</span>
            </Link>

            <Link
              href="/contact"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-white/10 hover:text-[#237BFF] transition-all duration-200"
            >
              <Mail className="h-4 w-4 text-[#237BFF]" />
              <span>Contact Us</span>
            </Link>
          </div>

          <Link
            href="/open-shop"
            className="inline-flex items-center gap-2 rounded-full border border-[#237BFF]/40 bg-[#237BFF]/10 px-4 py-1 text-xs font-bold text-[#237BFF] hover:bg-[#237BFF] hover:text-white hover:shadow-lg hover:shadow-[#237BFF]/30 transition-all duration-300"
          >
            <Gift className="h-3.5 w-3.5 text-[#FFD84D]" />
            <span>45 Free Weekly Ads</span>
            <span>›</span>
          </Link>

        </div>
      </div>

      {/* 4. MOBILE SLIDING DRAWER MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[9999] h-[100dvh] w-screen bg-black/60 backdrop-blur-sm">
          <div className="w-4/5 max-w-sm h-full bg-[#071324] p-6 text-white space-y-6 overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-base font-black">
                {user ? `Hi, ${user.name}` : "Menu Navigation"}
              </span>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="h-6 w-6 text-gray-400 hover:text-white" />
              </button>
            </div>

            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder={currentPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl bg-white px-4 py-2.5 text-xs text-[#0F172A] outline-none"
              />
              <button type="submit" className="absolute right-2.5 top-2.5 text-[#237BFF]">
                <Search className="h-4 w-4" />
              </button>
            </form>

            <nav className="space-y-1.5 text-xs font-bold">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2.5 rounded-xl hover:bg-white/10 hover:text-[#237BFF] transition-all">
                Home
              </Link>
              <Link href="/browse" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2.5 rounded-xl hover:bg-white/10 hover:text-[#237BFF] transition-all">
                All Shops
              </Link>
              <Link href="/categories" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2.5 rounded-xl hover:bg-white/10 hover:text-[#237BFF] transition-all">
                Browse Categories
              </Link>
              <Link href="/browse?filter=deals" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2.5 rounded-xl hover:bg-white/10 hover:text-[#FFD84D] transition-all">
                Wholesale Deals
              </Link>
              <Link href="/open-shop" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2.5 rounded-xl text-[#FFD84D] hover:bg-white/10 transition-all">
                Become a Seller (45 Free Weekly Ads)
              </Link>
              <Link href="/blog" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2.5 rounded-xl hover:bg-white/10 hover:text-[#237BFF] transition-all">
                Blog
              </Link>
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2.5 rounded-xl hover:bg-white/10 hover:text-[#237BFF] transition-all">
                Contact Us
              </Link>
            </nav>

            <div className="pt-4 border-t border-white/10 space-y-2">
              {user ? (
                <>
                  {(user.shop || user.role === "SELLER") && (
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block w-full text-center py-2.5 rounded-xl bg-[#237BFF] font-bold text-xs"
                    >
                      Seller Dashboard
                    </Link>
                  )}
                                {user?.role === "ADMIN" && (
                <Link
                  href="/admin"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 rounded-xl bg-amber-500/15 border border-amber-400/30 px-4 py-2.5 text-sm font-bold text-amber-300 hover:bg-amber-500/25 mb-2"
                >
                  ??? Admin Control Suite
                </Link>
              )}
              <button
                onClick={handleLogout}
                    className="w-full text-center py-2.5 rounded-xl bg-rose-600 font-bold text-xs active:scale-95 transition"
                  >
                    Logout ({user.name})
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center py-2.5 rounded-xl bg-[#237BFF] font-bold text-xs active:scale-95 transition"
                >
                  Login / Signup
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

    </header>
  );
}