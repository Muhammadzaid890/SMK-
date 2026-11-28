import Link from "next/link";
import { Search, MessageCircle, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";

export default function HowToBuyPage() {
  const steps = [
    {
      step: "01",
      title: "Product Search Ya Category Select Karein",
      desc: "Top search bar ya Categories (Mobiles, Garments, Watches, Electronics) mein ja kar apni pasand ka product dhundein.",
      icon: Search,
    },
    {
      step: "02",
      title: "Shop & Plaza Details Verify Karein",
      desc: "Product page par dukaan ka naam, Plaza (e.g. Star City, Zainab Market), aur shop number check karein.",
      icon: ShieldCheck,
    },
    {
      step: "03",
      title: "Direct WhatsApp Par Deal Lock Karein",
      desc: "Bina kisi middleman commission ke direct dukandar se WhatsApp ya Call par rate aur delivery confirm karein.",
      icon: MessageCircle,
    },
    {
      step: "04",
      title: "Delivery Ya Shop Visit Par Payment Karein",
      desc: "Karachi mein Cash on Delivery (COD) mangwayein ya direct Saddar ki shop par ja kar tasalli ke baad payment karein.",
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 text-[#0F172A]">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="text-center space-y-2">
          <span className="inline-block rounded-full bg-[#237BFF]/10 px-3.5 py-1 text-xs font-black text-[#237BFF]">
            Buyer Guide
          </span>
          <h1 className="text-3xl font-black tracking-tight">Saddar Mall Karachi Se Kharidari Kaise Karein?</h1>
          <p className="text-xs sm:text-sm text-[#64748B]">
            Sirf 4 aasan steps mein verified dukandaron se wholesale rate par kharidari karein.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="rounded-3xl bg-white border border-[#E2E8F0] p-6 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#237BFF]/10 text-[#237BFF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-2xl font-black text-[#E2E8F0]">{item.step}</span>
                </div>
                <h3 className="text-base font-black text-[#0F172A]">{item.title}</h3>
                <p className="text-xs text-[#64748B] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-2">
          <Link
            href="/browse"
            className="inline-flex items-center gap-2 rounded-xl bg-[#237BFF] px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-[#16834A] transition"
          >
            <span>Abhi Shopping Shuru Karein</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}