"use client";

import * as React from "react";

export function CardSpotlight({ className = "" }: { className?: string }) {
  const divRef = React.useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = React.useState<{ x: number; y: number } | null>(null);

  React.useEffect(() => {
    const parent = divRef.current?.parentElement;
    if (!parent) return;

    const isFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer) return;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      setCoords({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    const handlePointerLeave = () => {
      setCoords(null);
    };

    parent.addEventListener("pointermove", handlePointerMove);
    parent.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      parent.removeEventListener("pointermove", handlePointerMove);
      parent.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={divRef}
      className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-200 select-none ${
        coords ? "opacity-100" : "opacity-0"
      } ${className}`}
      style={
        coords
          ? {
              background: `radial-gradient(350px circle at ${coords.x}px ${coords.y}px, rgba(37, 99, 235, 0.08), transparent 80%)`,
            }
          : undefined
      }
      aria-hidden="true"
    />
  );
}

export default CardSpotlight;
