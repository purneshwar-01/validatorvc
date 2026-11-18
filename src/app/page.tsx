import * as React from "react";
import { HeroSection, StartupKundaliSection } from "@/components/hero-section";
import { StackedCards } from "@/components/stacked-cards";
import { ValidationSandbox } from "@/components/validation-sandbox";
import { LogoMarquee } from "@/components/logo-marquee";
import { Testimonials } from "@/components/testimonials";
import { FaqSection } from "@/components/faq-section";
import { YashiSidekickPill } from "@/components/yashi-sidekick-pill";

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-start w-full relative">
      {/* 1. Full-Viewport Pinned Hero (100vh, pin: true) & 3-Stage Laptop Portal */}
      <HeroSection />

      {/* 2. Startup Kundali 3D Tilt Report Preview (Inside Laptop Portal Landing) */}
      <StartupKundaliSection />

      {/* 3. BookifyReach Sticky Stacked Cards (Steps 01, 02, 03) */}
      <StackedCards />

      {/* 3. Interactive Validation Sandbox (Parametric Sliders + Raycast 1-Line Theses) */}
      <ValidationSandbox />

      {/* 4. Dual-Track 100+ Live Database & VC Marquee */}
      <LogoMarquee />

      {/* 5. High-Contrast Editorial Testimonials & Founder Evidence */}
      <Testimonials />

      {/* 6. Accessible Radix Accordion FAQ */}
      <FaqSection />

      {/* 7. Persistent Floating Bottom-Right Yashi Avatar Pill on Scroll */}
      <YashiSidekickPill />
    </div>
  );
}
