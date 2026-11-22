"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { TrendingUp, ShieldAlert, Users, Target, ArrowUpRight } from "lucide-react";

export function MercuryTiltCard() {
  const cardRef = React.useRef<HTMLDivElement | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 220 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const normalizedX = (e.clientX - rect.left) / rect.width - 0.5;
    const normalizedY = (e.clientY - rect.top) / rect.height - 0.5;

    x.set(normalizedX);
    y.set(normalizedY);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative w-full max-w-sm rounded-2xl border border-border/80 bg-surface/90 backdrop-blur-md p-4 shadow-xl transition-[border-color,box-shadow] duration-150 hover:border-foreground/20 select-none overflow-hidden"
    >
      {/* Top Header of Mockup Report */}
      <div className="flex items-center justify-between pb-3 border-b border-border/60">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-accent-success" />
          <span className="text-[11px] font-sans font-medium text-foreground">
            Startup Kundali™ Audit
          </span>
        </div>
        <span className="text-[10px] font-sans font-medium text-muted-foreground px-2 py-0.5 rounded-full bg-surface-elevated">
          Live Mockup
        </span>
      </div>

      {/* Main Score & Metrics */}
      <div className="py-3 flex items-center justify-between">
        <div>
          <span className="text-[10px] font-sans font-medium uppercase tracking-wider text-muted-foreground">
            Venture Viability Score
          </span>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-3xl font-bold font-mono tabular-nums text-foreground">
              84
            </span>
            <span className="text-xs font-mono tabular-nums text-muted-foreground">/100</span>
            <span className="ml-2 inline-flex items-center gap-0.5 text-[11px] font-sans font-medium text-accent-success bg-accent-success/10 px-1.5 py-0.5 rounded">
              <TrendingUp className="w-3 h-3" /> High Potential
            </span>
          </div>
        </div>
      </div>

      {/* Telemetry Breakdown Grid */}
      <div className="grid grid-cols-2 gap-2 pt-1 text-left">
        <div className="p-2.5 rounded-xl border border-border/60 bg-surface-elevated/60">
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] font-sans font-medium mb-1">
            <Target className="w-3 h-3 text-primary" />
            <span>Competitor Density</span>
          </div>
          <p className="text-xs font-medium text-foreground font-sans">
            <span className="font-mono tabular-nums">7</span> Found (<span className="font-mono tabular-nums">2</span> Stealth YC)
          </p>
        </div>

        <div className="p-2.5 rounded-xl border border-border/60 bg-surface-elevated/60">
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] font-sans font-medium mb-1">
            <ShieldAlert className="w-3 h-3 text-accent-danger" />
            <span>Risk Severity</span>
          </div>
          <p className="text-xs font-medium text-foreground font-sans">
            High CAC Risk (<span className="font-mono tabular-nums">$180</span>)
          </p>
        </div>

        <div className="p-2.5 rounded-xl border border-border/60 bg-surface-elevated/60">
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] font-sans font-medium mb-1">
            <Users className="w-3 h-3 text-accent-warning" />
            <span>Customer Intent</span>
          </div>
          <p className="text-xs font-medium text-foreground font-sans">
            <span className="font-mono tabular-nums">42</span> Reddit Pain Signals
          </p>
        </div>

        <div className="p-2.5 rounded-xl border border-border/60 bg-surface-elevated/60">
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] font-sans font-medium mb-1">
            <TrendingUp className="w-3 h-3 text-accent-success" />
            <span>Rec. Pricing Tier</span>
          </div>
          <p className="text-xs font-medium text-foreground font-sans">
            <span className="font-mono tabular-nums">$29</span>/mo Self-Serve B2B
          </p>
        </div>
      </div>

      <div className="mt-3 pt-2 border-t border-border/60 flex items-center justify-between text-[11px] font-sans text-muted-foreground">
        <span>Verified via <span className="font-mono tabular-nums">100+</span> Live APIs</span>
        <span className="flex items-center gap-0.5 text-primary font-medium hover:underline cursor-pointer font-sans">
          Inspect Full Report <ArrowUpRight className="w-3 h-3" />
        </span>
      </div>
    </motion.div>
  );
}