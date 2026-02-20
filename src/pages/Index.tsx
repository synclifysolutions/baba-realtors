import HeroSection from "@/components/HeroSection";
import WhyInvestSection from "@/components/WhyInvestSection";
import FeaturedLayouts from "@/components/FeaturedLayouts";
import InvestmentBenefitsSection from "@/components/InvestmentBenefitsSection";
import TrustSection from "@/components/TrustSection";
import CTABanner from "@/components/CTABanner";

const Index = () => {
  return (
    <main>
      <h1 className="sr-only">
        LandMark Estates — DTCP Approved Gated Community Plots in Prime Growth Corridors
      </h1>
      <HeroSection />
      <WhyInvestSection />
      <FeaturedLayouts />
      <InvestmentBenefitsSection />
      <TrustSection />
      <CTABanner />
    </main>
  );
};

export default Index;
