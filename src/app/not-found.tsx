import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, SearchX, Home, ShieldAlert } from "lucide-react";
import { getAssetUrl } from "@/lib/utils";

export default function NotFound() {
  const yashiUrl = getAssetUrl("/brand/yashi-hero.png");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-16 text-center relative overflow-hidden bg-background">
      {/* Subtle Background Architectural Grid */}
      <div
        className="absolute inset-0 w-full h-full opacity-40 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(120, 120, 120, 0.08) 1px, transparent 1px),
             linear-gradient(to bottom, rgba(120, 120, 120, 0.08) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto space-y-8 flex flex-col items-center">
        {/* Yashi Card & Speech Bubble */}
        <div className="relative flex flex-col items-center">
          {/* Yashi 2.5D Avatar */}
          <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full border-2 border-border/80 bg-surface/90 shadow-2xl overflow-hidden p-2">
            <Image
              src={yashiUrl}
              alt="Yashi - ValidatorVc AI Partner"
              width={200}
              height={200}
              className="w-full h-full object-cover object-top"
              priority
            />
          </div>

          {/* Speech Bubble */}
          <div className="mt-4 px-4 py-2.5 rounded-2xl border border-primary/30 bg-primary/10 text-primary text-xs sm:text-sm font-sans font-medium max-w-md shadow-md">
            &ldquo;404: Even across 100+ databases, this route has zero traction. Let&apos;s get back to reality.&rdquo;
          </div>
        </div>

        {/* 404 Headline */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-accent-danger/20 bg-accent-danger/10 text-accent-danger text-xs font-sans font-medium">
            <SearchX className="w-3.5 h-3.5" />
            <span>HTTP <span className="font-mono tabular-nums">404</span> · Route Not Found</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground font-display">
            Market Thesis Not Found
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-lg mx-auto leading-relaxed font-sans">
            Even after scanning SEC EDGAR, Reddit, and Product Hunt, this URL contains no market demand. Don&apos;t worry—most early pitches look like this too.
          </p>
        </div>

        {/* Back to Home CTA */}
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-foreground text-background font-semibold text-sm hover:opacity-90 active:scale-95 transition-all shadow-md cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to ValidatorVc Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
