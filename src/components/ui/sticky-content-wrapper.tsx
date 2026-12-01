"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { CheckCircle2, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

export interface StickyContentLink {
  href?: string;
  text?: string;
  label?: string;
  className?: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export interface StickyContentItem {
  id?: string;
  kicker?: string;
  icon?: React.ReactNode;
  heading?: string;
  paragraphs?: string[];
  paragraph?: string | string[];
  list?: string[];
  listItems?: string[];
  link?: StickyContentLink;
  href?: string;
  linkText?: string;
  cta?: string;
  image?: string;
  fallbackImage?: string;
  alt?: string;
  imageAlt?: string;
  width?: number;
  height?: number;
}

const getParagraphs = (item: StickyContentItem): string[] => {
  if (Array.isArray(item.paragraphs)) return item.paragraphs;
  if (Array.isArray(item.paragraph)) return item.paragraph;
  return item.paragraph ? [item.paragraph] : [];
};

const getListItems = (item: StickyContentItem): string[] => {
  if (Array.isArray(item.list)) return item.list;
  if (Array.isArray(item.listItems)) return item.listItems;
  return [];
};

const getLink = (item: StickyContentItem): StickyContentLink | null => {
  if (item.link) return item.link;
  if (item.href) {
    return {
      href: item.href,
      text: item.linkText || item.cta || "Learn more",
    };
  }
  return null;
};

const renderStickyContent = (item: StickyContentItem) => {
  const paragraphs = getParagraphs(item);
  const listItems = getListItems(item);
  const link = getLink(item);

  return (
    <div className="w-full my-auto text-[var(--ink)]">
      {item.kicker && (
        <div className="mb-1.5 sm:mb-3 inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[var(--cobalt)]">
          {item.icon && <span className="shrink-0">{item.icon}</span>}
          <span>{item.kicker}</span>
        </div>
      )}

      {item.heading && (
        <h3 className="font-display text-lg sm:text-2xl lg:text-3xl xl:text-[2.15rem] font-semibold text-[var(--ink)] tracking-tight leading-snug sm:leading-[1.15] mb-2 sm:mb-4 text-balance">
          {item.heading}
        </h3>
      )}

      {paragraphs.map((paragraph, paragraphIndex) => (
        <p
          key={`paragraph-${paragraphIndex}`}
          className="text-xs sm:text-sm lg:text-[15px] text-[var(--ink-muted)] leading-relaxed mb-2.5 sm:mb-5 max-w-prose"
        >
          {paragraph}
        </p>
      ))}

      {listItems.length > 0 && (
        <ul className="flex flex-col divide-y divide-[var(--hairline)] border-y border-[var(--hairline)] mb-2 sm:mb-5">
          {listItems.map((listItem, listIndex) => (
            <li
              key={`list-${listIndex}`}
              className="flex items-start gap-2 sm:gap-2.5 py-1.5 sm:py-2.5 text-xs sm:text-[13px] text-[var(--ink)] leading-snug font-medium"
            >
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--cobalt)] shrink-0 mt-0.5" />
              <span>{listItem}</span>
            </li>
          ))}
        </ul>
      )}

      {link && (link.href || link.onClick) && (
        <a
          href={link.href || "#values"}
          onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
            if (link.onClick) {
              e.preventDefault();
              link.onClick(e);
            } else if (!link.href || link.href === "#") {
              e.preventDefault();
            }
          }}
          className={`group mt-1 inline-flex w-fit items-center gap-2 text-xs sm:text-sm font-bold text-[var(--cobalt)] hover:text-[var(--cobalt-deep)] no-underline cursor-pointer ${link.className || ""}`}
          target={link.target}
          rel={link.rel || (link.target === "_blank" ? "noreferrer" : undefined)}
        >
          <span className="relative inline-block w-fit after:absolute after:bottom-[-2px] after:left-0 after:h-[1.5px] after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-out after:content-[''] group-hover:after:origin-left group-hover:after:scale-x-100 group-focus-visible:after:origin-left group-focus-visible:after:scale-x-100">
            {link.text || link.label || "Learn more"}
          </span>
          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-none transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>
      )}
    </div>
  );
};

interface StickyContentCompProps {
  items?: StickyContentItem[];
  className?: string;
  leftClassName?: string;
  rightClassName?: string;
  contentClassName?: string;
  imageClassName?: string;
  containerHeight?: string;
  bgColor?: string;
  contentEnterYPercent?: number;
  contentExitYPercent?: number;
  contentTransitionDuration?: number;
  contentDelay?: number;
  stepGap?: number;
  enableImageScaleFlow?: boolean;
  initialImageScale?: number;
  activeImageScale?: number;
  exitImageScale?: number;
}

function StickyContentComp({
  items = [],
  className = "",
  leftClassName = "",
  rightClassName = "",
  contentClassName = "",
  imageClassName = "",
  containerHeight,
  bgColor,
  contentEnterYPercent = 8,
  contentExitYPercent = -8,
  contentTransitionDuration = 0.8,
  contentDelay = 0.28,
  stepGap = 2,
  enableImageScaleFlow = false,
  initialImageScale = 1,
  activeImageScale = 1,
  exitImageScale = 1,
}: StickyContentCompProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const contentRefsRef = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    if (!sectionRef.current || !stickyRef.current || !items.length) {
      return;
    }

    const reducedMotion = prefersReducedMotion();

    const context = gsap.context(() => {
      const contents = contentRefsRef.current.slice(0, items.length);
      const images = imageRefsRef.current.slice(0, items.length);

      contents.forEach((content, index) => {
        if (!content) return;
        gsap.set(content, {
          autoAlpha: index === 0 ? 1 : 0,
          yPercent: index === 0 ? 0 : contentEnterYPercent,
          zIndex: items.length - index,
          pointerEvents: index === 0 ? "auto" : "none",
        });
      });

      images.forEach((image, index) => {
        if (!image) return;
        gsap.set(image, {
          autoAlpha: index === 0 ? 1 : 0,
          zIndex: items.length - index,
          scale: reducedMotion
            ? 1
            : enableImageScaleFlow
              ? index === 0
                ? activeImageScale
                : initialImageScale
              : 1,
          transformOrigin: "center center",
        });
      });

      const totalTimelineDuration = Math.max(1, (items.length - 1) * stepGap);

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 64px",
          end: "bottom bottom",
          scrub: 0.25,
          fastScrollEnd: true,
        },
      });

      items.forEach((_, index) => {
        if (index === items.length - 1) {
          return;
        }

        const currentContent = contents[index];
        const nextContent = contents[index + 1];
        const currentImage = images[index];
        const nextImage = images[index + 1];
        const stepStart = index * stepGap;
        const nextContentStart =
          stepStart + contentTransitionDuration + contentDelay;

        if (currentContent) {
          timeline.to(
            currentContent,
            {
              autoAlpha: 0,
              yPercent: contentExitYPercent,
              pointerEvents: "none",
              duration: contentTransitionDuration,
              ease: "power1.out",
            },
            stepStart
          );
        }

        if (nextContent) {
          timeline.fromTo(
            nextContent,
            {
              autoAlpha: 0,
              yPercent: contentEnterYPercent,
              pointerEvents: "none",
            },
            {
              autoAlpha: 1,
              yPercent: 0,
              pointerEvents: "auto",
              duration: contentTransitionDuration,
              ease: "power1.out",
            },
            nextContentStart
          );
        }

        if (currentImage) {
          timeline.to(
            currentImage,
            {
              autoAlpha: 0,
              scale: reducedMotion ? 1 : enableImageScaleFlow ? exitImageScale : 1.02,
              duration: stepGap * 0.55,
              ease: "power1.out",
            },
            stepStart
          );
        }

        if (nextImage) {
          timeline.fromTo(
            nextImage,
            {
              autoAlpha: 0,
              scale: reducedMotion ? 1 : enableImageScaleFlow ? initialImageScale : 0.985,
            },
            {
              autoAlpha: 1,
              scale: reducedMotion ? 1 : enableImageScaleFlow ? activeImageScale : 1,
              duration: stepGap * 0.65,
              ease: "power1.out",
            },
            stepStart + stepGap * 0.15
          );
        }
      });

      timeline.duration(totalTimelineDuration);
      ScrollTrigger.refresh();
    }, sectionRef);

    return () => context.revert();
  }, [
    items,
    contentEnterYPercent,
    contentExitYPercent,
    contentTransitionDuration,
    contentDelay,
    stepGap,
    enableImageScaleFlow,
    initialImageScale,
    activeImageScale,
    exitImageScale,
  ]);

  if (!items.length) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      className={`relative w-full ${className}`}
      style={{
        height: containerHeight || `${items.length * 75}vh`,
        ...(bgColor ? { backgroundColor: bgColor } : null),
      }}
    >
      <div
        ref={stickyRef}
        className="sticky top-16 h-[calc(100vh-4rem)] min-h-[560px] w-full flex flex-col justify-between"
      >
        <div className="max-w-7xl mx-auto w-full h-full px-4 sm:px-6 lg:px-8 py-2.5 sm:py-5 lg:py-7 flex flex-col-reverse lg:flex-row items-stretch gap-2.5 sm:gap-5 lg:gap-8 relative">
          {/* Left Editorial Values Panel */}
          <div
            className={`relative w-full h-[61%] lg:h-full lg:w-[44%] stl-clay-card backdrop-blur-none bg-white/95 overflow-hidden ${leftClassName}`}
            style={bgColor ? { backgroundColor: bgColor } : undefined}
          >
            {items.map((item, index) => (
              <div
                key={item.id || `content-${index}`}
                ref={(element) => {
                  contentRefsRef.current[index] = element;
                }}
                className={`absolute inset-0 flex flex-col h-full w-full p-4 sm:p-8 lg:p-10 opacity-0 overflow-y-auto no-scrollbar will-change-[transform,opacity] ${contentClassName}`}
              >
                {renderStickyContent(item)}
              </div>
            ))}
          </div>

          {/* Right Framed Photo Sequence Panel (Full-size uncropped photos) */}
          <div
            className={`relative w-full h-[37%] lg:h-full lg:w-[56%] stl-clay-card backdrop-blur-none bg-white overflow-hidden ${rightClassName}`}
          >
            {items.map((item, index) => (
              <div
                key={item.id ? `${item.id}-img` : `image-${index}`}
                ref={(element) => {
                  imageRefsRef.current[index] = element;
                }}
                className={`absolute inset-0 h-full w-full bg-[var(--surface)] p-2.5 sm:p-4 lg:p-5 flex items-center justify-center opacity-0 will-change-[transform,opacity] ${imageClassName}`}
              >
                <img
                  src={item.image}
                  alt={item.alt || item.imageAlt || item.heading || `Support to Lead value ${index + 1}`}
                  onError={(e) => {
                    if (item.fallbackImage && e.currentTarget.src !== item.fallbackImage) {
                      e.currentTarget.src = item.fallbackImage;
                    }
                  }}
                  className="h-full w-full object-contain object-center rounded-xl"
                  width={item.width || 1080}
                  height={item.height || 1080}
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>

          {/* Scoped Animated Scroll Chevrons inside sticky container only */}
          <div
            aria-hidden="true"
            className="hidden lg:flex pointer-events-none absolute bottom-9 left-[22%] -translate-x-1/2 z-20 flex-col items-center justify-center text-[#0A3679]/55"
          >
            <svg
              width="20"
              height="28"
              className="w-5 h-7"
              viewBox="0 0 20 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <style>{`
                .stl-chev1 { animation: stlFadeDown 1.4s ease-in-out infinite; }
                .stl-chev2 { animation: stlFadeDown 1.4s ease-in-out 0.22s infinite; }
                .stl-chev3 { animation: stlFadeDown 1.4s ease-in-out 0.44s infinite; }
                @keyframes stlFadeDown {
                  0%   { opacity: 0.12; transform: translateY(-2px); }
                  50%  { opacity: 0.7; transform: translateY(2px); }
                  100% { opacity: 0.12; transform: translateY(-2px); }
                }
              `}</style>
              <polyline
                className="stl-chev1 stroke-current"
                points="2,2 10,9 18,2"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline
                className="stl-chev2 stroke-current"
                points="2,10 10,17 18,10"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline
                className="stl-chev3 stroke-current"
                points="2,18 10,25 18,18"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

export interface StickyContentWrapperProps {
  items?: StickyContentItem[];
  containerHeight?: string;
  bgColor?: string;
  contentEnterYPercent?: number;
  contentTransitionDuration?: number;
  enableImageScaleFlow?: boolean;
  initialImageScale?: number;
  activeImageScale?: number;
  exitImageScale?: number;
}

export default function StickyContentWrapper({
  items = [],
  containerHeight,
  bgColor,
  contentEnterYPercent = 4,
  contentTransitionDuration = 0.55,
  enableImageScaleFlow = false,
  initialImageScale = 1,
  activeImageScale = 1,
  exitImageScale = 1,
}: StickyContentWrapperProps) {
  return (
    <StickyContentComp
      items={items}
      containerHeight={containerHeight}
      bgColor={bgColor}
      contentEnterYPercent={contentEnterYPercent}
      contentExitYPercent={-4}
      contentTransitionDuration={contentTransitionDuration}
      contentDelay={0.08}
      enableImageScaleFlow={enableImageScaleFlow}
      initialImageScale={initialImageScale}
      activeImageScale={activeImageScale}
      exitImageScale={exitImageScale}
    />
  );
}
