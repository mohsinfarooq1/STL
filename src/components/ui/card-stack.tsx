"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, SquareArrowOutUpRight } from "lucide-react";

function cn(...classes: Array<string | undefined | null | false>) {
  return classes.filter(Boolean).join(" ");
}

export type CardStackItem = {
  id: string | number;
  title: string;
  description?: string;
  imageSrc?: string;
  fallbackSrc?: string;
  focalPoint?: string;
  href?: string;
  ctaLabel?: string;
  tag?: string;
};

export type CardStackProps<T extends CardStackItem> = {
  items: T[];

  /** Selected index on mount */
  initialIndex?: number;

  /** How many cards are visible around the active (odd recommended) */
  maxVisible?: number;

  /** Card sizing */
  cardWidth?: number;
  cardHeight?: number;

  /** How much cards overlap each other (0..0.8). Higher = more overlap */
  overlap?: number;

  /** Total fan angle (deg). Higher = wider arc */
  spreadDeg?: number;

  /** 3D / depth feel */
  perspectivePx?: number;
  depthPx?: number;
  tiltXDeg?: number;

  /** Active emphasis */
  activeLiftPx?: number;
  activeScale?: number;
  inactiveScale?: number;

  /** Motion */
  springStiffness?: number;
  springDamping?: number;

  /** Behavior */
  loop?: boolean;
  autoAdvance?: boolean;
  intervalMs?: number;
  pauseOnHover?: boolean;

  /** UI */
  showDots?: boolean;
  className?: string;

  /** Hooks */
  onChangeIndex?: (index: number, item: T) => void;

  /** Custom renderer (optional) */
  renderCard?: (item: T, state: { active: boolean }) => React.ReactNode;
};

function wrapIndex(n: number, len: number) {
  if (len <= 0) return 0;
  return ((n % len) + len) % len;
}

/** Minimal signed offset from active index to i, with wrapping (for loop behavior). */
function signedOffset(i: number, active: number, len: number, loop: boolean) {
  const raw = i - active;
  if (!loop || len <= 1) return raw;

  const alt = raw > 0 ? raw - len : raw + len;
  return Math.abs(alt) < Math.abs(raw) ? alt : raw;
}

export function CardStack<T extends CardStackItem>({
  items,
  initialIndex = 0,
  maxVisible = 7,

  cardWidth = 520,
  cardHeight = 320,

  overlap = 0.48,
  spreadDeg = 48,

  perspectivePx = 1100,
  depthPx = 140,
  tiltXDeg = 12,

  activeLiftPx = 22,
  activeScale = 1.03,
  inactiveScale = 0.94,

  springStiffness = 280,
  springDamping = 28,

  loop = true,
  autoAdvance = false,
  intervalMs = 2800,
  pauseOnHover = true,

  showDots = true,
  className,

  onChangeIndex,
  renderCard,
}: CardStackProps<T>) {
  const reduceMotion = useReducedMotion();
  const len = items.length;

  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = React.useState<number>(0);

  const [active, setActive] = React.useState(() =>
    wrapIndex(initialIndex, len)
  );
  const [hovering, setHovering] = React.useState(false);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const updateWidth = () => setContainerWidth(el.clientWidth);
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    setActive((a) => wrapIndex(a, len));
  }, [len]);

  React.useEffect(() => {
    if (!len) return;
    onChangeIndex?.(active, items[active]!);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const effectiveCardWidth =
    containerWidth > 0
      ? Math.min(cardWidth, Math.max(250, containerWidth - 40))
      : cardWidth;
  const effectiveCardHeight = Math.round(
    effectiveCardWidth * (cardHeight / cardWidth)
  );

  const isNarrow = containerWidth > 0 && containerWidth < 640;
  const effectiveMaxVisible = isNarrow ? Math.min(maxVisible, 3) : maxVisible;
  const maxOffset = Math.max(0, Math.floor(effectiveMaxVisible / 2));

  const effectiveOverlap = isNarrow ? Math.max(overlap, 0.68) : overlap;
  const cardSpacing = Math.max(
    10,
    Math.round(effectiveCardWidth * (1 - effectiveOverlap))
  );
  const effectiveSpreadDeg = isNarrow ? Math.min(spreadDeg, 18) : spreadDeg;
  const stepDeg = maxOffset > 0 ? effectiveSpreadDeg / maxOffset : 0;

  const canGoPrev = loop || active > 0;
  const canGoNext = loop || active < len - 1;

  const prev = React.useCallback(() => {
    if (!len || !canGoPrev) return;
    setActive((a) => wrapIndex(a - 1, len));
  }, [canGoPrev, len]);

  const next = React.useCallback(() => {
    if (!len || !canGoNext) return;
    setActive((a) => wrapIndex(a + 1, len));
  }, [canGoNext, len]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  React.useEffect(() => {
    if (!autoAdvance || reduceMotion || !len) return;
    if (pauseOnHover && hovering) return;

    const id = window.setInterval(() => {
      if (loop || active < len - 1) next();
    }, Math.max(700, intervalMs));

    return () => window.clearInterval(id);
  }, [
    autoAdvance,
    intervalMs,
    hovering,
    pauseOnHover,
    reduceMotion,
    len,
    loop,
    active,
    next,
  ]);

  if (!len) return null;

  const activeItem = items[active]!;

  return (
    <div
      ref={containerRef}
      className={cn("w-full", className)}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {/* Stage */}
      <div
        className="relative w-full rounded-2xl focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4"
        style={{ height: Math.max(360, effectiveCardHeight + 68) }}
        tabIndex={0}
        onKeyDown={onKeyDown}
        aria-roledescription="carousel"
        aria-label="Photo gallery fan deck"
      >
        {/* Subtle ambient spotlight */}
        <div
          className="pointer-events-none absolute inset-x-0 top-8 mx-auto h-48 w-[68%] rounded-full bg-stone-900/5 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-36 w-[74%] rounded-full bg-stone-900/10 blur-3xl"
          aria-hidden="true"
        />

        <div
          className="absolute inset-0 flex items-end justify-center"
          style={{
            perspective: `${perspectivePx}px`,
          }}
        >
          <AnimatePresence initial={false}>
            {items.map((item, i) => {
              const off = signedOffset(i, active, len, loop);
              const abs = Math.abs(off);
              const visible = abs <= maxOffset;

              if (!visible) return null;

              const rotateZ = off * stepDeg;
              const x = off * cardSpacing;
              const y = abs * 10;
              const z = -abs * depthPx;

              const isActive = off === 0;
              const scale = isActive ? activeScale : inactiveScale;
              const lift = isActive ? -activeLiftPx : 0;
              const rotateX = isActive ? 0 : tiltXDeg;
              const zIndex = 100 - abs;

              const dragProps = isActive
                ? {
                    drag: "x" as const,
                    dragConstraints: { left: 0, right: 0 },
                    dragElastic: 0.18,
                    onDragEnd: (
                      _e: MouseEvent | TouchEvent | PointerEvent,
                      info: { offset: { x: number }; velocity: { x: number } }
                    ) => {
                      if (reduceMotion) return;
                      const travel = info.offset.x;
                      const v = info.velocity.x;
                      const threshold = Math.min(140, effectiveCardWidth * 0.22);

                      if (travel > threshold || v > 650) prev();
                      else if (travel < -threshold || v < -650) next();
                    },
                  }
                : {};

              return (
                <motion.div
                  key={item.id}
                  className={cn(
                    "absolute bottom-0 rounded-3xl border-4 border-white ring-1 ring-stone-200/90 overflow-hidden shadow-[0_20px_50px_rgba(28,25,23,0.14)] bg-white",
                    "select-none touch-pan-y",
                    isActive
                      ? "cursor-grab active:cursor-grabbing"
                      : "cursor-pointer"
                  )}
                  style={{
                    width: effectiveCardWidth,
                    height: effectiveCardHeight,
                    zIndex,
                    transformStyle: "preserve-3d",
                  }}
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                          y: y + 40,
                          x,
                          rotateZ,
                          rotateX,
                          scale,
                        }
                  }
                  animate={{
                    opacity: 1,
                    x,
                    y: y + lift,
                    rotateZ,
                    rotateX,
                    scale,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: springStiffness,
                    damping: springDamping,
                  }}
                  onClick={() => setActive(i)}
                  {...dragProps}
                >
                  <div
                    className="h-full w-full"
                    style={{
                      transform: `translateZ(${z}px)`,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {renderCard ? (
                      renderCard(item, { active: isActive })
                    ) : (
                      <DefaultFanCard item={item} active={isActive} />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Controls & Dots Navigation centered at bottom */}
      {showDots ? (
        <div className="mt-7 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            disabled={!canGoPrev}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink)] transition-colors duration-150 hover:border-[var(--cobalt)] hover:text-[var(--cobalt)] disabled:opacity-40 cursor-pointer"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-0.5">
            {items.map((it, idx) => {
              const on = idx === active;
              return (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-current={on ? "true" : undefined}
                  className="inline-flex min-h-[24px] min-w-[20px] items-center justify-center px-1 cursor-pointer group"
                  aria-label={`Go to ${it.title}`}
                >
                  <span
                    className={cn(
                      "block h-1.5 rounded-full transition-all duration-200",
                      on
                        ? "w-7 bg-[var(--cobalt)]"
                        : "w-1.5 bg-stone-300 group-hover:bg-stone-400"
                    )}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={next}
            disabled={!canGoNext}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink)] transition-colors duration-150 hover:border-[var(--cobalt)] hover:text-[var(--cobalt)] disabled:opacity-40 cursor-pointer"
            aria-label="Next photo"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {activeItem.href ? (
            <a
              href={activeItem.href}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--ink-muted)] hover:text-[var(--cobalt)] transition-colors"
              aria-label="Open link"
            >
              <SquareArrowOutUpRight className="h-4 w-4" />
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function DefaultFanCard({ item }: { item: CardStackItem; active: boolean }) {
  return (
    <div className="relative h-full w-full bg-[var(--surface-tinted)]">
      {/* Image */}
      <div className="absolute inset-0">
        {item.imageSrc ? (
          <img
            src={item.imageSrc}
            alt={item.title}
            style={{ objectPosition: item.focalPoint || "50% 25%" }}
            className="h-full w-full object-cover"
            draggable={false}
            loading="eager"
            onError={(e) => {
              if (item.fallbackSrc && e.currentTarget.src !== item.fallbackSrc) {
                e.currentTarget.src = item.fallbackSrc;
              }
            }}
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[var(--surface-tinted)] text-sm text-[var(--ink-muted)]">
            No image
          </div>
        )}
      </div>

      {/* Measured contrast scrim for caption legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061A3A]/85 via-[#061A3A]/20 to-transparent" />

      {/* Caption overlay at bottom */}
      <div className="relative z-10 flex h-full flex-col justify-end p-5">
        <div className="font-display text-lg sm:text-xl font-semibold text-white tracking-tight leading-snug">
          {item.title}
        </div>
        {item.description ? (
          <div className="mt-1 line-clamp-2 text-xs sm:text-sm text-white/85">
            {item.description}
          </div>
        ) : null}
      </div>
    </div>
  );
}
