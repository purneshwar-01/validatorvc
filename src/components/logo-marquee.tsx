"use client";

import * as React from "react";
import { 
  motion, 
  useScroll, 
  useVelocity, 
  useSpring, 
  useTransform, 
  useMotionValue, 
  useAnimationFrame 
} from "framer-motion";
import { Database } from "lucide-react";

interface BrandLogo {
  name: string;
  category: string;
  icon: (props: { className?: string }) => React.JSX.Element;
}

const BRAND_LOGOS_TRACK_1: BrandLogo[] = [
  {
    name: "Y Combinator",
    category: "VC Directory",
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <rect width="24" height="24" rx="5" className="opacity-15" />
        <path d="M7 6l4 8v5h2v-5l4-8h-2.2l-2.8 6-2.8-6H7z" />
      </svg>
    ),
  },
  {
    name: "Sequoia Capital",
    category: "Portfolio Radar",
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2v20M12 7l5-3M12 12l6-3M12 17l5-2M12 7l-5-3M12 12l-6-3M12 17l-5-2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Andreessen Horowitz",
    category: "Venture Index",
    icon: ({ className }) => (
      <svg viewBox="0 0 28 20" className={className} fill="currentColor">
        <text x="1" y="15" fontSize="13" fontWeight="900" fontFamily="sans-serif" letterSpacing="-0.04em">
          a16z
        </text>
      </svg>
    ),
  },
  {
    name: "GitHub",
    category: "Commit Velocity",
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    name: "Reddit",
    category: "Founder Grievances",
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.702zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-4.758 3.518a.343.343 0 0 0-.244.587c.723.723 1.737.95 2.252.95.516 0 1.53-.227 2.253-.95a.343.343 0 0 0-.486-.486c-.524.524-1.3.736-1.767.736-.467 0-1.243-.212-1.767-.736a.34.34 0 0 0-.24-.1z" />
      </svg>
    ),
  },
  {
    name: "Benchmark Capital",
    category: "Venture Index",
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v10M7 12h10" />
      </svg>
    ),
  },
];

const BRAND_LOGOS_TRACK_2: BrandLogo[] = [
  {
    name: "Crunchbase Pro",
    category: "Funding Rounds",
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="8" height="8" rx="2" className="fill-current opacity-30" />
        <rect x="13" y="13" width="8" height="8" rx="2" className="fill-current" />
      </svg>
    ),
  },
  {
    name: "Product Hunt",
    category: "Daily Launches",
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <circle cx="12" cy="12" r="10" className="opacity-20" />
        <path d="M10 8h3a2.5 2.5 0 0 1 0 5h-3v4H8V8h2zm0 3.3h3a.8.8 0 1 0 0-1.6h-3v1.6z" />
      </svg>
    ),
  },
  {
    name: "Stripe Benchmarks",
    category: "Fintech Volume",
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C17.747.822 15.39.294 12.392.294 6.877.294 3.12 3.25 3.12 8.014c0 4.414 3.411 6.305 6.645 7.502 2.443.916 3.266 1.583 3.266 2.529 0 .972-.89 1.487-2.393 1.487-2.172 0-4.99-.987-6.848-2.057l-.89 5.564c1.948.862 4.742 1.467 7.74 1.467 5.688 0 9.474-2.822 9.474-7.79 0-4.664-3.175-6.425-6.13-7.568z" />
      </svg>
    ),
  },
  {
    name: "SEC EDGAR",
    category: "Public 10-K Filings",
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 21h18M4 18h16M4 10h2v8H4zm6 0h2v8h-2zm6 0h2v8h-2zm-8-6l6-3 6 3v2H8z" />
      </svg>
    ),
  },
  {
    name: "USPTO Patents",
    category: "IP Clearance",
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" className="fill-current opacity-15" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    name: "Hacker News",
    category: "Developer Sentiment",
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <rect width="24" height="24" rx="4" className="opacity-20" />
        <path d="M7 6l4 8v5h2v-5l4-8h-2.2l-2.8 6-2.8-6H7z" />
      </svg>
    ),
  },
];

function wrapModulo(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

function VelocityMarqueeTrack({
  items,
  reverse = false,
  duration = 50,
}: {
  items: BrandLogo[];
  reverse?: boolean;
  duration?: number;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 1.5], {
    clamp: false,
  });

  const [isHovered, setIsHovered] = React.useState(false);

  // In `duration` seconds, baseX traverses 50% (the seamless repeat loop)
  // e.g. duration=50s -> 50 / 50 = 1.0% per second
  // duration=55s -> 50 / 55 = 0.909% per second
  const baseSpeed = 50 / duration;

  useAnimationFrame((t, delta) => {
    if (isHovered) return;
    const direction = reverse ? 1 : -1;
    // Gentle scroll velocity nudge (subtle responsiveness without blurring past)
    const boost = Math.min(Math.abs(velocityFactor.get()), 1.5);
    const moveBy = direction * (delta / 1000) * (baseSpeed + boost * 0.4);

    baseX.set(baseX.get() + moveBy);
  });

  const x = useTransform(baseX, (v) => `${wrapModulo(-50, 0, v)}%`);

  // Quadruple items to ensure wide desktop screens never run out of elements
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className="overflow-hidden flex flex-nowrap w-full select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div style={{ x }} className="flex shrink-0 gap-3 py-1 will-change-transform">
        {repeated.map((brand, i) => {
          const Icon = brand.icon;
          return (
            <div
              key={`${brand.name}-${i}`}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-border/80 bg-surface/90 backdrop-blur-xs text-xs font-sans font-medium text-foreground hover:border-primary/40 hover:bg-surface-elevated transition-[border-color,background-color] shadow-xs group cursor-default"
            >
              <div className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              <span className="font-semibold text-foreground tracking-tight">{brand.name}</span>
              <span className="text-[10px] text-muted-foreground px-2 py-0.5 rounded-md bg-muted/80 font-sans font-medium">
                {brand.category}
              </span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

export function LogoMarquee() {
  return (
    <section id="sources" className="w-full py-20 lg:py-28 border-t border-border/80 overflow-hidden relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface text-xs font-sans font-medium text-muted-foreground shadow-xs">
          <Database className="w-3.5 h-3.5 text-primary" />
          <span>Real-Time Market Data Stream</span>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="section-h2 font-display text-foreground">
            Connected To 100+ Live Databases &amp; VC Feeds
          </h2>
        </motion.div>
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto font-sans">
          We do not guess market trends. Every viability finding is cross-examined against public filings, developer chatter, and venture capital disclosures.
        </p>
      </div>

      {/* Marquee Wrapper with Edge Fade Gradient Masks */}
      <div className="relative w-full overflow-hidden space-y-4 mask-marquee">
        {/* Track 1: Scrolls Left at calm 50s duration */}
        <VelocityMarqueeTrack items={BRAND_LOGOS_TRACK_1} reverse={false} duration={50} />

        {/* Track 2: Scrolls Right at calm 55s duration */}
        <VelocityMarqueeTrack items={BRAND_LOGOS_TRACK_2} reverse={true} duration={55} />
      </div>
    </section>
  );
}

export default LogoMarquee;
