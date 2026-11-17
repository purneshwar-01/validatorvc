"use client";

import * as React from "react";
import { BackgroundPaths } from "@/components/kokonutui/background-paths";

export function ReactiveBackground() {
  const containerRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      container.style.setProperty("--mouse-x", "50%");
      container.style.setProperty("--mouse-y", "35%");
      return;
    }

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let rafId: number;

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const updateLoop = () => {
      // Smooth lerp for kinetic pointer tracking
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      container.style.setProperty("--mouse-x", `${currentX.toFixed(1)}px`);
      container.style.setProperty("--mouse-y", `${currentY.toFixed(1)}px`);

      rafId = requestAnimationFrame(updateLoop);
    };

    rafId = requestAnimationFrame(updateLoop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-10 w-full h-full overflow-hidden transition-colors duration-300"
    >
      {/* Kokonut UI Animated Flowing Ribbon Paths */}
      <BackgroundPaths
        className="absolute inset-0 w-full h-full min-h-full bg-transparent dark:bg-transparent pointer-events-none"
        interactive={true}
        count={24}
        speed={0.25}
        spread={0.35}
      >
        {null}
      </BackgroundPaths>

      {/* Architectural Grid Layer */}
      <div className="absolute inset-0 w-full h-full opacity-50 bg-architectural-grid" />

      {/* Subtle Architectural Pointer Highlight (Zero Electric AI Slop) */}
      <div className="absolute inset-0 w-full h-full transition-opacity duration-500 bg-pointer-spotlight" />

      {/* Subtle Top Ambient Horizon */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[250px] opacity-25 blur-3xl pointer-events-none bg-ambient-horizon" />
    </div>
  );
}
