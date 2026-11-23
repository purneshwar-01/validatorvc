"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { PullCord } from "./kokonutui/pull-cord";

export function TopCornerLamp() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Prevent SSR hydration mismatch
    return null;
  }

  // When theme is light, lamp is ON (checked = true).
  // When theme is dark, lamp is OFF (checked = false).
  const isLampOn = resolvedTheme !== "dark";

  const handleToggle = (checked: boolean) => {
    setTheme(checked ? "light" : "dark");
  };

  return (
    <div
      aria-hidden="false"
      className="fixed top-0 right-[-10px] sm:right-2 md:right-4 lg:right-8 z-50 pointer-events-none flex flex-col items-center select-none"
    >
      {/* Ambient Radial Illumination when lamp is ON */}
      <div
        className={`absolute -top-8 -right-8 w-44 h-44 rounded-full pointer-events-none transition-opacity duration-700 blur-2xl ${
          isLampOn ? "opacity-35 bg-amber-300/25 dark:opacity-0" : "opacity-0"
        }`}
      />

      {/* Interactive Ceiling Lamp Container with compact scale */}
      <div
        className="pointer-events-auto relative origin-top scale-[0.42] sm:scale-[0.48] md:scale-[0.52] lg:scale-[0.56] transition-transform duration-200 drop-shadow-sm hover:drop-shadow-md"
        title={isLampOn ? "💡 Pull lamp cord to switch to Dark Mode" : "💡 Pull lamp cord to switch to Light Mode"}
      >
        <PullCord
          checked={isLampOn}
          onCheckedChange={handleToggle}
          transparentBackdrop={true}
          label="Ceiling Pull Cord Lamp (Theme Switch)"
          className="bg-transparent border-0 shadow-none"
        />
      </div>
    </div>
  );
}

export default TopCornerLamp;
