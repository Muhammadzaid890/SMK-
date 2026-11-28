import Link from "next/link";
import {
  BookOpenCheck,
  ShieldCheck,
  Camera,
  Tag,
  MessageCircle,
  AlertTriangle,
  ArrowRight,
  Store,
} from "lucide-react";

export default function SellerGuidelinesPage() {
  const guidelines = [
    {
      title: "1. Sahi Shop & CNIC Verification Maloomat",
      desc: "Dukaan register karte waqt apna asli naam, active WhatsApp number, sahi plaza ka naam, shop number aur CNIC front/back upload karein. Galat maloomat par account verify nahi hoga.",
      icon: ShieldCheck,
    },
    {
      title: "2. Saaf Aur Original Product Photos",
      desc: "Har product ki kam az kam 2 se 3 saaf roshni mein li gayi real tasveerein lagayein. Internet se uthayi gayi fake ya watermarked photos lagane se ads reject ho sakte hain.",
      icon: Camera,
    },
    {
      title: "3. Asal Aur Transparent Price Likhein",
      desc: "Ad lagate waqt product ki asli wholesale ya retail qeemat likhein. Sirf clicks ke liye Rs. 1 ya Rs. 100 jaisi ghalat qeemat likhna mana hai.",
      icon: Tag,
    },
    {
      title: "4. Tez Aur Professional Customer Reply",
      desc: "Jab buyer WhatsApp ya Call par rabta kare to tameez aur professionalism se jawab dein, aur delivery charges ya warranty ki sharait pehle hi wazeh kar dein.",
      icon: MessageCircle,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 text-[#0F172A]">
      <div className="mx-auto max-w-4xl space-y-8">
        
        <div className="rounded-3xl bg-gradient-to-r from-[#071324] via-[#0B1F3A] to-[#112D55] p-8 sm:p-10 text-white shadow-lg space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#237BFF]/20 border border-[#237BFF]/40 px-3 py-1 text-xs font-black text-[#60A5FA]">
            <BookOpenCheck className="h-3.5 w-3.5" />
            <span>Official Seller Handbook</span>
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            Saddar Mall Karachi — Seller Guidelines
          </h1>
          <p className="text-xs sm:text-sm text-[#CBD5E1] max-w-2xl leading-relaxed">
            Apni online shop ko kamyab banane, zyada orders hasil karne aur Verified Seller badge barqarar rakhne ke liye in usoolon par amal karein.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guidelines.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-3xl bg-white border border-[#E2E8F0] p-6 shadow-sm space-y-3"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#237BFF]/10 text-[#237BFF]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-base font-black text-[#0F172A]">{item.title}</h2>
                <p className="text-xs text-[#64748B] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Prohibited Actions Warning */}
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 flex items-start gap-3 text-xs text-amber-950">
          <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="font-black text-sm">Mamnoo (Prohibited) Actions:</h3>
            <p className="text-amber-800 leading-relaxed">
              Chori ka maal, non-custom paid illegal items, duplicate/spam ads bar-bar post karna, ya customers se advance payment le kar parcel na bhejna sakhti se mamnoo hai. Aisi soorat mein shop hamesha ke liye block kar di jayegi.
            </p>
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-[#E2E8F0] p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <Store className="h-7 w-7 text-[#237BFF] shrink-0" />
            <div>
              <h3 className="text-sm font-black">Apni Shop Shuru Karne Ke Liye Tayyar Hain?</h3>
              <p className="text-xs text-[#64748B]">45 Free Weekly Ads aur 50 Boost Credits ke sath aaj hi register karein.</p>
            </div>
          </div>
          <Link
            href="/open-shop"
            className="inline-flex items-center gap-2 rounded-xl bg-[#237BFF] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#16834A] transition shrink-0"
          >
            <span>Open Free Shop</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}