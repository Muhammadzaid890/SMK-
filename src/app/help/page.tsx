import Link from "next/link";
import { Headphones, Phone, MessageCircle, HelpCircle, Store, ArrowRight } from "lucide-react";

export default function HelpSupportPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 text-[#0F172A]">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#237BFF]/10 px-3.5 py-1 text-xs font-black text-[#237BFF]">
            <Headphones className="h-3.5 w-3.5" />
            <span>24/7 Help & Support Center</span>
          </span>
          <h1 className="text-3xl font-black tracking-tight">Hum Aapki Kya Madad Kar Sakte Hain?</h1>
          <p className="text-xs sm:text-sm text-[#64748B]">
            Buyers aur Sellers dono ke liye mukammal rahnumai aur direct support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/faqs"
            className="rounded-3xl bg-white border border-[#E2E8F0] p-6 shadow-sm hover:border-[#237BFF] transition space-y-2"
          >
            <HelpCircle className="h-7 w-7 text-[#237BFF]" />
            <h3 className="text-base font-black">Aksar Poochay Janay Walay Sawalat (FAQs)</h3>
            <p className="text-xs text-[#64748B]">Shop registration, 45 Free Weekly Ads aur boost credits ke jawabat.</p>
          </Link>

          <Link
            href="/open-shop"
            className="rounded-3xl bg-white border border-[#E2E8F0] p-6 shadow-sm hover:border-[#237BFF] transition space-y-2"
          >
            <Store className="h-7 w-7 text-emerald-600" />
            <h3 className="text-base font-black">Seller Onboarding Assistance</h3>
            <p className="text-xs text-[#64748B]">Apni Saddar ki dukaan ko online register karne ke liye guide.</p>
          </Link>

          <Link
            href="/contact"
            className="rounded-3xl bg-white border border-[#E2E8F0] p-6 shadow-sm hover:border-[#237BFF] transition space-y-2"
          >
            <MessageCircle className="h-7 w-7 text-amber-500" />
            <h3 className="text-base font-black">Direct Message / Complaint</h3>
            <p className="text-xs text-[#64748B]">Kisi seller ki report ya technical masle ke liye message bhejein.</p>
          </Link>

          <div className="rounded-3xl bg-[#071324] text-white p-6 space-y-2">
            <Phone className="h-7 w-7 text-[#FFD84D]" />
            <h3 className="text-base font-black">Direct WhatsApp Helpline</h3>
            <p className="text-xs text-[#CBD5E1]">+92 300 1234567 (Mon – Sat, 11 AM to 9 PM)</p>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#237BFF] px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-[#16834A] transition"
          >
            <span>Support Team Se Rabta Karein</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}