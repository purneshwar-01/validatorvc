"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Database, ShieldCheck, Cpu, Search, Sparkles } from "lucide-react";

interface LogoItem {
  name: string;
  category: string;
}

const VENTURE_ECOSYSTEM: LogoItem[] = [
  { name: "Y Combinator", category: "VC" },
  { name: "Sequoia Capital", category: "VC" },
  { name: "Andreessen Horowitz (a16z)", category: "VC" },
  { name: "Accel Partners", category: "VC" },
  { name: "Benchmark Capital", category: "VC" },
  { name: "Bessemer Venture", category: "VC" },
  { name: "First Round Capital", category: "VC" },
  { name: "Index Ventures", category: "VC" },
  { name: "Lightspeed Venture", category: "VC" },
  { name: "Khosla Ventures", category: "VC" },
  { name: "Kleiner Perkins", category: "VC" },
  { name: "General Catalyst", category: "VC" },
  { name: "Founders Fund", category: "VC" },
  { name: "Union Square Ventures", category: "VC" },
];

const DATA_INTELLIGENCE: LogoItem[] = [
  { name: "SEC EDGAR Filings", category: "Gov / Public 10-K" },
  { name: "Product Hunt", category: "Launch Index" },
  { name: "Reddit (r/SaaS, r/Startups)", category: "Founder Sentiment" },
  { name: "GitHub Repositories", category: "Open Source Code" },
  { name: "USPTO Patent Registry", category: "Intellectual Property" },
  { name: "Hacker News Algolia", category: "Developer Community" },
  { name: "Crunchbase Pro", category: "Venture Intelligence" },
  { name: "Stripe Radar Benchmarks", category: "Fintech Volume" },
  { name: "G2 Crowd Reviews", category: "B2B Buyer Feedback" },
  { name: "Similarweb Traffic", category: "Web Analytics" },
  { name: "CB Insights", category: "Sector Research" },
  { name: "Substack & Tech Dispatches", category: "Deep-Dive Editorial" },
];

export function LogoMarquee() {
  return (
    <section id="sources" className="w-full py-24 border-t border-border/80 overflow-hidden relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface text-xs font-sans font-medium text-muted-foreground shadow-xs">
          <Database className="w-3.5 h-3.5 text-primary" />
          <span>Real-Time Market Data Stream</span>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="section-h2 font-display text-foreground">
            Connected To 100+ Live Databases & VC Feeds
          </h2>
        </motion.div>
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto font-sans">
          We do not guess market trends. Every viability finding is cross-examined against public filings, developer chatter, and venture capital disclosures.
        </p>
      </div>

      {/* Marquee Wrapper with Edge Fade Gradient Masks */}
      <div className="relative w-full overflow-hidden space-y-4 mask-marquee">
        {/* Track 1: Scrolls Left */}
        <div className="flex w-fit animate-marquee hover:[animation-play-state:paused] py-1 select-none">
          {[...VENTURE_ECOSYSTEM, ...VENTURE_ECOSYSTEM].map((item, idx) => (
            <div
              key={`track1-${idx}`}
              className="mx-2 shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl border border-border/70 bg-surface/80 backdrop-blur-xs text-xs font-sans font-medium text-foreground hover:border-foreground/30 transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="font-semibold">{item.name}</span>
              <span className="text-[10px] text-muted-foreground px-1.5 py-0.5 rounded-md bg-muted font-sans font-medium">
                {item.category}
              </span>
            </div>
          ))}
        </div>

        {/* Track 2: Scrolls Right */}
        <div className="flex w-fit animate-marquee-reverse hover:[animation-play-state:paused] py-1 select-none">
          {[...DATA_INTELLIGENCE, ...DATA_INTELLIGENCE].map((item, idx) => (
            <div
              key={`track2-${idx}`}
              className="mx-2 shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl border border-border/70 bg-surface/80 backdrop-blur-xs text-xs font-sans font-medium text-foreground hover:border-accent-success/50 transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent-success" />
              <span className="font-semibold">{item.name}</span>
              <span className="text-[10px] text-muted-foreground px-1.5 py-0.5 rounded-md bg-muted font-sans font-medium">
                {item.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
