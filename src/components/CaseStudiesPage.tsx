import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/careData';
import { CaseStudy } from '../types';
import { 
  AlertCircle, 
  Lightbulb, 
  Trophy, 
  ArrowRight, 
  Quote, 
  CheckCircle2, 
  Sparkles, 
  HeartHandshake 
} from 'lucide-react';

interface CaseStudiesPageProps {
  onOpenReferral: () => void;
  easyRead: boolean;
}

export const CaseStudiesPage: React.FC<CaseStudiesPageProps> = ({
  onOpenReferral,
  easyRead
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'STOMP & Medication',
    'Community & Leisure',
    'Communication & Voice',
    'Cultural Identity & Family'
  ];

  const filteredStudies = selectedCategory === 'All'
    ? CASE_STUDIES
    : CASE_STUDIES.filter((cs) => cs.category === selectedCategory);

  return (
    <div className="py-10 md:py-16 bg-white min-h-[70vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Page Header */}
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <span className="text-xs font-bold tracking-widest text-[#0A3679] uppercase">
            EVIDENCE-BASED OUTCOMES
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Case Studies
          </h1>
          <div className="w-12 h-1 bg-[#0A3679] mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-slate-600 font-normal pt-1">
            Real stories highlighting the positive impact of person-centred support, collaborative healthcare partnerships, and dignity for every person we support.
          </p>
        </div>

        {/* Website-Wide Easy Read Banner & Illustration (When Easy Read is ON) */}
        {easyRead && (
          <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 shadow-xs">
            <div className="w-36 sm:w-44 aspect-square rounded-xl overflow-hidden border border-amber-200 shrink-0 bg-white">
              <img
                src="/src/assets/images/easy_read_activities_fun_1793108163820.jpg"
                alt="Easy Read case study activity illustration"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2 text-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded">
                Easy Read
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Stories of What People Achieve
              </h2>
              <ul className="space-y-1.5 text-sm sm:text-base font-medium">
                <li>• We help people swim, cook, and go out into town.</li>
                <li>• Doctors and nurses help us make sure medicines are right.</li>
                <li>• We make photo books so you can always tell staff what you want.</li>
                <li>• You do what makes you happy!</li>
              </ul>
            </div>
          </div>
        )}

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#0A3679] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Case Studies Grid */}
        <div className="space-y-10">
          {filteredStudies.map((study, idx) => (
            <article 
              key={study.id}
              className="bg-slate-50/70 border border-slate-200 rounded-2xl p-6 sm:p-8 hover:border-blue-300 transition-all shadow-2xs space-y-6"
            >
              {/* Study Header */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b border-slate-200">
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold font-mono px-2 py-0.5 bg-[#0A3679] text-white rounded">
                      CASE STUDY 0{idx + 1}
                    </span>
                    <span className="text-xs font-semibold px-2 py-0.5 bg-blue-100 text-[#0A3679] rounded">
                      {study.category}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      Person: {study.initials}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    {study.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium">
                    {study.tagline}
                  </p>
                </div>

                <div className="w-28 sm:w-36 aspect-video sm:aspect-square rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-white">
                  <img
                    src={study.heroImage}
                    alt={study.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* 3 Pillars: Problem, Solution, Results */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Problem */}
                <div className="bg-white border border-rose-100 rounded-xl p-5 space-y-3">
                  <div className="flex items-center gap-2 text-rose-800 font-bold text-xs uppercase tracking-wider">
                    <AlertCircle className="w-4 h-4 text-rose-600" />
                    <span>The Challenge</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {study.problem.summary}
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-600 pt-1">
                    {study.problem.details.map((d, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-rose-500 font-bold">•</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Solution */}
                <div className="bg-white border border-blue-100 rounded-xl p-5 space-y-3">
                  <div className="flex items-center gap-2 text-[#0A3679] font-bold text-xs uppercase tracking-wider">
                    <Lightbulb className="w-4 h-4 text-blue-600" />
                    <span>Person-Centred Action</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {study.solution.summary}
                  </p>
                  <div className="pt-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      Partnership Team
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {study.solution.multidisciplinaryTeam.map((m, i) => (
                        <span key={i} className="text-[11px] px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md font-medium">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Results */}
                <div className="bg-white border border-emerald-100 rounded-xl p-5 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs uppercase tracking-wider">
                    <Trophy className="w-4 h-4 text-emerald-600" />
                    <span>Positive Outcomes</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-semibold leading-relaxed">
                    {study.results.summary}
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-600 pt-1">
                    {study.results.keyOutcomes.map((r, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Quote if present */}
              {study.results.quote && (
                <div className="bg-white border-l-4 border-[#0A3679] rounded-r-xl p-4 shadow-2xs flex items-start gap-3">
                  <Quote className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <div className="space-y-1 text-xs sm:text-sm">
                    <p className="text-slate-800 italic">
                      "{study.results.quote.text}"
                    </p>
                    <p className="text-xs font-bold text-[#0A3679]">
                      — {study.results.quote.author} ({study.results.quote.role})
                    </p>
                  </div>
                </div>
              )}

            </article>
          ))}
        </div>

        {/* Bottom Referral Banner */}
        <div className="bg-gradient-to-r from-blue-900 to-[#0A3679] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg sm:text-xl font-bold">
              Looking for tailored, person-centred support?
            </h3>
            <p className="text-xs sm:text-sm text-blue-100/90 mt-0.5">
              Contact our registered care team in Oldham to discuss care packages and placements.
            </p>
          </div>

          <button
            onClick={onOpenReferral}
            className="px-5 py-2.5 bg-white text-[#0A3679] hover:bg-blue-50 text-sm font-bold rounded-lg shadow-xs transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5"
          >
            <HeartHandshake className="w-4 h-4" />
            <span>Make a Referral</span>
          </button>
        </div>

      </div>
    </div>
  );
};
