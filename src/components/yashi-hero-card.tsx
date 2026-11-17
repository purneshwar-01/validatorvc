"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { getAssetUrl } from "@/lib/utils";
import { Sparkles } from "lucide-react";

export function YashiHeroCard() {
  const cardRef = React.useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = React.useState(false);
  const [clicked, setClicked] = React.useState(false);

  // Motion values for smooth cursor parallax tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for buttery 60fps tracking
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Derive 3D rotation and translation
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const imageTranslateX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const imageTranslateY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const shadowX = useTransform(smoothX, [-0.5, 0.5], [15, -15]);
  const shadowY = useTransform(smoothY, [-0.5, 0.5], [20, -5]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleCardClick = () => {
    setClicked(true);
    setTimeout(() => setClicked(false), 300);
  };

  const yashiImgUrl = getAssetUrl("/brand/yashi-hero.png");

  return (
    <div className="relative w-full max-w-[440px] flex flex-col items-center justify-center select-none">
      {/* 2.5D Tilt Perspective Stage */}
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={handlePointerLeave}
        onClick={handleCardClick}
        animate={clicked ? { scale: [1, 0.98, 1.01, 1] } : undefined}
        transition={{ duration: 0.25 }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-[460px] sm:h-[500px] rounded-3xl border border-border/80 bg-gradient-to-b from-surface via-surface/90 to-surface-elevated/80 p-3 sm:p-4 backdrop-blur-md shadow-xl cursor-pointer group overflow-hidden transition-colors duration-300 hover:border-primary/40"
      >
        {/* Dynamic Multi-Layer Backlight */}
        <motion.div
          className="absolute inset-x-8 top-12 bottom-8 rounded-full bg-primary/10 dark:bg-primary/15 blur-2xl pointer-events-none"
          style={{
            x: shadowX,
            y: shadowY,
          }}
        />

        {/* Status Pill Badge inside Stage */}
        <div className="relative z-10 flex items-center justify-between w-full px-2 pt-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-border/70 bg-surface/85 backdrop-blur-sm text-[11px] font-mono text-foreground shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-success opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-success" />
            </span>
            <span>Yashi • Active Partner</span>
          </div>

          <span className="text-[10px] font-mono text-muted-foreground opacity-75 group-hover:opacity-100 transition-opacity">
            2.5D Parallax
          </span>
        </div>

        {/* Mascot Cutout Layer */}
        <div className="relative z-10 w-full h-full flex items-center justify-center -mt-4">
          <motion.div
            style={{
              x: imageTranslateX,
              y: imageTranslateY,
            }}
            animate={
              !isHovered
                ? {
                    y: [-4, 4, -4],
                    transition: {
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }
                : { y: 0 }
            }
            className="relative w-[340px] sm:w-[380px] h-[340px] sm:h-[380px] flex items-center justify-center pointer-events-none"
          >
            <Image
              src={yashiImgUrl}
              alt="Yashi - AI Venture Partner Mascot"
              fill
              sizes="(max-width: 640px) 340px, 440px"
              priority
              className="object-contain drop-shadow-2xl transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </motion.div>
        </div>

        {/* Bottom Interactive Hover Tip */}
        <div className="absolute bottom-3 inset-x-0 flex justify-center z-20 pointer-events-none">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-border/60 bg-surface/80 text-[10px] font-mono text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-xs">
            <Sparkles className="w-3 h-3 text-primary" />
            Click to interact with Yashi
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export default YashiHeroCard;
