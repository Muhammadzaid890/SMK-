import Link from "next/link";
import { RotateCcw, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";

export default function ReturnPolicyPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 text-[#0F172A]">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="rounded-3xl bg-white border border-[#E2E8F0] p-8 sm:p-10 shadow-sm space-y-6">
          <div className="space-y-2 border-b pb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#237BFF]/10 px-3 py-1 text-xs font-black text-[#237BFF]">
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Return & Refund Policy</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Exchange, Return & Checking Warranty Rules
            </h1>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-[#475569] leading-relaxed">
            <div className="flex items-start gap-3 rounded-2xl bg-emerald-50/60 border border-emerald-200 p-4">
              <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-black text-emerald-950">7-Day Checking Warranty (Electronics & Mobiles)</h3>
                <p className="text-xs text-emerald-800 mt-1">
                  Used smartphones, laptops, aur IT accessories par dukandar ki janib se di gayi checking warranty ke mutabiq agar koi technical fault nikle to exchange ya refund mumkin hai.
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-base font-black text-[#0F172A]">1. Size & Color Exchange (Garments & Shoes)</h2>
              <p>
                Kapron aur jooton ke size mein farq aane par 3 din ke andar original packing aur tag ke sath dukaan se exchange karwaya ja sakta hai.
              </p>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-base font-black text-[#0F172A]">2. Wrong or Damaged Item</h2>
              <p>
                Agar parcel kholne par galat ya toota hua samaan nikle to foran unboxing video bana kar dukandar ko WhatsApp par bhejein.
              </p>
            </div>

            <div className="flex items-start gap-2.5 rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900">
              <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                Kharidari se pehle dukandar se WhatsApp chat par return/warranty ki sharait zaroor likhwa lein taake kisi bhi masle ki soorat mein proof mojood ho.
              </span>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-black text-[#237BFF] hover:underline"
            >
              <span>Kisi Dispute Ki Soorat Mein Support Se Rabta Karein</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}