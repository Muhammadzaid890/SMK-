import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Saddar Mall Karachi | Karachi Ki Har Shop, Ab Online!",
    template: "%s | Saddar Mall Karachi",
  },
  description: "Karachi's largest online marketplace. Open your digital shop, list 45 Free Weekly Ads, and connect directly with buyers across Karachi.",
  keywords: ["Saddar Mall Karachi", "Online Shopping Karachi", "Free Classified Ads Karachi", "Open Free Shop"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="min-h-screen bg-white text-[#172B4D] antialiased flex flex-col justify-between">
        <div>
          <Header />
          <main>{children}</main>
        </div>
        <Footer />
      </body>
    </html>
  );
}