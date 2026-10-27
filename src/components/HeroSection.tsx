import React from 'react';
import { ArrowRight, ShieldCheck, HeartHandshake, PhoneCall } from 'lucide-react';
import { QA_STATS, CONTACT_INFO } from '../data/careData';

interface HeroSectionProps {
  onNavigate: (page: 'home' | 'values' | 'case-studies' | 'feedback' | 'why-choose-us' | 'working-with-us' | 'about' | 'contact') => void;
  onOpenReferral: () => void;
  easyRead: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenReferral,
  easyRead
}) => {
  return (
    <section className="relative bg-gradient-to-b from-slate-50 via-white to-slate-50/60 pt-6 pb-10 lg:pt-8 lg:pb-12 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
            
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#0A3679] uppercase">
              <span className="bg-blue-100 text-[#0A3679] px-2.5 py-0.5 rounded text-xs">
                Domiciliary Care & Supported Living
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-600 font-medium">Oldham & Greater Manchester</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.18] text-balance">
              Empowering Lives Through Compassionate Care
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-xl">
              {easyRead ? (
                <span className="font-medium text-slate-800 text-base">
                  Hello! We are Support to Lead. We help you live happily and safely in your own home. We listen to what you want every day.
                </span>
              ) : (
                <>
                  Support to Lead is a CQC-registered provider delivering high-quality, person-centred care across Oldham and Greater Manchester. We believe every individual deserves to live life on their own terms.
                </>
              )}
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6 text-xs sm:text-sm font-semibold text-slate-700">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                <span>Permanent familiar teams matched to each person</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                <span>CQC Registered & Regulated (Good)</span>
              </div>
            </div>

            {/* Direct Navigation Buttons: About Us / Why Choose Us / Our Values / Working With Us / Contact */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <button
                onClick={() => onNavigate('why-choose-us')}
                className="px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors cursor-pointer"
              >
                Why Choose Us
              </button>

              <button
                onClick={() => onNavigate('values')}
                className="px-3.5 py-2 text-xs sm:text-sm font-bold text-[#0A3679] bg-blue-50/80 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors cursor-pointer"
              >
                Our Values
              </button>

              <button
                onClick={() => onNavigate('case-studies')}
                className="px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors cursor-pointer"
              >
                Case Studies
              </button>

              <button
                onClick={() => onNavigate('feedback')}
                className="px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors cursor-pointer"
              >
                Feedback
              </button>

              <button
                onClick={() => onNavigate('working-with-us')}
                className="px-3.5 py-2 text-xs sm:text-sm font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors cursor-pointer"
              >
                Working With Us
              </button>

              <button
                onClick={onOpenReferral}
                className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-[#0A3679] hover:bg-[#082a5e] rounded-lg transition-colors cursor-pointer shadow-xs flex items-center gap-1.5"
              >
                <HeartHandshake className="w-4 h-4" />
                <span>Make a Referral</span>
              </button>
            </div>

          </div>

          {/* Right Image Column (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-xl overflow-hidden shadow-md border border-slate-200 bg-white">
              <img
                src={easyRead ? "/src/assets/images/easy_read_friendly_care_1793108162969.jpg" : "/assets/aistudio/573054367_1158876773102219_4777383685906432511_n_832a3afe.jpg"}
                alt="Support to Lead dedicated support worker and person we support enjoying autumn park walk in Greater Manchester"
                className="w-full h-[280px] sm:h-[340px] object-cover object-top"
                referrerPolicy="no-referrer"
              />
              <div className="p-3 bg-white border-t border-slate-100 flex items-center justify-between gap-3 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="font-semibold text-slate-800">Support to Lead</span>
                </div>
                <span className="text-[#0A3679] font-medium font-mono text-[11px]">
                  CQC Location: {CONTACT_INFO.cqcLocationId} (Good)
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* 4-Stat Strip: Clean & Streamlined */}
        <div className="mt-8 pt-5 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {QA_STATS.map((stat) => (
            <div key={stat.metric} className="space-y-0.5">
              <span className="text-2xl sm:text-3xl font-extrabold text-[#0A3679] tracking-tight font-mono tabular-nums">
                {stat.value}
              </span>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                {stat.metric}
              </h4>
              <p className="text-[11px] text-slate-500 line-clamp-2 leading-snug">
                {stat.subtext}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
