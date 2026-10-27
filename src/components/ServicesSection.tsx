import React, { useState } from 'react';
import { SERVICES } from '../data/careData';
import { ServiceItem } from '../types';
import { 
  HeartHandshake, 
  Users, 
  Home, 
  ClipboardList, 
  ShieldCheck, 
  Stethoscope, 
  ArrowRight, 
  Check, 
  X 
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectServiceForReferral: (serviceTitle: string) => void;
  easyRead: boolean;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForReferral,
  easyRead
}) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (name: string) => {
    switch (name) {
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5 text-[#0A3679]" />;
      case 'Users':
        return <Users className="w-5 h-5 text-[#0A3679]" />;
      case 'Home':
        return <Home className="w-5 h-5 text-[#0A3679]" />;
      case 'ClipboardList':
        return <ClipboardList className="w-5 h-5 text-[#0A3679]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#0A3679]" />;
      case 'Stethoscope':
        return <Stethoscope className="w-5 h-5 text-[#0A3679]" />;
      default:
        return <HeartHandshake className="w-5 h-5 text-[#0A3679]" />;
    }
  };

  return (
    <section id="services" className="py-10 md:py-14 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-xl mx-auto text-center space-y-1.5 mb-8">
          <span className="text-xs font-bold tracking-widest text-[#0A3679] uppercase">
            WHY CHOOSE US
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Our Care & Support Services
          </h2>
          <div className="w-10 h-1 bg-[#0A3679] mx-auto rounded-full" />
          <p className="text-xs sm:text-sm text-slate-600 font-normal pt-0.5">
            Permanent familiar teams, dedicated Clinical Lead oversight, and tailored support designed around each individual's goals and preferences.
          </p>
        </div>

        {/* Website-Wide Easy Read Banner (When Easy Read is ON) */}
        {easyRead && (
          <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-5 mb-8 flex flex-col sm:flex-row items-center gap-5 shadow-xs">
            <div className="w-32 sm:w-40 aspect-square rounded-xl overflow-hidden border border-amber-200 shrink-0 bg-white">
              <img
                src="/src/assets/images/easy_read_daily_support_1793108954076.jpg"
                alt="Easy Read cooking and daily support illustration"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-1.5 text-slate-900">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded">
                Easy Read
              </span>
              <h3 className="text-xl font-bold">
                Things We Can Help You With
              </h3>
              <p className="text-sm font-medium text-slate-800">
                Cooking food, getting dressed, going out to fun places, staying healthy, and living happily in your home.
              </p>
            </div>
          </div>
        )}

        {/* 6 Services Grid: Simplified with single clear action */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:border-blue-400 hover:shadow-xs transition-all group"
            >
              <div className="space-y-2.5">
                <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center group-hover:bg-[#0A3679] group-hover:text-white transition-colors">
                  {getServiceIcon(service.iconName)}
                </div>

                <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#0A3679] transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {easyRead ? (
                    <span className="font-medium text-slate-800">{service.shortDesc}</span>
                  ) : (
                    service.shortDesc
                  )}
                </p>
              </div>

              {/* Single Clear Action per Card */}
              <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => setSelectedService(service)}
                  className="text-xs font-bold text-[#0A3679] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onSelectServiceForReferral(service.title)}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-900"
                >
                  Referral →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Detailed Service View */}
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl max-w-xl w-full p-5 sm:p-6 max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-200 space-y-4">
              
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center text-[#0A3679]">
                    {getServiceIcon(selectedService.iconName)}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#0A3679] uppercase tracking-wider">
                      Support to Lead Service
                    </span>
                    <h3 className="text-xl font-bold text-slate-900">
                      {selectedService.title}
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedService(null)}
                  className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
                  aria-label="Close dialog"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-slate-700 text-xs sm:text-sm leading-relaxed">
                <p>{selectedService.fullDesc}</p>

                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/80">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Who This Service Supports:
                  </h4>
                  <p className="text-xs text-slate-600 font-medium">
                    {selectedService.suitableFor}
                  </p>
                </div>

                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Key Features:
                  </h4>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {selectedService.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const title = selectedService.title;
                    setSelectedService(null);
                    onSelectServiceForReferral(title);
                  }}
                  className="px-4 py-1.5 text-xs font-bold text-white bg-[#0A3679] hover:bg-[#082a5e] rounded-lg shadow-xs"
                >
                  Enquire About {selectedService.title}
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
