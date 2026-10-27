import React, { useState } from 'react';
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
  X, 
  CheckCircle2 
} from 'lucide-react';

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
  const [activeModalStudy, setActiveModalStudy] = useState<CaseStudy | null>(null);

  const currentStudy = CASE_STUDIES[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? CASE_STUDIES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === CASE_STUDIES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="case-studies" className="py-10 md:py-14 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Controls in One Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold tracking-widest text-[#0A3679] uppercase">
              CASE STORIES
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Real Person-Centred Outcomes
            </h2>
          </div>

          {/* Slideshow Navigation Buttons & View All Page Link */}
          <div className="flex items-center gap-3">
            {onViewAll && (
              <button
                onClick={onViewAll}
                className="text-xs font-bold text-[#0A3679] hover:underline flex items-center gap-1 cursor-pointer mr-2"
              >
                <span>View All Stories</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}

            <span className="text-xs font-semibold text-slate-500 font-mono">
              0{currentIndex + 1} / 0{CASE_STUDIES.length}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handlePrev}
                className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 active:scale-95 transition-all cursor-pointer"
                aria-label="Previous case study"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-2 rounded-lg bg-[#0A3679] hover:bg-[#082a5e] text-white active:scale-95 transition-all cursor-pointer shadow-xs"
                aria-label="Next case study"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Compact Single-Slide Showcase */}
        <div className="bg-slate-50/70 border border-slate-200 rounded-xl overflow-hidden shadow-xs transition-all">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            {/* Image (4 cols) */}
            <div className="lg:col-span-4 relative h-48 lg:h-auto min-h-[190px] bg-slate-100">
              <img
                src={currentStudy.heroImage}
                alt={currentStudy.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2.5 left-2.5 text-[11px] font-semibold text-white bg-slate-900/80 px-2.5 py-0.5 rounded">
                {currentStudy.category}
              </div>
            </div>

            {/* Content (8 cols) */}
            <div className="lg:col-span-8 p-5 sm:p-6 flex flex-col justify-between space-y-3">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                  {currentStudy.title}
                </h3>
                <p className="text-xs text-slate-600 font-medium mt-0.5">
                  {currentStudy.tagline}
                </p>
              </div>

              {/* 3 Inline Compact Blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="bg-white p-2.5 rounded-lg border border-slate-200 space-y-1">
                  <div className="flex items-center gap-1 text-[11px] font-bold text-rose-700">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>The Challenge</span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-snug">
                    {currentStudy.problem.summary}
                  </p>
                </div>

                <div className="bg-white p-2.5 rounded-lg border border-slate-200 space-y-1">
                  <div className="flex items-center gap-1 text-[11px] font-bold text-blue-800">
                    <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                    <span>The Solution</span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-snug">
                    {currentStudy.solution.summary}
                  </p>
                </div>

                <div className="bg-white p-2.5 rounded-lg border border-slate-200 space-y-1">
                  <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                    <Trophy className="w-3.5 h-3.5 shrink-0" />
                    <span>The Result</span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-snug font-medium">
                    {currentStudy.results.summary}
                  </p>
                </div>
              </div>

              {/* Footer row */}
              <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between gap-3 text-xs">
                <button
                  onClick={() => setActiveModalStudy(currentStudy)}
                  className="font-bold text-[#0A3679] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-1">
                  {CASE_STUDIES.map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      onClick={() => setCurrentIndex(dotIdx)}
                      className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                        currentIndex === dotIdx ? 'w-5 bg-[#0A3679]' : 'bg-slate-300 hover:bg-slate-400'
                      }`}
                      aria-label={`Go to slide ${dotIdx + 1}`}
                    />
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Detailed Modal */}
        {activeModalStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl max-w-xl w-full p-5 sm:p-6 max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-200 space-y-4">
              
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[10px] font-bold text-[#0A3679] uppercase tracking-wider block">
                    {activeModalStudy.category}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900">
                    {activeModalStudy.title}
                  </h3>
                </div>

                <button
                  onClick={() => setActiveModalStudy(null)}
                  className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
                  aria-label="Close dialog"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                <div className="bg-rose-50/70 p-3 rounded-lg border border-rose-100">
                  <span className="font-bold text-rose-800 block mb-1">The Challenge:</span>
                  <p>{activeModalStudy.problem.summary}</p>
                </div>

                <div className="bg-blue-50/70 p-3 rounded-lg border border-blue-100">
                  <span className="font-bold text-blue-900 block mb-1">The Solution:</span>
                  <p>{activeModalStudy.solution.summary}</p>
                </div>

                <div className="bg-emerald-50/70 p-3 rounded-lg border border-emerald-100">
                  <span className="font-bold text-emerald-800 block mb-1">Positive Results:</span>
                  <p>{activeModalStudy.results.summary}</p>
                  <ul className="mt-2 space-y-1">
                    {activeModalStudy.results.keyOutcomes.map((ko, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{ko}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeModalStudy.results.quote && (
                  <div className="bg-slate-900 text-white p-3.5 rounded-lg space-y-1">
                    <Quote className="w-3.5 h-3.5 text-blue-300" />
                    <p className="text-xs italic text-slate-200">
                      "{activeModalStudy.results.quote.text}"
                    </p>
                    <p className="text-[10px] text-blue-200 font-semibold">
                      — {activeModalStudy.results.quote.author}
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  onClick={() => setActiveModalStudy(null)}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setActiveModalStudy(null);
                    onOpenReferral();
                  }}
                  className="px-4 py-1.5 text-xs font-bold text-white bg-[#0A3679] hover:bg-[#082a5e] rounded-lg shadow-xs"
                >
                  Enquire About Similar Support
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
