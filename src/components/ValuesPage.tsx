import React from 'react';
import { CORE_VALUES } from '../data/careData';
import { Heart, Sparkles, Compass, MessageSquareText, ArrowRight } from 'lucide-react';

interface ValuesPageProps {
  onOpenReferral: () => void;
  easyRead: boolean;
}

export const ValuesPage: React.FC<ValuesPageProps> = ({ onOpenReferral, easyRead }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Heart':
        return <Heart className="w-6 h-6 text-rose-600" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-amber-600" />;
      case 'Compass':
        return <Compass className="w-6 h-6 text-blue-600" />;
      case 'MessageSquareText':
        return <MessageSquareText className="w-6 h-6 text-emerald-600" />;
      default:
        return <Heart className="w-6 h-6 text-[#0A3679]" />;
    }
  };

  return (
    <div className="py-10 md:py-16 bg-white min-h-[70vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Page Header */}
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <span className="text-xs font-bold tracking-widest text-[#0A3679] uppercase">
            ETHOS & GUIDING PRINCIPLES
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Values
          </h1>
          <div className="w-12 h-1 bg-[#0A3679] mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-slate-600 font-normal pt-1">
            Inspired by best practice in community social care, our values guide every interaction, care plan, and support visit.
          </p>
        </div>

        {/* Website-Wide Easy Read Banner & Illustration (When Easy Read is ON) */}
        {easyRead && (
          <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 shadow-xs">
            <div className="w-40 sm:w-48 aspect-square rounded-xl overflow-hidden border border-amber-200 shrink-0 bg-white">
              <img
                src="/src/assets/images/easy_read_values_respect_1793108953098.jpg"
                alt="Easy Read kindness and respect illustration"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2 text-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded">
                Easy Read
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Kindness, Respect & Choice
              </h2>
              <ul className="space-y-1.5 text-sm sm:text-base font-medium">
                <li>• We always treat you with kindness and dignity.</li>
                <li>• You decide what you want to do with your life.</li>
                <li>• We listen to your words and feelings.</li>
                <li>• You see familiar, friendly staff who know you well.</li>
              </ul>
            </div>
          </div>
        )}

        {/* 4 Values Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CORE_VALUES.map((val, idx) => (
            <div
              key={val.id}
              className="bg-slate-50/70 border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-blue-400 hover:bg-white hover:shadow-xs transition-all space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-lg bg-white border border-slate-200 flex items-center justify-center shadow-2xs">
                    {getIcon(val.icon)}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {val.title}
                </h3>
                <p className="text-xs font-semibold text-[#0A3679]">
                  {val.subtitle}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {val.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Bar */}
        <div className="bg-gradient-to-r from-blue-900 to-[#0A3679] text-white rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg sm:text-xl font-bold">
              Looking for person-centred support?
            </h3>
            <p className="text-xs sm:text-sm text-blue-100/90 mt-0.5">
              Talk to our registered care team in Oldham today.
            </p>
          </div>

          <button
            onClick={onOpenReferral}
            className="px-5 py-2.5 bg-white text-[#0A3679] hover:bg-blue-50 text-sm font-bold rounded-lg shadow-xs transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5"
          >
            <span>Make a Referral</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
