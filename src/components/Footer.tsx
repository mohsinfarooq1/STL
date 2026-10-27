import React from 'react';
import { STLLogo } from './STLLogo';
import { Phone, Mail, MapPin, ShieldCheck, ExternalLink } from 'lucide-react';
import { CONTACT_INFO } from '../data/careData';

interface FooterProps {
  onNavigate?: (page: 'home' | 'values' | 'case-studies' | 'feedback' | 'why-choose-us' | 'working-with-us' | 'about' | 'contact') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (page: 'home' | 'values' | 'case-studies' | 'feedback' | 'why-choose-us' | 'working-with-us' | 'about' | 'contact') => {
    if (onNavigate) {
      onNavigate(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A3679] text-white pt-12 pb-8 border-t border-blue-900/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Footer Grid matching template */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-blue-800/80">
          
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <button onClick={() => handleNav('home')} className="text-left cursor-pointer">
              <STLLogo variant="light" size="md" />
            </button>
            <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed font-normal max-w-sm">
              Person-centred domiciliary care and supported living supporting adults to live independently across Oldham and Greater Manchester.
            </p>
            <div className="text-xs text-blue-200 font-medium">
              Permanent familiar teams matched and suited to each person we support.
            </div>
          </div>

          {/* Col 2: Navigation (3 cols) */}
          <div className="lg:col-span-3 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-blue-200">
              NAVIGATION
            </h4>
            <ul className="space-y-1.5 text-xs text-blue-100/90 font-medium">
              <li>
                <button onClick={() => handleNav('home')} className="hover:text-white hover:underline transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('values')} className="hover:text-white hover:underline transition-colors cursor-pointer">
                  Our Values
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('case-studies')} className="hover:text-white hover:underline transition-colors cursor-pointer">
                  Case Studies
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('feedback')} className="hover:text-white hover:underline transition-colors cursor-pointer">
                  Feedback
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('why-choose-us')} className="hover:text-white hover:underline transition-colors cursor-pointer">
                  Why Choose Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('working-with-us')} className="hover:text-white hover:underline transition-colors cursor-pointer">
                  Working With Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-white hover:underline transition-colors cursor-pointer">
                  Contact & Referrals
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact (2 cols) */}
          <div className="lg:col-span-2 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-blue-200">
              CONTACT
            </h4>
            <div className="space-y-2 text-xs text-blue-100/90">
              <div className="flex items-start gap-1.5">
                <Phone className="w-3.5 h-3.5 text-blue-300 shrink-0 mt-0.5" />
                <a href={`tel:${CONTACT_INFO.mobile}`} className="hover:text-white font-semibold">
                  {CONTACT_INFO.mobileFormatted}
                </a>
              </div>
              <div className="flex items-start gap-1.5">
                <Mail className="w-3.5 h-3.5 text-blue-300 shrink-0 mt-0.5" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white break-all">
                  {CONTACT_INFO.email}
                </a>
              </div>
              <div className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-300 shrink-0 mt-0.5" />
                <span className="leading-snug">{CONTACT_INFO.address}</span>
              </div>
            </div>
          </div>

          {/* Col 4: Regulated Care CQC (3 cols) with Good rating next to ID */}
          <div className="lg:col-span-3 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-blue-200">
              REGULATED CARE
            </h4>
            <a
              href={CONTACT_INFO.cqcUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-blue-950/70 border border-blue-800 rounded-xl p-3.5 space-y-1.5 hover:border-blue-400 transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-bold text-white text-xs">CQC Registered</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-blue-300 group-hover:text-white" />
              </div>
              <p className="text-[11px] text-blue-200 leading-snug">
                Care Quality Commission
              </p>
              <div className="text-xs font-bold text-emerald-300 flex items-center gap-1 pt-0.5">
                <span>ID: {CONTACT_INFO.cqcLocationId}</span>
                <span className="bg-emerald-400/20 text-emerald-300 border border-emerald-400/40 text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">
                  Good
                </span>
              </div>
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-blue-200/80">
          <div>
            © 2026 Support to Lead. All rights reserved.
          </div>
          <div className="flex items-center gap-3">
            <span className="text-emerald-300 font-semibold">
              CQC Location ID: {CONTACT_INFO.cqcLocationId} (Rating: Good)
            </span>
            <span aria-hidden="true">·</span>
            <a href={CONTACT_INFO.cqcUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white underline">
              View CQC Entry
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
