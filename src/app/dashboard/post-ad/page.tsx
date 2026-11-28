"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Upload,
  X,
  Flame,
  Zap,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  DollarSign,
  Tag,
  Layers,
  ArrowRight,
} from "lucide-react";

const marketplaceCategories = [
  { name: "Electronics & Tech", slug: "electronics" },
  { name: "Mobile Phones & Tabs", slug: "mobile-phones" },
  { name: "Mobile Accessories", slug: "mobile-accessories" },
  { name: "Fashion & Garments", slug: "fashion" },
  { name: "Shoes & Footwear", slug: "shoes" },
  { name: "Computers & Laptops", slug: "computers" },
  { name: "Watches & Opticals", slug: "watches" },
  { name: "Beauty & Cosmetics", slug: "beauty" },
  { name: "Kitchen & Crockery", slug: "crockery" },
  { name: "Home & Furniture", slug: "home-furniture" },
  { name: "Sports & Fitness", slug: "sports" },
  { name: "Grocery & Wholesale", slug: "grocery" },
];

export default function PostNewAdPage() {
  const [formData, setFormData] = useState({
    title: "",
    categorySlug: marketplaceCategories[0].slug,
    price: "",
    description: "",
    boostType: "STANDARD", // STANDARD | HOT | SUPER_HOT
  });

  // Shop demo balance (Context/Auth se connected)
  const [shopBalance] = useState({
    id: "shop_123", // Replace with real logged-in seller shop ID
    adsUsed: 8,
    totalAllowed: 45,
    hotCredits: 50,
    superHotCredits: 25,
  });

  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Gallery Multi-File Handler
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const selectedFiles = Array.from(e.target.files);
    const combinedFiles = [...images, ...selectedFiles].slice(0, 8); // Max 8 photos
    setImages(combinedFiles);

    // Create object URLs for thumbnail preview
    const newPreviews = combinedFiles.map((file) => URL.createObjectURL(file));
    setImagePreviews(newPreviews);
  };

  const removeImage = (index: number) => {
    const updatedFiles = images.filter((_, i) => i !== index);
    const updatedPreviews = imagePreviews.filter((_, i) => i !== index);
    setImages(updatedFiles);
    setImagePreviews(updatedPreviews);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);

    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("categorySlug", formData.categorySlug);
      data.append("price", formData.price);
      data.append("description", formData.description);
      data.append("boostType", formData.boostType);
      data.append("shopId", shopBalance.id);

      images.forEach((file) => {
        data.append("images", file);
      });

      const res = await fetch("/api/listings", {
        method: "POST",
        body: data,
      });

      const resData = await res.json();

      if (!res.ok) {
        throw new Error(resData.error || "Ad post karne mein masla hua.");
      }

      setFeedback({ type: "success", text: resData.message });

      // Reset form
      setFormData({
        title: "",
        categorySlug: marketplaceCategories[0].slug,
        price: "",
        description: "",
        boostType: "STANDARD",
      });
      setImages([]);
      setImagePreviews([]);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setFeedback({ type: "error", text: err.message });
      } else {
        setFeedback({ type: "error", text: "Ghair mutawaqqe masla hua." });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F9FF] py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        
        {/* Navigation Bar */}
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#237BFF] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Seller Dashboard Par Wapis Jayein</span>
          </Link>

          <div className="flex items-center gap-3 text-xs font-semibold text-[#64748B]">
            <span>
              Quota: <strong className="text-[#172B4D]">{45 - shopBalance.adsUsed}</strong>/45 Weekly Ads Baqi
            </span>
          </div>
        </div>

        {/* Top Banner */}
        <div className="rounded-2xl bg-[#0F2036] text-white p-6 sm:p-8 mb-8 shadow-sm">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E7F8EE] px-3 py-1 text-xs font-bold text-[#16834A] mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            45 Free Weekly Ads Allowance
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Naya Product / Ad Post Karein
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
            Saddar Mall Karachi par apni product details darj karein aur direct khareedaron se rabta hasil karein.
          </p>
        </div>

        {/* Feedback Alert */}
        {feedback && (
          <div
            className={`mb-6 rounded-xl p-4 text-sm font-bold border flex items-center gap-2 ${
              feedback.type === "success"
                ? "bg-[#E7F8EE] border-[#16834A]/30 text-[#16834A]"
                : "bg-red-50 border-red-200 text-red-600"
            }`}
          >
            {feedback.type === "success" && <CheckCircle2 className="h-5 w-5 shrink-0" />}
            <span>{feedback.text}</span>
          </div>
        )}

        {/* Post Ad Form */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-10 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Section 1: Product Photos Gallery */}
            <div>
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2 mb-4">
                <h2 className="text-base font-extrabold text-[#172B4D] flex items-center gap-2">
                  <Upload className="h-5 w-5 text-[#237BFF]" />
                  <span>1. Product Photos (Gallery Upload)</span>
                </h2>
                <span className="text-xs text-[#64748B]">Max 8 Photos</span>
              </div>

              {/* Upload Dropzone */}
              <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-[#CBD5E1] rounded-2xl cursor-pointer bg-[#F8FAFC] hover:bg-[#F1F5F9] transition">
                <div className="flex flex-col items-center justify-center p-4 text-center">
                  <Upload className="w-8 h-8 text-[#237BFF] mb-2" />
                  <p className="text-sm font-bold text-[#172B4D]">
                    Mobile ya Computer ki Gallery se Photos Choose Karein
                  </p>
                  <p className="text-xs text-[#64748B] mt-1">
                    PNG, JPG, JPEG (Multiple photos select kar sakte hain)
                  </p>
                </div>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageSelect}
                />
              </label>

              {/* Thumbnail Previews Grid */}
              {imagePreviews.length > 0 && (
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
                  {imagePreviews.map((src, index) => (
                    <div
                      key={index}
                      className="relative aspect-square rounded-xl overflow-hidden border border-[#E2E8F0] group shadow-sm bg-gray-50"
                    >
                      <img
                        src={src}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-1 right-1 h-6 w-6 rounded-full bg-red-600 text-white flex items-center justify-center shadow-md hover:bg-red-700 transition"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Section 2: Details & Pricing */}
            <div>
              <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2 mb-4">
                <Tag className="h-5 w-5 text-[#237BFF]" />
                <h2 className="text-base font-extrabold text-[#172B4D]">
                  2. Product Info & Pricing
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Product / Ad Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. iPhone 15 Pro Max 256GB Dual SIM Titanium Blue"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Category Select Karein *
                  </label>
                  <select
                    value={formData.categorySlug}
                    onChange={(e) => setFormData({ ...formData, categorySlug: e.target.value })}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF] bg-white"
                  >
                    {marketplaceCategories.map((cat) => (
                      <option key={cat.slug} value={cat.slug}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Price (Pakistani Rupees) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-xs font-bold text-[#64748B]">
                      PKR
                    </span>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 85000"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="w-full rounded-lg border border-[#E2E8F0] pl-12 pr-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#172B4D] mb-1">
                    Product Description / Tafseelat
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Item ki condition, warranty, color, specs, aur shop delivery/pickup details darj karein..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 text-sm text-[#172B4D] outline-none focus:border-[#237BFF] focus:ring-1 focus:ring-[#237BFF]"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Instant Boosting using Free Gift Credits */}
            <div>
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2 mb-4">
                <h2 className="text-base font-extrabold text-[#172B4D] flex items-center gap-2">
                  <Zap className="h-5 w-5 text-[#FFD84D]" />
                  <span>3. Ad Promotion & Boost (Free Gift Credits)</span>
                </h2>
                <span className="text-xs font-bold text-[#16834A]">
                  50 HOT & 25 SUPER HOT Available
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Standard Free Option */}
                <label
                  className={`cursor-pointer rounded-xl border p-4 transition flex flex-col justify-between ${
                    formData.boostType === "STANDARD"
                      ? "border-[#237BFF] bg-[#F5F9FF] shadow-sm"
                      : "border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]"
                  }`}
                >
                  <div>
                    <input
                      type="radio"
                      name="boostType"
                      value="STANDARD"
                      checked={formData.boostType === "STANDARD"}
                      onChange={() => setFormData({ ...formData, boostType: "STANDARD" })}
                      className="sr-only"
                    />
                    <span className="text-xs font-bold uppercase text-[#64748B] block">
                      Standard
                    </span>
                    <h3 className="text-sm font-extrabold text-[#172B4D] mt-1">
                      Free Regular Ad
                    </h3>
                    <p className="text-[11px] text-[#64748B] mt-2 leading-relaxed">
                      45 weekly free quota se 1 ad post hoga. Regular category placement.
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-bold text-[#237BFF]">
                    0 Credits Required
                  </span>
                </label>

                {/* HOT Boost Option */}
                <label
                  className={`cursor-pointer rounded-xl border p-4 transition flex flex-col justify-between ${
                    formData.boostType === "HOT"
                      ? "border-amber-500 bg-amber-50/70 shadow-sm"
                      : "border-[#E2E8F0] bg-white hover:bg-amber-50/30"
                  }`}
                >
                  <div>
                    <input
                      type="radio"
                      name="boostType"
                      value="HOT"
                      checked={formData.boostType === "HOT"}
                      onChange={() => setFormData({ ...formData, boostType: "HOT" })}
                      className="sr-only"
                    />
                    <div className="flex items-center gap-1.5">
                      <Flame className="h-4 w-4 text-amber-500" />
                      <span className="text-xs font-black uppercase text-amber-800">
                        HOT DEAL
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-[#172B4D] mt-1">
                      Category Top Boost
                    </h3>
                    <p className="text-[11px] text-[#64748B] mt-2 leading-relaxed">
                      Category aur search mein uper yellow highlight ke sath show hoga (7 Days).
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-bold text-amber-700">
                    Use 1 Hot Credit ({shopBalance.hotCredits} Baqi)
                  </span>
                </label>

                {/* SUPER HOT Spotlight Option */}
                <label
                  className={`cursor-pointer rounded-xl border p-4 transition flex flex-col justify-between ${
                    formData.boostType === "SUPER_HOT"
                      ? "border-rose-600 bg-rose-50/70 shadow-sm"
                      : "border-[#E2E8F0] bg-white hover:bg-rose-50/30"
                  }`}
                >
                  <div>
                    <input
                      type="radio"
                      name="boostType"
                      value="SUPER_HOT"
                      checked={formData.boostType === "SUPER_HOT"}
                      onChange={() => setFormData({ ...formData, boostType: "SUPER_HOT" })}
                      className="sr-only"
                    />
                    <div className="flex items-center gap-1.5">
                      <Zap className="h-4 w-4 text-rose-600" />
                      <span className="text-xs font-black uppercase text-rose-800">
                        SUPER HOT #1
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-[#172B4D] mt-1">
                      Homepage Spotlight
                    </h3>
                    <p className="text-[11px] text-[#64748B] mt-2 leading-relaxed">
                      Saddar Mall homepage aur plaza par sab se top pin position (14 Days).
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-bold text-rose-700">
                    Use 1 Super Hot Credit ({shopBalance.superHotCredits} Baqi)
                  </span>
                </label>
              </div>
            </div>

            {/* Submission CTA */}
            <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
              <Link
                href="/dashboard"
                className="rounded-xl border border-[#E2E8F0] px-5 py-3.5 text-xs font-bold text-[#64748B] hover:bg-gray-100 transition"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={loading}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl bg-[#237BFF] py-3.5 px-8 text-sm font-bold text-white shadow-md transition hover:bg-[#16834A] active:scale-95 disabled:opacity-50"
              >
                <span>{loading ? "Product Live Ho Raha Hai..." : "Product Live Karein"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}