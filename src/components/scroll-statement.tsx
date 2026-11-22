"use client";

import * as React from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface WordProps {
  children: string;
  range: [number, number];
  progress: MotionValue<number>;
}

function Word({ children, range, progress }: WordProps) {
  const opacity = useTransform(progress, range, [0.25, 1]);
  const color = useTransform(
    progress,
    range,
    ["rgba(161, 161, 170, 0.35)", "rgba(250, 250, 250, 1)"]
  );

  return (
    <span className="relative inline-block mr-[0.25em] last:mr-0 select-none">
      <motion.span
        style={{ opacity }}
        className="text-foreground transition-opacity duration-75 inline-block"
      >
        {children}
      </motion.span>
    </span>
  );
}

export function ScrollStatement() {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.35"],
  });

  const statement =
    "Most founders do not fail from lack of hustle. They fail because they spend 6 months building something nobody wants.";
  const words = statement.split(" ");

  return (
    <div
      ref={containerRef}
      className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center select-none"
    >
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border/80 bg-surface text-xs font-sans font-medium text-muted-foreground shadow-xs mb-8">
        <span className="w-1.5 h-1.5 rounded-full bg-accent-danger animate-pulse" />
        <span>The Unfiltered Reality</span>
      </div>

      <p className="text-2xl sm:text-4xl lg:text-5xl font-display font-bold leading-tight sm:leading-snug tracking-tight text-muted-foreground/35">
        {words.map((word, i) => {
          const start = i / words.length;
          const end = start + 1 / words.length;
          return (
            <Word key={i} range={[start, end]} progress={scrollYProgress}>
              {word}
            </Word>
          );
        })}
      </p>
    </div>
  );
}
