"use client";

import * as React from "react";
import { HeroSection, StartupAuditSection } from "@/components/hero-section";
import { Testimonials } from "@/components/testimonials";
import { LogoMarquee } from "@/components/logo-marquee";
import { ProblemStatement } from "@/components/problem-statement";
import { ValidationSandbox } from "@/components/validation-sandbox";
import { StackedCards } from "@/components/stacked-cards";
import { FaqSection } from "@/components/faq-section";
import { CtaSection } from "@/components/cta-section";
import { YashiSidekickPill } from "@/components/yashi-sidekick-pill";

export default function HomePage() {
  // Ensure top-of-page landing on fresh reload
  React.useEffect(() => {
    if (typeof window !== "undefined" && !window.location.hash) {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, []);

  return (
    <div className="flex-1 flex flex-col items-center justify-start w-full relative">
      {/* 1. Hero (100vh Pinned Laptop Portal & 41-Frame Alpha Scrubbing) */}
      <HeroSection />

      {/* 2. Social Proof (Founder Proof Cards & 100+ Live Data Sources Marquee) */}
      <Testimonials />
      <LogoMarquee />

      {/* 3. Problem Statement (The Real Cost of Building in the Dark) */}
      <ProblemStatement />

      {/* 4. Solution / Value (15-Page Startup Audit 3D Tilt Preview & Interactive Validation Sandbox) */}
      <StartupAuditSection />
      <ValidationSandbox />

      {/* 5. How It Works (3 Steps: Sticky Stacked Cards 01, 02, 03) */}
      <StackedCards />

      {/* 6. FAQs (Interactive Radix Accordion answering founder objections) */}
      <FaqSection />

      {/* 7. Final Benefit-Driven CTA */}
      <CtaSection />

      {/* Persistent Floating Bottom-Right Yashi Avatar Pill on Scroll */}
      <YashiSidekickPill />
    </div>
  );
}
