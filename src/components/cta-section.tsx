"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles, ShieldCheck, Database, Zap } from "lucide-react";
import { CardParticleWave } from "@/components/ui/card-particle-wave";
import { CardSpotlight } from "@/components/ui/card-spotlight";

export function CtaSection() {
  const [email, setEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Simulating instant edge registration
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 400);
  };

  return (
    <section
      id="waitlist"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 scroll-mt-24"
    >
      <div className="relative rounded-3xl border border-border/80 bg-surface backdrop-blur-xl p-8 sm:p-12 lg:p-16 shadow-2xl overflow-hidden text-center max-w-5xl mx-auto">
        {/* 3D Perspective Sine Wave Grid & Cursor Spotlight (Clean Monochrome Surface) */}
        <CardParticleWave amplitude={15} speed={0.016} />
        <CardSpotlight />

        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-xs font-sans font-medium text-primary shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Phase 1 Private Beta</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="section-h2 font-display text-foreground leading-[1.12]">
              Don&apos;t Waste 6 Months on the Wrong Idea. Validate in 60 Seconds.
            </h2>
          </motion.div>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mx-auto font-sans">
            Stop building in the dark. Stress-test your venture thesis against 100+ live databases before writing code.
          </p>

          {/* Waitlist Form */}
          <div className="w-full max-w-md mx-auto pt-2">
            {submitted ? (
              <div className="flex items-center justify-center gap-2 p-4 rounded-2xl border border-accent-success/30 bg-accent-success/10 text-accent-success text-sm font-medium">
                <Check className="w-4 h-4 shrink-0" />
                <span>You&apos;re on the priority waitlist! We&apos;ll be in touch soon.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-center gap-2.5 p-1 rounded-2xl border border-border bg-surface shadow-xs"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter founder email..."
                  required
                  className="w-full bg-transparent px-4 py-2.5 text-sm text-foreground placeholder:text-zinc-500 dark:placeholder:text-zinc-400 outline-hidden font-sans"
                  aria-label="Founder email address for final waitlist"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto shrink-0 bg-primary hover:bg-primary-hover text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-[background-color,box-shadow,transform] duration-150 active:scale-[0.98] shadow-xs hover:shadow-primary/25 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 font-sans"
                >
                  <span>{loading ? "Joining..." : "Get Early Access"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Trust Guarantees */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-4 text-xs font-sans font-medium text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-accent-success" />
              <span><span className="font-mono tabular-nums">100%</span> Private &amp; Confidential</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-primary" />
              <span><span className="font-mono tabular-nums">100+</span> Live Databases</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-accent-warning" />
              Free During Beta
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaSection;
