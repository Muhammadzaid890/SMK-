import Link from "next/link";
import { FileText, ShieldCheck, ArrowRight } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 text-[#0F172A]">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="rounded-3xl bg-white border border-[#E2E8F0] p-8 sm:p-10 shadow-sm space-y-6">
          <div className="space-y-2 border-b pb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#237BFF]/10 px-3 py-1 text-xs font-black text-[#237BFF]">
              <FileText className="h-3.5 w-3.5" />
              <span>Terms & Conditions</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Saddar Mall Karachi — Platform Terms of Service
            </h1>
            <p className="text-xs text-[#64748B]">Last Updated: November 2026</p>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-[#475569] leading-relaxed">
            <div className="space-y-1.5">
              <h2 className="text-base font-black text-[#0F172A]">1. Seller Verification & Shop Registration</h2>
              <p>
                Har dukandar ko apni shop register karte waqt sahi plaza name, shop number, active mobile number, aur CNIC maloomat dena lazmi hai. Galat ya jali maloomat dene par account suspend kiya ja sakta hai.
              </p>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-base font-black text-[#0F172A]">2. Product Listings & Prohibited Items</h2>
              <p>
                Saddar Mall Karachi par sirf qanooni aur original/used commercial products (mobiles, garments, electronics, watches, crockery, IT hardware, wagera) lagane ki ijazat hai. Kisi bhi qism ke ghair-qanooni ya fake listings ko foran delete kar diya jayega.
              </p>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-base font-black text-[#0F172A]">3. Direct Buyer-Seller Transactions</h2>
              <p>
                Saddar Mall Karachi buyers aur dukandaron ko direct WhatsApp aur phone ke zariye jorta hai. Kharidari aur payment ke waqt buyers ko mashwara diya jata hai ke woh dukaan ka plaza address check karein aur tasalli ke baad payment karein.
              </p>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-base font-black text-[#0F172A]">4. Boost Credits & Monetization Packages</h2>
              <p>
                Free 45 Weekly Classified Ads har shop ke liye muft hain. Paid Hot aur Super-Hot Boost Credits non-refundable hain aur sirf platform par listings ko promote karne ke liye istemal hote hain.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-600">
              <ShieldCheck className="h-4 w-4" />
              <span>Safe & Transparent Karachi Marketplace</span>
            </div>
            <Link
              href="/privacy"
              className="inline-flex items-center gap-1.5 text-xs font-black text-[#237BFF] hover:underline"
            >
              <span>Privacy Policy Padhein</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}