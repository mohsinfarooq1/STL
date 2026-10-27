import React from 'react';
import { Heart, UserCheck, Stethoscope, ArrowRight } from 'lucide-react';

interface AboutSectionProps {
  onLearnMoreServices: () => void;
  easyRead: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onLearnMoreServices, easyRead }) => {
  return (
    <section id="about" className="py-10 md:py-14 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-xl mx-auto text-center space-y-1.5 mb-8">
          <span className="text-xs font-bold tracking-widest text-[#0A3679] uppercase">
            ABOUT US
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Care That Puts People First
          </h2>
          <div className="w-10 h-1 bg-[#0A3679] mx-auto rounded-full" />
        </div>

        {/* Narrative & Values Summary in One Condensed Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          <div className="lg:col-span-7 space-y-3.5 text-slate-600 text-sm sm:text-base leading-relaxed">
            {easyRead ? (
              <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-5 space-y-3 text-slate-900">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded">
                  Easy Read
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  How We Help You Every Day
                </h3>
                <ul className="space-y-1.5 text-sm sm:text-base font-medium text-slate-800">
                  <li>• You live in your own home safely and happily.</li>
                  <li>• We listen to your wishes and help you make choices.</li>
                  <li>• You see the same friendly carers who know your routine.</li>
                  <li>• Our managers are always here to help you and your family.</li>
                </ul>
              </div>
            ) : (
              <>
                <p>
                  Support to Lead is a CQC-registered provider delivering high-quality, person-centred domiciliary care and supported living across Oldham and Greater Manchester.
                </p>
                <p>
                  We believe every individual deserves to live life on their own terms. Our team works closely with the people we support, their families, and healthcare professionals to create tailored support plans that promote independence, wellbeing, and dignity.
                </p>
                <p className="font-medium text-slate-800">
                  We provide <strong>permanent familiar teams and staff matched and suited to each person we support</strong>, ensuring consistency, stability, and trusted relationships.
                </p>
              </>
            )}

            <div className="pt-1">
              <button
                onClick={onLearnMoreServices}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A3679] hover:underline cursor-pointer"
              >
                <span>Why choose us & our services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column: Easy Read Safe House or Value Cards */}
          <div className="lg:col-span-5">
            {easyRead ? (
              <div className="rounded-xl overflow-hidden border-2 border-amber-300 bg-white shadow-xs">
                <img
                  src="/src/assets/images/easy_read_happy_home_1793108162625.jpg"
                  alt="Safe and happy home illustration"
                  className="w-full h-56 object-cover"
                />
                <div className="p-3 bg-amber-50 text-xs font-bold text-amber-950 text-center">
                  Safe & Happy at Home
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="p-3.5 bg-slate-50 border border-slate-200/90 rounded-xl flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100/70 text-[#0A3679] flex items-center justify-center shrink-0 mt-0.5">
                    <Heart className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Co-Produced Support</h4>
                    <p className="text-[11px] text-slate-600 leading-snug">
                      Personalised plans co-created directly with individuals and families.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-200/90 rounded-xl flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100/70 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Permanent Familiar Teams</h4>
                    <p className="text-[11px] text-slate-600 leading-snug">
                      Staff matched and suited to the person's routines and language.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-200/90 rounded-xl flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100/70 text-indigo-800 flex items-center justify-center shrink-0 mt-0.5">
                    <Stethoscope className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Clinical Lead Oversight</h4>
                    <p className="text-[11px] text-slate-600 leading-snug">
                      Hands-on supervision for complex needs, dysphagia, and STOMP reviews.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
