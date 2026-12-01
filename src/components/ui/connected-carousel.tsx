import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import type { HTMLAttributes, MouseEvent, KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface CarouselItem {
  id: string | number;
  stat: string;
  quote: string;
  author: string;
  role: string;
  defaultImage: string;
  selectedImage: string;
  fallbackImage?: string;
  alt?: string;
}

export interface CalendlyCarouselProps extends HTMLAttributes<HTMLDivElement> {
  items: CarouselItem[];
  autoPlayInterval?: number;
  pauseOnHover?: boolean;
  showQuotes?: boolean;
}

type ScreenTier = 'mobile' | 'tablet' | 'desktop';

const VISIBLE_OFFSETS = [-4, -3, -2, -1, 0, 1, 2, 3, 4] as const;

const TRANSITION_SPRING = {
  type: 'spring',
  stiffness: 220,
  damping: 26,
  mass: 0.75,
} as const;

export function CalendlyCarousel({
  items,
  autoPlayInterval = 6000,
  pauseOnHover = true,
  showQuotes = false,
  className,
  ...props
}: CalendlyCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const elapsedRef = useRef<number>(0);

  const [page, setPage] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState<boolean>(false);
  const [tier, setTier] = useState<ScreenTier>('desktop');
  const [viewportWidth, setViewportWidth] = useState<number>(1200);

  const total = items.length;
  const activeIndex = ((page % total) + total) % total;
  const isPaused = isManuallyPaused || (pauseOnHover && isHovered);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setViewportWidth(width);

      if (width < 768) {
        setTier('mobile');
      } else if (width < 1120) {
        setTier('tablet');
      } else {
        setTier('desktop');
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (isPaused) {
      lastTimeRef.current = null;
      return;
    }

    const step = (timestamp: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = timestamp;
      }

      const delta = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;
      elapsedRef.current += delta;

      if (elapsedRef.current >= autoPlayInterval) {
        elapsedRef.current = 0;
        lastTimeRef.current = null;
        setProgress(0);
        setPage((curr) => curr + 1);
        return;
      }

      setProgress(Math.min((elapsedRef.current / autoPlayInterval) * 100, 100));
      animationFrameRef.current = requestAnimationFrame(step);
    };

    animationFrameRef.current = requestAnimationFrame(step);

    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      lastTimeRef.current = null;
    };
  }, [page, isPaused, autoPlayInterval]);

  const handlePrev = useCallback(() => {
    elapsedRef.current = 0;
    lastTimeRef.current = null;
    setProgress(0);
    setPage((curr) => curr - 1);
  }, []);

  const handleNext = useCallback(() => {
    elapsedRef.current = 0;
    lastTimeRef.current = null;
    setProgress(0);
    setPage((curr) => curr + 1);
  }, []);

  const handleSelectTab = (event: MouseEvent<HTMLButtonElement>) => {
    const indexStr = event.currentTarget.dataset.index;

    if (indexStr !== undefined) {
      const targetIdx = Number.parseInt(indexStr, 10);
      let diff = targetIdx - activeIndex;

      if (diff > total / 2) {
        diff -= total;
      } else if (diff < -total / 2) {
        diff += total;
      }

      elapsedRef.current = 0;
      lastTimeRef.current = null;
      setProgress(0);
      setPage((curr) => curr + diff);
    }
  };

  const handleSelectCard = (event: MouseEvent<HTMLDivElement>) => {
    const offsetStr = event.currentTarget.dataset.offset;

    if (offsetStr !== undefined) {
      const offset = Number.parseInt(offsetStr, 10);

      if (offset !== 0) {
        elapsedRef.current = 0;
        lastTimeRef.current = null;
        setProgress(0);
        setPage((curr) => curr + offset);
      }
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      handleNext();
    }
  };

  const activeDimensions = {
    desktop: { width: 800, height: 500 },
    tablet: { width: 590, height: 450 },
    mobile: { width: Math.min(350, viewportWidth - 40), height: 525 },
  }[tier];

  const handleImageFallback = (e: React.SyntheticEvent<HTMLImageElement>, fallback?: string) => {
    const target = e.currentTarget;
    if (fallback && !target.src.includes(fallback)) {
      target.src = fallback;
    }
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Support to Lead Values"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'relative w-full max-w-[1240px] mx-auto flex flex-col items-center select-none outline-none py-2 sm:py-4 overflow-hidden',
        className
      )}
      {...props}
    >
      <div
        id="carousel-view-panel"
        role="tabpanel"
        aria-live="polite"
        className="relative w-full flex items-center justify-center"
        style={{ height: activeDimensions.height }}
      >
        {VISIBLE_OFFSETS.map((offset) => {
          const virtualIndex = page + offset;
          const itemIndex = ((virtualIndex % total) + total) % total;
          const item = items[itemIndex];
          const isActive = offset === 0;

          const getVariant = () => {
            if (tier === 'mobile') {
              const activeW = activeDimensions.width;
              const activeH = activeDimensions.height;
              const gap = 14;
              const peekW = 52;
              const peekH = 420;

              if (offset === 0) {
                return {
                  x: -activeW / 2,
                  y: -activeH / 2,
                  width: activeW,
                  height: activeH,
                  opacity: 1,
                  zIndex: 20,
                  pointerEvents: 'auto' as const,
                };
              }

              if (offset === -1) {
                return {
                  x: -activeW / 2 - gap - peekW,
                  y: -peekH / 2,
                  width: peekW,
                  height: peekH,
                  opacity: 1,
                  zIndex: 30,
                  pointerEvents: 'auto' as const,
                };
              }

              if (offset === 1) {
                return {
                  x: activeW / 2 + gap,
                  y: -peekH / 2,
                  width: peekW,
                  height: peekH,
                  opacity: 1,
                  zIndex: 30,
                  pointerEvents: 'auto' as const,
                };
              }

              return {
                x: offset < 0 ? -activeW / 2 - 220 : activeW / 2 + 220,
                y: -peekH / 2,
                width: peekW,
                height: peekH,
                opacity: 0,
                zIndex: 0,
                pointerEvents: 'none' as const,
              };
            }

            if (tier === 'tablet') {
              const activeW = 590;
              const activeH = 450;
              const gap = 18;
              const sideW = 92;
              const sideH = 340;

              if (offset === 0) {
                return {
                  x: -activeW / 2,
                  y: -activeH / 2,
                  width: activeW,
                  height: activeH,
                  opacity: 1,
                  zIndex: 20,
                  pointerEvents: 'auto' as const,
                };
              }

              if (offset === -1) {
                return {
                  x: -activeW / 2 - gap - sideW,
                  y: -sideH / 2,
                  width: sideW,
                  height: sideH,
                  opacity: 1,
                  zIndex: 30,
                  pointerEvents: 'auto' as const,
                };
              }

              if (offset === 1) {
                return {
                  x: activeW / 2 + gap,
                  y: -sideH / 2,
                  width: sideW,
                  height: sideH,
                  opacity: 1,
                  zIndex: 30,
                  pointerEvents: 'auto' as const,
                };
              }

              return {
                x: offset < 0 ? -activeW / 2 - 240 : activeW / 2 + 240,
                y: -sideH / 2,
                width: 74,
                height: 205,
                opacity: 0,
                zIndex: 0,
                pointerEvents: 'none' as const,
              };
            }

            switch (offset) {
              case 0:
                return {
                  x: -400,
                  y: -250,
                  width: 800,
                  height: 500,
                  opacity: 1,
                  zIndex: 20,
                  pointerEvents: 'auto' as const,
                };
              case -1:
                return {
                  x: -525,
                  y: -172,
                  width: 105,
                  height: 344,
                  opacity: 1,
                  zIndex: 30,
                  pointerEvents: 'auto' as const,
                };
              case 1:
                return {
                  x: 420,
                  y: -172,
                  width: 105,
                  height: 344,
                  opacity: 1,
                  zIndex: 30,
                  pointerEvents: 'auto' as const,
                };
              case -2:
                return {
                  x: -615,
                  y: -102.5,
                  width: 74,
                  height: 205,
                  opacity: 1,
                  zIndex: 30,
                  pointerEvents: 'auto' as const,
                };
              case 2:
                return {
                  x: 541,
                  y: -102.5,
                  width: 74,
                  height: 205,
                  opacity: 1,
                  zIndex: 30,
                  pointerEvents: 'auto' as const,
                };
              case -3:
                return {
                  x: -740,
                  y: -102.5,
                  width: 74,
                  height: 205,
                  opacity: 0,
                  zIndex: 0,
                  pointerEvents: 'none' as const,
                };
              case 3:
                return {
                  x: 666,
                  y: -102.5,
                  width: 74,
                  height: 205,
                  opacity: 0,
                  zIndex: 0,
                  pointerEvents: 'none' as const,
                };
              default:
                return {
                  x: offset < 0 ? -860 : 860,
                  y: -102.5,
                  width: 74,
                  height: 205,
                  opacity: 0,
                  zIndex: 0,
                  pointerEvents: 'none' as const,
                };
            }
          };

          return (
            <motion.div
              key={virtualIndex}
              data-offset={offset}
              onClick={handleSelectCard}
              initial={false}
              animate={getVariant()}
              transition={TRANSITION_SPRING}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                willChange: 'transform',
              }}
              className={cn(
                'rounded-[28px] sm:rounded-[32px] bg-[#FAF7F2] text-stone-900 border border-stone-200/90 shadow-[0_14px_38px_rgba(10,54,121,0.08),0_4px_12px_rgba(28,25,23,0.05)] overflow-visible',
                !isActive && 'cursor-pointer hover:border-[#0A3679]/40'
              )}
            >
              {/* Curved organic SVG bridges connecting adjacent peek cards to the active card */}
              {offset === -1 && (
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 flex items-center text-[#FAF7F2] pointer-events-none z-[100]"
                  style={{
                    width: 22,
                    height: 42,
                    margin: 'auto 0',
                    left: 'calc(100% - 1px)',
                  }}
                >
                  <svg
                    viewBox="0 0 20 37.3338"
                    preserveAspectRatio="none"
                    className="size-full fill-current overflow-visible block"
                  >
                    <path d="M0 0C0 0 1.2422 13.5759 10 13.5759C18.7578 13.5759 20 0 20 0V37.3338C20 37.3338 18.7578 23.7578 10 23.7578C1.2422 23.7578 0 37.3338 0 37.3338V0Z" />
                  </svg>
                </div>
              )}

              {offset === 1 && (
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 flex items-center text-[#FAF7F2] pointer-events-none z-[100]"
                  style={{
                    width: 22,
                    height: 42,
                    margin: 'auto 0',
                    right: 'calc(100% - 1px)',
                  }}
                >
                  <svg
                    viewBox="0 0 20 37.3338"
                    preserveAspectRatio="none"
                    className="size-full fill-current overflow-visible block"
                  >
                    <path d="M0 0C0 0 1.2422 13.5759 10 13.5759C18.7578 13.5759 20 0 20 0V37.3338C20 37.3338 18.7578 23.7578 10 23.7578C1.2422 23.7578 0 37.3338 0 37.3338V0Z" />
                  </svg>
                </div>
              )}

              {offset === -2 && tier === 'desktop' && (
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 flex items-center text-[#FAF7F2] pointer-events-none z-[100]"
                  style={{
                    width: 18,
                    height: 28,
                    margin: 'auto 0',
                    left: 'calc(100% - 1px)',
                  }}
                >
                  <svg
                    viewBox="0 0 16 28"
                    preserveAspectRatio="none"
                    className="size-full fill-current overflow-visible block"
                  >
                    <path d="M0 0C0 0 0.993759 10.1818 8 10.1818C15.0062 10.1818 16 0 16 0V28C16 28 15.0062 17.8182 8 17.8182C0.993759 17.8182 0 28 0 28V0Z" />
                  </svg>
                </div>
              )}

              {offset === 2 && tier === 'desktop' && (
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 flex items-center text-[#FAF7F2] pointer-events-none z-[100]"
                  style={{
                    width: 18,
                    height: 28,
                    margin: 'auto 0',
                    right: 'calc(100% - 1px)',
                  }}
                >
                  <svg
                    viewBox="0 0 16 28"
                    preserveAspectRatio="none"
                    className="size-full fill-current overflow-visible block"
                  >
                    <path d="M0 0C0 0 0.993759 10.1818 8 10.1818C15.0062 10.1818 16 0 16 0V28C16 28 15.0062 17.8182 8 17.8182C0.993759 17.8182 0 28 0 28V0Z" />
                  </svg>
                </div>
              )}

              <div
                className="size-full overflow-hidden relative"
                style={{ borderRadius: 'inherit' }}
              >
                {/* Side Peek Card Thumbnail (faces centered cleanly) */}
                <motion.div
                  initial={false}
                  animate={{ opacity: isActive ? 0 : 1 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className={cn(
                    'absolute inset-0 p-1.5 sm:p-2',
                    isActive && 'pointer-events-none'
                  )}
                >
                  <div className="size-full rounded-[20px] sm:rounded-[24px] overflow-hidden bg-white border border-stone-200/70 relative">
                    <img
                      alt={item.alt || item.author}
                      src={item.defaultImage}
                      draggable={false}
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: '50% 22%' }}
                      onError={(e) => handleImageFallback(e, item.fallbackImage)}
                      className="size-full object-cover"
                    />
                  </div>
                </motion.div>

                {/* Active Center Card */}
                <div
                  className="absolute"
                  style={{
                    left: '50%',
                    top: '50%',
                    width: activeDimensions.width,
                    height: activeDimensions.height,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      x: isActive ? 0 : offset < 0 ? -860 : 860,
                    }}
                    transition={TRANSITION_SPRING}
                    className={cn(
                      'size-full flex flex-col md:flex-row p-3.5 sm:p-5 md:p-6 gap-3.5 sm:gap-5 md:gap-6 items-stretch',
                      !isActive && 'pointer-events-none'
                    )}
                  >
                    {/* Large full-size uncropped image showcase (first on mobile, right half on desktop) */}
                    <div className="order-1 md:order-2 relative shrink-0 overflow-hidden rounded-[20px] sm:rounded-[24px] bg-white border border-stone-200/80 w-full md:w-[50%] h-[280px] sm:h-[270px] md:h-full flex items-center justify-center">
                      <img
                        alt={item.alt || item.author}
                        src={item.selectedImage}
                        draggable={false}
                        referrerPolicy="no-referrer"
                        onError={(e) => handleImageFallback(e, item.fallbackImage)}
                        className="w-full h-full object-contain rounded-[18px]"
                      />
                    </div>

                    {/* Clean Balanced Text Column (Dual blue pills removed) */}
                    <div className="order-2 md:order-1 flex-1 min-w-0 flex flex-col items-center md:items-start text-center md:text-left justify-center gap-2.5 sm:gap-4 px-1">
                      <h3
                        title={item.stat}
                        className="text-lg sm:text-2xl md:text-[1.75rem] lg:text-[2rem] font-extrabold tracking-tight text-stone-900 leading-tight w-full"
                      >
                        {item.stat}
                      </h3>

                      <div className="relative w-full min-w-0">
                        {showQuotes && (
                          <span
                            aria-hidden="true"
                            className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#0A3679]/30 absolute right-full top-0 pr-1 select-none pointer-events-none hidden md:inline"
                          >
                            “
                          </span>
                        )}

                        <p className="text-xs sm:text-sm md:text-[15px] lg:text-base text-stone-700 leading-relaxed font-normal">
                          {showQuotes ? `“${item.quote}”` : item.quote}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Connected Progress Tab Controls + Subtle Prev/Next & Pause/Play */}
      <div className="flex flex-wrap items-center justify-center gap-3 mt-4 px-2">
        <button
          type="button"
          onClick={handlePrev}
          className="p-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 transition-colors cursor-pointer"
          aria-label="Previous value"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <div
          role="tablist"
          aria-label="Our values"
          className="flex items-center gap-1.5"
        >
          {items.map((item, idx) => {
            const isSelected = idx === activeIndex;

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                data-index={idx}
                id={`carousel-tab-${idx}`}
                aria-controls="carousel-view-panel"
                onClick={handleSelectTab}
                aria-selected={isSelected}
                aria-label={`Value ${idx + 1}: ${item.stat}`}
                tabIndex={isSelected ? 0 : -1}
                className={cn(
                  'h-[8px] rounded-[3px] overflow-hidden border-0 p-0 cursor-pointer transition-[width] duration-300 ease-out outline-none focus-visible:ring-2 focus-visible:ring-[#0A3679]',
                  isSelected
                    ? 'w-[72px] sm:w-[84px] bg-stone-200'
                    : 'w-[10px] bg-stone-300 hover:bg-stone-400'
                )}
              >
                {isSelected && (
                  <div
                    className="h-full rounded-[3px] bg-[#0A3679]"
                    style={{
                      transformOrigin: '0% 50%',
                      transform: `scaleX(${progress / 100})`,
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setIsManuallyPaused(!isManuallyPaused)}
          className="p-1.5 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer"
          title={isManuallyPaused ? 'Resume auto-slideshow' : 'Pause auto-slideshow'}
          aria-label={isManuallyPaused ? 'Resume slideshow' : 'Pause slideshow'}
        >
          {isManuallyPaused ? <Play className="w-3.5 h-3.5 text-[#0A3679]" /> : <Pause className="w-3.5 h-3.5" />}
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="p-1.5 rounded-lg bg-[#0A3679] hover:bg-[#082A5E] text-white transition-colors cursor-pointer"
          aria-label="Next value"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
