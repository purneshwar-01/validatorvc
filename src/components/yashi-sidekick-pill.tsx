"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { getAssetUrl } from "@/lib/utils";
import { Sparkles, X, ArrowUpRight } from "lucide-react";

export function YashiSidekickPill() {
  const [visible, setVisible] = React.useState(false);
  const [bubbleOpen, setBubbleOpen] = React.useState(false);
  const [tipText, setTipText] = React.useState(
    "Tip: Pick a preset to inspect live SEC EDGAR, Reddit, and CAC reality checks."
  );

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      // Stays strictly hidden throughout the entire Hero pin (2200px) and only appears after unpinning
      const shouldShow = scrollY > 2250;
      setVisible(shouldShow);

      // Check if user is near Final CTA section - auto-collapse bubble to guarantee zero obstruction
      const ctaEl = document.getElementById("waitlist");
      if (ctaEl) {
        const ctaRect = ctaEl.getBoundingClientRect();
        if (ctaRect.top < window.innerHeight && ctaRect.bottom > 0) {
          setBubbleOpen(false);
        }
      }

      // Section-aware contextual guidance for unpinned sections
      if (scrollY < 3200) {
        setTipText(
          "Move your cursor over the Startup Kundali card to inspect dynamic 3D telemetry."
        );
      } else if (scrollY < 4200) {
        setTipText(
          "Tip: Scroll through the 3 cards below to see how we stress-test assumptions."
        );
      } else if (scrollY < 5200) {
        setTipText(
          "We query 100+ databases in parallel—zero manual searching or polite sugarcoating."
        );
      } else if (scrollY < 6400) {
        setTipText(
          "Adjust the TAM and pricing sliders to test your unit economics in real time!"
        );
      } else {
        setTipText(
          "Ready to validate your startup? Join 300+ founders in our private beta!"
        );
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToWaitlist = () => {
    const el = document.getElementById("waitlist");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const yashiImgUrl = getAssetUrl("/brand/yashi-hero.png");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end pointer-events-none select-none max-w-[260px] sm:max-w-xs"
        >
          {/* Context-aware Speech Bubble */}
          <AnimatePresence>
            {bubbleOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto relative mb-2 p-3 rounded-2xl border border-border/80 bg-surface/95 backdrop-blur-md shadow-xl text-left"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-1.5 text-primary text-xs font-semibold font-sans">
                    <Sparkles className="w-3.5 h-3.5 text-accent-warning" />
                    <span>Yashi Sidekick</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBubbleOpen(false)}
                    className="text-muted-foreground hover:text-foreground p-0.5 rounded transition-colors cursor-pointer"
                    aria-label="Close message"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
                <p className="text-xs text-foreground leading-relaxed font-sans">
                  {tipText}
                </p>
                <button
                  type="button"
                  onClick={scrollToWaitlist}
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:text-primary-hover underline underline-offset-2 transition-colors cursor-pointer font-sans"
                >
                  Join Waitlist <ArrowUpRight className="w-3 h-3" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Compact Avatar Capsule Pill */}
          <button
            type="button"
            onClick={() => {
              setBubbleOpen((prev) => !prev);
            }}
            className="pointer-events-auto flex items-center gap-2 p-1 pr-2.5 rounded-full border border-border/90 bg-surface/90 backdrop-blur-md shadow-md transition-[transform,border-color,background-color,box-shadow] duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:scale-[1.03] active:scale-[0.97] hover:border-primary/50 cursor-pointer group"
            aria-label="Yashi Assistant - Click to toggle tips"
          >
            {/* Circular Mascot Thumbnail */}
            <div className="relative w-7 h-7 rounded-full border border-border bg-surface-elevated overflow-hidden flex items-center justify-center">
              <Image
                src={yashiImgUrl}
                alt="Yashi Avatar"
                width={28}
                height={28}
                className="w-full h-full object-cover object-top"
              />
              <span className="absolute bottom-0 right-0 w-1.5 h-1.5 rounded-full bg-accent-success ring-1 ring-surface" />
            </div>

            <div className="flex flex-col items-start text-left">
              <span className="text-[11px] font-semibold text-foreground leading-none group-hover:text-primary transition-colors font-sans">
                Yashi
              </span>
              <span className="text-[9px] font-sans font-medium text-muted-foreground leading-tight">
                AI Partner
              </span>
            </div>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}