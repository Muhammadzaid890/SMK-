"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 text-[#0F172A]">
      <div className="mx-auto max-w-5xl space-y-10">
        
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h1 className="text-3xl font-black tracking-tight">Contact Saddar Mall Karachi</h1>
          <p className="text-xs sm:text-sm text-[#64748B]">
            Dukaan register karne, ads lagane ya kisi bhi technical madad ke liye humse rabta karein.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 shadow-sm flex items-start gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#237BFF]/10 text-[#237BFF] shrink-0">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xs font-black">Helpline & WhatsApp</h3>
                <p className="text-xs text-[#64748B] mt-0.5">+92 300 1234567</p>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 shadow-sm flex items-start gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#237BFF]/10 text-[#237BFF] shrink-0">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xs font-black">Official Email</h3>
                <p className="text-xs text-[#64748B] mt-0.5">info@saddarmallkarachi.pk</p>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 shadow-sm flex items-start gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#237BFF]/10 text-[#237BFF] shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xs font-black">Head Office</h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  M.A. Jinnah Road, Near Regal Chowk, Saddar, Karachi, Pakistan
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 shadow-sm flex items-start gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#237BFF]/10 text-[#237BFF] shrink-0">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xs font-black">Support Timing</h3>
                <p className="text-xs text-[#64748B] mt-0.5">Monday – Saturday: 11:00 AM to 9:00 PM</p>
              </div>
            </div>
          </div>

          {/* Right Message Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-sm">
            {sent ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto" />
                <h3 className="text-lg font-black">Message Bhej Diya Gaya Hai!</h3>
                <p className="text-xs text-[#64748B]">
                  Hamari team jald hi aap se rabta karegi.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="rounded-xl bg-[#237BFF] px-5 py-2 text-xs font-bold text-white"
                >
                  Naya Message Bhejein
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-base font-black">Humein Message Bhejein</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#475569] mb-1">Aapka Naam</label>
                    <input
                      type="text"
                      required
                      placeholder="Muhammad Ahmed"
                      className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-xs outline-none focus:border-[#237BFF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#475569] mb-1">Mobile / WhatsApp</label>
                    <input
                      type="text"
                      required
                      placeholder="0300-0000000"
                      className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-xs outline-none focus:border-[#237BFF]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#475569] mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="Shop Verification / Boost Credits / General Query"
                    className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-xs outline-none focus:border-[#237BFF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#475569] mb-1">Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Apni baat tafseel se likhein..."
                    className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-xs outline-none focus:border-[#237BFF]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#237BFF] px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-[#16834A] transition"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}