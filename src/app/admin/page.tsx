"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Crown,
  Building2,
  Phone,
  Eye,
  Plus,
  Minus,
  Sparkles,
  Layers,
  Search,
  TrendingUp,
  BarChart3,
  Users,
  Store,
  Zap,
  Flame,
  FileText,
  AlertTriangle,
  ExternalLink,
} from "lucide-react";

interface ListingMeta {
  id: string;
  viewsCount: number;
  status: string;
  boostLevel: string;
}

interface AdminShop {
  id: string;
  name: string;
  slug: string;
  floor: string;
  shopNumber: string | null;
  shopAddress: string;
  shopPhotoUrl: string | null;
  isVerified: boolean;
  isMonetized: boolean;
  totalAdsAllowed: number;
  adsUsedCount: number;
  hotCredits: number;
  superHotCredits: number;
  plaza: { name: string; slug: string } | null;
  listings: ListingMeta[];
  user: {
    name: string;
    email: string;
    phone: string | null;
    cnicNumber: string | null;
    cnicFrontUrl: string | null;
    cnicBackUrl: string | null;
  };
}

export default function ProfessionalAdminPage() {
  const [shops, setShops] = useState<AdminShop[]>([]);
  const [stats, setStats] = useState({
    totalShops: 0,
    verifiedShops: 0,
    monetizedShops: 0,
    totalActiveListings: 0,
    totalMarketTraffic: 0,
  });
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);

  // Filters & Tabs
  const [activeTab, setActiveTab] = useState<"all" | "verification" | "monetization" | "quota">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCnic, setSelectedCnic] = useState<{ front: string | null; back: string | null; owner: string } | null>(null);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/shops");
      if (res.status === 403) {
        setUnauthorized(true);
        return;
      }
      const data = await res.json();
      if (data.success) {
        setShops(data.shops);
        setStats(data.stats);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleUpdate = async (shopId: string, updates: Partial<AdminShop>) => {
    try {
      const res = await fetch("/api/admin/shops", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shopId, ...updates }),
      });
      const data = await res.json();
      if (data.success) {
        setShops((prev) =>
          prev.map((s) => (s.id === shopId ? { ...s, ...updates } : s))
        );
      } else {
        alert(data.error || "Action failed.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Filtered Shops based on Tabs and Search
  const filteredShops = useMemo(() => {
    return shops.filter((s) => {
      const matchSearch =
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (s.plaza?.name && s.plaza.name.toLowerCase().includes(searchQuery.toLowerCase()));

      if (!matchSearch) return false;

      if (activeTab === "verification") return !s.isVerified;
      if (activeTab === "monetization") return s.isMonetized;
      if (activeTab === "quota") return s.adsUsedCount >= s.totalAdsAllowed - 20;

      return true;
    });
  }, [shops, searchQuery, activeTab]);

  if (unauthorized) {
    return (
      <div className="min-h-screen bg-[#F5F9FF] flex items-center justify-center p-4">
        <div className="rounded-3xl border border-red-200 bg-white p-8 text-center max-w-md shadow-xl">
          <ShieldAlert className="h-14 w-14 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-black text-[#172B4D]">Admin Access Restricted</h2>
          <p className="text-xs text-[#64748B] mt-2 leading-relaxed">
            Sirf authorization role <code className="bg-red-50 text-red-600 px-1.5 py-0.5 rounded font-bold">ADMIN</code> wale accounts is portal ko view ya modify kar sakte hain.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-xl bg-[#237BFF] px-6 py-2.5 text-xs font-bold text-white shadow-md"
          >
            Go to Marketplace
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0F2036] px-3.5 py-1 text-xs font-bold text-[#FFD84D]">
              <ShieldAlert className="h-4 w-4 text-[#237BFF]" />
              <span>Saddar Mall Headquarters</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-[#0F2036] mt-2">
              Super Admin Control Suite
            </h1>
            <p className="text-xs sm:text-sm text-[#64748B]">
              Real-time analytics, vendor moderation, quota engine & shop monetization.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchAdminData}
              className="rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-bold text-[#1E293B] shadow-sm hover:bg-[#F1F5F9]"
            >
              Refresh Data
            </button>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1 rounded-xl bg-[#237BFF] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#16834A]"
            >
              <span>Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* 5 KPI Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between text-[#64748B]">
              <span className="text-xs font-bold">Total Shops</span>
              <Store className="h-4 w-4 text-[#237BFF]" />
            </div>
            <div className="mt-2 text-2xl font-black text-[#0F2036]">{stats.totalShops}</div>
            <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3" /> Live in Saddar
            </span>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between text-[#64748B]">
              <span className="text-xs font-bold">Monetized (#1)</span>
              <Crown className="h-4 w-4 text-amber-500" />
            </div>
            <div className="mt-2 text-2xl font-black text-amber-600">{stats.monetizedShops}</div>
            <span className="text-[11px] text-[#64748B] mt-1 block">VIP Revenue Generators</span>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between text-[#64748B]">
              <span className="text-xs font-bold">Verified Vendors</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            </div>
            <div className="mt-2 text-2xl font-black text-emerald-600">{stats.verifiedShops}</div>
            <span className="text-[11px] text-[#64748B] mt-1 block">CNIC Cleared</span>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between text-[#64748B]">
              <span className="text-xs font-bold">Active Ads</span>
              <Sparkles className="h-4 w-4 text-indigo-500" />
            </div>
            <div className="mt-2 text-2xl font-black text-indigo-600">{stats.totalActiveListings}</div>
            <span className="text-[11px] text-[#64748B] mt-1 block">Live Catalog</span>
          </div>

          <div className="col-span-2 lg:col-span-1 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between text-[#64748B]">
              <span className="text-xs font-bold">Traffic & Views</span>
              <Eye className="h-4 w-4 text-sky-500" />
            </div>
            <div className="mt-2 text-2xl font-black text-sky-600">{stats.totalMarketTraffic.toLocaleString()}</div>
            <span className="text-[11px] text-[#64748B] mt-1 block">Buyer Page Views</span>
          </div>
        </div>

        {/* Action Controls & Navigation Tabs */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                activeTab === "all" ? "bg-[#0F2036] text-white" : "bg-[#F8FAFC] text-[#64748B] hover:bg-[#F1F5F9]"
              }`}
            >
              All Shops ({shops.length})
            </button>
            <button
              onClick={() => setActiveTab("verification")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                activeTab === "verification" ? "bg-amber-500 text-white" : "bg-[#F8FAFC] text-[#64748B] hover:bg-[#F1F5F9]"
              }`}
            >
              Pending Verification ({shops.filter((s) => !s.isVerified).length})
            </button>
            <button
              onClick={() => setActiveTab("monetization")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                activeTab === "monetization" ? "bg-[#FFD84D] text-[#0F2036]" : "bg-[#F8FAFC] text-[#64748B] hover:bg-[#F1F5F9]"
              }`}
            >
              VIP Monetized ({stats.monetizedShops})
            </button>
            <button
              onClick={() => setActiveTab("quota")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                activeTab === "quota" ? "bg-rose-600 text-white" : "bg-[#F8FAFC] text-[#64748B] hover:bg-[#F1F5F9]"
              }`}
            >
              Quota Exhaustion Alert
            </button>
          </div>

          <div className="relative w-full sm:w-72">
            <input
              type="text"
              placeholder="Search shop, plaza, owner..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2 pl-9 text-xs text-[#0F2036] outline-none focus:border-[#237BFF]"
            />
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#94A3B8]" />
          </div>
        </div>

        {/* Directory Table / Cards */}
        {loading ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-12 text-center text-sm font-bold text-[#64748B]">
            Syncing Marketplace Database...
          </div>
        ) : filteredShops.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-12 text-center text-sm font-bold text-[#64748B]">
            No vendors found matching this filter criteria.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredShops.map((shop) => {
              const shopViews = shop.listings.reduce((sum, item) => sum + item.viewsCount, 0);

              return (
                <div
                  key={shop.id}
                  className={`rounded-2xl border bg-white p-6 shadow-sm transition hover:shadow-md flex flex-col xl:flex-row items-start justify-between gap-6 ${
                    shop.isMonetized ? "border-[#FFD84D] ring-1 ring-[#FFD84D]/30" : "border-[#E2E8F0]"
                  }`}
                >
                  {/* Column 1: Shop & Identity */}
                  <div className="space-y-3 flex-1 min-w-[280px]">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-black text-[#0F2036]">
                        {shop.name}
                      </h2>

                      {shop.isMonetized && (
                        <span className="inline-flex items-center gap-1 rounded bg-[#FFD84D] px-2 py-0.5 text-[10px] font-black text-[#0F2036]">
                          <Crown className="h-3 w-3 fill-[#0F2036]" />
                          TOP RANK #1
                        </span>
                      )}

                      {shop.isVerified ? (
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold">
                          <CheckCircle2 className="h-3 w-3" />
                          Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 text-[10px] font-bold">
                          Verification Pending
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-[#64748B]">
                      <div>
                        <strong className="text-[#0F2036]">Owner:</strong> {shop.user.name}
                      </div>
                      <div>
                        <strong className="text-[#0F2036]">Phone:</strong> {shop.user.phone || "N/A"}
                      </div>
                      <div>
                        <strong className="text-[#0F2036]">Location:</strong> {shop.plaza?.name || "Direct Saddar"} ({shop.floor})
                      </div>
                      <div>
                        <strong className="text-[#0F2036]">Address:</strong> {shop.shopNumber ? `#${shop.shopNumber}, ` : ""}{shop.shopAddress}
                      </div>
                    </div>

                    {/* CNIC Viewer Button */}
                    <div className="flex items-center gap-2 pt-1">
                      {(shop.user.cnicFrontUrl || shop.user.cnicBackUrl) && (
                        <button
                          onClick={() =>
                            setSelectedCnic({
                              front: shop.user.cnicFrontUrl,
                              back: shop.user.cnicBackUrl,
                              owner: shop.user.name,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#F1F5F9] px-3 py-1 text-xs font-bold text-[#237BFF] hover:bg-[#237BFF] hover:text-white transition"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>View CNIC Credentials</span>
                        </button>
                      )}

                      <Link
                        href={`/shop/${shop.slug}`}
                        target="_blank"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B] hover:text-[#237BFF]"
                      >
                        <span>Open Storefront</span>
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>

                  {/* Column 2: Live Traffic & Utilization */}
                  <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 text-xs space-y-2 min-w-[200px]">
                    <span className="font-bold uppercase tracking-wider text-[#0F2036] block border-b border-[#E2E8F0] pb-1.5">
                      Store Metrics
                    </span>
                    <div className="flex justify-between">
                      <span className="text-[#64748B]">Active Listings:</span>
                      <span className="font-bold text-[#0F2036]">{shop.listings.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#64748B]">Accumulated Views:</span>
                      <span className="font-bold text-sky-600">{shopViews.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#64748B]">Free Ads Used:</span>
                      <span className="font-bold text-[#0F2036]">{shop.adsUsedCount} / {shop.totalAdsAllowed}</span>
                    </div>
                  </div>

                  {/* Column 3: Quota Engine (Direct +/-) */}
                  <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 text-xs space-y-2.5 min-w-[260px]">
                    <span className="font-bold uppercase tracking-wider text-[#0F2036] block border-b border-[#E2E8F0] pb-1.5">
                      Quota & Boost Allocator
                    </span>

                    {/* Free Ads Quota */}
                    <div className="flex items-center justify-between">
                      <span className="text-[#64748B]">Total Ads Quota:</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleUpdate(shop.id, { totalAdsAllowed: Math.max(0, shop.totalAdsAllowed - 50) })}
                          className="rounded p-1 bg-white border border-[#CBD5E1] hover:bg-gray-100"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-bold w-10 text-center">{shop.totalAdsAllowed}</span>
                        <button
                          onClick={() => handleUpdate(shop.id, { totalAdsAllowed: shop.totalAdsAllowed + 50 })}
                          className="rounded p-1 bg-white border border-[#CBD5E1] hover:bg-gray-100"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    {/* HOT Credits */}
                    <div className="flex items-center justify-between">
                      <span className="text-amber-700 flex items-center gap-1">
                        <Flame className="h-3 w-3 fill-amber-500" /> HOT Credits:
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleUpdate(shop.id, { hotCredits: Math.max(0, shop.hotCredits - 5) })}
                          className="rounded p-1 bg-white border border-[#CBD5E1] hover:bg-gray-100"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-bold w-10 text-center text-amber-600">{shop.hotCredits}</span>
                        <button
                          onClick={() => handleUpdate(shop.id, { hotCredits: shop.hotCredits + 5 })}
                          className="rounded p-1 bg-white border border-[#CBD5E1] hover:bg-gray-100"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    {/* SUPER HOT Credits */}
                    <div className="flex items-center justify-between">
                      <span className="text-rose-700 flex items-center gap-1">
                        <Zap className="h-3 w-3 fill-rose-600" /> Super Hot:
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleUpdate(shop.id, { superHotCredits: Math.max(0, shop.superHotCredits - 5) })}
                          className="rounded p-1 bg-white border border-[#CBD5E1] hover:bg-gray-100"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-bold w-10 text-center text-rose-600">{shop.superHotCredits}</span>
                        <button
                          onClick={() => handleUpdate(shop.id, { superHotCredits: shop.superHotCredits + 5 })}
                          className="rounded p-1 bg-white border border-[#CBD5E1] hover:bg-gray-100"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Column 4: Critical Action Buttons */}
                  <div className="flex flex-col gap-2 w-full xl:w-44 shrink-0">
                    <button
                      onClick={() => handleUpdate(shop.id, { isMonetized: !shop.isMonetized })}
                      className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                        shop.isMonetized
                          ? "bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200"
                          : "bg-[#0F2036] text-[#FFD84D] hover:bg-black shadow-sm"
                      }`}
                    >
                      <Crown className="h-3.5 w-3.5" />
                      <span>{shop.isMonetized ? "Revoke VIP #1" : "Make VIP #1"}</span>
                    </button>

                    <button
                      onClick={() => handleUpdate(shop.id, { isVerified: !shop.isVerified })}
                      className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                        shop.isVerified
                          ? "bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100"
                          : "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm"
                      }`}
                    >
                      {shop.isVerified ? (
                        <>
                          <XCircle className="h-3.5 w-3.5" />
                          <span>Reject / Revoke</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Verify Vendor</span>
                        </>
                      )}
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* Modal: CNIC Document Inspector */}
        {selectedCnic && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            <div className="rounded-3xl bg-white p-6 max-w-3xl w-full shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <div>
                  <h3 className="text-base font-extrabold text-[#0F2036]">
                    CNIC Verification Viewer
                  </h3>
                  <p className="text-xs text-[#64748B]">Vendor: {selectedCnic.owner}</p>
                </div>
                <button
                  onClick={() => setSelectedCnic(null)}
                  className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="text-xs font-bold text-[#64748B] block mb-1.5">
                    CNIC Front Side:
                  </span>
                  {selectedCnic.front ? (
                    <img
                      src={selectedCnic.front}
                      alt="CNIC Front"
                      className="w-full h-56 object-cover rounded-2xl border border-[#E2E8F0]"
                    />
                  ) : (
                    <div className="w-full h-56 rounded-2xl bg-gray-50 border border-dashed flex items-center justify-center text-xs text-gray-400">
                      No Front Document Uploaded
                    </div>
                  )}
                </div>

                <div>
                  <span className="text-xs font-bold text-[#64748B] block mb-1.5">
                    CNIC Back Side:
                  </span>
                  {selectedCnic.back ? (
                    <img
                      src={selectedCnic.back}
                      alt="CNIC Back"
                      className="w-full h-56 object-cover rounded-2xl border border-[#E2E8F0]"
                    />
                  ) : (
                    <div className="w-full h-56 rounded-2xl bg-gray-50 border border-dashed flex items-center justify-center text-xs text-gray-400">
                      No Back Document Uploaded
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setSelectedCnic(null)}
                  className="rounded-xl bg-[#0F2036] px-6 py-2.5 text-xs font-bold text-white hover:bg-black"
                >
                  Close Document Viewer
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}