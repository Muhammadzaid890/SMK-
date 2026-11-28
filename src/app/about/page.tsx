import Link from "next/link";
import { Store, ShieldCheck, Users, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 text-[#0F172A]">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="rounded-3xl bg-white border border-[#E2E8F0] p-8 sm:p-10 shadow-sm space-y-5">
          <span className="inline-block rounded-full bg-[#237BFF]/10 px-3 py-1 text-xs font-black text-[#237BFF]">
            About Saddar Mall Karachi
          </span>
          <h1 className="text-3xl font-black tracking-tight">
            Karachi Ki Sab Se Badi Wholesale & Retail Market Ab Online!
          </h1>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
            Saddar Mall Karachi ek digital marketplace platform hai jiska maqsad Saddar ke tamam plazas (Star City Mall, Zainab Market, Regal Trade Square, Hashoo Centre, aur Bohri Bazaar) ke dukandaron ko online lana hai. Har dukandar apni free online shop bana kar 45 Free Weekly Ads ke zariye poore Karachi aur Pakistan mein apne products bech sakta hai.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="rounded-2xl bg-[#F8FAFC] border p-4 space-y-1.5">
              <Store className="h-6 w-6 text-[#237BFF]" />
              <h3 className="text-sm font-black">Free Digital Shops</h3>
              <p className="text-xs text-[#64748B]">Bina kisi monthly rent ke apna online storefront kholein.</p>
            </div>
            <div className="rounded-2xl bg-[#F8FAFC] border p-4 space-y-1.5">
              <ShieldCheck className="h-6 w-6 text-emerald-600" />
              <h3 className="text-sm font-black">Verified Plaza Sellers</h3>
              <p className="text-xs text-[#64748B]">Shop number aur plaza verification ke sath safe kharidari.</p>
            </div>
            <div className="rounded-2xl bg-[#F8FAFC] border p-4 space-y-1.5">
              <Users className="h-6 w-6 text-amber-500" />
              <h3 className="text-sm font-black">Direct Buyer-Seller Deal</h3>
              <p className="text-xs text-[#64748B]">Bina kisi middleman commission ke direct WhatsApp par rabta.</p>
            </div>
          </div>

          <div className="pt-4">
            <Link
              href="/open-shop"
              className="inline-flex items-center gap-2 rounded-xl bg-[#237BFF] px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-[#16834A] transition"
            >
              <span>Apni Free Shop Banayein</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}