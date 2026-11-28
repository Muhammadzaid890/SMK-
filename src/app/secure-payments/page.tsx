import Link from "next/link";
import { ShieldCheck, Banknote, Smartphone, Building2, ArrowRight } from "lucide-react";

export default function SecurePaymentsPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 text-[#0F172A]">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="rounded-3xl bg-white border border-[#E2E8F0] p-8 sm:p-10 shadow-sm space-y-6">
          <div className="space-y-2 border-b pb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-black text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>100% Safe & Transparent Payments</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Secure Payment Methods on Saddar Mall Karachi
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-[#F8FAFC] border p-5 space-y-2">
              <Banknote className="h-6 w-6 text-emerald-600" />
              <h3 className="text-sm font-black">Cash on Delivery (COD)</h3>
              <p className="text-xs text-[#64748B]">
                Karachi mein parcel haath mein aane ke baad rider ko cash payment karein.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F8FAFC] border p-5 space-y-2">
              <Smartphone className="h-6 w-6 text-[#237BFF]" />
              <h3 className="text-sm font-black">JazzCash & EasyPaisa</h3>
              <p className="text-xs text-[#64748B]">
                Verified shopkeepers ke official mobile wallets par instant transfer.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F8FAFC] border p-5 space-y-2">
              <Building2 className="h-6 w-6 text-amber-500" />
              <h3 className="text-sm font-black">Online Bank Transfer (IBFT)</h3>
              <p className="text-xs text-[#64748B]">
                Wholesale orders ke liye direct shop ke business bank account mein payment.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#071324] text-white p-5 space-y-1.5">
            <h4 className="text-xs font-black text-[#FFD84D]">Safety Tip for Buyers:</h4>
            <p className="text-xs text-[#CBD5E1] leading-relaxed">
              Advance payment bhejne se pehle hamesha dukaan ka Verified Badge, Plaza Name aur Shop Number check karein, aur payment receipt (screenshot) mehfooz rakhein.
            </p>
          </div>

          <div>
            <Link
              href="/browse"
              className="inline-flex items-center gap-2 rounded-xl bg-[#237BFF] px-6 py-2.5 text-xs font-bold text-white"
            >
              <span>Start Safe Shopping</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}