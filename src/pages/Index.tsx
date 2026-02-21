import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components//StatsSection";
import FeaturedLayouts from "@/components/FeaturedLayouts";
import InvestmentBenefitsSection from "@/components/InvestmentBenefitsSection";
import TrustSection from "@/components/TrustSection";
import CTABanner from "@/components/CTABanner";

const Index = () => {
  return (
    <main>
      <h1 className="sr-only">
        BABA REALTORS — DTCP Approved Gated Community Plots in Prime Growth Corridors
      </h1>

      <HeroSection />
      <StatsSection />
    
      <TrustSection />
      <FeaturedLayouts />
      <CTABanner />
    </main>
  );
};

export default Index;