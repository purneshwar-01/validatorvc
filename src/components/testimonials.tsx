"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp, ShieldCheck } from "lucide-react";
import { Counter } from "@/components/ui/counter";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  highlightMetric: string;
  metricLabel: string;
}

function OutcomeSparkline({ type }: { type: number }) {
  if (type === 0) {
    // Capital burn preserved: steep upward curve with peak protection point
    return (
      <svg className="w-20 h-7 overflow-visible" viewBox="0 0 100 32" fill="none">
        <path
          d="M0 26 Q 30 22, 55 12 T 100 4"
          className="stroke-accent-success"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M0 26 Q 30 22, 55 12 T 100 4 L 100 32 L 0 32 Z"
          className="fill-accent-success/10"
        />
        <circle cx="100" cy="4" r="2.5" className="fill-accent-success" />
      </svg>
    );
  }
  if (type === 1) {
    // 6 Months saved: turnaround from burn slope to steady positive trajectory
    return (
      <svg className="w-20 h-7 overflow-visible" viewBox="0 0 100 32" fill="none">
        <path
          d="M0 20 Q 35 28, 65 14 T 100 4"
          className="stroke-primary"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M0 20 Q 35 28, 65 14 T 100 4 L 100 32 L 0 32 Z"
          className="fill-primary/10"
        />
        <circle cx="100" cy="4" r="2.5" className="fill-primary" />
      </svg>
    );
  }
  // 100% IP clearance: clean confident rise to ceiling
  return (
    <svg className="w-20 h-7 overflow-visible" viewBox="0 0 100 32" fill="none">
      <path
        d="M0 28 C 35 24, 60 10, 100 4"
        className="stroke-accent-success"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M0 28 C 35 24, 60 10, 100 4 L 100 32 L 0 32 Z"
        className="fill-accent-success/10"
      />
      <circle cx="100" cy="4" r="2.5" className="fill-accent-success" />
    </svg>
  );
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Yashi caught 8 identical Delaware-registered clones of our 'unique' legal AI tool before we spent our seed round. That brutal 10-minute audit saved us $140,000 in wasted engineering burn.",
    author: "Sarah Chen",
    role: "Former Staff Engineer",
    company: "Ex-Stripe / Now Building in B2B Infra",
    highlightMetric: "$140,000",
    metricLabel: "Capital Burn Preserved",
  },
  {
    quote:
      "Most AI advisors give you polite hallucinations. ValidatorVc pulled the exact Dentrix API developer restrictions that would have killed our dental billing startup on day 60. We pivoted before writing a line of code.",
    author: "Marcus Vance",
    role: "Founder & CEO",
    company: "CareWorkflow (YC W24)",
    highlightMetric: "6 Months",
    metricLabel: "Runway Saved from Dead Ends",
  },
  {
    quote:
      "The SEC EDGAR cross-check discovered our core algorithmic thesis was already patented by a public medical device vendor in 2021. It hurt to hear, but it prevented a catastrophic patent infringement lawsuit.",
    author: "Dr. Elena Voronova",
    role: "Technical Co-founder",
    company: "BioVenture Labs",
    highlightMetric: "100%",
    metricLabel: "Legal & IP Protection",
  },
];

export function Testimonials() {
  return (
    <section id="social-proof" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 border-t border-border/80 scroll-mt-24">
      <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface text-xs font-sans font-medium text-muted-foreground shadow-xs">
          <ShieldCheck className="w-3.5 h-3.5 text-accent-success" />
          <span>Venture Evidence</span>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="section-h2 font-display text-foreground">
            Validated Before Capital Was Burned
          </h2>
        </motion.div>
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto font-sans">
          Honest validation is the highest form of founder respect. Here is what happens when founders choose empirical truth over agreeable noise.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((item, idx) => (
          <div
            key={idx}
            className="relative overflow-hidden p-8 rounded-3xl border border-border/80 bg-surface backdrop-blur-md shadow-lg hover:border-foreground/20 transition-[border-color,box-shadow] duration-200 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              {/* Telemetry Micro-Sparkline & Highlight Metric */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <OutcomeSparkline type={idx} />
                  <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
                    {idx === 0 ? "Saved Runway" : idx === 1 ? "Pivoted Fast" : "Patent Clear"}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-2xl sm:text-3xl font-black font-mono text-foreground tracking-tight tabular-nums">
                    {idx === 0 ? (
                      <Counter prefix="$" value={140000} />
                    ) : idx === 1 ? (
                      <Counter value={6} suffix=" Months" />
                    ) : (
                      <Counter value={100} suffix="%" />
                    )}
                  </p>
                  <p className="text-[11px] font-sans font-medium text-muted-foreground uppercase">
                    {item.metricLabel}
                  </p>
                </div>
              </div>

              {/* Quote */}
              <p className="text-sm sm:text-base text-foreground/90 leading-relaxed font-sans">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>

            {/* Author Footer */}
            <div className="pt-4 border-t border-border/60 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-foreground flex items-center gap-1.5 font-sans">
                  <span>{item.author}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent-success" />
                </h4>
                <p className="text-xs text-muted-foreground font-sans">
                  {item.role} · {item.company}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
