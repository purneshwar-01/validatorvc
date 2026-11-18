"use client";

import * as React from "react";
import { cn, getAssetUrl } from "@/lib/utils";

const TOTAL_FRAMES = 41;

export interface YashiScrollCanvasProps {
  className?: string;
}

export interface YashiScrollCanvasHandle {
  setFrame: (index: number) => void;
  drawFrame: (index: number) => void;
}

export const YashiScrollCanvas = React.forwardRef<YashiScrollCanvasHandle, YashiScrollCanvasProps>(
  function YashiScrollCanvas({ className }, ref) {
    const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
    const imagesRef = React.useRef<(HTMLImageElement | null)[]>(
      new Array(TOTAL_FRAMES).fill(null)
    );
    const currentFrameRef = React.useRef(0);

    // Draw given frame index on transparent canvas
    const drawFrame = React.useCallback((frameIdx: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const clampedIdx = Math.min(TOTAL_FRAMES - 1, Math.max(0, frameIdx));
      currentFrameRef.current = clampedIdx;

      // Find target image or closest loaded frame
      let img = imagesRef.current[clampedIdx];
      if (!img) {
        for (let i = clampedIdx - 1; i >= 0; i--) {
          if (imagesRef.current[i]) {
            img = imagesRef.current[i];
            break;
          }
        }
      }
      if (!img) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const displayWidth = canvas.clientWidth;
      const displayHeight = canvas.clientHeight;

      if (displayWidth === 0 || displayHeight === 0) return;

      const targetWidth = Math.round(displayWidth * dpr);
      const targetHeight = Math.round(displayHeight * dpr);

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      // True alpha clear - zero blend hacks
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Standard contain fit for wide/laptop framing (frames 36..40)
      const containScale = Math.min(canvas.width / img.width, canvas.height / img.height);
      const containDrawWidth = img.width * containScale;
      const containDrawHeight = img.height * containScale;
      const containOffsetX = (canvas.width - containDrawWidth) / 2;
      const containOffsetY = (canvas.height - containDrawHeight) / 2;

      // 2. Full-Bleed Yashi Touching Top Edge at scroll = 0 (frames 0..22)
      // Scaled ~15–20% larger than standard height (1.05 height ratio)
      // Anchored to top-0 (offsetY = 0) so hair touches top of screen with zero floating gap
      const targetHeightRatio = 1.05;
      const tallScale = Math.max(containScale, (canvas.height * targetHeightRatio) / img.height);
      const tallDrawWidth = img.width * tallScale;
      const tallDrawHeight = img.height * tallScale;
      // In 1.png, Yashi's center X is at 860px in 1920 frame
      const yashiCenterXInImg = 860 * tallScale;
      const tallOffsetX = (canvas.width * 0.50) - yashiCenterXInImg;
      const tallOffsetY = 0; // Touch top edge seamlessly

      let finalScale = containScale;
      let finalOffsetX = containOffsetX;
      let finalOffsetY = containOffsetY;

      if (clampedIdx <= 20) {
        // Frames 0..20: Large full-bleed Yashi touching top edge
        finalScale = tallScale;
        finalOffsetX = tallOffsetX;
        finalOffsetY = tallOffsetY;
      } else if (clampedIdx < 28) {
        // Frames 21..27: Smooth transition to exact 16:9 coordinate-locked laptop framing as laptop turns forward
        const t = (clampedIdx - 20) / 7;
        const easeT = t * t * (3 - 2 * t); // smoothstep
        finalScale = tallScale + (containScale - tallScale) * easeT;
        finalOffsetX = tallOffsetX + (containOffsetX - tallOffsetX) * easeT;
        finalOffsetY = tallOffsetY + (containOffsetY - tallOffsetY) * easeT;
      } else {
        // Frames 28..40: Pure full-laptop 16:9 coordinate-locked framing
        finalScale = containScale;
        finalOffsetX = containOffsetX;
        finalOffsetY = containOffsetY;
      }

      ctx.drawImage(img, finalOffsetX, finalOffsetY, img.width * finalScale, img.height * finalScale);
    }, []);

    // Expose imperative handle so parent (Hero GSAP) can call setFrame with 0 React overhead
    React.useImperativeHandle(
      ref,
      () => ({
        setFrame: (idx: number) => {
          drawFrame(idx);
        },
        drawFrame: (idx: number) => {
          drawFrame(idx);
        },
      }),
      [drawFrame]
    );

    // Progressive frame preloading (Frame 1 eager, 2..41 async)
    React.useEffect(() => {
      if (typeof window === "undefined") return;

      // 1. Frame 1.png paints immediately for 0ms LCP Delay
      const img1 = new window.Image();
      img1.src = getAssetUrl("/brand/yashi-frames/1.png");
      img1.onload = () => {
        imagesRef.current[0] = img1;
        drawFrame(0);

        // 2. Batched asynchronous preloading of frames 2..41
        let batchIndex = 1;
        const batchSize = 6;

        const loadNextBatch = () => {
          if (batchIndex >= TOTAL_FRAMES) return;
          const promises: Promise<void>[] = [];
          const nextTarget = Math.min(batchIndex + batchSize, TOTAL_FRAMES);

          for (let i = batchIndex; i < nextTarget; i++) {
            const p = new Promise<void>((resolve) => {
              const frameImg = new window.Image();
              frameImg.src = getAssetUrl(`/brand/yashi-frames/${i + 1}.png`);
              frameImg.onload = () => {
                imagesRef.current[i] = frameImg;
                resolve();
              };
              frameImg.onerror = () => {
                resolve();
              };
            });
            promises.push(p);
          }

          batchIndex = nextTarget;
          Promise.all(promises).then(() => {
            if (typeof window.requestIdleCallback === "function") {
              window.requestIdleCallback(() => loadNextBatch());
            } else {
              setTimeout(loadNextBatch, 20);
            }
          });
        };

        loadNextBatch();
      };
    }, [drawFrame]);

    // Resize listener to re-draw at updated DPR / size
    React.useEffect(() => {
      const handleResize = () => {
        drawFrame(currentFrameRef.current);
      };
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, [drawFrame]);

    return (
      <canvas
        ref={canvasRef}
        className={cn("w-full h-full object-contain pointer-events-none", className)}
        aria-label="Yashi AI Venture Partner interactive animation"
      />
    );
  }
);

export default YashiScrollCanvas;
