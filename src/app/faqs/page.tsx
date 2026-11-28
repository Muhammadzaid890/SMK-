"use client";

import { useState } from "react";
import Link from "next/link";
import { HelpCircle, ChevronDown, ArrowRight, MessageCircle } from "lucide-react";

const faqsList = [
  {
    q: "Saddar Mall Karachi par apni shop kaise register karein?",
    a: "Header ya homepage par 'Open Free Shop' button par click karein, apni dukaan ka naam, plaza, shop number aur CNIC details darj karein. Account bante hi aapki shop aur 45 Free Weekly Ads activate ho jayenge.",
  },
  {
    q: "Kya dukaan kholne ya ads lagane ki koi monthly fees hai?",
    a: "Bilkul nahi. Har dukandar ko 45 Weekly Classified Ads aur 50 Boost Credits bilkul free milte hain. Sirf agar aap apni listings ko top par pin (Hot / Super-Hot) karna chahein to credits use hote hain.",
  },
  {
    q: "Customers humse order ya rabta kaise karenge?",
    a: "Har product page par aapki shop ka direct WhatsApp aur Call button laga hota hai. Buyer seedha aapke WhatsApp par message karke rate aur delivery finalize kar sakta hai — koi middleman commission nahi hai.",
  },
  {
    q: "Hot Ads aur Super-Hot Ads mein kya farq hai?",
    a: "Hot Ads search results mein red badge ke sath 5x zyada reach dete hain, jabke Super-Hot Ads homepage aur category headers ke bilkul top par pin rehte hain.",
  },
  {
    q: "Kya main apne ads ki price ya tasveerein baad mein edit kar sakta hoon?",
    a: "Ji haan, apne Seller Dashboard ke 'Listings' tab mein ja kar aap kisi bhi waqt apna ad edit, update ya delete kar sakte hain.",
  },
  {
    q: "Verified Shop badge kaise milta hai?",
    a: "Jab aap apni shop registration mein sahi plaza name, shop number aur CNIC front/back upload karte hain, to hamari admin team verify karke aapki dukaan ko Verified Green Badge de deti hai.",
  },
];

export default function FaqsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 text-[#0F172A]">
      <div className="mx-auto max-w-3xl space-y-8">
        
        <div className="text-center space-y-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#237BFF]/10 px-3.5 py-1 text-xs font-black text-[#237BFF]">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Help Center & FAQs</span>
          </span>
          <h1 className="text-3xl font-black tracking-tight">
            Aksar Poochay Janay Walay Sawalat
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B]">
            Saddar Mall Karachi par kharidari aur dukaan chalane se mutalliq tamam maloomat.
          </p>
        </div>

        <div className="space-y-3">
          {faqsList.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-[#E2E8F0] shadow-sm overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left text-xs sm:text-sm font-black text-[#0F172A] hover:text-[#237BFF] transition"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#64748B] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#237BFF]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-[#475569] leading-relaxed border-t border-[#F1F5F9]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="rounded-3xl bg-[#071324] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <MessageCircle className="h-8 w-8 text-[#237BFF] shrink-0" />
            <div>
              <h3 className="text-sm font-black">Mazeed Koi Sawal Hai?</h3>
              <p className="text-xs text-[#94A3B8]">Hamari support team aapki madad ke liye hazir hai.</p>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#237BFF] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#16834A] transition shrink-0"
          >
            <span>Contact Support</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}