"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Flame, Database, Award, CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck, Zap } from "lucide-react";
import { getAssetUrl } from "@/lib/utils";

const CARDS_DATA = [
  {
    step: "01",
    tag: "Brutal Roast Mode",
    title: "Unfiltered Stress-Testing of Every Assumption",
    subtitle: "No polite affirmations or hallucinated enthusiasm",
    description:
      "Most startup ideas die because founders ask friends who say 'sounds cool' or ChatGPT which hallucinate encouragement. Yashi ruthlessly stress-tests your unit economics, distribution moat, and founder-market fit against post-mortems of 10,000+ failed ventures.",
    accent: "text-accent-danger",
    borderAccent: "hover:border-accent-danger/50",
    icon: Flame,
    badgeColor: "bg-accent-danger/10 text-accent-danger border-accent-danger/30",
    preview: {
      type: "roast",
      title: "Sample Roast Telemetry",
      findings: [
        {
          type: "danger",
          label: "CAC / LTV Fatal Flaw",
          text: "Projected $29/mo price with $180 Google Ads CAC leaves negative contribution margin until month 7.",
        },
        {
          type: "warning",
          label: "Incumbent Moat Alert",
          text: "Microsoft 365 Copilot already released native meeting summarization for enterprise tier.",
        },
        {
          type: "success",
          label: "Pivot Opportunity Found",
          text: "Vertical niche for Construction Site Subcontractors has 0 direct competitors and high willingness to pay.",
        },
      ],
    },
  },
  {
    step: "02",
    tag: "Live Database Scrapers",
    title: "100+ Live Databases Queried in Parallel",
    subtitle: "Real-time empirical intelligence without 40 hours of manual research",
    description:
      "Within 60 seconds, ValidatorVc launches parallel scrapers across Crunchbase, SEC EDGAR, Reddit, GitHub, Product Hunt, Patent databases, and G2. We uncover stealth competitors before they announce funding and pinpoint exact user complaints.",
    accent: "text-primary",
    borderAccent: "hover:border-primary/50",
    icon: Database,
    badgeColor: "bg-primary/10 text-primary border-primary/30",
    preview: {
      type: "sources",
      title: "Live Extraction Pipeline",
      streams: [
        { name: "Crunchbase API", status: "7 Competitors found (2 stealth YC W24)", active: true },
        { name: "SEC EDGAR Filings", status: "Form D funding detected ($4.2M seed)", active: true },
        { name: "Reddit Sentiment Miner", status: "142 user threads analyzed across r/startups", active: true },
        { name: "GitHub Repositories", status: "3 open-source alternatives identified", active: true },
        { name: "Google Patents & USPTO", status: "Zero blocking utility claims found", active: true },
      ],
    },
  },
  {
    step: "03",
    tag: "VC-Ready Verdict Scorecard",
    title: "Empirical 0–100 Venture Viability Score",
    subtitle: "The quantitative 'Startup Kundali' pitch deck audit",
    description:
      "Get an objective 15-page diagnostic report with a single composite viability score (0–100), broken down across Defensibility, Market Timing, Regulatory Risk, and Unit Economics. Used by scout angels to vet 50+ decks weekly.",
    accent: "text-accent-success",
    borderAccent: "hover:border-accent-success/50",
    icon: Award,
    badgeColor: "bg-accent-success/10 text-accent-success border-accent-success/30",
    preview: {
      type: "scorecard",
      score: 84,
      verdict: "Strong Pre-Seed Viability",
      metrics: [
        { name: "Defensibility & Moat", score: 88, status: "High" },
        { name: "TAM / Market Timing", score: 92, status: "Surging" },
        { name: "Unit Economics Reality", score: 76, status: "Moderate" },
        { name: "Incumbent Threat Level", score: 81, status: "Manageable" },
      ],
    },
  },
];

export function StackedCards() {
  return (
    <section id="how-it-works" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 scroll-mt-24">
      {/* Section Header */}
      <div className="max-w-3xl mx-auto text-center space-y-4 mb-16 lg:mb-24">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border/80 bg-surface/80 backdrop-blur-md text-xs font-mono text-primary shadow-xs">
          <Zap className="w-3.5 h-3.5" />
          <span>The 3-Step Validation Engine</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
          How ValidatorVc Audits Ideas In 60 Seconds
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Scroll through our methodology to see how raw concept statements are stress-tested against empirical market databases and financial realities.
        </p>
      </div>

      {/* Sticky Stacked Container */}
      <div className="relative space-y-8 lg:space-y-12">
        {CARDS_DATA.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              style={{
                // Progressive top offset for stacking effect
                top: `calc(5rem + ${idx * 1.5}rem)`,
              }}
              className={`sticky rounded-3xl border border-border/80 bg-surface p-6 sm:p-10 lg:p-12 shadow-xl transition-[border-color,box-shadow] duration-200 ${card.borderAccent} overflow-hidden`}
            >
              {/* Background Step Watermark */}
              <div className="absolute right-4 bottom-2 text-7xl sm:text-9xl font-mono font-black text-foreground/[0.03] select-none pointer-events-none">
                {card.step}
              </div>

              {/* Transparent Yashi Mascot Edge-Peek (GPU-only composite transform) */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute -top-8 sm:-top-12 md:-top-14 right-2 sm:right-6 md:right-8 z-30 w-20 sm:w-28 md:w-32 lg:w-36 select-none hidden sm:block will-change-transform scale-x-[-1]"
              >
                <Image
                  src={getAssetUrl("/brand/yashi-peek.png")}
                  alt="Yashi Mascot Peeking"
                  width={150}
                  height={150}
                  className="w-full h-auto object-contain drop-shadow-xl"
                  priority={idx === 0}
                />
              </motion.div>

              {/* Yashi Mascot Corner Status Pill */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: -4 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="absolute top-4 right-4 sm:top-6 sm:right-32 md:right-40 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/80 bg-surface/90 backdrop-blur-md shadow-xs select-none whitespace-nowrap"
              >
                <div className="relative w-5 h-5 sm:w-6 sm:h-6 rounded-full overflow-hidden border border-primary/30 bg-primary/10 shrink-0">
                  <Image
                    src={getAssetUrl("/brand/yashi-peek.png")}
                    alt="Yashi Avatar"
                    fill
                    sizes="24px"
                    className="object-cover object-top"
                  />
                </div>
                <span className="text-[10px] sm:text-[11px] font-mono font-medium text-foreground whitespace-nowrap">
                  {card.step === "01"
                    ? "Yashi • Roasting Assumptions"
                    : card.step === "02"
                    ? "Yashi • Scraping 100+ Sites"
                    : "Yashi • Viability Verdict"}
                </span>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
                {/* Left: Content */}
                <div className="lg:col-span-7 flex flex-col items-start text-left space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md border border-border bg-surface-elevated text-foreground">
                      STEP {card.step}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium px-2.5 py-0.5 rounded-full border ${card.badgeColor}`}>
                      <Icon className="w-3 h-3" />
                      {card.tag}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground leading-tight">
                    {card.title}
                  </h3>

                  <p className="text-sm sm:text-base font-medium text-primary">
                    {card.subtitle}
                  </p>

                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {card.description}
                  </p>

                  <div className="pt-2">
                    <a
                      href="#preview"
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-foreground hover:text-primary transition-colors cursor-pointer"
                    >
                      <span>Test this in the live preview sandbox</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Right: Telemetry Preview Box */}
                <div className="lg:col-span-5 w-full">
                  <div className="rounded-2xl border border-border bg-surface-elevated/70 p-5 sm:p-6 shadow-md backdrop-blur-sm space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-border/60">
                      <span className="text-xs font-mono font-semibold text-foreground">
                        {card.preview.title}
                      </span>
                      <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-success opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-success" />
                      </span>
                    </div>

                    {/* Step 1: Roast findings */}
                    {card.preview.type === "roast" && card.preview.findings && (
                      <div className="space-y-2.5">
                        {card.preview.findings.map((finding, fIdx) => (
                          <div
                            key={fIdx}
                            className={`p-3 rounded-xl border text-xs text-left ${
                              finding.type === "danger"
                                ? "border-accent-danger/30 bg-accent-danger/5 text-foreground"
                                : finding.type === "warning"
                                ? "border-accent-warning/30 bg-accent-warning/5 text-foreground"
                                : "border-accent-success/30 bg-accent-success/5 text-foreground"
                            }`}
                          >
                            <div className="flex items-center gap-1.5 font-semibold font-mono mb-1">
                              {finding.type === "danger" ? (
                                <AlertTriangle className="w-3.5 h-3.5 text-accent-danger" />
                              ) : finding.type === "warning" ? (
                                <AlertTriangle className="w-3.5 h-3.5 text-accent-warning" />
                              ) : (
                                <CheckCircle2 className="w-3.5 h-3.5 text-accent-success" />
                              )}
                              <span>{finding.label}</span>
                            </div>
                            <p className="text-muted-foreground leading-relaxed">
                              {finding.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Step 2: Live source streams */}
                    {card.preview.type === "sources" && card.preview.streams && (
                      <div className="space-y-2">
                        {card.preview.streams.map((stream, sIdx) => (
                          <div
                            key={sIdx}
                            className="flex items-center justify-between p-2.5 rounded-lg border border-border/60 bg-surface text-left"
                          >
                            <div className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent-success" />
                              <span className="text-xs font-mono font-medium text-foreground">
                                {stream.name}
                              </span>
                            </div>
                            <span className="text-[11px] font-mono text-muted-foreground truncate max-w-[180px]">
                              {stream.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Step 3: Viability Scorecard */}
                    {card.preview.type === "scorecard" && card.preview.metrics && (
                      <div className="space-y-4 text-left">
                        <div className="flex items-center justify-between p-3.5 rounded-xl border border-accent-success/30 bg-accent-success/5">
                          <div>
                            <span className="text-[10px] font-mono uppercase text-muted-foreground">
                              Overall Viability
                            </span>
                            <div className="text-2xl font-bold font-mono text-foreground">
                              {card.preview.score} / 100
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-mono font-medium text-accent-success bg-accent-success/10 px-2 py-1 rounded-md">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            {card.preview.verdict}
                          </span>
                        </div>

                        <div className="space-y-2">
                          {card.preview.metrics.map((metric, mIdx) => (
                            <div key={mIdx} className="space-y-1">
                              <div className="flex justify-between text-xs font-mono">
                                <span className="text-muted-foreground">{metric.name}</span>
                                <span className="text-foreground font-semibold">{metric.score}%</span>
                              </div>
                              <div className="w-full h-1.5 rounded-full bg-border overflow-hidden">
                                <div
                                  className="h-full bg-primary rounded-full transition-all duration-500"
                                  style={{ width: `${metric.score}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}