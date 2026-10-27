import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../data/careData';
import { Quote, Star, CheckCircle2, ChevronLeft, ChevronRight, Pause, Play, ArrowRight } from 'lucide-react';

interface FeedbackSlideshowProps {
  easyRead: boolean;
  onViewAll?: () => void;
}

export const FeedbackSlideshow: React.FC<FeedbackSlideshowProps> = ({ easyRead, onViewAll }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Automatic slide rotation every 5.5 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
    }, 5500);

    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const currentItem = TESTIMONIALS[currentIndex];

  return (
    <section id="feedback" className="py-10 md:py-14 bg-slate-50 border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Controls in One Concise Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold tracking-widest text-[#0A3679] uppercase">
              VOICES & EXPERIENCES
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Feedback
            </h2>
          </div>

          {/* Navigation & Auto-play Controls & View All Link */}
          <div className="flex items-center gap-3">
            {onViewAll && (
              <button
                onClick={onViewAll}
                className="text-xs font-bold text-[#0A3679] hover:underline flex items-center gap-1 cursor-pointer mr-1"
              >
                <span>View All Feedback</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="p-1.5 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-200/70 transition-colors text-xs flex items-center gap-1 cursor-pointer"
              title={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
            >
              {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-[#0A3679]" />}
              <span className="text-[11px] hidden sm:inline">{isAutoPlaying ? 'Auto' : 'Paused'}</span>
            </button>

            <span className="text-xs font-semibold text-slate-400 font-mono mx-1">
              0{currentIndex + 1} / 0{TESTIMONIALS.length}
            </span>

            <div className="flex items-center gap-1">
              <button
                onClick={handlePrev}
                className="p-1.5 rounded-lg border border-slate-200 hover:bg-white text-slate-700 active:scale-95 transition-all cursor-pointer"
                aria-label="Previous feedback"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-1.5 rounded-lg bg-[#0A3679] hover:bg-[#082a5e] text-white active:scale-95 transition-all cursor-pointer shadow-xs"
                aria-label="Next feedback"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Compact Single Slide Card */}
        <div 
          className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs relative transition-all"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Easy Read Mode Picture & Text */}
          {easyRead ? (
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-4 aspect-square rounded-lg overflow-hidden border border-amber-200 bg-amber-50">
                <img
                  src="/src/assets/images/easy_read_listening_voice_1793108163430.jpg"
                  alt="People talking and sharing views"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-8 space-y-3">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(currentItem.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                  "{currentItem.quote}"
                </p>
                <p className="text-xs text-slate-600 font-medium">
                  Said by: <strong>{currentItem.author}</strong> ({currentItem.role})
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Rating & Category */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(currentItem.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-[11px] font-semibold text-slate-500">
                  {currentItem.category}
                </span>
              </div>

              {/* Quote */}
              <div className="relative pt-1 pb-2">
                <Quote className="w-8 h-8 text-blue-100 absolute -top-3 -left-2 -z-0 opacity-80" />
                <p className="relative z-10 text-base sm:text-lg text-slate-800 leading-relaxed italic">
                  "{currentItem.quote}"
                </p>
              </div>

              {/* Author & Standardized Source */}
              <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-bold text-slate-900 text-sm">{currentItem.author}</span>
                  <span className="text-slate-400 mx-1.5">·</span>
                  <span className="text-slate-600">{currentItem.role}</span>
                </div>

                <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{currentItem.verifiedSource}</span>
                </div>
              </div>
            </div>
          )}

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-1.5 mt-5 pt-3 border-t border-slate-100">
            {TESTIMONIALS.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => setCurrentIndex(dotIdx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  currentIndex === dotIdx ? 'w-6 bg-[#0A3679]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Go to slide ${dotIdx + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
