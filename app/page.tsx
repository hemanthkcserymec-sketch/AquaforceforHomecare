"use client";

import { useEffect } from "react";
import "@/components/homecare/homecare.css";
import Header from "@/components/Header";
import SaleTicker from "@/components/SaleTicker";
import StatsBar from "@/components/StatsBar";
import Footer from "@/components/Footer";
import MobileStickyBuyBar from "@/components/MobileStickyBuyBar";
import { HomeHeroSection } from "@/components/homecare/HomeHeroSection";
import { HomeWhySection } from "@/components/homecare/HomeWhySection";
import { HomeFeaturesSection } from "@/components/homecare/HomeFeaturesSection";
import { HomeLimitsSection } from "@/components/homecare/HomeLimitsSection";
import { HomeHowItWorksSection } from "@/components/homecare/HomeHowItWorksSection";
import { HomeUseCasesSection } from "@/components/homecare/HomeUseCasesSection";
import { HomeVacuumSection } from "@/components/homecare/HomeVacuumSection";
import { HomeComparisonSection } from "@/components/homecare/HomeComparisonSection";
import { HomeTestimonialsSection } from "@/components/homecare/HomeTestimonialsSection";
import { HomeFinalCtaSection } from "@/components/homecare/HomeFinalCtaSection";

export default function Home() {
  useEffect(() => {
    if (typeof window !== "undefined" && !window.location.hash) {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <main>
      <Header />
      <div className="relative z-[2] bg-white lg:shadow-[0_30px_60px_rgba(0,0,0,0.4)]">
        <HomeHeroSection />
        <SaleTicker />
        <StatsBar />
        <div className="aquaforce-page" data-node-id="2106:2">
          <HomeWhySection />
          <HomeFeaturesSection />
          <HomeLimitsSection />
          <HomeHowItWorksSection />
          <HomeUseCasesSection />
          <HomeVacuumSection />
          <HomeComparisonSection />
          <HomeTestimonialsSection />
          <HomeFinalCtaSection />
        </div>
      </div>
      <Footer stickyReveal />
      <MobileStickyBuyBar />
    </main>
  );
}
