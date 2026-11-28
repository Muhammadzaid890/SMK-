import HeroSection from "@/components/HeroSection";
import CategoriesSection from "@/components/CategoriesSection";
import FeaturedShopsSection from "@/components/FeaturedShopsSection";
import PopularProductsSection from "@/components/PopularProductsSection";
import FreeAdsBanner from "@/components/FreeAdsBanner";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      <HeroSection />
      <CategoriesSection />
      <FeaturedShopsSection />
      <PopularProductsSection />
      <FreeAdsBanner />
    </main>
  );
}