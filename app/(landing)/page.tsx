import AboutUs from "@/components/landing/About";
import Faq from "@/components/landing/Faq";
import LandingFeatures from "@/components/landing/Features";
import Hero from "@/components/landing/Hero";
import MarketingAI from "@/components/landing/MarketingAI";

export default function Page() {
  return (
    <>
      <Hero />
      <AboutUs />
      <LandingFeatures />
      <MarketingAI />
      <Faq/>
    </>
  );
}
