"use client";

import Link from "next/link";
import {
  ShoppingBag,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Truck,
  Headphones,
  Award,
  Megaphone,
  Heart,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#051325] text-white pt-12 pb-6 border-t border-white/10 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        
        {/* 1. TOP 5 COLUMNS - EXACT SPACING & PROPORTION MATCHING IMAGE */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-6 pb-12 border-b border-white/10">
          
          {/* Column 1: Brand Info & Social Icons */}
          <div className="w-full lg:w-[28%] space-y-4 shrink-0">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#237BFF] text-white shadow-md shrink-0">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xl font-black tracking-tight leading-none text-white">
                  Saddar Mall <span className="text-[#237BFF]">Karachi</span>
                </div>
                <span className="text-[11px] text-[#94A3B8] font-medium block mt-1">
                  Karachi Ki Har Shop, Ab Online!
                </span>
              </div>
            </Link>

            <p className="text-xs text-[#94A3B8] leading-relaxed max-w-sm">
              Saddar Mall Karachi ek online marketplace hai jahan har koi apni free shop bana sakta hai aur 45 Free Weekly Ads ke sath apne products aur services ko promote kar sakta hai.
            </p>

            {/* Social Icons in Official Original Brand Colors */}
            <div className="flex items-center gap-2.5 pt-1">
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                title="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-md hover:scale-110 hover:brightness-110 transition-all duration-200"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                title="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-md hover:scale-110 hover:brightness-110 transition-all duration-200"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                title="TikTok"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#000000] text-white border border-white/20 shadow-md hover:scale-110 hover:border-[#25F4EE] transition-all duration-200"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                title="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF0000] text-white shadow-md hover:scale-110 hover:brightness-110 transition-all duration-200"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              {/* X / Twitter */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                title="X"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0F1419] text-white border border-white/20 shadow-md hover:scale-110 hover:border-white transition-all duration-200"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>

            {/* Contacts */}
            <div className="space-y-2 pt-2 text-xs text-[#CBD5E1]">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#237BFF]/10 text-[#237BFF] shrink-0">
                  <Phone className="h-3.5 w-3.5" />
                </div>
                <span>+92 300 1234567</span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#237BFF]/10 text-[#237BFF] shrink-0">
                  <Mail className="h-3.5 w-3.5" />
                </div>
                <span>info@saddarmallkarachi.pk</span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#237BFF]/10 text-[#237BFF] shrink-0">
                  <MapPin className="h-3.5 w-3.5" />
                </div>
                <span>Saddar, Karachi, Pakistan</span>
              </div>
            </div>
          </div>

          {/* 3 Middle Columns Container */}
          <div className="w-full lg:w-[42%] flex flex-wrap sm:flex-nowrap justify-between gap-6">
            {/* Column 2: Quick Links */}
            <div className="w-1/3 min-w-[120px] space-y-3">
              <h4 className="text-sm font-extrabold text-white tracking-wide">Quick Links</h4>
              <ul className="space-y-2 text-xs text-[#94A3B8]">
                {[
                  { name: "Home", href: "/" },
                  { name: "Shops", href: "/browse" },
                  { name: "Categories", href: "/categories" },
                  { name: "Deals", href: "/browse?filter=deals" },
                  { name: "Become a Seller", href: "/open-shop" },
                  { name: "Plazas Directory", href: "/plazas" },
                  { name: "Blog", href: "/blog" },
                  { name: "Contact Us", href: "/contact" },
                ].map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 hover:text-[#237BFF] transition-colors"
                    >
                      <ChevronRight className="h-3 w-3 text-[#237BFF]" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: For Buyers */}
            <div className="w-1/3 min-w-[120px] space-y-3">
              <h4 className="text-sm font-extrabold text-white tracking-wide">For Buyers</h4>
              <ul className="space-y-2 text-xs text-[#94A3B8]">
                {[
                  { name: "How to Buy", href: "/how-to-buy" },
                  { name: "Shipping Info", href: "/shipping-info" },
                  { name: "Return & Refund Policy", href: "/return-policy" },
                  { name: "Secure Payments", href: "/secure-payments" },
                  { name: "Help & Support", href: "/help" },
                  { name: "FAQs", href: "/faqs" },
                  { name: "Terms & Conditions", href: "/terms" },
                  { name: "Privacy Policy", href: "/privacy" },
                ].map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 hover:text-[#237BFF] transition-colors"
                    >
                      <ChevronRight className="h-3 w-3 text-[#237BFF]" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: For Sellers */}
            <div className="w-1/3 min-w-[120px] space-y-3">
              <h4 className="text-sm font-extrabold text-white tracking-wide">For Sellers</h4>
              <ul className="space-y-2 text-xs text-[#94A3B8]">
                {[
                  { name: "Seller Dashboard", href: "/dashboard" },
                  { name: "Add New Listing", href: "/dashboard/post-ad" },
                  { name: "Manage Shop", href: "/dashboard" },
                  { name: "45 Free Weekly Ads", href: "/open-shop" },
                  { name: "Seller Guidelines", href: "/faqs" },
                  
                  { name: "Payment Information", href: "/pricing" },
                  { name: "Support Center", href: "/help" },
                  { name: "Start Selling Now", href: "/open-shop" },
                ].map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 hover:text-[#237BFF] transition-colors"
                    >
                      <ChevronRight className="h-3 w-3 text-[#237BFF]" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 5: Newsletter & WIDE Horizontal Free Shop Promo Card */}
          <div className="w-full lg:w-[30%] space-y-4 shrink-0">
            <div>
              <h4 className="text-sm font-extrabold text-white tracking-wide">Subscribe to Our Newsletter</h4>
              <p className="text-[11px] text-[#94A3B8] mt-1 leading-snug">
                Get the latest deals, offers and updates directly in your inbox.
              </p>
            </div>

            {/* Newsletter Input Box */}
            <form onSubmit={(e) => e.preventDefault()} className="relative flex items-center bg-white rounded-xl p-1 shadow-sm">
              <Mail className="h-4 w-4 text-[#94A3B8] ml-2.5 mr-1.5 shrink-0" />
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full bg-transparent text-[11px] text-[#0F172A] placeholder-[#94A3B8] outline-none font-medium"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#237BFF] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#16834A] transition shrink-0 active:scale-95"
              >
                Subscribe
              </button>
            </form>

            {/* WIDE HORIZONTAL PROMO CARD */}
            <Link
              href="/open-shop"
              className="block w-full rounded-2xl bg-gradient-to-r from-[#0055D4] via-[#0E66ED] to-[#237BFF] p-4 text-white shadow-lg border border-white/20 hover:brightness-105 transition"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 shrink-0">
                    <Megaphone className="h-5 w-5 text-white" />
                  </div>
                  <div className="min-w-0">
                    <h5 className="text-xs font-black leading-tight">
                      Free Shop + 45 Free Weekly Ads
                    </h5>
                    <p className="text-[10px] text-white/90 leading-tight mt-1 line-clamp-2">
                      Apni online shop banayein aur 45 Free Weekly Ads ka faida uthayein!
                    </p>
                  </div>
                </div>

                {/* 100% FREE Badge */}
                <div className="rounded-xl bg-[#FFD84D] px-2.5 py-1.5 text-center shrink-0 shadow-sm">
                  <span className="block text-[9px] font-black text-[#0F2036] leading-none uppercase">100%</span>
                  <span className="block text-[8px] font-black text-[#0F2036] leading-none mt-0.5">FREE</span>
                </div>
              </div>
            </Link>
          </div>

        </div>

        {/* 2. TRUST BENEFITS 4-ICONS BAR */}
        <div className="py-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-b border-white/10">
          
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#237BFF] text-white shadow-md shrink-0">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-white">Safe & Secure</h5>
              <p className="text-[11px] text-[#94A3B8]">Your data is always protected</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#237BFF] text-white shadow-md shrink-0">
              <Truck className="h-6 w-6" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-white">Fast Delivery</h5>
              <p className="text-[11px] text-[#94A3B8]">Quick and reliable shipping</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#237BFF] text-white shadow-md shrink-0">
              <Headphones className="h-6 w-6" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-white">24/7 Support</h5>
              <p className="text-[11px] text-[#94A3B8]">We are here to help you</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#237BFF] text-white shadow-md shrink-0">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-white">Trusted Marketplace</h5>
              <p className="text-[11px] text-[#94A3B8]">Shop with confidence</p>
            </div>
          </div>

        </div>

        {/* 3. BOTTOM COPYRIGHT & SUB-LINKS BAR */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>© 2025 Saddar Mall Karachi. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px]">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <span className="text-white/20">|</span>
            <Link href="/about" className="hover:text-white transition">About Us</Link>
            <span className="text-white/20">|</span>
            <Link href="/privacy" className="hover:text-white transition">Privacy</Link>
            <span className="text-white/20">|</span>
            <Link href="/terms" className="hover:text-white transition">Terms</Link>
            <span className="text-white/20">|</span>
            <Link href="/contact" className="hover:text-white transition">Contact</Link>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-[#CBD5E1]">
            <span>Made with</span>
            <Heart className="h-3.5 w-3.5 fill-[#237BFF] text-[#237BFF]" />
            <span>in Karachi</span>
          </div>
        </div>

      </div>
    </footer>
  );
}