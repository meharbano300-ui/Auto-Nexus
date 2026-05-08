import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhatWeAreSection from "@/components/WhatWeAreSection";
import HorizontalScrollSection from "@/components/HorizontalScrollSection";
import WeBelieveSection from "@/components/WeBelieveSection";
import PoweredBySection from "@/components/PoweredBySection";
import TrustedPartnersSection from "@/components/TrustedPartnersSection";
import PortfolioSection from "@/components/PortfolioSection";
import IdeasSection from "@/components/IdeasSection";
import InteractiveCubesSection from "@/components/InteractiveCubesSection";
import AnimatedFooter from "@/components/AnimatedFooter";

const Index = () => {
  return (
    <div className="relative bg-background">
      <Navbar />
      <HeroSection />
      <WhatWeAreSection />
      <HorizontalScrollSection />
      <WeBelieveSection />
      <PoweredBySection />
      <TrustedPartnersSection />
      <PortfolioSection />
      <IdeasSection />
      <InteractiveCubesSection />
      <AnimatedFooter />
    </div>
  );
};

export default Index;
