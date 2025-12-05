import FAQ from "@/components/landing/FAQ";
import FinalCTA from "@/components/landing/FinalCTA";
import ForWhom from "@/components/landing/ForWhom";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import Navbar from "@/components/landing/navbar/Navbar";
import PlanComparison from "@/components/landing/PlanComparison";
import Pricing from "@/components/landing/Pricing";
import Testimonials from "@/components/landing/Testimonials";
import TrustedBy from "@/components/landing/TrustedBy";
import WhatWeDo from "@/components/landing/WhatWeDo";
import WhyStarms from "@/components/landing/WhyStarms";

export default function LandingPage() {
  return (
    <div className="landing-root min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="min-h-screen">
        <Hero />
        <WhatWeDo />
        <ForWhom />
        <HowItWorks />
        <WhyStarms />
        <TrustedBy />
        <Testimonials />
        <Pricing />
        <PlanComparison />
        <FAQ />
        <FinalCTA />
      </div>
    </div>
  );
}
