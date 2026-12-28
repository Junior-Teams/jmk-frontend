import type { Metadata } from "next";

import AboutUs from "@/components/landing/About";
import Faq from "@/components/landing/Faq";
import LandingFeatures from "@/components/landing/Features";
import Hero from "@/components/landing/Hero";
import MarketingAI from "@/components/landing/MarketingAI";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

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
