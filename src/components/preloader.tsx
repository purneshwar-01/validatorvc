"use client";

import * as React from "react";
import { getAssetUrl } from "@/lib/utils";

export function Preloader() {
  const [mounted, setMounted] = React.useState(false);
  const [isFading, setIsFading] = React.useState(false);
  const [isDestroyed, setIsDestroyed] = React.useState(false);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  const handleDismiss = React.useCallback(() => {
    if (isFading || isDestroyed) return;
    setIsFading(true);

    if (typeof window !== "undefined") {
      try {
        sessionStorage.setItem("validatorvc_preloader_seen", "true");
      } catch {
        // Storage restricted fallback
      }
      window.dispatchEvent(new CustomEvent("preloaderComplete"));
    }

    // 400ms exit cross-fade duration with responsive ease-out curve
    setTimeout(() => {
      setIsDestroyed(true);
    }, 400);
  }, [isFading, isDestroyed]);

  React.useEffect(() => {
    setMounted(true);

    // 1. Accessibility: Skip immediately if user requested reduced motion
    if (typeof window !== "undefined") {
      try {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setIsDestroyed(true);
          sessionStorage.setItem("validatorvc_preloader_seen", "true");
          window.dispatchEvent(new CustomEvent("preloaderComplete"));
          return;
        }

        // 2. Session-aware: Skip preloader immediately if already seen this session
        const seen = sessionStorage.getItem("validatorvc_preloader_seen");
        if (seen === "true") {
          setIsDestroyed(true);
          window.dispatchEvent(new CustomEvent("preloaderComplete"));
          return;
        }
      } catch {
        // Fallback gracefully if storage is restricted
      }
    }

    // Trigger video playback
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Handled silently if autoplay requires interaction
      });
    }

    // Pre-warm the hero mascot image into browser cache
    const heroImg = new Image();
    heroImg.src = getAssetUrl("/brand/yashi-hero.png");
  }, []);

  // Strict 2.9s cap from AGENTS.md: Play logo-intro.mp4 for exactly 2.9s and transition to Hero
  React.useEffect(() => {
    if (isDestroyed) return;
    const playCapTimer = setTimeout(() => {
      handleDismiss();
    }, 2900);

    return () => clearTimeout(playCapTimer);
  }, [handleDismiss, isDestroyed]);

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

  // Enforce 2.9s cap during video playback
  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    if (video.currentTime >= 2.9) {
      handleDismiss();
    }
  };

  if (!mounted || isDestroyed) {
    return null;
  }

  const videoUrl = getAssetUrl("/brand/logo-intro.mp4");

  return (
    <div
      role="dialog"
      aria-label="ValidatorVc Brand Intro"
      aria-modal="true"
      className={`fixed inset-0 z-50 flex h-screen w-screen items-center justify-center bg-[#FAFAFA] dark:bg-[#09090B] transition-opacity duration-400 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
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
          onError={handleDismiss}
          onTimeUpdate={handleTimeUpdate}
          className="w-full h-full object-contain md:object-cover"
        />

        {/* Non-blocking Skip Intro Button with gated fine-pointer hover */}
        <button
          type="button"
          onClick={handleDismiss}
          className="absolute bottom-6 right-6 z-10 px-3.5 py-1.5 rounded-full border border-zinc-200/80 bg-white/80 dark:border-zinc-800/80 dark:bg-zinc-900/80 text-xs font-sans font-medium text-zinc-600 dark:text-zinc-400 hover:text-foreground backdrop-blur-md shadow-xs transition-[transform,color,background-color,border-color] duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:scale-[1.03] active:scale-[0.97] cursor-pointer"
          aria-label="Skip introduction video"
        >
          Skip Intro <span className="opacity-60 text-[10px] ml-1">[Esc]</span>
        </button>
      </div>
    </div>
  );
}
