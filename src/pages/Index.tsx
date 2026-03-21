import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components//StatsSection";
import FeaturedLayouts from "@/components/FeaturedLayouts";
import InvestmentBenefitsSection from "@/components/InvestmentBenefitsSection";
import TrustSection from "@/components/TrustSection";
import CTABanner from "@/components/CTABanner";
import { Helmet } from 'react-helmet-async';

const Index = () => {
  return (
    
    <main>
      <Helmet>
        <title>DTCP Approved Plots in Ambattur | Baba Realtors</title>
        <meta name="description" content="Looking for premium plots in Ambattur? Baba Realtors offers the best DTCP approved land and gated community layouts for your dream home or investment." />
      </Helmet>
      <h1 className="sr-only">
        BABA REALTORS — DTCP Approved Gated Community Plots in Prime Growth Corridors
      </h1>

      <HeroSection />
      <StatsSection />
    
      <TrustSection />
      <FeaturedLayouts/>
      <CTABanner />
    </main>
  );
};

export default Index;