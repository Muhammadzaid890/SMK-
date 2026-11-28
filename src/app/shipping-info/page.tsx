import Link from "next/link";
import { Truck, Clock, MapPin, PackageCheck, ArrowRight } from "lucide-react";

export default function ShippingInfoPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 text-[#0F172A]">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="rounded-3xl bg-white border border-[#E2E8F0] p-8 sm:p-10 shadow-sm space-y-6">
          <div className="space-y-2 border-b pb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#237BFF]/10 px-3 py-1 text-xs font-black text-[#237BFF]">
              <Truck className="h-3.5 w-3.5" />
              <span>Delivery & Shipping Information</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Karachi & Nationwide Delivery Details
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-[#F8FAFC] border p-4 space-y-1.5">
              <Clock className="h-5 w-5 text-[#237BFF]" />
              <h3 className="text-sm font-black">Same-Day Karachi</h3>
              <p className="text-xs text-[#64748B]">Karachi ke tamam ilaqon mein rider ke zariye 2 se 6 ghante mein delivery.</p>
            </div>
            <div className="rounded-2xl bg-[#F8FAFC] border p-4 space-y-1.5">
              <MapPin className="h-5 w-5 text-emerald-600" />
              <h3 className="text-sm font-black">All Pakistan Courier</h3>
              <p className="text-xs text-[#64748B]">TCS, Leopards aur PostEx ke zariye 2 se 4 din mein parcel delivery.</p>
            </div>
            <div className="rounded-2xl bg-[#F8FAFC] border p-4 space-y-1.5">
              <PackageCheck className="h-5 w-5 text-amber-500" />
              <h3 className="text-sm font-black">Self-Pickup Option</h3>
              <p className="text-xs text-[#64748B]">Aap direct Saddar ke plaza mein ja kar bhi apna parcel receive kar sakte hain.</p>
            </div>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-[#475569] leading-relaxed">
            <p>
              <strong>Delivery Charges:</strong> Delivery charges product ke wazan aur shehar ke mutabiq dukandar ke sath WhatsApp par tay kiye jaate hain. Karachi mein aam tor par Rs. 200 se Rs. 350 delivery charges hote hain.
            </p>
            <p>
              <strong>Parcel Inspection:</strong> Rider se parcel receive karte waqt packet ki seal aur dukaan ka naam zaroor check karein.
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/browse"
              className="inline-flex items-center gap-2 rounded-xl bg-[#237BFF] px-6 py-2.5 text-xs font-bold text-white"
            >
              <span>Browse Live Products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}