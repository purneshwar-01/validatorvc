"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { AlertOctagon, TrendingDown, Clock, MessageSquareX, ArrowRight } from "lucide-react";
import { Counter } from "@/components/ui/counter";
import { ScrollStatement } from "./scroll-statement";

interface ProblemMetric {
  stat: string;
  statLabel: string;
  title: string;
  description: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PROBLEMS: ProblemMetric[] = [
  {
    stat: "$100k+",
    statLabel: "Average Capital Burned",
    title: "Building Into Saturated Sinks",
    description:
      "Founders routinely burn $80,000 to $150,000 in personal savings or pre-seed checks building an MVP, only to discover on launch day that three well-funded competitors already dominate the exact niche.",
    badge: "Capital Destruction",
    icon: TrendingDown,
  },
  {
    stat: "6–9 Mos",
    statLabel: "Runway Completely Lost",
    title: "Engineering In The Dark",
    description:
      "Half a year of intense 80-hour sprint weeks spent building features that Microsoft, Google, or specialized incumbents already give away for free or solve with native integrations.",
    badge: "Opportunity Cost",
    icon: Clock,
  },
  {
    stat: "0 Signal",
    statLabel: "Sycophantic Feedback",
    title: "The Polite Validation Trap",
    description:
      "Friends offer uncritical affirmation. Conversational chatbots hallucinate enthusiastic praise. Neither tells you that your unit economics are underwater or that your target ACV is 4x too high.",
    badge: "False Affirmation",
    icon: MessageSquareX,
  },
];

export function ProblemStatement() {
  return (
    <section
      id="problem"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 border-t border-border/80 scroll-mt-24 space-y-16"
    >
      {/* Scroll-Scrubbed Word-by-Word Illumination Statement */}
      <ScrollStatement />

      {/* Section Header */}
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface text-xs font-sans font-medium text-muted-foreground shadow-xs">
          <AlertOctagon className="w-3.5 h-3.5 text-accent-danger" />
          <span>The Cost of Unvalidated Building</span>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="section-h2 font-display text-foreground">
            The Real Cost of Building In The Dark
          </h2>
        </motion.div>
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-sans">
          Startups rarely fail because founders can&apos;t build. They fail because they spend months building what nobody will pay for.
        </p>
      </div>

      {/* 3 Visceral Problem Cards with GPU clip-path curtain wipe reveals */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PROBLEMS.map((problem, idx) => {
          const Icon = problem.icon;
          return (
            <motion.div
              key={idx}
              initial={{ clipPath: "inset(12% 0% 0% 0%)", opacity: 0, y: 24 }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden p-8 rounded-3xl border border-border/80 bg-surface backdrop-blur-md shadow-lg hover:border-foreground/20 transition-[border-color,box-shadow] duration-200 flex flex-col justify-between space-y-6 group will-change-[clip-path,transform,opacity]"
            >
              <div className="space-y-4">
                {/* Metric Header */}
                <div className="flex items-center justify-between">
                  <span className="p-2.5 rounded-xl bg-surface-elevated text-foreground border border-border group-hover:border-accent-danger/30 transition-colors">
                    <Icon className="w-4 h-4 text-accent-danger" />
                  </span>
                  <div className="text-right">
                    <p className="text-2xl font-black font-mono text-foreground tracking-tight tabular-nums">
                      {idx === 0 ? (
                        <Counter prefix="$" value={100} suffix="k+" />
                      ) : idx === 1 ? (
                        <span>
                          <Counter value={6} />–<Counter value={9} suffix=" Mos" />
                        </span>
                      ) : (
                        problem.stat
                      )}
                    </p>
                    <p className="text-[11px] font-sans font-medium text-muted-foreground uppercase">
                      {problem.statLabel}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-sans font-medium text-accent-danger px-2 py-0.5 rounded-md bg-accent-danger/10 border border-accent-danger/20">
                    {problem.badge}
                  </span>
                  <h3 className="text-lg font-bold text-foreground font-display">
                    {problem.title}
                  </h3>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                  {problem.description}
                </p>
              </div>

              <div className="pt-4 border-t border-border/50">
                <a
                  href="#solution"
                  className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-primary hover:underline underline-offset-4"
                >
                  <span>See how ValidatorVc prevents this</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default ProblemStatement;
