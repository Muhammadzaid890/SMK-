import Link from "next/link";
import { Lock, ShieldCheck, ArrowRight } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 text-[#0F172A]">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="rounded-3xl bg-white border border-[#E2E8F0] p-8 sm:p-10 shadow-sm space-y-6">
          <div className="space-y-2 border-b pb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#237BFF]/10 px-3 py-1 text-xs font-black text-[#237BFF]">
              <Lock className="h-3.5 w-3.5" />
              <span>Privacy Policy</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Saddar Mall Karachi — Data Privacy & Security Policy
            </h1>
            <p className="text-xs text-[#64748B]">Last Updated: November 2026</p>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-[#475569] leading-relaxed">
            <div className="space-y-1.5">
              <h2 className="text-base font-black text-[#0F172A]">1. Information We Collect</h2>
              <p>
                Jab aap Saddar Mall Karachi par account banate hain ya shop register karte hain, to hum aapka naam, email, mobile/WhatsApp number, dukaan ka address, aur shop verification ke liye CNIC maloomat mehfooz karte hain.
              </p>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-base font-black text-[#0F172A]">2. How We Use Your Data</h2>
              <p>
                Aapki shop ka naam, plaza location, aur business WhatsApp number sirf is liye public storefront par dikhaya jata hai taake buyers aap se direct rabta kar sakein. Aapke CNIC documents sirf admin verification ke liye mehfooz rehte hain aur kisi third-party ko share nahi kiye jaate.
              </p>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-base font-black text-[#0F172A]">3. Account & Password Security</h2>
              <p>
                Tamam passwords encrypted (hashed) form mein database mein store hote hain aur session authentication ke liye secure HTTP-only cookies ka istemal kiya jata hai.
              </p>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-base font-black text-[#0F172A]">4. Local Browser Storage</h2>
              <p>
                Aapki saved Wishlist aur Notification Alerts ko fast aur real-time rakhne ke liye browser ke local storage ka istemal kiya jata hai, jise aap kisi bhi waqt clear kar sakte hain.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-600">
              <ShieldCheck className="h-4 w-4" />
              <span>100% Encrypted & Protected User Data</span>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-black text-[#237BFF] hover:underline"
            >
              <span>Koi Sawal Ho To Rabta Karein</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}