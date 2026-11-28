"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Store,
  Sparkles,
  ShieldCheck,
  Video,
  Upload,
  CreditCard,
  CheckCircle2,
  ArrowRight,
  FileCheck,
  Wallet,
  QrCode,
} from "lucide-react";

const famousPlazas = [
  "Star City Mall",
  "The Center Mall",
  "Regal Trade Square",
  "Zainab Market",
  "Amma Tower",
  "Atrium Mall",
  "Hashoo Centre",
  "Bohri Bazaar Market",
  "Cooperative Market",
  "International Market",
  "Other Saddar Market / Independent Road Shop",
];

export default function OpenShopPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    cnicNumber: "",
    shopName: "",
    plazaName: famousPlazas[0],
    floor: "Ground Floor",
    shopNumber: "",
    shopAddress: "",
    videoUrl: "",
    description: "",
    // Seller Payment Fields
    easypaisaNumber: "",
    jazzcashNumber: "",
    bankName: "",
    bankAccountTitle: "",
    bankAccountNumber: "",
    raastId: "",
  });

  // Gallery File States
  const [cnicFront, setCnicFront] = useState<File | null>(null);
  const [cnicBack, setCnicBack] = useState<File | null>(null);
  const [shopPhoto, setShopPhoto] = useState<File | null>(null);
  const [logo, setLogo] = useState<File | null>(null);
  const [paymentQr, setPaymentQr] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const data = new FormData();

      // Append text data (including payment details)
      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      // Append gallery files (including Payment QR)
      if (cnicFront) data.append("cnicFront", cnicFront);
      if (cnicBack) data.append("cnicBack", cnicBack);
      if (shopPhoto) data.append("shopPhoto", shopPhoto);
      if (logo) data.append("logo", logo);
      if (paymentQr) data.append("paymentQr", paymentQr);

      const res = await fetch("/api/shops", {
        method: "POST",
        body: data,
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Form submit karne mein masla pesh aaya.");
      }

      setMessage({ type: "success", text: result.message });

      // Reset form on success
      setFormData({
        fullName: "",
        email: "",
        password: "",
        phone: "",
        cnicNumber: "",
        shopName: "",
        plazaName: famousPlazas[0],
        floor: "Ground Floor",
        shopNumber: "",
        shopAddress: "",
        videoUrl: "",
        description: "",
        easypaisaNumber: "",
        jazzcashNumber: "",
        bankName: "",
        bankAccountTitle: "",
        bankAccountNumber: "",
        raastId: "",
      });
      setCnicFront(null);
      setCnicBack(null);
      setShopPhoto(null);
      setLogo(null);
      setPaymentQr(null);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setMessage({ type: "error", text: err.message });
      } else {
        setMessage({ type: "error", text: "Ghair mutawaqqe masla hua." });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F9FF] py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        
        {/* Header Hero Banner */}
        <div className="rounded-2xl bg-[#0F2036] text-white p-8 mb-8 shadow-md">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E7F8EE] px-3 py-1 text-xs font-bold text-[#16834A] mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            Official Saddar Karachi Seller Registration
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Apni Verified Shop Register Karein
          </h1>
          <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed max-w-2xl">
            Saddar ke kisi bhi mall ya market mein aapka karobar ho, ab direct verified seller banein. Registration par aapko milenge <span className="text-[#FFD84D] font-bold">45 Free Weekly Ads</span>.
          </p>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-semibold">
            <div className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 border border-white/10">
              <span className="text-[#FFD84D] text-base font-black">45/Wk</span>
              <span>Free Ads Quota</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 border border-white/10">
              <ShieldCheck className="h-4 w-4 text-[#16834A]" />
              <span>CNIC Verified</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 border border-white/10">
              <Store className="h-4 w-4 text-[#237BFF]" />
              <span>Mall/Plaza Listing</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 border border-white/10">
              <Video className="h-4 w-4 text-[#FFD84D]" />
              <span>Video Showcase</span>
            </div>
          </div>
        </div>

        {/* Form Container */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-10 shadow-sm">
          {message && (
            <div
              className={`mb-6 rounded-xl p-4 text-sm font-bold border flex items-center gap-2 ${
                message.type === "success"
                  ? "bg-[#E7F8EE] border-[#16834A]/30 text-[#16834A]"
                  : "bg-red-50 border-red-200 text-red-600"
              }`}
            >
              {message.type === "success" && <CheckCircle2 className="h-5 w-5 shrink-0" />}
              <span>{message.text}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* 1. Seller & CNIC Verification */}
            <div>
              <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2 mb-4">
                <CreditCard className="h-5 w-5 text-[#237BFF]" />
                <h2 className="text-base font-extrabold text-[#172B4D]">
                  1. Seller Identity & CNIC Verification
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Poora Naam (As per CNIC) *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="e.g. Muhammad Zaid"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="03162802558"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="zaid@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Login Password *
                  </label>
                  <input
                    type="password"
                    name="password"
                    required
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    CNIC Number (Shanakhti Card Number) *
                  </label>
                  <input
                    type="text"
                    name="cnicNumber"
                    required
                    placeholder="42101-1234567-1"
                    value={formData.cnicNumber}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                  />
                </div>

                {/* CNIC Front File Input */}
                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    CNIC Front Photo (Gallery se Upload Karein) *
                  </label>
                  <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-[#CBD5E1] rounded-xl cursor-pointer bg-[#F8FAFC] hover:bg-[#F1F5F9] transition">
                    <div className="flex flex-col items-center justify-center pt-3 pb-3">
                      {cnicFront ? (
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#16834A]">
                          <FileCheck className="h-5 w-5" />
                          <span className="line-clamp-1">{cnicFront.name}</span>
                        </div>
                      ) : (
                        <>
                          <Upload className="w-6 h-6 text-[#237BFF] mb-1" />
                          <p className="text-xs text-[#64748B] font-medium">Gallery se photo choose karein</p>
                        </>
                      )}
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => setCnicFront(e.target.files?.[0] || null)}
                    />
                  </label>
                  <p className="mt-1 text-[11px] text-[#64748B]">Shanakhti card ke samne ka hissa</p>
                </div>

                {/* CNIC Back File Input */}
                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    CNIC Back Photo (Gallery se Upload Karein) *
                  </label>
                  <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-[#CBD5E1] rounded-xl cursor-pointer bg-[#F8FAFC] hover:bg-[#F1F5F9] transition">
                    <div className="flex flex-col items-center justify-center pt-3 pb-3">
                      {cnicBack ? (
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#16834A]">
                          <FileCheck className="h-5 w-5" />
                          <span className="line-clamp-1">{cnicBack.name}</span>
                        </div>
                      ) : (
                        <>
                          <Upload className="w-6 h-6 text-[#237BFF] mb-1" />
                          <p className="text-xs text-[#64748B] font-medium">Gallery se photo choose karein</p>
                        </>
                      )}
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => setCnicBack(e.target.files?.[0] || null)}
                    />
                  </label>
                  <p className="mt-1 text-[11px] text-[#64748B]">Shanakhti card ke pichhe ka hissa</p>
                </div>
              </div>
            </div>

            {/* 2. Shop Identity & Location */}
            <div>
              <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2 mb-4">
                <Store className="h-5 w-5 text-[#237BFF]" />
                <h2 className="text-base font-extrabold text-[#172B4D]">
                  2. Shop Details & Address
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Shop / Brand Ka Naam *
                  </label>
                  <input
                    type="text"
                    name="shopName"
                    required
                    placeholder="e.g. Al-Rehman Mobile Zone"
                    value={formData.shopName}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Plaza / Mall Select Karein *
                  </label>
                  <select
                    name="plazaName"
                    value={formData.plazaName}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF] bg-white"
                  >
                    {famousPlazas.map((plaza) => (
                      <option key={plaza} value={plaza}>
                        {plaza}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Floor *
                  </label>
                  <select
                    name="floor"
                    value={formData.floor}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF] bg-white"
                  >
                    <option value="Basement">Basement</option>
                    <option value="Lower Ground">Lower Ground</option>
                    <option value="Ground Floor">Ground Floor</option>
                    <option value="Mezzanine Floor">Mezzanine Floor</option>
                    <option value="1st Floor">1st Floor</option>
                    <option value="2nd Floor">2nd Floor</option>
                    <option value="3rd Floor">3rd Floor</option>
                    <option value="4th Floor or Above">4th Floor or Above</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Shop Number
                  </label>
                  <input
                    type="text"
                    name="shopNumber"
                    placeholder="e.g. Shop # G-14"
                    value={formData.shopNumber}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Mukammal Physical Address *
                  </label>
                  <input
                    type="text"
                    name="shopAddress"
                    required
                    placeholder="e.g. Star City Mall, Abdullah Haroon Road, Saddar Karachi"
                    value={formData.shopAddress}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                  />
                </div>
              </div>
            </div>

            {/* 3. Shop Photos & Media Upload */}
            <div>
              <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2 mb-4">
                <Upload className="h-5 w-5 text-[#237BFF]" />
                <h2 className="text-base font-extrabold text-[#172B4D]">
                  3. Shop Photo & Logo (Gallery Upload)
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Shop Ki Real Picture (Gallery se Upload Karein) *
                  </label>
                  <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-[#CBD5E1] rounded-xl cursor-pointer bg-[#F8FAFC] hover:bg-[#F1F5F9] transition">
                    <div className="flex flex-col items-center justify-center pt-3 pb-3">
                      {shopPhoto ? (
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#16834A]">
                          <FileCheck className="h-5 w-5" />
                          <span className="line-clamp-1">{shopPhoto.name}</span>
                        </div>
                      ) : (
                        <>
                          <Upload className="w-6 h-6 text-[#237BFF] mb-1" />
                          <p className="text-xs text-[#64748B] font-medium">Dukan ki photo choose karein</p>
                        </>
                      )}
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => setShopPhoto(e.target.files?.[0] || null)}
                    />
                  </label>
                  <p className="mt-1 text-[11px] text-[#64748B]">Dukan ke board ya samne ki picture</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Shop Logo (Gallery se Upload Karein)
                  </label>
                  <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-[#CBD5E1] rounded-xl cursor-pointer bg-[#F8FAFC] hover:bg-[#F1F5F9] transition">
                    <div className="flex flex-col items-center justify-center pt-3 pb-3">
                      {logo ? (
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#16834A]">
                          <FileCheck className="h-5 w-5" />
                          <span className="line-clamp-1">{logo.name}</span>
                        </div>
                      ) : (
                        <>
                          <Upload className="w-6 h-6 text-[#237BFF] mb-1" />
                          <p className="text-xs text-[#64748B] font-medium">Brand Logo choose karein</p>
                        </>
                      )}
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => setLogo(e.target.files?.[0] || null)}
                    />
                  </label>
                  <p className="mt-1 text-[11px] text-[#64748B]">Square ya PNG format recommended</p>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Shop Promotional Video (YouTube / Reel URL - Optional)
                  </label>
                  <input
                    type="url"
                    name="videoUrl"
                    placeholder="https://youtube.com/watch?v=..."
                    value={formData.videoUrl}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Shop / Business Description
                  </label>
                  <textarea
                    name="description"
                    rows={3}
                    placeholder="Apne karobar ke bare mein batayein (wholesale, retail, timing, deals)..."
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                  />
                </div>
              </div>
            </div>

            {/* 4. Payment & Receiving Accounts (EasyPaisa, JazzCash, Bank, Raast, QR) */}
            <div>
              <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2 mb-4">
                <Wallet className="h-5 w-5 text-[#16834A]" />
                <div>
                  <h2 className="text-base font-extrabold text-[#172B4D]">
                    4. Payment & Receiving Accounts (EasyPaisa, JazzCash, Bank, Raast & QR)
                  </h2>
                  <p className="text-[11px] text-[#64748B]">
                    Customers se direct online payment lene ke liye apne wallets aur bank details darj karein (Optional)
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    EasyPaisa Account Number
                  </label>
                  <input
                    type="tel"
                    name="easypaisaNumber"
                    placeholder="e.g. 0300-1234567"
                    value={formData.easypaisaNumber}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    JazzCash Account Number
                  </label>
                  <input
                    type="tel"
                    name="jazzcashNumber"
                    placeholder="e.g. 0301-1234567"
                    value={formData.jazzcashNumber}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Raast ID / Linked Mobile Number
                  </label>
                  <input
                    type="text"
                    name="raastId"
                    placeholder="e.g. 03162802558"
                    value={formData.raastId}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Bank Name (Meezan, HBL, Alfalah, UBL, etc.)
                  </label>
                  <input
                    type="text"
                    name="bankName"
                    placeholder="e.g. Meezan Bank"
                    value={formData.bankName}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Bank Account Title (Account Holder Name)
                  </label>
                  <input
                    type="text"
                    name="bankAccountTitle"
                    placeholder="e.g. Al-Rehman Mobile Zone"
                    value={formData.bankAccountTitle}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Bank Account Number / IBAN
                  </label>
                  <input
                    type="text"
                    name="bankAccountNumber"
                    placeholder="e.g. PK00MEZN0000000000000000"
                    value={formData.bankAccountNumber}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                  />
                </div>

                {/* Payment QR Code Upload */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Payment QR Code Image (Raast / EasyPaisa / JazzCash / Bank QR)
                  </label>
                  <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-[#CBD5E1] rounded-xl cursor-pointer bg-[#F8FAFC] hover:bg-[#F1F5F9] transition">
                    <div className="flex flex-col items-center justify-center pt-3 pb-3">
                      {paymentQr ? (
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#16834A]">
                          <FileCheck className="h-5 w-5" />
                          <span className="line-clamp-1">{paymentQr.name}</span>
                        </div>
                      ) : (
                        <>
                          <QrCode className="w-6 h-6 text-[#16834A] mb-1" />
                          <p className="text-xs text-[#64748B] font-medium">Apna Payment QR Code upload karein</p>
                        </>
                      )}
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => setPaymentQr(e.target.files?.[0] || null)}
                    />
                  </label>
                  <p className="mt-1 text-[11px] text-[#64748B]">
                    Buyers direct QR scan karke aapke account mein payment bhej sakenge
                  </p>
                </div>
              </div>
            </div>

            {/* Submission CTA */}
            <div className="pt-4 border-t border-[#E2E8F0]">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#237BFF] py-4 px-6 text-base font-bold text-white shadow-md transition hover:bg-[#16834A] active:scale-95 disabled:opacity-50"
              >
                <span>{loading ? "Photos & Account Details Save Ho Rahi Hain..." : "Submit & Activate 45 Free Weekly Ads"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-3 text-center text-xs text-[#64748B]">
                Aapka CNIC data aur photos 100% confidential hain, sirf verification purposes ke liye use hongi.
              </p>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}