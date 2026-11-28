"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Crown,
  Zap,
  Sparkles,
  Check,
  ShieldCheck,
  Flame,
  ArrowRight,
  X,
  Smartphone,
  CheckCircle2,
} from "lucide-react";

const packages = [
  {
    id: "starter",
    name: "Starter Boost Pack",
    tagline: "Single shop fast ranking",
    price: 999,
    credits: 100,
    icon: Zap,
    popular: false,
    features: [
      "10 Hot Classified Ads (5x Visibility)",
      "4 Super-Hot Pin Spots",
      "Direct WhatsApp Lead Button",
      "45 Free Weekly Standard Ads Included",
    ],
  },
  {
    id: "pro",
    name: "Pro Saddar Trader",
    tagline: "Complete store monetization",
    price: 2499,
    credits: 45,
    icon: Crown,
    popular: true,
    features: [
      "30 Hot Classified Ads (5x Visibility)",
      "12 Super-Hot Carousel Pinned Ads",
      "Verified Green Badge on Plaza Page",
      "Priority Search Placement in Saddar",
      "24/7 Dedicated Seller Support",
    ],
  },
  {
    id: "enterprise",
    name: "Wholesale Enterprise",
    tagline: "Multi-category plaza domination",
    price: 5999,
    credits: 800,
    icon: Sparkles,
    popular: false,
    features: [
      "800 Boost Credits Wallet Balance",
      "Homepage Hero Banner Spotlight",
      "Top Placement in Plazas Directory",
      "Unlimited Free Standard Listings",
      "Account Manager Assistance",
    ],
  },
];

export default function PricingPage() {
  const [selectedPkg, setSelectedPkg] = useState<(typeof packages)[0] | null>(null);
  const [trxId, setTrxId] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleConfirmPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trxId.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 text-[#0F172A]">
      <div className="mx-auto max-w-6xl space-y-12">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#237BFF]/10 border border-[#237BFF]/20 px-3.5 py-1 text-xs font-black text-[#237BFF]">
            <Flame className="h-3.5 w-3.5 fill-[#237BFF]" />
            <span>Saddar Mall Shop Monetization</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[#0F172A]">
            Apni Dukaan Ki Sales Ko <span className="text-[#237BFF]">15x Boost</span> Karein
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
            Har dukandar ko 45 Weekly Classified Ads bilkul free milte hain. Mazeed customers aur top ranking ke liye Hot & Super-Hot boost credits hasil karein.
          </p>
        </div>

        {/* 3 Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg) => {
            const Icon = pkg.icon;
            return (
              <div
                key={pkg.id}
                className={`rounded-3xl p-7 flex flex-col justify-between space-y-6 transition relative ${
                  pkg.popular
                    ? "bg-gradient-to-b from-[#0B1A2F] to-[#051122] text-white shadow-2xl border-2 border-[#FFD84D] scale-[1.02]"
                    : "bg-white text-[#0F172A] border border-[#E2E8F0] shadow-sm hover:border-[#237BFF]"
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3.5 right-6 rounded-full bg-[#FFD84D] text-[#051122] px-3.5 py-1 text-[10px] font-black uppercase tracking-wider shadow-md">
                    Best Value
                  </span>
                )}

                <div className="space-y-4">
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
                      pkg.popular
                        ? "bg-[#FFD84D]/20 text-[#FFD84D]"
                        : "bg-[#F1F6FD] text-[#237BFF]"
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <div>
                    <h3 className="text-lg font-black">{pkg.name}</h3>
                    <p
                      className={`text-xs ${
                        pkg.popular ? "text-[#94A3B8]" : "text-[#64748B]"
                      }`}
                    >
                      {pkg.tagline}
                    </p>
                  </div>

                  <div className="pt-2 border-b border-current/10 pb-4">
                    <span className="text-3xl font-black">
                      Rs. {pkg.price.toLocaleString()}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        pkg.popular ? "text-[#94A3B8]" : "text-[#64748B]"
                      }`}
                    >
                      {" "}
                      / {pkg.credits} Credits
                    </span>
                  </div>

                  <ul className="space-y-3 text-xs pt-2">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            pkg.popular ? "text-[#FFD84D]" : "text-emerald-600"
                          }`}
                        />
                        <span
                          className={
                            pkg.popular ? "text-[#E2E8F0]" : "text-[#475569]"
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => {
                    setSelectedPkg(pkg);
                    setSubmitted(false);
                    setTrxId("");
                  }}
                  className={`w-full py-3 rounded-xl text-xs font-black flex items-center justify-center gap-2 transition active:scale-95 ${
                    pkg.popular
                      ? "bg-[#FFD84D] text-[#051122] hover:brightness-110 shadow-lg"
                      : "bg-[#237BFF] text-white hover:bg-[#16834A] shadow-md"
                  }`}
                >
                  <span>Activate {pkg.credits} Credits</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom Trust Strip */}
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-black text-[#0F172A]">
                Abhi Tak Free Shop Nahi Banayi?
              </h4>
              <p className="text-xs text-[#64748B]">
                Pehle apni dukaan register karein aur 45 Free Weekly Ads hasil karein.
              </p>
            </div>
          </div>
          <Link
            href="/open-shop"
            className="rounded-xl bg-[#0F172A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1E293B] transition shrink-0"
          >
            Open Free Shop →
          </Link>
        </div>

      </div>

      {/* Payment Confirmation Modal */}
      {selectedPkg && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl space-y-5 relative">
            <button
              onClick={() => setSelectedPkg(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-gray-400 hover:bg-gray-100"
            >
              <X className="h-5 w-5" />
            </button>

            {submitted ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto" />
                <h3 className="text-lg font-black text-[#0F172A]">
                  Payment Verification Submitted!
                </h3>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Transaction ID <span className="font-bold text-[#0F172A]">{trxId}</span> mosool ho gayi hai. Admin verification ke baad <strong>{selectedPkg.credits} Credits</strong> aapke Seller Dashboard mein add ho jayenge.
                </p>
                <div className="pt-2">
                  <Link
                    href="/dashboard"
                    className="inline-block rounded-xl bg-[#237BFF] px-6 py-2.5 text-xs font-bold text-white"
                  >
                    Seller Dashboard Par Jayein
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div>
                  <span className="text-[10px] font-black uppercase text-[#237BFF]">
                    JazzCash / EasyPaisa / Bank Transfer
                  </span>
                  <h3 className="text-lg font-black text-[#0F172A] mt-0.5">
                    {selectedPkg.name} — Rs. {selectedPkg.price.toLocaleString()}
                  </h3>
                </div>

                <div className="rounded-2xl bg-[#F1F6FD] border border-[#237BFF]/20 p-4 space-y-2 text-xs">
                  <div className="flex items-center gap-2 font-black text-[#0F172A]">
                    <Smartphone className="h-4 w-4 text-[#237BFF]" />
                    <span>Official Account Details:</span>
                  </div>
                  <p className="text-[#475569]">
                    <strong>JazzCash / EasyPaisa:</strong> 0300-1234567 (Saddar Mall Karachi)
                  </p>
                  <p className="text-[#475569]">
                    Payment bhejne ke baad neeche Transaction ID (TID) darj karein:
                  </p>
                </div>

                <form onSubmit={handleConfirmPayment} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0F172A] mb-1">
                      Transaction ID (TID)
                    </label>
                    <input
                      type="text"
                      required
                      value={trxId}
                      onChange={(e) => setTrxId(e.target.value)}
                      placeholder="e.g. 09876543210"
                      className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-xs outline-none focus:border-[#237BFF]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#237BFF] py-3 text-xs font-bold text-white shadow-md hover:bg-[#16834A] transition"
                  >
                    Confirm & Request {selectedPkg.credits} Credits
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}