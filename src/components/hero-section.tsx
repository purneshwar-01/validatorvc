"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Check, Database, ShieldAlert, Cpu, Sparkles } from "lucide-react";
import { YashiScrollCanvas, YashiScrollCanvasHandle } from "./yashi-scroll-canvas";
import { MercuryTiltCard } from "./mercury-tilt-card";
import { DotField } from "./kokonutui/dot-field";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function HeroSection() {
  const [email, setEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const heroRef = React.useRef<HTMLDivElement | null>(null);
  const leftCopyRef = React.useRef<HTMLDivElement | null>(null);
  const portalStageRef = React.useRef<HTMLDivElement | null>(null);
  const portal16x9Ref = React.useRef<HTMLDivElement | null>(null);
  const inLaptopPreviewRef = React.useRef<HTMLDivElement | null>(null);
  const yashiRef = React.useRef<YashiScrollCanvasHandle | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setSubmitted(true);
    }
  };

  // Full-Viewport Pinned Hero (100vh) & Shared 16:9 Coordinate-Locked Portal Timeline
  React.useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      // Reduced motion fallback: draw frame 0 and allow standard linear scroll
      yashiRef.current?.setFrame(0);
      return;
    }

    const ctx = gsap.context(() => {
      const heroEl = heroRef.current;
      const leftCopyEl = leftCopyRef.current;
      const portal16x9El = portal16x9Ref.current;
      const inLaptopPreviewEl = inLaptopPreviewRef.current;
      if (!heroEl || !leftCopyEl || !portal16x9El) return;

      const isDesktop = window.innerWidth >= 1024;

      // Set initial state of the Shared 16:9 container
      // On desktop, shifted to the right so Yashi sits full-height on the right half at scroll = 0
      // On mobile, centered
      gsap.set(portal16x9El, {
        xPercent: isDesktop ? 22 : 0,
        scale: 1.0,
        transformOrigin: "50.0% 47.0%",
      });

      if (inLaptopPreviewEl) {
        gsap.set(inLaptopPreviewEl, {
          opacity: 0,
          scale: 0.60,
          transformOrigin: "50.0% 50.0%",
        });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroEl,
          start: "top top",
          end: "+=2200", // 2200px of dedicated pin-scrub distance
          pin: true,
          pinSpacing: true,
          scrub: 0.35, // Smooth responsive scrub (stops initial wobble)
          anticipatePin: 1,
          onUpdate: (self) => {
            // Scrub frames 0..40 (1.png to 41.png) smoothly across the scroll progress
            const frameIndex = Math.min(40, Math.floor(self.progress * 41));
            yashiRef.current?.setFrame(frameIndex);
          },
        },
      });

      // 1. Stage 1 (0% -> 50% scroll progress):
      // Left Hero copy fades out smoothly (starts at progress 0.15 to eliminate initial scroll wobble)
      tl.to(
        leftCopyEl,
        {
          opacity: 0,
          y: -24,
          ease: "power2.inOut",
          duration: 0.35,
        },
        0.15
      );

      // Concurrently on desktop, 16:9 container glides from right (xPercent: 22) to center (xPercent: 0)
      if (isDesktop) {
        tl.to(
          portal16x9El,
          {
            xPercent: 0,
            ease: "power2.inOut",
            duration: 0.35,
          },
          0.15
        );
      }

      // 2. Stage 2 (65% -> 75% scroll progress, frames 27..31):
      // As Yashi brings the laptop forward, the In-Laptop Preview fades in locked strictly inside the laptop bezel
      if (inLaptopPreviewEl) {
        tl.to(
          inLaptopPreviewEl,
          {
            opacity: 1,
            ease: "power2.out",
            duration: 0.10,
          },
          0.65
        );

        // Preview card scales inside the laptop screen in lockstep with the frame zoom
        tl.to(
          inLaptopPreviewEl,
          {
            scale: 1.08,
            ease: "none",
            duration: 0.35,
          },
          0.65
        );
      }

      // 3. Stage 3 (75% -> 100% scroll progress):
      // True Screen-Center Zoom: Scale the 16:9 container from the laptop screen's exact geometric center
      // (50.0% 47.0%) until the laptop screen fills the entire viewport edge-to-edge (scale: 1.45)
      tl.to(
        portal16x9El,
        {
          scale: 1.45,
          ease: "power2.inOut",
          duration: 0.25,
        },
        0.75
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative h-screen min-h-[640px] w-full overflow-hidden bg-[#FAFAFA] dark:bg-[#09090B] select-none z-20"
    >
      {/* Background Interactive Halftone Dot Field */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-auto">
        <DotField
          className="w-full h-full min-h-0 bg-transparent dark:bg-transparent text-zinc-400/35 dark:text-zinc-500/25"
          interactive={true}
          spacing={24}
        >
          {null}
        </DotField>
      </div>

      {/* Shared 16:9 Coordinate-Locked Portal Stage */}
      <div
        ref={portalStageRef}
        className="absolute inset-0 w-full h-screen pointer-events-none z-10 flex items-center justify-center overflow-hidden"
      >
        <div
          ref={portal16x9Ref}
          className="relative aspect-video h-screen max-w-none flex items-center justify-center will-change-transform"
          style={{
            transformOrigin: "50.0% 47.0%",
          }}
        >
          {/* Canvas scrubbing frames 1..41 */}
          <YashiScrollCanvas ref={yashiRef} className="absolute inset-0 w-full h-full object-contain pointer-events-none" />

          {/* In-Laptop Preview: Startup Kundali Audit Mockup locked to measured screen % */}
          <div
            ref={inLaptopPreviewRef}
            className="absolute rounded-xl overflow-hidden pointer-events-none opacity-0 shadow-2xl bg-white dark:bg-[#111114] border-2 border-zinc-300 dark:border-zinc-700/80 shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-3 sm:p-5 lg:p-6 flex flex-col justify-between select-none"
            style={{
              left: "15.0%",
              top: "7.0%",
              width: "70.0%",
              height: "80.0%",
              transformOrigin: "50% 50%",
            }}
          >
            {/* Browser / Report Chrome Bar */}
            <div className="flex items-center justify-between pb-2 sm:pb-3 border-b border-border/70">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-[10px] sm:text-xs font-mono text-muted-foreground hidden sm:inline-block">
                  validatorvc.com/report/startup-kundali-audit
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:py-1 rounded-full bg-accent-success/10 text-accent-success text-[10px] sm:text-xs font-mono font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-success animate-pulse" />
                <span>STARTUP KUNDALI™ • LIVE AUDIT</span>
              </div>
            </div>

            {/* Report Body */}
            <div className="py-2 sm:py-4 flex-1 flex flex-col justify-center space-y-2 sm:space-y-4">
              {/* Thesis Header & Score */}
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Founder Thesis
                  </span>
                  <h3 className="text-base sm:text-xl lg:text-2xl font-bold text-foreground">
                    Autonomous B2B Workflow Agent
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Venture Viability
                  </span>
                  <div className="flex items-baseline justify-end gap-1 mt-0.5">
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-black font-mono text-accent-success">
                      84
                    </span>
                    <span className="text-xs sm:text-sm font-mono text-muted-foreground">/100</span>
                  </div>
                </div>
              </div>

              {/* Metric Signals Grid */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-0.5">
                <div className="p-2 sm:p-3 rounded-lg border border-border/60 bg-surface-elevated/70 flex flex-col">
                  <span className="text-[10px] sm:text-xs font-mono text-muted-foreground">Competitor Density</span>
                  <span className="text-sm sm:text-lg font-bold text-foreground font-mono mt-0.5">7 Found</span>
                  <span className="text-[10px] text-accent-success font-mono">2 Stealth YC</span>
                </div>
                <div className="p-2 sm:p-3 rounded-lg border border-border/60 bg-surface-elevated/70 flex flex-col">
                  <span className="text-[10px] sm:text-xs font-mono text-muted-foreground">Competitive Moat</span>
                  <span className="text-sm sm:text-lg font-bold text-foreground font-mono mt-0.5">78%</span>
                  <span className="text-[10px] text-primary font-mono">Defensible</span>
                </div>
                <div className="p-2 sm:p-3 rounded-lg border border-border/60 bg-surface-elevated/70 flex flex-col">
                  <span className="text-[10px] sm:text-xs font-mono text-muted-foreground">Roast Severity</span>
                  <span className="text-sm sm:text-lg font-bold text-foreground font-mono mt-0.5">High CAC</span>
                  <span className="text-[10px] text-accent-danger font-mono">$180 Acquisition</span>
                </div>
              </div>

              {/* Live Database Streams */}
              <div className="space-y-1 pt-1 text-[10px] sm:text-xs font-mono text-muted-foreground hidden sm:block">
                <div className="flex items-center gap-2 truncate">
                  <span className="text-accent-success font-bold">✓</span>
                  <span>Crunchbase &amp; PitchBook: 14 seed rounds indexed ($38.5M aggregate)</span>
                </div>
                <div className="flex items-center gap-2 truncate">
                  <span className="text-accent-success font-bold">✓</span>
                  <span>SEC EDGAR: 3 public S-1 filings cross-referenced</span>
                </div>
                <div className="flex items-center gap-2 truncate">
                  <span className="text-accent-success font-bold">✓</span>
                  <span>Reddit &amp; G2 Scrape: 68% complain existing workflows are too slow</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="pt-2 sm:pt-3 border-t border-border/60 flex items-center justify-between text-[10px] sm:text-xs font-mono text-muted-foreground">
              <span>Empirical Telemetry • 100+ Live Feeds</span>
              <span className="text-primary font-medium flex items-center gap-1">
                Entering Interactive Kundali Report ↓
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Left Column & Form (z-20 for full interactivity) */}
      <div className="relative w-full max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center pt-16 lg:pt-20 pb-4 z-20 pointer-events-auto">
        {/* Main Hero Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center h-full">
          {/* Left Column: Editorial Copy & Conversion Engine */}
          <div
            ref={leftCopyRef}
            className="lg:col-span-6 flex flex-col items-start text-left space-y-6 z-20 max-w-2xl lg:max-w-xl"
          >
            {/* H1 Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.12]">
              Stop Building In <span className="text-primary">The Dark</span>. Validate Your Startup In 60 Seconds.
            </h1>

            {/* Subheadline */}
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
              Stop wasting 6 months writing code for an idea that has 20 funded competitors or zero paying customers. 
              Get cold, empirical market truth—stress-tested across 100+ live databases with optional brutal roast mode—before you ship.
            </p>

            {/* Value Prop Badges */}
            <div className="flex flex-wrap gap-2 pt-1 text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-surface text-foreground shadow-xs">
                <Database className="w-3.5 h-3.5 text-primary" />
                SEC &amp; Crunchbase Feeds
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-surface text-foreground shadow-xs">
                <ShieldAlert className="w-3.5 h-3.5 text-accent-danger" />
                Unfiltered Roast Mode
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-surface text-foreground shadow-xs">
                <Cpu className="w-3.5 h-3.5 text-accent-success" />
                Zero Hallucinations
              </span>
            </div>

            {/* Waitlist CTA Cluster */}
            <div id="waitlist" className="w-full max-w-md pt-2 space-y-3 scroll-mt-24">
              {submitted ? (
                <div className="flex items-center gap-2 p-3.5 rounded-xl border border-accent-success/30 bg-accent-success/10 text-accent-success text-sm font-medium">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>You&apos;re on the priority waitlist! Yashi will invite you soon.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row items-center gap-2.5 p-1 rounded-2xl border border-border bg-surface shadow-xs w-full"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter founder email..."
                    required
                    className="w-full bg-transparent px-4 py-2 text-sm text-foreground placeholder:text-zinc-500 dark:placeholder:text-zinc-400 outline-hidden"
                    aria-label="Founder email address for waitlist"
                  />
                  <button
                    type="submit"
                    className="w-full sm:w-auto shrink-0 bg-primary hover:bg-primary-hover text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-[background-color,box-shadow,transform] duration-150 active:scale-[0.98] shadow-xs hover:shadow-primary/25 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Join Waitlist</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

              <div className="flex items-center justify-between px-1 text-xs text-muted-foreground">
                <span>★ Trusted by 300+ founders in private beta</span>
                <a
                  href="#how-it-works"
                  className="hover:text-foreground underline underline-offset-4 transition-colors font-medium flex items-center gap-1"
                >
                  Inspect Methodology ↓
                </a>
              </div>
            </div>
          </div>

          {/* Right Column Layout Balance Spacer for Desktop 12-col Grid */}
          <div className="hidden lg:block lg:col-span-6 pointer-events-none" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

// Stage 3 Landing Section: Startup Kundali Audit Preview
export function StartupKundaliSection() {
  return (
    <section
      id="preview"
      data-section="report-preview"
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 border-t border-border/60 scroll-mt-24"
    >
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="max-w-xl text-left space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-primary font-medium px-3 py-1 rounded-full border border-primary/30 bg-primary/5 shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Report Teaser</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            The 15-Page &ldquo;Startup Kundali&rdquo; Audit
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Move your cursor over the card to test dynamic 3D tilt. Every audit generates empirical scorecards, competitor radar signals, and verbatim user sentiment extracted from 100+ live databases.
          </p>
        </div>

        <div className="w-full max-w-sm flex justify-center lg:justify-end">
          <MercuryTiltCard />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
