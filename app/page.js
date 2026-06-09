import HeroSection from "@/components/homepage/HeroSection";
import TrustBar from "@/components/homepage/TrustBar";
import CategoryGrid from "@/components/homepage/CategoryGrid";
import FeaturedProducts from "@/components/homepage/FeaturedProducts";
import LeatherSection from "@/components/homepage/LeatherSection";
import CraftSection from "@/components/homepage/CraftSection";
import CustomSection from "@/components/homepage/CustomSection";
import ClosingCTA from "@/components/homepage/ClosingCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <CategoryGrid />
      <FeaturedProducts />
      <LeatherSection />
      <CraftSection />
      <CustomSection />
      <ClosingCTA />
    </>
  );
}
