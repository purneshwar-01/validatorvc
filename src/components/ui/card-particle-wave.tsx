"use client";

import * as React from "react";
import { useTheme } from "next-themes";

interface CardParticleWaveProps {
  className?: string;
  dotColorDark?: string;
  dotColorLight?: string;
  speed?: number;
  density?: number;
  amplitude?: number;
}

export function CardParticleWave({
  className = "",
  dotColorDark = "rgba(255, 255, 255, 0.22)",
  dotColorLight = "rgba(9, 9, 11, 0.14)",
  speed = 0.02,
  density = 24,
  amplitude = 14,
}: CardParticleWaveProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const { resolvedTheme } = useTheme();

  const isDark = resolvedTheme === "dark";

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current || canvas?.parentElement;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let isVisible = false;
    let mouseX = -9999;
    let mouseY = -9999;
    let targetMouseX = -9999;
    let targetMouseY = -9999;
    let time = 0;

    // Check prefers-reduced-motion
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Grid configuration for 3D perspective sine wave
    const cols = Math.max(16, density);
    const rows = 18;
    const fov = 320;
    const cameraY = -40;
    const cameraZ = -120;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.floor(rect.width);
      height = Math.floor(rect.height);

      if (width === 0 || height === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      if (prefersReducedMotion) {
        renderFrame(0);
      }
    };

    const renderFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse interpolation
      mouseX += (targetMouseX - mouseX) * 0.1;
      mouseY += (targetMouseY - mouseY) * 0.1;

      const cx = width / 2;
      const cy = height * 0.55;

      const color = isDark ? dotColorDark : dotColorLight;

      // Project grid in 3D perspective
      for (let r = 0; r < rows; r++) {
        const z = r * 22 + cameraZ;
        if (z + fov <= 0) continue;

        const scale = fov / (fov + z);
        const depthAlpha = Math.max(0.15, Math.min(1, 1 - (r / rows) * 0.65));

        for (let c = 0; c < cols; c++) {
          const u = (c - cols / 2) * (width / (cols * 0.85));

          // 3D undulating sine-wave equation
          const wave1 = Math.sin(c * 0.35 + t * 1.5) * amplitude;
          const wave2 = Math.cos(r * 0.45 + t * 1.2) * (amplitude * 0.8);
          let y3D = wave1 + wave2 + cameraY;

          // Projected 2D screen coordinates
          const screenX = cx + u * scale;
          const screenY = cy + y3D * scale;

          // Mouse perturbation ripple
          if (mouseX > -500 && mouseY > -500) {
            const dx = screenX - mouseX;
            const dy = screenY - mouseY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const maxDist = 90;
            if (dist < maxDist) {
              const force = (1 - dist / maxDist) * 16;
              y3D -= force;
            }
          }

          // Point radius scales with depth
          const radius = Math.max(0.7, 1.8 * scale);

          ctx.beginPath();
          ctx.arc(screenX, screenY, radius, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.globalAlpha = depthAlpha;
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      if (!isVisible) return;
      time += speed;
      renderFrame(time);
      animationFrameId = requestAnimationFrame(loop);
    };

    // Pause rAF when offscreen via IntersectionObserver
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = entry?.isIntersecting ?? false;

        if (isVisible && !prefersReducedMotion) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = requestAnimationFrame(loop);
        } else {
          cancelAnimationFrame(animationFrameId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    // Track container dimensions via ResizeObserver
    const resizeObserver = new ResizeObserver(() => {
      resize();
    });
    resizeObserver.observe(container);

    // Mouse tracking on parent card
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetMouseX = e.clientX - rect.left;
      targetMouseY = e.clientY - rect.top;
    };

    const handlePointerLeave = () => {
      targetMouseX = -9999;
      targetMouseY = -9999;
    };

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);

    resize();
    if (!prefersReducedMotion) {
      animationFrameId = requestAnimationFrame(loop);
    }

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDark, dotColorDark, dotColorLight, speed, density, amplitude]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none z-0 ${className}`}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block opacity-90 transition-opacity duration-300"
      />
    </div>
  );
}

export default CardParticleWave;
