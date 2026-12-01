"use client";

import React, { useEffect, useState } from "react";
import { Star, Quote, CheckCircle2 } from "lucide-react";
import { cn } from "@/src/lib/utils";

export type InfiniteMovingCardItem = {
  id?: string;
  quote: string;
  name: string;
  title: string;
  rating?: number;
  category?: string;
  verifiedSource?: string;
};

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "normal",
  pauseOnHover = true,
  paused = false,
  easyRead = false,
  className,
}: {
  items: InfiniteMovingCardItem[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  paused?: boolean;
  easyRead?: boolean;
  className?: string;
}) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollerRef = React.useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    addAnimation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      if (scrollerRef.current.dataset.cloned !== "true") {
        const scrollerContent = Array.from(scrollerRef.current.children);

        scrollerContent.forEach((item) => {
          const duplicatedItem = item.cloneNode(true) as HTMLElement;
          duplicatedItem.setAttribute("aria-hidden", "true");
          if (scrollerRef.current) {
            scrollerRef.current.appendChild(duplicatedItem);
          }
        });
        scrollerRef.current.dataset.cloned = "true";
      }

      getDirection();
      getSpeed();
      setStart(true);
    }
  }

  const getDirection = () => {
    if (containerRef.current) {
      if (direction === "left") {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "forwards"
        );
      } else {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "reverse"
        );
      }
    }
  };

  const getSpeed = () => {
    if (containerRef.current) {
      if (speed === "fast") {
        containerRef.current.style.setProperty("--animation-duration", "20s");
      } else if (speed === "normal") {
        containerRef.current.style.setProperty("--animation-duration", "40s");
      } else {
        containerRef.current.style.setProperty("--animation-duration", "80s");
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_12%,white_88%,transparent)]",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        style={paused ? { animationPlayState: "paused" } : undefined}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-2",
          start && "animate-scroll",
          pauseOnHover && !paused && "hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item, idx) => {
          const rating = item.rating ?? 5;
          return (
            <li
              key={`${item.id ?? item.name}-${idx}`}
              className="relative w-[360px] sm:w-[440px] md:w-[480px] max-w-full shrink-0 rounded-2xl border border-border bg-white px-5 py-3.5 sm:px-6 sm:py-4 shadow-[0_10px_28px_rgba(28,25,23,0.06)] transition-shadow duration-300 hover:shadow-[0_14px_34px_rgba(28,25,23,0.1)]"
            >
              <blockquote className="flex h-full flex-col justify-between gap-2.5">
                <div className="space-y-2">
                  {/* Star Rating & Category */}
                  <div className="flex items-center justify-between gap-3 border-b border-border pb-2">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${rating} out of 5 stars`}
                    >
                      {[...Array(rating)].map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-3.5 h-3.5 fill-amber-400 text-amber-500"
                        />
                      ))}
                    </div>
                    {item.category && (
                      <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                        {item.category}
                      </span>
                    )}
                  </div>

                  {/* Testimonial Quote */}
                  <div className="relative">
                    <Quote className="w-5 h-5 text-amber-500/20 absolute -top-1 -left-1 pointer-events-none" />
                    <p
                      className={cn(
                        "relative z-10 font-display text-[var(--ink)] leading-snug font-normal line-clamp-3",
                        easyRead
                          ? "text-sm sm:text-[0.95rem] font-medium"
                          : "text-xs sm:text-sm"
                      )}
                    >
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Author & Verified Source */}
                <div className="pt-2 border-t border-border flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-baseline gap-x-1.5">
                    <span className="font-bold text-foreground text-xs leading-tight">
                      {item.name}
                    </span>
                    <span className="text-muted-foreground text-[11px]">
                      · {item.title}
                    </span>
                  </div>

                  {item.verifiedSource && (
                    <div className="flex items-center gap-1 text-emerald-800 font-semibold text-[11px]">
                      <CheckCircle2 className="w-3 h-3 text-emerald-700 shrink-0" />
                      <span>{item.verifiedSource}</span>
                    </div>
                  )}
                </div>
              </blockquote>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
