import Link from "next/link";
import {
  Store,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  LayoutGrid,
  Zap,
  ShieldCheck,
  Headphones,
} from "lucide-react";

export default function FreeAdsBanner() {
  return (
    <>
      {/* 1. Green Promo Box matching screenshot */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl bg-[#EAF8F0] border border-[#C6EFDC] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            
            {/* Left Content */}
            <div className="space-y-4 max-w-xl text-center md:text-left">
              <h2 className="text-2xl sm:text-4xl font-black text-[#0F2036]">
                Apni Shop Kholo – Bilkul Free!
              </h2>
              <p className="text-sm sm:text-base font-bold text-[#16834A]">
                Har kisi ke liye Free Online Shop + 45 Free Weekly Ads
              </p>
              <p className="text-xs sm:text-sm text-[#475569]">
                Apni shop banao, products add karo, aur apna business online le jao bina kisi commission ke.
              </p>

              <div className="pt-2">
                <Link
                  href="/open-shop"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#16834A] px-7 py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#126b3c] transition active:scale-95"
                >
                  <span>Create Your Free Shop</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Side 3 Benefit Badges */}
            <div className="space-y-3 w-full md:w-auto">
              <div className="flex items-center gap-3.5 bg-white p-3.5 rounded-2xl shadow-sm border border-[#E2E8F0]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF8F0] text-[#16834A]">
                  <Store className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#0F2036]">Free Online Shop</h4>
                  <p className="text-[11px] text-[#64748B]">Koi setup fee nahi</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 bg-white p-3.5 rounded-2xl shadow-sm border border-[#E2E8F0]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF8F0] text-[#16834A]">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#0F2036]">45 Free Weekly Ads</h4>
                  <p className="text-[11px] text-[#64748B]">Har haftay 45 free listings add karo</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 bg-white p-3.5 rounded-2xl shadow-sm border border-[#E2E8F0]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF8F0] text-[#16834A]">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#0F2036]">Grow Your Business</h4>
                  <p className="text-[11px] text-[#64748B]">Zyada customers, zyada sale</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Why Saddar Mall Trust Bar */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 border-t border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-base font-extrabold text-[#0F2036]">Why Saddar Mall Karachi?</h3>
            <p className="text-xs text-[#64748B]">Aapka bharosa, hamari pehchaan</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full lg:w-auto">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#237BFF]">
                <LayoutGrid className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#0F2036]">Wide Range</h4>
                <p className="text-[11px] text-[#64748B]">Products & Shops</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#237BFF]">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#0F2036]">Easy to Use</h4>
                <p className="text-[11px] text-[#64748B]">Simple & Fast</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#237BFF]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#0F2036]">Secure Verification</h4>
                <p className="text-[11px] text-[#64748B]">CNIC Verified</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#237BFF]">
                <Headphones className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#0F2036]">Support</h4>
                <p className="text-[11px] text-[#64748B]">We&apos;re Always Here</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}