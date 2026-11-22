"use client";

import * as React from "react";
import { 
  Bot, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Database, 
  Cpu, 
  Sparkles, 
  MoveHorizontal,
  Flame,
  FileSearch,
  Scale
} from "lucide-react";

export function XRayWipeSlider() {
  const [sliderPos, setSliderPos] = React.useState(50);
  const [isDragging, setIsDragging] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement | null>(null);

  const handleMove = React.useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
      setSliderPos(percentage);
    },
    []
  );

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    handleMove(e.clientX);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      setSliderPos((prev) => Math.max(5, prev - 5));
    } else if (e.key === "ArrowRight") {
      setSliderPos((prev) => Math.min(95, prev + 5));
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-4">
      {/* Interactive Drag Pill Header */}
      <div className="flex items-center justify-between text-xs font-sans text-muted-foreground px-2">
        <span className="flex items-center gap-1.5 text-accent-danger font-medium">
          <Bot className="w-3.5 h-3.5" />
          <span>Polite Chatbot Praise</span>
        </span>
        <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-surface text-foreground font-medium shadow-xs">
          <MoveHorizontal className="w-3.5 h-3.5 text-primary" />
          <span>Drag Handle or Use Arrow Keys to Compare</span>
        </span>
        <span className="flex items-center gap-1.5 text-accent-success font-medium">
          <Database className="w-3.5 h-3.5" />
          <span>ValidatorVc Empirical Receipts</span>
        </span>
      </div>

      {/* Main Split Container */}
      <div
        ref={containerRef}
        role="slider"
        aria-label="Comparison slider between Generic AI Praise and ValidatorVc Empirical Audit"
        aria-valuenow={Math.round(sliderPos)}
        aria-valuemin={0}
        aria-valuemax={100}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full h-[520px] sm:h-[460px] rounded-3xl border border-border/80 bg-surface shadow-xl overflow-hidden select-none cursor-ew-resize touch-none focus:outline-hidden focus:ring-2 focus:ring-primary/40"
      >
        {/* Layer 1: Left - Generic AI Polite Hallucination */}
        <div className="absolute inset-0 w-full h-full p-6 sm:p-8 flex flex-col justify-between bg-zinc-100/90 dark:bg-zinc-900/90 text-foreground overflow-hidden">
          <div className="space-y-4 max-w-lg">
            {/* Header Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent-danger/30 bg-accent-danger/10 text-accent-danger text-xs font-sans font-medium">
              <Bot className="w-3.5 h-3.5" />
              <span>Generic AI Chatbot (Sycophantic Mode)</span>
            </div>

            {/* Simulated Query & Sweet Nothing */}
            <div className="space-y-2">
              <span className="text-xs font-mono text-muted-foreground uppercase">User Prompt</span>
              <p className="text-sm sm:text-base font-semibold text-foreground font-sans">
                &ldquo;What do you think of my legal AI contract review tool?&rdquo;
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-accent-danger/20 bg-accent-danger/5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-accent-danger font-sans">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Output: Enthusiastic Affirmation</span>
              </div>
              <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-sans">
                &ldquo;This is a revolutionary idea! The legal tech market is worth $850 Billion and lawyers spend 70% of their day reviewing contracts. With AI you can save them hours. You should quit your job, build the MVP immediately, and raise venture capital!&rdquo;
              </p>
            </div>

            {/* Fatal Blindspots */}
            <div className="space-y-1.5 pt-1">
              <span className="text-xs font-sans font-bold text-accent-danger uppercase tracking-wider">
                Fatal Blindspots Ignored
              </span>
              <ul className="text-xs space-y-1 text-muted-foreground font-sans">
                <li className="flex items-center gap-1.5">
                  <span className="text-accent-danger font-bold">✕</span>
                  <span>Zero competitor detection (14 identical startups already funded)</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="text-accent-danger font-bold">✕</span>
                  <span>Zero IP patent clearance (Infringes public 2021 docket claim)</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="text-accent-danger font-bold">✕</span>
                  <span>Zero CAC/LTV unit economics (Legal CAC &gt; $1,200 vs $49 pricing)</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-3 border-t border-border/50 text-[11px] font-sans text-muted-foreground flex items-center justify-between">
            <span>Result: Founder burns $120k on an unviable clone</span>
            <span className="text-accent-danger font-bold">Viability: 0% Tested</span>
          </div>
        </div>

        {/* Layer 2: Right - ValidatorVc Empirical Audit (Clipped by sliderPos) */}
        <div
          className="absolute inset-0 w-full h-full p-6 sm:p-8 flex flex-col justify-between bg-white dark:bg-[#0c0c0e] text-foreground overflow-hidden"
          style={{
            clipPath: `inset(0 0 0 ${sliderPos}%)`,
          }}
        >
          <div className="space-y-4 max-w-lg ml-auto text-left">
            {/* Header Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent-success/40 bg-accent-success/10 text-accent-success text-xs font-sans font-semibold">
              <Database className="w-3.5 h-3.5" />
              <span>ValidatorVc 100+ Live Database Stream</span>
            </div>

            {/* Thesis Header */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-sans font-semibold text-primary uppercase">Empirical Verdict</span>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-accent-danger/10 text-accent-danger border border-accent-danger/20">
                  FATAL COMMODITIZATION
                </span>
              </div>
              <h4 className="text-base sm:text-lg font-bold text-foreground font-display">
                Legal AI Contract Parser
              </h4>
            </div>

            {/* Live Data Signals */}
            <div className="p-4 rounded-2xl border border-primary/20 bg-primary/5 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground font-sans flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-accent-danger" />
                  Crunchbase / PitchBook Radar
                </span>
                <span className="font-mono tabular-nums text-foreground font-bold">14 Clones ($38.5M)</span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground font-sans flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-accent-warning" />
                  USPTO Patent Infringement
                </span>
                <span className="font-mono text-accent-danger font-bold">US Patent #10,482,912</span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground font-sans flex items-center gap-1.5">
                  <FileSearch className="w-3.5 h-3.5 text-primary" />
                  Unit Economics (CAC vs LTV)
                </span>
                <span className="font-mono text-accent-danger font-bold">0.4x Ratio (Underwater)</span>
              </div>
            </div>

            {/* Empirical Recommendation */}
            <div className="space-y-1 pt-1">
              <span className="text-xs font-sans font-bold text-accent-success uppercase tracking-wider">
                Actionable Pivot Route
              </span>
              <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-sans">
                &ldquo;Do not build generic contract review. Harvey and Robin AI own enterprise law firms. Instead, pivot to probate document intake for regional solo practitioners where CAC is under $90.&rdquo;
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-border/50 text-[11px] font-sans text-muted-foreground flex items-center justify-between">
            <span className="text-accent-success font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Preserved 6 Months Runway
            </span>
            <span className="font-mono tabular-nums font-bold text-foreground">Score: 34/100</span>
          </div>
        </div>

        {/* Draggable Divider Line & Pill Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-foreground/40 dark:bg-foreground/60 shadow-[0_0_12px_rgba(0,0,0,0.5)] z-30 pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          {/* Centered Drag Pill */}
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full border-2 border-border bg-surface shadow-2xl flex items-center justify-center text-foreground hover:scale-105 active:scale-95 transition-transform">
            <MoveHorizontal className="w-4 h-4 text-primary" />
          </div>
        </div>
      </div>
    </div>
  );
}
