"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Quote, CheckCircle2, TrendingUp, ShieldCheck } from "lucide-react";
import { CardParticleWave } from "@/components/ui/card-particle-wave";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { Counter } from "@/components/ui/counter";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  highlightMetric: string;
  metricLabel: string;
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
            className="relative overflow-hidden p-8 rounded-3xl border border-border/80 bg-surface/85 backdrop-blur-md shadow-lg hover:border-primary/40 transition-[border-color,box-shadow] duration-200 flex flex-col justify-between space-y-6"
          >
            {/* 3D Perspective Sine Wave Grid & Cursor Spotlight */}
            <CardParticleWave />
            <CardSpotlight />

            <div className="relative z-10 space-y-4">
              {/* Highlight Metric Badge */}
              <div className="flex items-center justify-between">
                <span className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20">
                  <Quote className="w-4 h-4" />
                </span>
                <div className="text-right">
                  <p className="text-2xl font-black font-mono text-foreground tracking-tight tabular-nums">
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
            <div className="relative z-10 pt-4 border-t border-border/60 flex items-center justify-between">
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
