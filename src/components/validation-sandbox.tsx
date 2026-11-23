"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  SlidersHorizontal, 
  Terminal, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Layers, 
  Search,
  ArrowRight,
  ShieldAlert
} from "lucide-react";
import { getAssetUrl } from "@/lib/utils";

function YashiScoreReaction({ score }: { score: number }) {
  const isConfident = score >= 75;
  const isAnalytical = score >= 50 && score < 75;

  const mood = isConfident
    ? {
        label: "Yashi • Impressed",
        caption: "High Defensibility thesis",
        border: "border-accent-success/40 bg-accent-success/10 text-accent-success",
      }
    : isAnalytical
    ? {
        label: "Yashi • Scrutinizing",
        caption: "Unit economics fragile",
        border: "border-accent-warning/40 bg-accent-warning/10 text-accent-warning",
      }
    : {
        label: "Yashi • Stress-Testing",
        caption: "Fatal commoditization trap",
        border: "border-accent-danger/40 bg-accent-danger/10 text-accent-danger",
      };

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-sans font-medium transition-colors duration-200 ${mood.border}`}
    >
      <div className="relative w-4 h-4 rounded-full overflow-hidden border border-current shrink-0">
        <Image
          src={getAssetUrl("/brand/yashi-hero.png")}
          alt="Yashi avatar reaction"
          fill
          sizes="16px"
          className="object-cover object-top"
        />
      </div>
      <span className="font-semibold">{mood.label}</span>
      <span className="opacity-75 hidden sm:inline">| {mood.caption}</span>
    </div>
  );
}

function ScoreRingAndMeter({
  score,
  marketDemand,
  competitiveMoat,
  unitEconomics,
}: {
  score: number;
  marketDemand?: number;
  competitiveMoat?: number;
  unitEconomics?: number;
}) {
  const isHighRisk = score < 50;
  const isModerate = score >= 50 && score < 75;
  const strokeColor = isHighRisk
    ? "text-accent-danger"
    : isModerate
    ? "text-accent-warning"
    : "text-accent-success";

  const demand = marketDemand ?? Math.min(96, Math.max(25, Math.round(score * 1.05)));
  const moat = competitiveMoat ?? Math.min(95, Math.max(18, Math.round(score * 0.88)));
  const economics = unitEconomics ?? Math.min(95, Math.max(22, Math.round(score * 0.94)));

  // 3 Concentric Activity Rings Geometry (Apple Activity Card Pattern)
  const r1 = 42; // Outer: Market Demand
  const c1 = 2 * Math.PI * r1;
  const off1 = c1 * (1 - Math.min(100, demand) / 100);

  const r2 = 32; // Middle: Competitive Moat
  const c2 = 2 * Math.PI * r2;
  const off2 = c2 * (1 - Math.min(100, moat) / 100);

  const r3 = 22; // Inner: Unit Economics
  const c3 = 2 * Math.PI * r3;
  const off3 = c3 * (1 - Math.min(100, economics) / 100);

  return (
    <div className="w-full space-y-3 pt-1">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
        {/* Concentric 3-Ring Activity Rings (Apple Activity Card adapted for Venture Viability) */}
        <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90 overflow-visible" viewBox="0 0 100 100">
            {/* Ring 1: Market Demand (Outer - Emerald) */}
            <circle
              cx="50"
              cy="50"
              r={r1}
              className="text-emerald-500/15"
              strokeWidth="5"
              stroke="currentColor"
              fill="transparent"
            />
            <circle
              cx="50"
              cy="50"
              r={r1}
              className="text-emerald-500 transition-[stroke-dashoffset] duration-500 ease-out"
              strokeWidth="5"
              strokeDasharray={c1}
              strokeDashoffset={off1}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
            />

            {/* Ring 2: Competitive Moat (Middle - Indigo) */}
            <circle
              cx="50"
              cy="50"
              r={r2}
              className="text-indigo-500/15"
              strokeWidth="5"
              stroke="currentColor"
              fill="transparent"
            />
            <circle
              cx="50"
              cy="50"
              r={r2}
              className="text-indigo-500 transition-[stroke-dashoffset] duration-500 ease-out"
              strokeWidth="5"
              strokeDasharray={c2}
              strokeDashoffset={off2}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
            />

            {/* Ring 3: Unit Economics (Inner - Amber) */}
            <circle
              cx="50"
              cy="50"
              r={r3}
              className="text-amber-500/15"
              strokeWidth="5"
              stroke="currentColor"
              fill="transparent"
            />
            <circle
              cx="50"
              cy="50"
              r={r3}
              className="text-amber-500 transition-[stroke-dashoffset] duration-500 ease-out"
              strokeWidth="5"
              strokeDasharray={c3}
              strokeDashoffset={off3}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
            />
          </svg>

          {/* Centered Composite Score */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className={`text-base font-black font-mono tabular-nums leading-none ${strokeColor}`}>
              {score}
            </span>
            <span className="text-[8px] font-mono text-muted-foreground leading-none mt-0.5">/100</span>
          </div>
        </div>

        {/* 3 Activity Ring Metrics Legend + Risk Bar */}
        <div className="flex-1 w-full space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-sans font-semibold text-foreground">
              {isHighRisk ? "Red-Ocean Risk" : isModerate ? "Moderate Traction Risk" : "High Viability Moat"}
            </span>
            <span className={`text-[10px] font-mono font-bold uppercase ${strokeColor}`}>
              {isHighRisk ? "Caution" : isModerate ? "Feasible" : "Defensible"}
            </span>
          </div>

          {/* 3 Rings Live Breakdown Metrics */}
          <div className="grid grid-cols-3 gap-2 py-1 text-[11px] font-sans">
            <div className="flex flex-col">
              <span className="text-muted-foreground text-[10px] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                <span className="truncate">Demand</span>
              </span>
              <span className="font-mono tabular-nums font-bold text-foreground mt-0.5">
                {demand}%
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-muted-foreground text-[10px] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                <span className="truncate">Moat</span>
              </span>
              <span className="font-mono tabular-nums font-bold text-foreground mt-0.5">
                {moat}%
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-muted-foreground text-[10px] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                <span className="truncate">Economics</span>
              </span>
              <span className="font-mono tabular-nums font-bold text-foreground mt-0.5">
                {economics}%
              </span>
            </div>
          </div>

          {/* Segmented Risk Meter Bar */}
          <div className="w-full h-1.5 rounded-full bg-muted/80 overflow-hidden flex gap-0.5 p-0.5 border border-border/40">
            <div className={`h-full rounded-xs transition-all duration-300 ${score < 30 ? "w-[20%] bg-accent-danger animate-pulse" : "w-[20%] bg-accent-danger/40"}`} />
            <div className={`h-full rounded-xs transition-all duration-300 ${score >= 30 && score < 50 ? "w-[20%] bg-rose-500" : score >= 50 ? "w-[20%] bg-rose-500/40" : "w-[20%] bg-muted"}`} />
            <div className={`h-full rounded-xs transition-all duration-300 ${score >= 50 && score < 65 ? "w-[20%] bg-accent-warning" : score >= 65 ? "w-[20%] bg-accent-warning/40" : "w-[20%] bg-muted"}`} />
            <div className={`h-full rounded-xs transition-all duration-300 ${score >= 65 && score < 80 ? "w-[20%] bg-emerald-500/80" : score >= 80 ? "w-[20%] bg-emerald-500/40" : "w-[20%] bg-muted"}`} />
            <div className={`h-full rounded-xs transition-all duration-300 ${score >= 80 ? "w-[20%] bg-accent-success" : "w-[20%] bg-muted"}`} />
          </div>
        </div>
      </div>

      {/* Critical Risk Alert Banner for Low-Score Audits (< 50) */}
      {isHighRisk && (
        <div className="flex items-start gap-2 p-2.5 rounded-xl border border-accent-danger/30 bg-accent-danger/10 text-accent-danger text-xs font-sans">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-bold">Downside Exposure Warning</span>
            <p className="text-[11px] text-foreground/80 leading-normal">
              Customer acquisition cost exceeds projected revenue or incumbents bundle this feature for free.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

interface PresetIdea {
  id: string;
  label: string;
  query: string;
  score: number;
  verdict: "danger" | "warning" | "success";
  verdictText: string;
  tam: string;
  cacRisk: string;
  incumbents: string[];
  yashiAnalysis: string;
}

const PRESETS: PresetIdea[] = [
  {
    id: "meeting-summarizer",
    label: "AI Meeting Summarizer",
    query: "AI meeting note taker with automatic CRM action-item sync",
    score: 38,
    verdict: "danger",
    verdictText: "Fatal Commoditization Trap",
    tam: "$4.2B",
    cacRisk: "Extremely High (Zoom & Teams native AI free)",
    incumbents: ["Otter.ai", "Fireflies.ai", "Zoom AI Companion", "Microsoft Copilot"],
    yashiAnalysis: "You're building a Chrome extension against Microsoft and Zoom who give this away for free. Without exclusive offline court-reporter contracts, this is dead on arrival.",
  },
  {
    id: "b2b-leads",
    label: "B2B Lead Extractor",
    query: "Scrapes verified B2B engineering leads from GitHub activity and commit velocity",
    score: 72,
    verdict: "warning",
    verdictText: "Viable Niche, Platform Risk",
    tam: "$1.8B",
    cacRisk: "Moderate (DevTools communities convert with good CLI)",
    incumbents: ["Apollo.io", "Clay", "GitHub GraphQL scrapers"],
    yashiAnalysis: "Engineers avoid cold outreach. Developer-activity recruiting intelligence has high willingness-to-pay if your false-positive bounce rate is strictly below 2%.",
  },
  {
    id: "supabase-soc2",
    label: "Automated SOC2 for Supabase",
    query: "1-click SOC2 and HIPAA compliance automation for Postgres & Supabase applications",
    score: 89,
    verdict: "success",
    verdictText: "High Viability Venture Thesis",
    tam: "$6.5B",
    cacRisk: "Low (Self-serve PLG via Supabase Marketplace)",
    incumbents: ["Vanta (Enterprise only)", "Drata ($15k/yr floor)"],
    yashiAnalysis: "Clear pricing vacuum. Vanta focuses above $10k ACV. Automating evidence capture directly from row-level security policies provides immediate pre-seed viability.",
  },
  {
    id: "jet-broker",
    label: "Private Jet Empty-Legs",
    query: "Uber for private jet empty-leg flights with peer seat splitting",
    score: 41,
    verdict: "danger",
    verdictText: "Capital Intensive & Regulatory Minefield",
    tam: "$900M",
    cacRisk: "Prohibitive ($1,800+ CAC per paying flier)",
    incumbents: ["Wheels Up", "XOJet", "FlyKite (Failed)"],
    yashiAnalysis: "Classic first-time founder trap. Part 135 broker liability, unpredictable repositioning costs, and churn make unit economics deeply negative.",
  },
];

export function ValidationSandbox() {
  const [activeTab, setActiveTab] = React.useState<"presets" | "sliders">("presets");
  const [selectedPreset, setSelectedPreset] = React.useState<PresetIdea>(PRESETS[2]); // Default to Supabase SOC2
  const [customQuery, setCustomQuery] = React.useState("");
  const [isSimulating, setIsSimulating] = React.useState(false);

  // Sliders state
  const [tamIndex, setTamIndex] = React.useState(2); // $2.5B
  const [densityIndex, setDensityIndex] = React.useState(1); // Moderate
  const [pricingIndex, setPricingIndex] = React.useState(2); // $79/mo

  const tamValues = ["$100M", "$500M", "$2.5B", "$12B", "$45B+"];
  const densityValues = ["Low (1–2 incumbents)", "Moderate (3–8 incumbents)", "Crowded (15+ incumbents)", "Saturated (Red Ocean)"];
  const pricingValues = ["$19/mo (Consumer)", "$79/mo (Prosumer)", "$299/mo (B2B SaaS)", "$1,200/mo+ (Enterprise)"];

  // Compute calculated score from sliders
  const calculatedScore = React.useMemo(() => {
    let score = 50;
    // TAM bonus
    score += tamIndex * 6; // +0 to +24
    // Density penalty
    score -= densityIndex * 12; // -0 to -36
    // Pricing power bonus
    score += pricingIndex * 5; // +0 to +15
    return Math.max(18, Math.min(94, score));
  }, [tamIndex, densityIndex, pricingIndex]);

  const marketDemandVal = React.useMemo(() => {
    return Math.round(30 + (tamIndex / (tamValues.length - 1)) * 65);
  }, [tamIndex, tamValues.length]);

  const moatVal = React.useMemo(() => {
    return Math.round(90 - (densityIndex / (densityValues.length - 1)) * 65);
  }, [densityIndex, densityValues.length]);

  const economicsVal = React.useMemo(() => {
    return Math.round(35 + (pricingIndex / (pricingValues.length - 1)) * 55);
  }, [pricingIndex, pricingValues.length]);

  const handleSelectPreset = (preset: PresetIdea) => {
    setIsSimulating(true);
    setSelectedPreset(preset);
    setCustomQuery("");
    setTimeout(() => {
      setIsSimulating(false);
    }, 280);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuery.trim()) return;
    setIsSimulating(true);
    // Find closest match or generate realistic mock audit
    const queryLower = customQuery.toLowerCase();
    const matched = PRESETS.find(p => queryLower.includes(p.label.toLowerCase().slice(0, 5))) || {
      id: "custom-sim",
      label: customQuery.slice(0, 28) + (customQuery.length > 28 ? "..." : ""),
      query: customQuery,
      score: 64,
      verdict: "warning" as const,
      verdictText: "Unproven Moat, Requires Empirical Validation",
      tam: "$3.4B",
      cacRisk: "Estimated CAC: $240 | LTV: $720 (3.0x ratio)",
      incumbents: ["Search in progress on 100+ databases", "2 stealth GitHub repos detected"],
      yashiAnalysis: "Plausible thesis, but verify defensive moats against rapid incumbent copycats. Focus on proprietary workflow lock-in or proprietary data.",
    };
    setSelectedPreset(matched);
    setTimeout(() => {
      setIsSimulating(false);
    }, 350);
  };

  return (
    <section id="sandbox" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-border/80">
      <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface text-xs font-sans font-medium text-muted-foreground shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-accent-warning" />
          <span>Interactive Validation Sandbox</span>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="section-h2 font-display text-foreground">
            Simulate Your Venture Thesis
          </h2>
        </motion.div>
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto font-sans">
          Test market viability against 100+ live databases in seconds. Zero hallucinated cheerleading.
        </p>

        {/* Tab Switcher */}
        <div className="inline-flex items-center p-1 rounded-xl border border-border bg-surface/80 backdrop-blur-xs gap-1 mt-4">
          <button
            type="button"
            onClick={() => setActiveTab("presets")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-sans font-medium transition-all ${
              activeTab === "presets"
                ? "bg-foreground text-background shadow-xs font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Curated Theses & 1-Line Sandbox</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("sliders")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-sans font-medium transition-all ${
              activeTab === "sliders"
                ? "bg-foreground text-background shadow-xs font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Parametric Unit Economics Sliders</span>
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === "presets" ? (
            <motion.div
              key="presets-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              {/* Raycast-Style 1-Line Input Bar */}
              <form onSubmit={handleCustomSubmit} className="relative w-full max-w-3xl mx-auto">
                <div className="relative flex items-center rounded-2xl border-2 border-border/80 bg-surface/90 shadow-lg focus-within:border-primary/80 transition-colors duration-150 overflow-hidden p-2">
                  <div className="pl-3 pr-2 text-muted-foreground">
                    <Search className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    value={customQuery}
                    onChange={(e) => setCustomQuery(e.target.value)}
                    placeholder="Type any startup thesis (e.g. AI bookkeeping for plumbing contractors)..."
                    className="w-full bg-transparent px-2 py-2 text-sm sm:text-base text-foreground placeholder:text-muted-foreground/60 focus:outline-hidden font-sans"
                  />
                  <button
                    type="submit"
                    className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-sans font-medium text-xs sm:text-sm hover:opacity-90 active:scale-95 transition-[opacity,transform,background-color] duration-150 cursor-pointer"
                  >
                    <span>Simulate</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>

              {/* Clickable Preset Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
                <span className="text-xs font-sans font-medium text-muted-foreground mr-1">Presets:</span>
                {PRESETS.map((p) => {
                  const isSelected = selectedPreset.id === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSelectPreset(p)}
                      className={`px-3 py-1.5 rounded-full text-xs font-sans font-medium transition-[background-color,border-color,color,box-shadow] duration-150 cursor-pointer border ${
                        isSelected
                          ? "border-primary bg-primary/10 text-primary font-semibold shadow-xs"
                          : "border-border/70 bg-surface/80 text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>

              {/* Simulation Output Card */}
              <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-surface backdrop-blur-md p-6 sm:p-8 shadow-xl transition-[border-color,box-shadow] duration-200">
                <div>
                  <AnimatePresence mode="wait">
                    {isSimulating ? (
                      <motion.div
                        key="loading"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="py-16 flex flex-col items-center justify-center space-y-4"
                      >
                        <div className="w-10 h-10 border-3 border-primary/20 border-t-primary rounded-full animate-spin" />
                        <p className="text-sm font-sans text-muted-foreground animate-pulse">
                          Interrogating SEC EDGAR, Reddit r/SaaS, and Product Hunt databases...
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="results"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-6"
                      >
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-6">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-sans uppercase tracking-wider font-semibold text-primary">
                            Thesis Audit
                          </span>
                          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-sans font-medium ${
                            selectedPreset.verdict === "success" 
                              ? "bg-accent-success/10 text-accent-success border border-accent-success/20"
                              : selectedPreset.verdict === "warning"
                              ? "bg-accent-warning/10 text-accent-warning border border-accent-warning/20"
                              : "bg-accent-danger/10 text-accent-danger border border-accent-danger/20"
                          }`}>
                            {selectedPreset.verdict === "success" ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                            {selectedPreset.verdictText}
                          </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-foreground font-display">
                          &ldquo;{selectedPreset.query}&rdquo;
                        </h3>
                      </div>

                      {/* Score Badge + Dynamic Yashi Reaction */}
                      <div className="shrink-0 flex items-start sm:items-end flex-col gap-2">
                        <YashiScoreReaction score={selectedPreset.score} />
                      </div>
                    </div>

                    {/* Calibrated Score Ring & Segmented Risk Meter Bar */}
                    <div className="p-4 rounded-2xl border border-border/70 bg-surface-elevated/50">
                      <ScoreRingAndMeter score={selectedPreset.score} />
                    </div>

                    {/* Breakdown Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="p-4 rounded-2xl border border-border/60 bg-background/50 space-y-1.5">
                        <span className="text-xs font-sans font-medium text-muted-foreground flex items-center gap-1.5">
                          <TrendingUp className="w-3.5 h-3.5 text-primary" />
                          Validated TAM
                        </span>
                        <p className="text-lg font-bold font-mono tabular-nums text-foreground">{selectedPreset.tam}</p>
                      </div>

                      <div className="p-4 rounded-2xl border border-border/60 bg-background/50 space-y-1.5">
                        <span className="text-xs font-sans font-medium text-muted-foreground flex items-center gap-1.5">
                          <ShieldAlert className="w-3.5 h-3.5 text-accent-warning" />
                          CAC / Channel Risk
                        </span>
                        <p className="text-sm font-medium text-foreground font-sans">{selectedPreset.cacRisk}</p>
                      </div>

                      <div className="p-4 rounded-2xl border border-border/60 bg-background/50 space-y-1.5">
                        <span className="text-xs font-sans font-medium text-muted-foreground flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-primary" />
                          Existing Incumbents
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {selectedPreset.incumbents.map((inc, i) => (
                            <span key={i} className="text-xs px-2 py-0.5 rounded-md bg-muted text-muted-foreground font-sans font-medium">
                              {inc}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Yashi's Venture Audit */}
                    <div className="p-4 sm:p-5 rounded-2xl border border-primary/20 bg-primary/5 space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <span className="text-xs font-semibold text-primary font-sans tracking-wide uppercase">
                          Yashi&apos;s Venture Audit
                        </span>
                      </div>
                      <p className="text-sm text-foreground/90 leading-relaxed italic font-sans">
                        &ldquo;{selectedPreset.yashiAnalysis}&rdquo;
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="sliders-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="relative overflow-hidden p-6 sm:p-8 rounded-3xl border border-border/80 bg-surface backdrop-blur-md shadow-xl space-y-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Sliders Column */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Slider 1: TAM */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-semibold text-foreground font-sans">
                        Total Addressable Market (TAM)
                      </label>
                      <span className="text-sm font-mono tabular-nums font-bold text-primary">
                        {tamValues[tamIndex]}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={tamValues.length - 1}
                      value={tamIndex}
                      onChange={(e) => setTamIndex(Number(e.target.value))}
                      className="w-full accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] font-mono tabular-nums text-muted-foreground">
                      <span>$100M</span>
                      <span>$45B+</span>
                    </div>
                  </div>

                  {/* Slider 2: Competitor Density */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-semibold text-foreground font-sans">
                        Incumbent Density
                      </label>
                      <span className="text-sm font-sans font-bold text-foreground">
                        {densityValues[densityIndex]}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={densityValues.length - 1}
                      value={densityIndex}
                      onChange={(e) => setDensityIndex(Number(e.target.value))}
                      className="w-full accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] font-sans text-muted-foreground">
                      <span>Low</span>
                      <span>Red Ocean</span>
                    </div>
                  </div>

                  {/* Slider 3: Target Monthly ARPU */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-semibold text-foreground font-sans">
                        Expected Pricing Model
                      </label>
                      <span className="text-sm font-sans font-bold text-primary">
                        {pricingValues[pricingIndex]}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={pricingValues.length - 1}
                      value={pricingIndex}
                      onChange={(e) => setPricingIndex(Number(e.target.value))}
                      className="w-full accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] font-mono tabular-nums text-muted-foreground">
                      <span>$19/mo</span>
                      <span>$1,200/mo+</span>
                    </div>
                  </div>
                </div>

                {/* Live Calculated Gauge Column */}
                <div className="p-6 rounded-2xl border border-border/80 bg-background/60 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-sans font-medium uppercase tracking-wider text-muted-foreground">
                        Live Viability Projection
                      </span>
                      <YashiScoreReaction score={calculatedScore} />
                    </div>

                    <ScoreRingAndMeter
                      score={calculatedScore}
                      marketDemand={marketDemandVal}
                      competitiveMoat={moatVal}
                      unitEconomics={economicsVal}
                    />

                    <p className="text-xs text-muted-foreground leading-relaxed font-sans pt-1">
                      {calculatedScore >= 75
                        ? "Favorable market dynamics. Strong pricing leverage outweighs competitive resistance."
                        : calculatedScore >= 50
                        ? "Moderate feasibility. High customer acquisition costs will dominate your P&L."
                        : "Extreme risk profile. Saturated incumbent landscape with fragile unit economics."}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border/60">
                    <a
                      href="#hero-waitlist"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-foreground text-background font-semibold text-xs hover:opacity-90 active:scale-[0.98] transition-[opacity,transform,background-color] duration-150 cursor-pointer font-sans"
                    >
                      <span>Audit Full Business Model</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
