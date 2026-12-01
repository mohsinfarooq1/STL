import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CASE_STUDIES } from '../data/careData';
import { CaseStudy } from '../types';
import {
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Lightbulb,
  Trophy,
  ArrowRight,
  Quote,
  CheckCircle2
} from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog';
import { Separator } from '@/src/components/ui/separator';

interface CaseStudiesSlideshowProps {
  onOpenReferral: () => void;
  easyRead: boolean;
  onViewAll?: () => void;
}

export const CaseStudiesSlideshow: React.FC<CaseStudiesSlideshowProps> = ({
  onOpenReferral,
  easyRead,
  onViewAll
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [activeModalStudy, setActiveModalStudy] = useState<CaseStudy | null>(null);

  const currentStudy = CASE_STUDIES[currentIndex];

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? CASE_STUDIES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === CASE_STUDIES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="case-studies" className="py-12 sm:py-16 md:py-20 bg-paper-ruled border-b border-border relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8 relative z-10">

        {/* Header & Controls in One Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-5">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-foreground tracking-tight">
              {easyRead ? 'Stories of Independence & Joy' : 'Person-Centred Outcomes'}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground font-normal max-w-xl">
              {easyRead
                ? 'See how friendly, regular support workers help people live happily, do what they love, and try new things.'
                : 'How dedicated, consistent support helps individuals achieve independence, joy, and community belonging.'}
            </p>
          </div>

          {/* Slideshow Navigation Buttons & View All Page Link */}
          <div className="flex items-center gap-3 shrink-0">
            {onViewAll && (
              <Button
                type="button"
                variant="link"
                size="sm"
                onClick={onViewAll}
                className="px-0 h-auto text-xs font-bold mr-1"
              >
                <span>View All Stories</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            )}

            <span className="text-xs font-semibold text-muted-foreground tabular-nums">
              {currentIndex + 1} / {CASE_STUDIES.length}
            </span>

            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={handlePrev}
                aria-label="Previous case study"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                type="button"
                size="icon"
                onClick={handleNext}
                aria-label="Next case study"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Single-Slide Editorial Case Study Frame */}
        <div className="stl-clay-card overflow-hidden min-h-[360px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: direction * 32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -32 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch"
            >
              {/* Image (4 cols) */}
              <div className="lg:col-span-4 relative h-52 sm:h-60 lg:h-auto min-h-[200px] bg-secondary">
                <img
                  src={currentStudy.heroImage}
                  alt={currentStudy.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061A3A]/70 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[11px] font-bold tracking-wider uppercase text-white/95">
                  <span>{currentStudy.category}</span>
                </div>
              </div>

              {/* Content (8 cols) */}
              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-foreground leading-snug">
                    {currentStudy.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground font-medium mt-1">
                    {currentStudy.tagline}
                  </p>
                </div>

                {/* 3 Inline Warm Narrative Blocks */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                  <div className="bg-card p-4 rounded-xl border border-border space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>{easyRead ? 'Before' : 'Goals & Context'}</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {currentStudy.problem.shortSummary || currentStudy.problem.summary}
                    </p>
                  </div>

                  <div className="bg-card p-4 rounded-xl border border-border space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
                      <Lightbulb className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>{easyRead ? 'How Staff Helped' : 'How We Supported'}</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {currentStudy.solution.shortSummary || currentStudy.solution.summary}
                    </p>
                  </div>

                  <div className="bg-card p-4 rounded-xl border border-border space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                      <Trophy className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>{easyRead ? 'Happy Result' : 'Positive Outcomes'}</span>
                    </div>
                    <p className="text-xs text-foreground leading-relaxed font-medium">
                      {currentStudy.results.shortSummary || currentStudy.results.summary}
                    </p>
                  </div>
                </div>

                {/* Footer row */}
                <div className="pt-4 border-t border-border flex items-center justify-between gap-3 text-xs">
                  <Button
                    type="button"
                    variant="link"
                    size="sm"
                    onClick={() => setActiveModalStudy(currentStudy)}
                    className="px-0 h-auto text-xs font-bold"
                  >
                    <span>Read Full Story</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>

                  <div className="flex items-center gap-0.5">
                    {CASE_STUDIES.map((_, dotIdx) => (
                      <button
                        key={dotIdx}
                        type="button"
                        onClick={() => {
                          setDirection(dotIdx > currentIndex ? 1 : -1);
                          setCurrentIndex(dotIdx);
                        }}
                        aria-current={currentIndex === dotIdx ? 'true' : undefined}
                        className="inline-flex min-h-[24px] min-w-[20px] items-center justify-center px-1 cursor-pointer group"
                        aria-label={`Go to slide ${dotIdx + 1}`}
                      >
                        <span
                          className={`block h-1.5 rounded-full transition-all duration-200 ${
                            currentIndex === dotIdx ? 'w-6 bg-primary' : 'w-1.5 bg-stone-300 group-hover:bg-stone-400'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* shadcn/ui Dialog for Full Case Study */}
        <Dialog open={!!activeModalStudy} onOpenChange={(open) => !open && setActiveModalStudy(null)}>
          {activeModalStudy && (
            <DialogContent className="p-6 gap-4">
              <DialogHeader>
                <span className="text-[11px] font-bold text-primary uppercase tracking-wider block">
                  {activeModalStudy.category}
                </span>
                <DialogTitle>{activeModalStudy.title}</DialogTitle>
                <DialogDescription>{activeModalStudy.tagline}</DialogDescription>
              </DialogHeader>

              <Separator />

              <div className="space-y-3 text-xs sm:text-sm text-foreground">
                <div className="bg-rose-50/70 p-4 rounded-xl border border-rose-200/70 space-y-1">
                  <span className="font-bold text-rose-900 block">The Challenge</span>
                  <p className="text-muted-foreground">{activeModalStudy.problem.summary}</p>
                </div>

                <div className="bg-secondary p-4 rounded-xl border border-border space-y-1">
                  <span className="font-bold text-primary block">The Solution</span>
                  <p className="text-muted-foreground">{activeModalStudy.solution.summary}</p>
                </div>

                <div className="bg-emerald-50/70 p-4 rounded-xl border border-emerald-200/70 space-y-2">
                  <span className="font-bold text-emerald-900 block">Positive Results</span>
                  <p className="text-foreground">{activeModalStudy.results.summary}</p>
                  <ul className="space-y-1.5">
                    {activeModalStudy.results.keyOutcomes.map((ko, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-foreground">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{ko}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeModalStudy.results.quote && (
                  <div className="bg-cobalt-blueprint text-white p-4 rounded-xl space-y-1.5">
                    <Quote className="w-4 h-4 text-amber-300" />
                    <p className="font-display text-sm italic text-blue-50">
                      "{activeModalStudy.results.quote.text}"
                    </p>
                    <p className="text-[11px] text-amber-200 font-semibold">
                      — {activeModalStudy.results.quote.author}
                    </p>
                  </div>
                )}
              </div>

              <DialogFooter>
                <Button type="button" variant="ghost" size="sm" onClick={() => setActiveModalStudy(null)}>
                  Close
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    setActiveModalStudy(null);
                    onOpenReferral();
                  }}
                >
                  Enquire About Similar Support
                </Button>
              </DialogFooter>
            </DialogContent>
          )}
        </Dialog>

      </div>
    </section>
  );
};
