"use client";

import * as React from "react";
import { getAssetUrl } from "@/lib/utils";

export function Preloader() {
  const [mounted, setMounted] = React.useState(false);
  const [isFading, setIsFading] = React.useState(false);
  const [isDestroyed, setIsDestroyed] = React.useState(false);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  React.useEffect(() => {
    setMounted(true);

    // Session-aware: If already seen this session, skip preloader immediately
    if (typeof window !== "undefined") {
      try {
        const seen = sessionStorage.getItem("validatorvc_preloader_seen");
        if (seen === "true") {
          setIsDestroyed(true);
          return;
        }
      } catch {
        // Fallback gracefully if storage is restricted
      }
    }

    // Explicitly trigger play to ensure reliable video start
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Handled silently if autoplay requires user gesture
      });
    }

    // Pre-warm the hero mascot image into cache
    const heroImg = new Image();
    heroImg.src = getAssetUrl("/brand/yashi-hero.png");
  }, []);

  const handleDismiss = React.useCallback(() => {
    if (isFading || isDestroyed) return;
    setIsFading(true);

    if (typeof window !== "undefined") {
      try {
        sessionStorage.setItem("validatorvc_preloader_seen", "true");
      } catch {
        // Storage restricted
      }
      window.dispatchEvent(new CustomEvent("preloaderComplete"));
    }

    // 600ms exit cross-fade duration
    setTimeout(() => {
      setIsDestroyed(true);
    }, 600);
  }, [isFading, isDestroyed]);

  // Handle Escape key to skip intro
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleDismiss();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleDismiss]);

  // Safety fallback cap: automatically dismiss after 3.2s
  React.useEffect(() => {
    if (isDestroyed) return;
    const safetyTimer = setTimeout(() => {
      handleDismiss();
    }, 3200);

    return () => clearTimeout(safetyTimer);
  }, [handleDismiss, isDestroyed]);

  if (!mounted || isDestroyed) {
    return null;
  }

  const videoUrl = getAssetUrl("/brand/logo-intro.mp4");

  return (
    <div
      role="dialog"
      aria-label="ValidatorVc Brand Intro"
      className={`fixed inset-0 z-50 flex h-screen w-screen items-center justify-center bg-[#FAFAFA] dark:bg-[#09090B] transition-opacity duration-600 ease-out ${
        isFading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
        <video
          ref={videoRef}
          src={videoUrl}
          playsInline
          autoPlay
          muted
          preload="auto"
          onEnded={handleDismiss}
          className="w-full h-full object-contain md:object-cover"
        />

        {/* Non-blocking Skip Intro Button */}
        <button
          type="button"
          onClick={handleDismiss}
          className="absolute bottom-6 right-6 z-10 px-3.5 py-1.5 rounded-full border border-zinc-200/80 bg-white/80 dark:border-zinc-800/80 dark:bg-zinc-900/80 text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:text-foreground backdrop-blur-md shadow-sm transition-all duration-150 hover:scale-105 active:scale-95 cursor-pointer"
          aria-label="Skip introduction video"
        >
          Skip Intro <span className="opacity-60 text-[10px] ml-1">[Esc]</span>
        </button>
      </div>
    </div>
  );
}