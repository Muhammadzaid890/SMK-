import Link from "next/link";
import { ArrowRight, ShieldCheck, ShoppingBag } from "lucide-react";
import HeroSlider from "./HeroSlider";

export default function HeroSection() {
  return (
    <section className="bg-[#F5F9FF] border-b border-[#E2E8F0] py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E2E8F0] px-4 py-1.5 text-xs font-semibold text-[#172B4D] mb-5 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-[#237BFF]" />
              Saddar Mall Karachi Official Marketplace
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#172B4D] leading-tight">
              Karachi Ki Har Shop, <br />
              <span className="text-[#237BFF]">Ab Online!</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#64748B] max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Karachi ke tamam wholesale aur retail karobari hazrat ab apni dukan digitally open karein. Apni shop customize karein, logo lagayein aur video display karein.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Link
                href="/open-shop"
                className="flex items-center gap-2 rounded-lg bg-[#237BFF] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-95 active:scale-95"
              >
                <span>Apni Free Shop Kholein</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/shops"
                className="flex items-center gap-2 rounded-lg border border-[#237BFF] bg-white px-5 py-3 text-sm font-semibold text-[#237BFF] transition hover:bg-[#EAF2FF]"
              >
                <span>Karachi Shops Dekhein</span>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs text-[#64748B]">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#16834A]" />
                <span>100% Free Verification</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShoppingBag className="h-4 w-4 text-[#237BFF]" />
                <span>Direct Customer Orders</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <HeroSlider />
          </div>

        </div>
      </div>
    </section>
  );
}