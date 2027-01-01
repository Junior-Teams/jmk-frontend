import type { Metadata } from "next";

import AboutUs from "@/components/landing/About";
import AIIntegrations from "@/components/landing/AIIntegrations";
import AgentLoop from "@/components/landing/AgentLoop";
import AgentShowcase from "@/components/landing/AgentShowcase";
import Faq from "@/components/landing/Faq";
import LandingFeatures from "@/components/landing/Features";
import Hero from "@/components/landing/Hero";
import AdBudgetCalculator from "@/components/landing/AdBudgetCalculator";
import IntegrationMarquee from "@/components/landing/IntegrationMarquee";
import MarketingAI from "@/components/landing/MarketingAI";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <>
      <Hero />
      <AboutUs />
      <AIIntegrations />
      <LandingFeatures />
      <MarketingAI />
      <AgentShowcase />
      <AgentLoop />
      <AdBudgetCalculator />
      <IntegrationMarquee />
      <Faq/>
    </>
  );
}
