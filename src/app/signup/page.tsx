"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Store, Lock, Mail, User, Phone, ArrowRight } from "lucide-react";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Signup fail ho gaya.");

      router.push("/");
      router.refresh();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Ghair mutawaqqe masla hua.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F9FF] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F2036] text-white shadow-md mb-3">
            <Store className="h-6 w-6 text-[#237BFF]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#172B4D]">
            Saddar Mall Naya Account
          </h2>
          <p className="mt-1 text-xs text-[#64748B]">
            Khareedaron aur buyers ke liye muft registration
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-sm">
          {error && (
            <div className="mb-5 rounded-xl bg-red-50 border border-red-200 p-3 text-xs font-bold text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#172B4D] mb-1">
                Poora Naam
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="Muhammad Zaid"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 pl-10 text-sm text-[#172B4D] outline-none focus:border-[#237BFF]"
                />
                <User className="absolute left-3 top-3 h-4 w-4 text-[#64748B]" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#172B4D] mb-1">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="zaid@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 pl-10 text-sm text-[#172B4D] outline-none focus:border-[#237BFF]"
                />
                <Mail className="absolute left-3 top-3 h-4 w-4 text-[#64748B]" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#172B4D] mb-1">
                Mobile Number
              </label>
              <div className="relative">
                <input
                  type="tel"
                  placeholder="03162802558"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 pl-10 text-sm text-[#172B4D] outline-none focus:border-[#237BFF]"
                />
                <Phone className="absolute left-3 top-3 h-4 w-4 text-[#64748B]" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#172B4D] mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2.5 pl-10 text-sm text-[#172B4D] outline-none focus:border-[#237BFF]"
                />
                <Lock className="absolute left-3 top-3 h-4 w-4 text-[#64748B]" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#237BFF] py-3 px-4 text-sm font-bold text-white shadow-md transition hover:bg-[#16834A] active:scale-95 disabled:opacity-50"
            >
              <span>{loading ? "Account Ban Raha Hai..." : "Register Account"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#E2E8F0] text-center text-xs text-[#64748B]">
            Pehle se account hai?{" "}
            <Link href="/login" className="font-bold text-[#237BFF] hover:underline">
              Login Karein
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}