"use client";

import * as React from "react";
import { ArrowRight, Check, Database, ShieldAlert, Cpu, Sparkles } from "lucide-react";
import { YashiHeroCard } from "./yashi-hero-card";
import { MercuryTiltCard } from "./mercury-tilt-card";

export function HeroSection() {
  const [email, setEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setSubmitted(true);
    }
  };

  return (
    <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-16 lg:pb-24 overflow-visible">
      {/* Upper Asymmetric Grid: Copy + Mascot */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: 60% Editorial Copy & Conversion Engine */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          
          {/* Live Status Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-surface/80 backdrop-blur-md text-xs font-mono text-muted-foreground shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-success opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-success" />
            </span>
            <span>Scanning 100+ Live Databases</span>
            <span className="text-border">|</span>
            <span className="text-primary font-medium">Zero Fluff</span>
          </div>

          {/* H1 Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.08]">
            Stop Building In <span className="text-primary">The Dark</span>. Validate Your Startup In 60 Seconds.
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl">
            Stop wasting 6 months writing code for an idea that has 20 funded competitors or zero paying customers. 
            Get cold, empirical market truth—stress-tested across 100+ live databases with optional brutal roast mode—before you ship.
          </p>

          {/* Value Prop Badges */}
          <div className="flex flex-wrap gap-2.5 pt-1 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-surface text-foreground shadow-xs">
              <Database className="w-3.5 h-3.5 text-primary" />
              SEC & Crunchbase Feeds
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
          <div id="waitlist" className="w-full max-w-md pt-2 space-y-3">
            {submitted ? (
              <div className="flex items-center gap-2 p-3.5 rounded-xl border border-accent-success/30 bg-accent-success/10 text-accent-success text-sm font-medium">
                <Check className="w-4 h-4 shrink-0" />
                <span>You&apos;re on the priority waitlist! Yashi will invite you soon.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-2.5 p-1 rounded-2xl border border-border bg-surface shadow-xs w-full">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter founder email..."
                  required
                  className="w-full bg-transparent px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-hidden"
                  aria-label="Founder email address for waitlist"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto shrink-0 bg-primary hover:bg-primary-hover text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150 shadow-xs hover:shadow-primary/25 cursor-pointer flex items-center justify-center gap-2"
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

        {/* Right Column: 40% Yashi 2.5D Mouse-Parallax Card */}
        <div className="lg:col-span-5 relative w-full flex items-center justify-center">
          <YashiHeroCard />
        </div>

      </div>

      {/* Lower Hero Tier: Mercury 3D Tilt Mockup Preview Teaser */}
      <div className="mt-16 pt-12 border-t border-border/60 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="max-w-xl text-left space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-primary font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Report Teaser</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            The 15-Page &ldquo;Startup Kundali&rdquo; Audit
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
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