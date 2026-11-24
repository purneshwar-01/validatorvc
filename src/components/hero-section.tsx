"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowRight, Check, Database, ShieldAlert, Cpu, Sparkles, BookOpen, AlertCircle, Loader2 } from "lucide-react";
import { YashiScrollCanvas, YashiScrollCanvasHandle } from "./yashi-scroll-canvas";
import { MercuryTiltCard } from "./mercury-tilt-card";
import { DotField } from "./kokonutui/dot-field";
import { XRayWipeSlider } from "./xray-wipe-slider";
import { PageFlip } from "./kokonutui/page-flip";
import { TurnstileWidget, type TurnstileWidgetHandle } from "./turnstile-widget";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function HeroSection() {
  const [email, setEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [duplicate, setDuplicate] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = React.useState<string | null>(null);
  const [turnstileError, setTurnstileError] = React.useState<string | null>(null);
  const [honeypot, setHoneypot] = React.useState("");
  const [readyToAnimate, setReadyToAnimate] = React.useState(false);
  const [isInstantReveal, setIsInstantReveal] = React.useState(false);

  const turnstileRef = React.useRef<TurnstileWidgetHandle | null>(null);
  const turnstileTokenRef = React.useRef<string | null>(null);

  const handleTurnstileSuccess = React.useCallback((token: string) => {
    setTurnstileToken(token);
    turnstileTokenRef.current = token;
    setTurnstileError(null);
  }, []);

  const handleTurnstileError = React.useCallback((err?: unknown) => {
    const code = err ? String(err) : "error";
    console.error(`[Hero] Turnstile client error: ${code}`);
    setTurnstileError(code);
    setTurnstileToken(null);
    turnstileTokenRef.current = null;
  }, []);

  const handleTurnstileExpire = React.useCallback(() => {
    setTurnstileToken(null);
    turnstileTokenRef.current = null;
  }, []);

  const heroRef = React.useRef<HTMLDivElement | null>(null);
  const leftCopyRef = React.useRef<HTMLDivElement | null>(null);
  const portalStageRef = React.useRef<HTMLDivElement | null>(null);
  const portal16x9Ref = React.useRef<HTMLDivElement | null>(null);
  const inLaptopPreviewRef = React.useRef<HTMLDivElement | null>(null);
  const watermarkRef = React.useRef<HTMLDivElement | null>(null);
  const yashiRef = React.useRef<YashiScrollCanvasHandle | null>(null);

  // Manual scroll restoration on reload to prevent mid-pin jitter
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      if (!window.location.hash) {
        if ("scrollRestoration" in window.history) {
          window.history.scrollRestoration = "manual";
        }
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
      ScrollTrigger.refresh();
    }
  }, []);

  // Synchronize masked arrival animation with preloader completion
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const seen = sessionStorage.getItem("validatorvc_preloader_seen");
        if (seen === "true") {
          setIsInstantReveal(true);
          setReadyToAnimate(true);
          return;
        }
      } catch {
        setIsInstantReveal(true);
        setReadyToAnimate(true);
        return;
      }
    }

    const handlePreloaderComplete = () => {
      setReadyToAnimate(true);
    };

    window.addEventListener("preloaderComplete", handlePreloaderComplete);
    // Non-blocking fallback timer: reveal text after max 3.1s if preloaderComplete event missed
    const fallbackTimer = setTimeout(() => {
      setReadyToAnimate(true);
    }, 3100);

    return () => {
      window.removeEventListener("preloaderComplete", handlePreloaderComplete);
      clearTimeout(fallbackTimer);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Please enter a valid founder email address.");
      return;
    }

    const siteKey = (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "")
      .trim()
      .replace(/^["']|["']$/g, "");
    let token = turnstileTokenRef.current;

    // If Turnstile reported a client error, fail early with code
    if (turnstileError) {
      setErrorMsg(`Verification error (${turnstileError}). Please reload or check adblocker.`);
      turnstileRef.current?.reset();
      return;
    }

    // If Turnstile site key is configured and token is not ready yet, wait up to 2.5s
    if (siteKey && !token) {
      setLoading(true);
      const start = Date.now();
      while (!token && !turnstileError && Date.now() - start < 2500) {
        await new Promise((resolve) => setTimeout(resolve, 200));
        token = turnstileTokenRef.current;
      }

      if (turnstileError) {
        setLoading(false);
        setErrorMsg(`Verification error (${turnstileError}). Please reload or check adblocker.`);
        turnstileRef.current?.reset();
        return;
      }

      if (!token) {
        setLoading(false);
        setErrorMsg("Security check pending. Please complete the verification check.");
        turnstileRef.current?.reset();
        return;
      }
    }

    const finalToken =
      token || (process.env.NODE_ENV !== "production" ? "mock-turnstile-token" : "");

    if (!finalToken) {
      setErrorMsg("Please complete the security check to continue.");
      turnstileRef.current?.reset();
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          source: "hero",
          turnstileToken: finalToken,
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.message || "Failed to join waitlist. Please try again.");
        setTurnstileToken(null);
        turnstileTokenRef.current = null;
        turnstileRef.current?.reset();
      } else {
        setSubmitted(true);
        if (data.duplicate) {
          setDuplicate(true);
        }
      }
    } catch {
      setErrorMsg("Connection error. Please try again.");
      setTurnstileToken(null);
      turnstileTokenRef.current = null;
      turnstileRef.current?.reset();
    } finally {
      setLoading(false);
    }
  };

  // Full-Viewport Pinned Hero (100vh) & Shared 16:9 Coordinate-Locked Portal Timeline
  React.useEffect(() => {
    if (typeof window === "undefined") return;

    if (!window.location.hash) {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }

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
      const watermarkEl = watermarkRef.current;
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

      // Hero 3D Depth Sandwich: Subtle background parallax on giant display watermark
      if (watermarkEl) {
        tl.to(
          watermarkEl,
          {
            yPercent: -12,
            ease: "none",
            duration: 0.8,
          },
          0
        );
      }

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
          className="relative aspect-video h-screen max-w-none flex items-center justify-center will-change-transform z-10"
          style={{
            transformOrigin: "50.0% 47.0%",
          }}
        >
          {/* Hero 3D Depth Sandwich: z-0 Display Watermark positioned cleanly behind Yashi's upper shoulders/head */}
          <div
            ref={watermarkRef}
            aria-hidden="true"
            className={`absolute top-[22%] sm:top-[24%] lg:top-[25%] left-1/2 -translate-x-1/2 pointer-events-none z-0 select-none overflow-hidden will-change-transform transition-opacity duration-300 ${
              readyToAnimate ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="font-display font-black text-zinc-900/[0.08] dark:text-white/[0.09] text-[clamp(4.5rem,12vw,10.5rem)] leading-none tracking-[-0.04em] uppercase select-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.04)] dark:drop-shadow-[0_1px_2px_rgba(255,255,255,0.06)] block">
              VALIDATE
            </span>
          </div>

          {/* Canvas scrubbing frames 1..41 with soft studio drop-shadow (z-10) */}
          <div className="absolute inset-0 w-full h-full flex items-center justify-center filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.12)] dark:drop-shadow-[0_24px_50px_rgba(0,0,0,0.55)] z-10">
            <YashiScrollCanvas ref={yashiRef} className="w-full h-full object-contain pointer-events-none" />
          </div>

          {/* In-Laptop Preview: Startup Audit Mockup locked to measured screen % */}
          <div
            ref={inLaptopPreviewRef}
            className="absolute rounded-xl overflow-hidden pointer-events-none opacity-0 shadow-2xl bg-white dark:bg-[#111114] border-2 border-zinc-300 dark:border-zinc-700/80 shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-3 sm:p-5 lg:p-6 flex flex-col justify-between select-none z-20"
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
                  validatorvc.com/report/startup-audit
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:py-1 rounded-full bg-accent-success/10 text-accent-success text-[10px] sm:text-xs font-sans font-medium tracking-normal">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-success animate-pulse" />
                <span>STARTUP AUDIT™ • LIVE AUDIT</span>
              </div>
            </div>

            {/* Report Body */}
            <div className="py-2 sm:py-4 flex-1 flex flex-col justify-center space-y-2 sm:space-y-4">
              {/* Thesis Header & Score */}
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] sm:text-xs font-sans font-medium uppercase tracking-wider text-muted-foreground">
                    Founder Thesis
                  </span>
                  <h3 className="text-base sm:text-xl lg:text-2xl font-bold text-foreground">
                    Autonomous B2B Workflow Agent
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-[10px] sm:text-xs font-sans font-medium uppercase tracking-wider text-muted-foreground">
                    Venture Viability
                  </span>
                  <div className="flex items-baseline justify-end gap-1 mt-0.5">
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-black font-mono tabular-nums text-accent-success">
                      84
                    </span>
                    <span className="text-xs sm:text-sm font-mono tabular-nums text-muted-foreground">/100</span>
                  </div>
                </div>
              </div>

              {/* Metric Signals Grid */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-0.5">
                <div className="p-2 sm:p-3 rounded-lg border border-border/60 bg-surface-elevated/70 flex flex-col">
                  <span className="text-[10px] sm:text-xs font-sans font-medium text-muted-foreground">Competitor Density</span>
                  <span className="text-sm sm:text-lg font-bold text-foreground font-sans mt-0.5">
                    <span className="font-mono tabular-nums">7</span> Found
                  </span>
                  <span className="text-[10px] text-accent-success font-sans font-medium">
                    <span className="font-mono tabular-nums">2</span> Stealth YC
                  </span>
                </div>
                <div className="p-2 sm:p-3 rounded-lg border border-border/60 bg-surface-elevated/70 flex flex-col">
                  <span className="text-[10px] sm:text-xs font-sans font-medium text-muted-foreground">Competitive Moat</span>
                  <span className="text-sm sm:text-lg font-bold text-foreground font-mono tabular-nums mt-0.5">78%</span>
                  <span className="text-[10px] text-primary font-sans font-medium">Defensible</span>
                </div>
                <div className="p-2 sm:p-3 rounded-lg border border-border/60 bg-surface-elevated/70 flex flex-col">
                  <span className="text-[10px] sm:text-xs font-sans font-medium text-muted-foreground">Risk Severity</span>
                  <span className="text-sm sm:text-lg font-bold text-foreground font-sans font-medium mt-0.5">High CAC</span>
                  <span className="text-[10px] text-accent-danger font-sans font-medium">
                    <span className="font-mono tabular-nums">$180</span> Acquisition
                  </span>
                </div>
              </div>

              {/* Live Database Streams */}
              <div className="space-y-1 pt-1 text-[10px] sm:text-xs font-sans text-muted-foreground hidden sm:block">
                <div className="flex items-center gap-2 truncate">
                  <span className="text-accent-success font-bold">✓</span>
                  <span>Crunchbase &amp; PitchBook: <span className="font-mono tabular-nums">14</span> seed rounds indexed (<span className="font-mono tabular-nums">$38.5M</span> aggregate)</span>
                </div>
                <div className="flex items-center gap-2 truncate">
                  <span className="text-accent-success font-bold">✓</span>
                  <span>SEC EDGAR: <span className="font-mono tabular-nums">3</span> public S-1 filings cross-referenced</span>
                </div>
                <div className="flex items-center gap-2 truncate">
                  <span className="text-accent-success font-bold">✓</span>
                  <span>Reddit &amp; G2 Scrape: <span className="font-mono tabular-nums">68%</span> complain existing workflows are too slow</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="pt-2 sm:pt-3 border-t border-border/60 flex items-center justify-between text-[10px] sm:text-xs font-sans text-muted-foreground">
              <span>Empirical Telemetry • <span className="font-mono tabular-nums">100+</span> Live Feeds</span>
              <span className="text-primary font-medium flex items-center gap-1">
                Entering Interactive Audit Report ↓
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
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%", opacity: 0 }}
                animate={readyToAnimate ? { y: 0, opacity: 1 } : { y: "100%", opacity: 0 }}
                transition={
                  isInstantReveal
                    ? { duration: 0.2, ease: "easeOut" }
                    : { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
                }
                className="hero-h1 text-foreground font-display"
              >
                Validate Your Startup{" "}
                <span className="font-serif-italic text-primary font-normal">
                  In 60 Seconds.
                </span>
              </motion.h1>
            </div>

            {/* Subheadline */}
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={readyToAnimate ? { y: 0, opacity: 1 } : { y: "100%", opacity: 0 }}
                transition={
                  isInstantReveal
                    ? { duration: 0.2, delay: 0.05, ease: "easeOut" }
                    : { duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }
                }
                className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl font-sans"
              >
                Without wasting 6 months building something nobody wants. Get cold, empirical market truth stress-tested across 100+ live databases before writing a single line of code.
              </motion.p>
            </div>

            {/* Sleek Inline Editorial Trust Strip */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={readyToAnimate ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={
                isInstantReveal
                  ? { duration: 0.2, delay: 0.08, ease: "easeOut" }
                  : { duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }
              }
              className="flex flex-wrap items-center gap-y-2 text-xs font-sans text-muted-foreground pt-1"
            >
              <span className="flex items-center gap-1.5 text-foreground font-medium">
                <Database className="w-3.5 h-3.5 text-primary" />
                <span><span className="font-mono tabular-nums">100+</span> Live Databases Queried</span>
              </span>
              <span className="mx-3 text-border font-light select-none hidden sm:inline">|</span>
              <span className="flex items-center gap-1.5 text-foreground font-medium">
                <ShieldAlert className="w-3.5 h-3.5 text-accent-danger" />
                <span>Venture Viability Audit</span>
              </span>
              <span className="mx-3 text-border font-light select-none hidden sm:inline">|</span>
              <span className="flex items-center gap-1.5 text-foreground font-medium">
                <Cpu className="w-3.5 h-3.5 text-accent-success" />
                <span>Zero Sycophantic Hallucinations</span>
              </span>
            </motion.div>

            {/* Waitlist CTA Cluster */}
            <motion.div
              id="hero-waitlist"
              initial={{ y: 20, opacity: 0 }}
              animate={readyToAnimate ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={
                isInstantReveal
                  ? { duration: 0.2, delay: 0.1, ease: "easeOut" }
                  : { duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }
              }
              className="w-full max-w-md pt-2 space-y-3 scroll-mt-24"
            >
              {submitted ? (
                <div className="p-4 rounded-xl border border-accent-success/30 bg-accent-success/10 text-accent-success text-sm font-medium flex items-center gap-2.5">
                  <Check className="w-4 h-4 shrink-0 text-accent-success" />
                  <span>
                    {duplicate
                      ? "You're already on the priority list! We'll notify you as soon as invites open."
                      : "You're on the priority waitlist! Yashi will invite you soon."}
                  </span>
                </div>
              ) : (
                <div className="space-y-2">
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-col sm:flex-row items-center gap-2.5 p-1 rounded-2xl border border-border bg-surface shadow-xs w-full"
                  >
                    {/* Honeypot field for anti-bot protection */}
                    <input
                      type="text"
                      name="website"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden"
                      aria-hidden="true"
                    />

                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter founder email..."
                      required
                      disabled={loading}
                      className="w-full bg-transparent px-4 py-2 text-sm text-foreground placeholder:text-zinc-500 dark:placeholder:text-zinc-400 outline-hidden font-sans"
                      aria-label="Founder email address for waitlist"
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto shrink-0 bg-primary hover:bg-primary-hover text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-[background-color,box-shadow,transform] duration-150 active:scale-[0.98] shadow-xs hover:shadow-primary/25 cursor-pointer flex items-center justify-center gap-2 font-sans disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Joining...</span>
                        </>
                      ) : (
                        <>
                          <span>Join Waitlist</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>

                  {/* Cloudflare Turnstile Verification Widget */}
                  <TurnstileWidget
                    ref={turnstileRef}
                    id="hero-turnstile"
                    onSuccess={handleTurnstileSuccess}
                    onError={handleTurnstileError}
                    onExpire={handleTurnstileExpire}
                    className="my-2 min-h-[65px] flex items-center justify-center w-full"
                  />

                  {errorMsg && (
                    <div className="flex items-center gap-1.5 text-xs text-accent-danger font-sans px-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between px-1 text-xs text-muted-foreground font-sans">
                <span>★ Trusted by 300+ founders in private beta</span>
                <a
                  href="#how-it-works"
                  className="hover:text-foreground underline underline-offset-4 transition-colors font-medium flex items-center gap-1 font-sans"
                >
                  Inspect Methodology ↓
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column Layout Balance Spacer for Desktop 12-col Grid */}
          <div className="hidden lg:block lg:col-span-6 pointer-events-none" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

// Stage 3 Landing Section: Startup Audit Preview & Interactive X-Ray Wipe Slider
export function StartupAuditSection() {
  return (
    <section
      id="solution"
      data-section="report-preview"
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 border-t border-border/60 scroll-mt-24 space-y-24"
    >
      {/* Part 1: Interactive Flippable 15-Page Startup Audit Dossier (Kokonut UI PageFlip) */}
      <div className="space-y-8">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-primary px-3 py-1 rounded-full border border-primary/30 bg-primary/5 shadow-xs">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Interactive Audit Dossier</span>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="section-h2 font-display text-foreground">
              Sample 15-Page &ldquo;Startup Audit&rdquo; Dossier
            </h2>
          </motion.div>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans max-w-2xl mx-auto">
            Click or drag corners to flip through an empirical audit dossier generated for an Autonomous B2B Agent thesis. 
            Real receipts across viability, competitor radar, unit economics, IP clearance, and actionable pivot roadmaps.
          </p>
        </div>

        {/* Flippable PageFlip Dossier Container */}
        <div className="flex justify-center items-center py-4">
          <div className="w-full max-w-2xl px-2 sm:px-4">
            <PageFlip className="mx-auto" />
          </div>
        </div>
      </div>

      {/* Part 2: 15-Page Startup Audit 3D Tilt Teaser Card */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pt-8 border-t border-border/50">
        <div className="max-w-xl text-left space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-primary px-3 py-1 rounded-full border border-primary/30 bg-primary/5 shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>3D Diagnostic Teaser</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
            Dynamic 3D Audit Card
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans">
            Move your cursor over the card to test dynamic 3D tilt. Every audit generates empirical scorecards, competitor radar signals, and verbatim user sentiment extracted from 100+ live databases.
          </p>
        </div>

        <div className="w-full max-w-sm flex justify-center lg:justify-end">
          <MercuryTiltCard />
        </div>
      </div>

      {/* Part 3: Interactive Before/After X-Ray Wipe Slider */}
      <div className="space-y-8 pt-8 border-t border-border/50">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-muted-foreground px-3 py-1 rounded-full border border-border bg-surface shadow-xs">
            <span>Audit vs Chatbot</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
            Generic AI Praise vs. Empirical Database Receipts
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto font-sans">
            Polite conversational chatbots affirm bad ideas. ValidatorVc pulls the exact filings and competitor registries that determine your real survival.
          </p>
        </div>

        <XRayWipeSlider />
      </div>
    </section>
  );
}

export default HeroSection;
