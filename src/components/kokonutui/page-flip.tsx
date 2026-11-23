"use client";

/**
 * @author: @dorianbaffier
 * @description: Page Flip
 * @version: 1.0.0
 * @date: 2026-10-21
 * @license: MIT
 * @website: https://kokonutui.com
 * @github: https://github.com/kokonut-labs/kokonutui
 */

import { animate, useReducedMotion } from "motion/react";
import {
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";

interface Pt {
  x: number;
  y: number;
}

/** A page being turned: which way, by which corner, and where that corner is. */
interface Turn {
  dir: 1 | -1;
  /** The corner's resting point, in book pixels. */
  corner: Pt;
  /** Where the corner is now. */
  at: Pt;
}

export interface PageFlipProps {
  /** Pages in reading order. The first is the cover, alone on the right. */
  pages?: ReactNode[];
  /** Called with the spread index after a page settles. */
  onSpreadChange?: (spread: number) => void;
  className?: string;
}

/** Below this frame width (px), the book shows one page at a time. */
const SINGLE_BELOW = 520;
/** Marks a layer that isn't drawn. */
const HIDDEN = Symbol("hidden");

interface Layers {
  left?: ReactNode;
  right?: ReactNode;
  /** The page being turned, on its own side. */
  turning?: ReactNode;
  /** What's printed on the back of the turning page. */
  back?: ReactNode | typeof HIDDEN;
}

/** Two pages open: the cover alone on the right, then pairs. */
function twoPages(pages: ReactNode[], spread: number, dir?: 1 | -1): Layers {
  const leftOf = (s: number) => (s > 0 ? pages[2 * s - 1] : undefined);
  const rightOf = (s: number) => pages[2 * s];
  if (!dir) {
    return { left: leftOf(spread), right: rightOf(spread) };
  }
  // While turning, what shows under the page is the next spread's.
  const target = spread + dir;
  return dir === 1
    ? {
        left: leftOf(spread),
        right: rightOf(target),
        turning: rightOf(spread),
        back: leftOf(target),
      }
    : {
        left: leftOf(target),
        right: rightOf(spread),
        turning: leftOf(spread),
        back: rightOf(target),
      };
}

/**
 * One page at a time: a page turns off to the left with blank paper on its
 * back, and turning back brings the previous page in over the current one.
 */
function onePage(pages: ReactNode[], page: number, dir?: 1 | -1): Layers {
  if (dir === 1) {
    return { right: pages[page + 1], turning: pages[page], back: null };
  }
  if (dir === -1) {
    return { right: pages[page], back: pages[page - 1] ?? HIDDEN };
  }
  return { right: pages[page] };
}

/** How far to slide a closed book so its one page sits in the middle. */
function centerShift({ left, right }: Layers) {
  if (left === undefined) {
    return -0.25;
  }
  return right === undefined ? 0.25 : 0;
}

/** Corner the pointer has to be within (px) for the page to lift on hover. */
const PEEK_ZONE = 64;
/** How far a hovered corner lifts toward the pointer, at most (px). */
const PEEK_MAX = 34;
/** Pointer travel that turns a press into a drag (px). */
const DRAG_SLOP = 4;
const TURN = { duration: 0.6, ease: [0.32, 0.72, 0, 1] } as const;
const SETTLE = { duration: 0.32, ease: [0.23, 1, 0.32, 1] } as const;

const sub = (a: Pt, b: Pt): Pt => ({ x: a.x - b.x, y: a.y - b.y });
const dot = (a: Pt, b: Pt) => a.x * b.x + a.y * b.y;
const len = (a: Pt) => Math.hypot(a.x, a.y);
const lerp = (a: Pt, b: Pt, t: number): Pt => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
});

/** Keeps a point within `radius` of `center`. */
function within(p: Pt, center: Pt, radius: number): Pt {
  const d = sub(p, center);
  const l = len(d);
  if (l <= radius) {
    return p;
  }
  return { x: center.x + (d.x / l) * radius, y: center.y + (d.y / l) * radius };
}

/** The part of a polygon on one side of a line through `m` with normal `n`. */
function clipPolygon(poly: Pt[], m: Pt, n: Pt, keepNegative: boolean): Pt[] {
  const side = (p: Pt) => {
    const d = dot(sub(p, m), n);
    return keepNegative ? -d : d;
  };
  const out: Pt[] = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const da = side(a);
    const db = side(b);
    if (da >= 0) {
      out.push(a);
    }
    if (da >= 0 !== db >= 0) {
      out.push(lerp(a, b, da / (da - db)));
    }
  }
  return out;
}

const polygon = (points: Pt[], dx: number) =>
  points.length
    ? `polygon(${points.map((p) => `${(p.x - dx).toFixed(2)}px ${p.y.toFixed(2)}px`).join(", ")})`
    : "polygon(0 0)";

/**
 * Where everything goes for a corner at `at`: the fold is the line halfway
 * between the corner's rest and where it is now. The page keeps the spine
 * side, and the flap (its back) is mirrored across the fold.
 */
function foldStyles(turn: Turn, w: number, h: number) {
  const x0 = turn.dir === 1 ? w : 0;
  const page = [
    { x: x0, y: 0 },
    { x: x0 + w, y: 0 },
    { x: x0 + w, y: h },
    { x: x0, y: h },
  ];
  const d = sub(turn.at, turn.corner);
  const l = len(d);
  if (l < 0.5) {
    return null;
  }
  const n = { x: d.x / l, y: d.y / l };
  const m = lerp(turn.corner, turn.at, 0.5);
  const front = clipPolygon(page, m, n, false);
  const flap = clipPolygon(page, m, n, true);
  // Reflection across the fold: X -> A X + b.
  const a = 1 - 2 * n.x * n.x;
  const bc = -2 * n.x * n.y;
  const dd = 1 - 2 * n.y * n.y;
  const k = 2 * dot(m, n);
  const bx = k * n.x;
  const by = k * n.y;
  // The flap element sits at the page's spot; CSS moves it from there.
  const e = a * x0 + bx - x0;
  const f = bc * x0 + by;
  return {
    front: { clipPath: polygon(front, x0) } satisfies CSSProperties,
    flap: {
      clipPath: polygon(flap, x0),
      transform: `matrix(${a}, ${bc}, ${bc}, ${dd}, ${e}, ${f})`,
    } satisfies CSSProperties,
    /** How far through the turn, for the shadow. */
    progress: Math.min(1, l / (2 * w)),
  };
}

export default function PageFlip({
  pages = DEFAULT_PAGES,
  onSpreadChange,
  className,
}: PageFlipProps) {
  const reduceMotion = useReducedMotion();
  const bookRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const frameRef = useRef<HTMLDivElement>(null);
  /** Narrow frames show one page at a time; the spine sits off to the left. */
  const [single, setSingle] = useState(false);
  const singleRef = useRef(false);
  // The spread on two pages, or the page on one.
  const [spread, setSpread] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  /** The spread a committed turn is heading for, so the book recenters with it. */
  const [heading, setHeading] = useState<number | null>(null);
  const turnRef = useRef<Turn | null>(null);
  const pressRef = useRef<{
    start: Pt;
    dragging: boolean;
    back?: boolean;
  } | null>(null);
  const animRef = useRef<ReturnType<typeof animate> | null>(null);
  const playingRef = useRef(false);
  /** A turn that will finish on its own: presses wait for it. */
  const committingRef = useRef(false);
  const onSpreadChangeRef = useRef(onSpreadChange);
  onSpreadChangeRef.current = onSpreadChange;

  const spreads = single ? pages.length : Math.floor(pages.length / 2) + 1;

  useLayoutEffect(() => {
    const book = bookRef.current;
    const frame = frameRef.current;
    if (!(book && frame)) {
      return;
    }
    const measure = () => {
      const narrow = frame.clientWidth < SINGLE_BELOW;
      if (narrow !== singleRef.current) {
        singleRef.current = narrow;
        setSingle(narrow);
        // Keep the same page in view when the layout changes.
        setSpread((s) => (narrow ? Math.max(0, 2 * s - 1) : Math.ceil(s / 2)));
      }
      setSize({ w: book.clientWidth / 2, h: book.clientHeight });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(book);
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => animRef.current?.stop(), []);

  const stop = () => {
    animRef.current?.stop();
    playingRef.current = false;
  };

  const setAt = useCallback((next: Turn | null) => {
    turnRef.current = next;
    setTurn(next);
  }, []);

  /** Keeps the corner where paper can reach: the page stays on its spine. */
  const reach = useCallback(
    (p: Pt, corner: Pt) => {
      const { w, h } = size;
      const spineSame = { x: w, y: corner.y };
      const spineOther = { x: w, y: corner.y === 0 ? h : 0 };
      return within(within(p, spineSame, w), spineOther, Math.hypot(w, h));
    },
    [size]
  );

  const cornerFor = (dir: 1 | -1, y: number): Pt => ({
    x: dir === 1 ? 2 * size.w : 0,
    y: y < size.h / 2 ? 0 : size.h,
  });

  /** Runs the corner from where it is to `to`, lifting it on the way over. */
  const run = (from: Turn, to: Pt, complete: boolean) => {
    stop();
    const start = from.at;
    const lift = complete ? size.h * 0.14 * (from.corner.y === 0 ? 1 : -1) : 0;
    committingRef.current = complete;
    const next = spread + from.dir;
    if (complete) {
      setHeading(next);
    }
    playingRef.current = true;
    animRef.current = animate(0, 1, {
      ...(complete ? TURN : SETTLE),
      onUpdate: (t) => {
        const p = lerp(start, to, t);
        setAt({
          ...from,
          at: { x: p.x, y: p.y + Math.sin(Math.PI * t) * lift },
        });
      },
      onComplete: () => {
        playingRef.current = false;
        committingRef.current = false;
        setAt(null);
        setHeading(null);
        if (complete) {
          setSpread(next);
          onSpreadChangeRef.current?.(next);
        }
      },
    });
  };

  const canTurn = (dir: 1 | -1) =>
    dir === 1 ? spread < spreads - 1 : spread > 0;

  const go = (dir: 1 | -1) => {
    if (!(canTurn(dir) && size.w) || committingRef.current) {
      return;
    }
    if (reduceMotion) {
      setSpread(spread + dir);
      onSpreadChangeRef.current?.(spread + dir);
      return;
    }
    const corner = cornerFor(dir, size.h);
    run(
      { dir, corner, at: { x: corner.x - dir * 1, y: corner.y - 1 } },
      { x: corner.x - dir * 2 * size.w, y: corner.y },
      true
    );
  };

  const local = (event: PointerEvent): Pt => {
    const rect = bookRef.current?.getBoundingClientRect();
    return rect
      ? { x: event.clientX - rect.left, y: event.clientY - rect.top }
      : { x: 0, y: 0 };
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !size.w || committingRef.current) {
      return;
    }
    const p = local(event);
    // On one page, its left edge goes back and the rest turns forward.
    const backZone = single && p.x < size.w * 1.3;
    const dir: 1 | -1 = p.x >= size.w && !backZone ? 1 : -1;
    if (!canTurn(dir)) {
      return;
    }
    if (reduceMotion) {
      // No corner to drag: a press turns the page in place.
      go(dir);
      return;
    }
    stop();
    event.currentTarget.setPointerCapture(event.pointerId);
    pressRef.current = { start: p, dragging: false };
    if (single && dir === -1) {
      pressRef.current = { start: p, dragging: false, back: true };
      return;
    }
    const current = turnRef.current;
    const corner = current?.dir === dir ? current.corner : cornerFor(dir, p.y);
    setAt({ dir, corner, at: current?.dir === dir ? current.at : corner });
  };

  /** A corner near the pointer lifts a little, inviting the turn. */
  const peek = (p: Pt) => {
    const dir: 1 | -1 = p.x >= size.w ? 1 : -1;
    const corner = cornerFor(dir, p.y);
    const near = canTurn(dir) && len(sub(p, corner)) < PEEK_ZONE;
    const current = turnRef.current;
    if (!near) {
      if (current) {
        run(current, current.corner, false);
      }
      return;
    }
    stop();
    const toward = sub(p, corner);
    const l = Math.max(1, len(toward));
    const lift = Math.min(PEEK_MAX, l * 0.6 + 14);
    setAt({
      dir,
      corner,
      at: reach(
        {
          x: corner.x + (toward.x / l) * lift,
          y: corner.y + (toward.y / l) * lift,
        },
        corner
      ),
    });
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const p = local(event);
    const press = pressRef.current;
    const current = turnRef.current;
    if (press?.back) {
      press.dragging ||= len(sub(p, press.start)) >= DRAG_SLOP;
      return;
    }
    if (press && current) {
      if (!press.dragging && len(sub(p, press.start)) < DRAG_SLOP) {
        return;
      }
      press.dragging = true;
      setAt({ ...current, at: reach(p, current.corner) });
      return;
    }
    if (event.pointerType === "mouse" && !playingRef.current && !reduceMotion) {
      peek(p);
    }
  };

  const onPointerUp = () => {
    const press = pressRef.current;
    const current = turnRef.current;
    pressRef.current = null;
    if (press?.back) {
      if (!press.dragging) {
        go(-1);
      }
      return;
    }
    // Only a press that started on the page turns it: a release after a
    // right click, or a press that began outside, leaves a peek to settle.
    if (!(press && current)) {
      return;
    }
    // A tap turns the page; a drag turns it once the corner crosses the spine.
    const crossed =
      current.dir === 1 ? current.at.x < size.w : current.at.x > size.w;
    const complete = press.dragging ? crossed : true;
    run(
      current,
      complete
        ? {
            x: current.corner.x - current.dir * 2 * size.w,
            y: current.corner.y,
          }
        : current.corner,
      complete
    );
  };

  const onPointerLeave = () => {
    const current = turnRef.current;
    if (!pressRef.current && current && !playingRef.current) {
      run(current, current.corner, false);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      go(event.key === "ArrowRight" ? 1 : -1);
    }
  };

  const fold = turn && size.w ? foldStyles(turn, size.w, size.h) : null;
  const { left, right, turning, back } = single
    ? onePage(pages, spread, turn?.dir)
    : twoPages(pages, spread, turn?.dir);
  // A closed book sits centered: the cover alone, or the back alone.
  const shift = single ? 0 : centerShift(twoPages(pages, heading ?? spread));
  const first = single ? spread + 1 : Math.max(1, 2 * spread);
  const last = single ? spread + 1 : Math.min(pages.length, 2 * spread + 1);

  return (
    <div
      className={cn(
        "flex w-full max-w-2xl flex-col items-center overflow-x-clip",
        className
      )}
      ref={frameRef}
    >
      <div
        className={cn(
          "shrink-0 rounded-sm motion-reduce:transition-none",
          single
            ? "w-[200%] self-start"
            : "w-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
        )}
        style={{ transform: `translateX(${single ? -50 : shift * 100}%)` }}
      >
        <div
          className="relative aspect-[3/2] w-full touch-none select-none"
          onPointerCancel={onPointerUp}
          onPointerDown={onPointerDown}
          onPointerLeave={onPointerLeave}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          ref={bookRef}
        >
          {left !== undefined && <Paper side="left">{left}</Paper>}
          {right !== undefined && <Paper side="right">{right}</Paper>}
          {turn && fold && turning !== undefined && (
            <Paper side={turn.dir === 1 ? "right" : "left"} style={fold.front}>
              {turning}
            </Paper>
          )}
          {turn && !fold && turning !== undefined && (
            <Paper side={turn.dir === 1 ? "right" : "left"}>{turning}</Paper>
          )}
          {turn && fold && back !== undefined && back !== HIDDEN && (
            // The shadow sits on a wrapper: a clip on the same element would cut it off.
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                filter: `drop-shadow(0 ${2 + fold.progress * 6}px ${6 + fold.progress * 10}px rgb(0 0 0 / ${0.12 + (1 - fold.progress) * 0.1}))`,
              }}
            >
              <Paper
                back
                side={turn.dir === 1 ? "right" : "left"}
                style={fold.flap}
              >
                {back}
              </Paper>
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
        <NavButton
          disabled={spread === 0}
          label="Previous page"
          onClick={() => go(-1)}
          onKeyDown={onKeyDown}
        >
          <path d="M10 4 6 8l4 4" />
        </NavButton>
        <span aria-live="polite" className="min-w-24 text-center tabular-nums">
          {first === last ? `${first}` : `${first}–${last}`} of {pages.length}
        </span>
        <NavButton
          disabled={spread === spreads - 1}
          label="Next page"
          onClick={() => go(1)}
          onKeyDown={onKeyDown}
        >
          <path d="m6 4 4 4-4 4" />
        </NavButton>
      </div>
    </div>
  );
}

function Paper({
  side,
  back = false,
  style,
  children,
}: {
  side: "left" | "right";
  back?: boolean;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "@container absolute top-0 h-full w-1/2 origin-top-left overflow-hidden text-zinc-900 dark:text-zinc-100",
        // The back of a sheet is a shade darker, so a fold reads as paper.
        back
          ? "bg-[#f1efe9] dark:bg-zinc-800"
          : "bg-[#fbfaf7] dark:bg-zinc-900",
        side === "left"
          ? "left-0 rounded-l-sm shadow-[inset_-1px_0_0_rgb(0_0_0/0.06)]"
          : "left-1/2 rounded-r-sm shadow-[inset_1px_0_0_rgb(0_0_0/0.06)]",
        "ring-1 ring-black/5 dark:ring-white/10"
      )}
      style={style}
    >
      {/* The back of a page reads the right way round once it's folded over. */}
      <div className={cn("size-full", back && "-scale-x-100")}>
        <div className="size-full">{children}</div>
      </div>
      {/* The gutter: paper curving into the spine. */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 w-[8%] from-black/[0.07] to-transparent dark:from-black/40",
          side === "left" ? "right-0 bg-linear-to-l" : "left-0 bg-linear-to-r"
        )}
      />
    </div>
  );
}

function NavButton({
  children,
  label,
  disabled,
  onClick,
  onKeyDown,
}: {
  children: ReactNode;
  label: string;
  disabled: boolean;
  onClick: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
}) {
  return (
    <button
      // aria-disabled, not disabled: the last press keeps focus on the button,
      // so the arrow keys keep working.
      aria-disabled={disabled || undefined}
      aria-label={label}
      className="flex size-8 items-center justify-center rounded-full text-zinc-600 ring-1 ring-black/10 transition-colors duration-150 ease-out hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-emerald-700/50 aria-disabled:cursor-default aria-disabled:text-zinc-300 aria-disabled:hover:bg-transparent aria-disabled:hover:text-zinc-300 dark:text-zinc-300 dark:ring-white/15 dark:aria-disabled:text-zinc-600 dark:hover:bg-white/10 dark:hover:text-white dark:aria-disabled:hover:bg-transparent dark:aria-disabled:hover:text-zinc-600"
      onClick={disabled ? undefined : onClick}
      onKeyDown={onKeyDown}
      type="button"
    >
      <svg
        aria-hidden="true"
        className="size-4"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        viewBox="0 0 16 16"
      >
        {children}
      </svg>
    </button>
  );
}

/* 15-Page Startup Audit Dossier Pages for ValidatorVc */

function AuditCover() {
  return (
    <div
      className="flex size-full flex-col justify-between bg-zinc-950 p-[8cqw] text-zinc-100 select-none dark:bg-black border border-zinc-800"
      key="cover"
    >
      <div className="flex items-center justify-between border-b border-zinc-800 pb-[4cqw]">
        <div className="flex items-center gap-[2cqw]">
          <span className="size-[2.5cqw] rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-[2.8cqw] uppercase tracking-wider text-zinc-400">
            CONFIDENTIAL • AUDIT #VVC-2026-884
          </span>
        </div>
        <span className="font-mono text-[2.8cqw] text-zinc-500">60s SCAN</span>
      </div>

      <div className="my-auto space-y-[4cqw]">
        <p className="font-sans text-[3cqw] font-semibold uppercase tracking-[0.25em] text-emerald-400">
          Executive Venture Brief
        </p>
        <h3 className="font-display font-black text-[7cqw] leading-[1.05] tracking-tight text-white">
          Autonomous B2B Workflow Agent
        </h3>
        <p className="font-sans text-[3.4cqw] text-zinc-400 leading-relaxed">
          Stress-tested against 100+ live databases: SEC EDGAR, USPTO, PitchBook, and GitHub telemetry.
        </p>
      </div>

      <div className="border-t border-zinc-800 pt-[4cqw] flex items-center justify-between text-[2.8cqw] text-zinc-500">
        <span>Prepared by Yashi Empirical Engine</span>
        <span className="font-sans text-emerald-400 flex items-center gap-1">
          Turn corner to inspect receipts →
        </span>
      </div>
    </div>
  );
}

function AuditPageScorecard() {
  return (
    <div
      className="flex size-full flex-col justify-between bg-[#fbfaf7] dark:bg-zinc-900 p-[7cqw] text-zinc-900 dark:text-zinc-100 select-none"
      key="scorecard"
    >
      <div>
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-[3cqw]">
          <span className="font-mono text-[2.8cqw] font-bold text-emerald-600 dark:text-emerald-400">
            SECTION 01 / 05
          </span>
          <span className="font-sans text-[2.8cqw] text-zinc-400">COMPOSITE VIABILITY</span>
        </div>

        <div className="mt-[5cqw] flex items-baseline justify-between">
          <div>
            <span className="font-sans text-[3.2cqw] text-zinc-500 dark:text-zinc-400 block">
              Venture Defensibility Score
            </span>
            <div className="flex items-baseline gap-[1cqw] mt-[1cqw]">
              <span className="font-mono text-[10cqw] font-black tabular-nums text-zinc-900 dark:text-white leading-none">
                84
              </span>
              <span className="font-mono text-[4cqw] text-zinc-400">/100</span>
            </div>
          </div>
          <span className="inline-flex px-[2.5cqw] py-[1cqw] rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-sans font-semibold text-[3cqw] border border-emerald-500/20">
            Defensible Moat
          </span>
        </div>

        {/* Breakdown Metric Bars */}
        <div className="mt-[5cqw] space-y-[3.5cqw]">
          <div>
            <div className="flex justify-between font-sans text-[3cqw] mb-[1cqw]">
              <span className="text-zinc-600 dark:text-zinc-400">Market Demand Signal</span>
              <span className="font-mono font-bold">88%</span>
            </div>
            <div className="h-[1.5cqw] w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
              <div className="h-full bg-emerald-500 w-[88%]" />
            </div>
          </div>

          <div>
            <div className="flex justify-between font-sans text-[3cqw] mb-[1cqw]">
              <span className="text-zinc-600 dark:text-zinc-400">Incumbent Resistance Moat</span>
              <span className="font-mono font-bold">64%</span>
            </div>
            <div className="h-[1.5cqw] w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
              <div className="h-full bg-amber-500 w-[64%]" />
            </div>
          </div>

          <div>
            <div className="flex justify-between font-sans text-[3cqw] mb-[1cqw]">
              <span className="text-zinc-600 dark:text-zinc-400">Unit Economics Margin</span>
              <span className="font-mono font-bold">78%</span>
            </div>
            <div className="h-[1.5cqw] w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
              <div className="h-full bg-emerald-500 w-[78%]" />
            </div>
          </div>
        </div>
      </div>

      <div className="p-[3cqw] rounded-lg bg-zinc-100 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/60 text-[2.8cqw] leading-relaxed text-zinc-600 dark:text-zinc-300 font-sans">
        <strong className="text-zinc-900 dark:text-white">Verdict:</strong> Reposition away from consumer wrappers toward enterprise air-gapped deployments to neutralize hyperscaler commoditization.
      </div>
    </div>
  );
}

function AuditPageRadar() {
  return (
    <div
      className="flex size-full flex-col justify-between bg-[#fbfaf7] dark:bg-zinc-900 p-[7cqw] text-zinc-900 dark:text-zinc-100 select-none"
      key="radar"
    >
      <div>
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-[3cqw]">
          <span className="font-mono text-[2.8cqw] font-bold text-emerald-600 dark:text-emerald-400">
            SECTION 02 / 05
          </span>
          <span className="font-sans text-[2.8cqw] text-zinc-400">COMPETITOR RADAR</span>
        </div>

        <div className="mt-[4cqw] space-y-[3cqw]">
          <div className="p-[3cqw] rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/60">
            <span className="font-sans text-[2.8cqw] font-semibold text-rose-500 block uppercase">
              Stealth Clones Detected
            </span>
            <p className="font-sans text-[3.6cqw] font-bold text-zinc-900 dark:text-white mt-[0.5cqw]">
              3 Stealth YC W24 Teams
            </p>
            <p className="font-sans text-[2.8cqw] text-zinc-500 dark:text-zinc-400 mt-[0.5cqw]">
              Identified via GitHub commit patterns and Delaware corporate entity filings.
            </p>
          </div>

          <div className="p-[3cqw] rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/60">
            <span className="font-sans text-[2.8cqw] font-semibold text-amber-500 block uppercase">
              Funding Aggregate
            </span>
            <p className="font-sans text-[3.6cqw] font-bold text-zinc-900 dark:text-white mt-[0.5cqw]">
              14 Rounds • $68.4M Total
            </p>
            <p className="font-sans text-[2.8cqw] text-zinc-500 dark:text-zinc-400 mt-[0.5cqw]">
              Median pre-seed valuation: $12M. High investor appetite in Q3-Q4.
            </p>
          </div>

          <div className="p-[3cqw] rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/60">
            <span className="font-sans text-[2.8cqw] font-semibold text-emerald-500 block uppercase">
              Whitespace Opportunity
            </span>
            <p className="font-sans text-[3.6cqw] font-bold text-zinc-900 dark:text-white mt-[0.5cqw]">
              Construction &amp; Field Services
            </p>
            <p className="font-sans text-[2.8cqw] text-zinc-500 dark:text-zinc-400 mt-[0.5cqw]">
              0 direct AI competitors addressing offline field subcontractor dispatch.
            </p>
          </div>
        </div>
      </div>

      <p className="mt-auto text-center text-[2.8cqw] text-zinc-400 font-mono">
        PAGE 2 • PITCHBOOK &amp; SEC EDGAR FEEDS
      </p>
    </div>
  );
}

function AuditPageEconomics() {
  return (
    <div
      className="flex size-full flex-col justify-between bg-[#fbfaf7] dark:bg-zinc-900 p-[7cqw] text-zinc-900 dark:text-zinc-100 select-none"
      key="economics"
    >
      <div>
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-[3cqw]">
          <span className="font-mono text-[2.8cqw] font-bold text-emerald-600 dark:text-emerald-400">
            SECTION 03 / 05
          </span>
          <span className="font-sans text-[2.8cqw] text-zinc-400">UNIT ECONOMICS</span>
        </div>

        <div className="mt-[4cqw] grid grid-cols-2 gap-[2.5cqw]">
          <div className="p-[3cqw] rounded-lg bg-white dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800">
            <span className="font-sans text-[2.6cqw] text-zinc-500 dark:text-zinc-400">Blended CAC</span>
            <p className="font-mono text-[5cqw] font-black text-zinc-900 dark:text-white mt-[0.5cqw] tabular-nums">
              $180
            </p>
            <span className="font-sans text-[2.4cqw] text-emerald-600 dark:text-emerald-400">Organic Dev Intent</span>
          </div>

          <div className="p-[3cqw] rounded-lg bg-white dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800">
            <span className="font-sans text-[2.6cqw] text-zinc-500 dark:text-zinc-400">Target ACV</span>
            <p className="font-mono text-[5cqw] font-black text-zinc-900 dark:text-white mt-[0.5cqw] tabular-nums">
              $3,600
            </p>
            <span className="font-sans text-[2.4cqw] text-zinc-400">Per Team / Year</span>
          </div>

          <div className="p-[3cqw] rounded-lg bg-white dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800">
            <span className="font-sans text-[2.6cqw] text-zinc-500 dark:text-zinc-400">LTV:CAC Ratio</span>
            <p className="font-mono text-[5cqw] font-black text-emerald-600 dark:text-emerald-400 mt-[0.5cqw] tabular-nums">
              4.1x
            </p>
            <span className="font-sans text-[2.4cqw] text-zinc-400">&gt; 3.0x Threshold</span>
          </div>

          <div className="p-[3cqw] rounded-lg bg-white dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800">
            <span className="font-sans text-[2.6cqw] text-zinc-500 dark:text-zinc-400">Burn Preserved</span>
            <p className="font-mono text-[5cqw] font-black text-primary mt-[0.5cqw] tabular-nums">
              $140k
            </p>
            <span className="font-sans text-[2.4cqw] text-zinc-400">Saved Pre-Launch</span>
          </div>
        </div>

        <div className="mt-[4cqw] p-[3cqw] rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-300 text-[2.7cqw] leading-relaxed font-sans">
          <strong>Caution:</strong> Self-serve $29/mo pricing fails under paid acquisition. Enforce minimum $199/mo team tier to preserve 70%+ gross margins.
        </div>
      </div>

      <p className="mt-auto text-center text-[2.8cqw] text-zinc-400 font-mono">
        PAGE 3 • FINANCIAL SENSITIVITY MODEL
      </p>
    </div>
  );
}

function AuditPageLegal() {
  return (
    <div
      className="flex size-full flex-col justify-between bg-[#fbfaf7] dark:bg-zinc-900 p-[7cqw] text-zinc-900 dark:text-zinc-100 select-none"
      key="legal"
    >
      <div>
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-[3cqw]">
          <span className="font-mono text-[2.8cqw] font-bold text-emerald-600 dark:text-emerald-400">
            SECTION 04 / 05
          </span>
          <span className="font-sans text-[2.8cqw] text-zinc-400">IP &amp; REGULATORY INTEL</span>
        </div>

        <div className="mt-[4cqw] space-y-[2.8cqw]">
          <div className="flex items-start gap-[2cqw] p-[2.5cqw] rounded-lg bg-white dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800">
            <span className="font-bold text-emerald-500 text-[3.5cqw]">✓</span>
            <div>
              <p className="font-sans font-bold text-[3cqw] text-zinc-900 dark:text-white">
                USPTO Patent Clearance (Class G06F)
              </p>
              <p className="font-sans text-[2.6cqw] text-zinc-500 dark:text-zinc-400">
                0 direct blocking utility claims found in US Patent Trademark Office index.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-[2cqw] p-[2.5cqw] rounded-lg bg-white dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800">
            <span className="font-bold text-emerald-500 text-[3.5cqw]">✓</span>
            <div>
              <p className="font-sans font-bold text-[3cqw] text-zinc-900 dark:text-white">
                Open Source Licensing Integrity
              </p>
              <p className="font-sans text-[2.6cqw] text-zinc-500 dark:text-zinc-400">
                Stack cleared of copyleft (GPL/AGPL) contamination risks.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-[2cqw] p-[2.5cqw] rounded-lg bg-white dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800">
            <span className="font-bold text-amber-500 text-[3.5cqw]">!</span>
            <div>
              <p className="font-sans font-bold text-[3cqw] text-zinc-900 dark:text-white">
                SOC2 Type II Readiness Mandate
              </p>
              <p className="font-sans text-[2.6cqw] text-zinc-500 dark:text-zinc-400">
                Enterprise buyers require zero-retention LLM data agreements upfront.
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-auto text-center text-[2.8cqw] text-zinc-400 font-mono">
        PAGE 4 • REGULATORY &amp; COMPLIANCE FEEDS
      </p>
    </div>
  );
}

function AuditPageVerdict() {
  return (
    <div
      className="flex size-full flex-col justify-between bg-zinc-950 p-[8cqw] text-zinc-100 select-none dark:bg-black border border-zinc-800"
      key="verdict"
    >
      <div className="flex items-center justify-between border-b border-zinc-800 pb-[3cqw]">
        <span className="font-mono text-[2.8cqw] font-bold text-emerald-400">
          SECTION 05 / 05
        </span>
        <span className="font-sans text-[2.8cqw] text-zinc-400">EXECUTIVE VERDICT</span>
      </div>

      <div className="my-auto space-y-[3.5cqw]">
        <div className="inline-flex px-[3cqw] py-[1cqw] rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-sans font-semibold text-[3cqw]">
          FINAL RECOMMENDATION: GREEN LIGHT WITH PIVOT
        </div>

        <h4 className="font-display font-black text-[5.5cqw] text-white leading-tight">
          Next 30-Day Execution Sprint
        </h4>

        <ol className="space-y-[2cqw] font-sans text-[2.8cqw] text-zinc-300">
          <li className="flex items-start gap-[2cqw]">
            <span className="font-mono text-emerald-400 font-bold">1.</span>
            <span>Lock enterprise single-tenant architecture with zero data retention.</span>
          </li>
          <li className="flex items-start gap-[2cqw]">
            <span className="font-mono text-emerald-400 font-bold">2.</span>
            <span>Target regional general contractors before seed funding round.</span>
          </li>
          <li className="flex items-start gap-[2cqw]">
            <span className="font-mono text-emerald-400 font-bold">3.</span>
            <span>Set starting contract tier at $3,600/yr to guarantee positive CAC margin.</span>
          </li>
        </ol>
      </div>

      <div className="border-t border-zinc-800 pt-[3cqw] flex items-center justify-between text-[2.6cqw] text-zinc-500">
        <span>Verified by Yashi • ValidatorVc</span>
        <span className="text-emerald-400 font-semibold font-mono">CONFIDENTIAL REPORT</span>
      </div>
    </div>
  );
}

const DEFAULT_PAGES: ReactNode[] = [
  <AuditCover key="cover" />,
  <AuditPageScorecard key="scorecard" />,
  <AuditPageRadar key="radar" />,
  <AuditPageEconomics key="economics" />,
  <AuditPageLegal key="legal" />,
  <AuditPageVerdict key="verdict" />,
];

export { PageFlip };
