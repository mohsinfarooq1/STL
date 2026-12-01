import React from 'react';
import { STLLogo } from './STLLogo';
import { Phone, Mail, MapPin, ShieldCheck, ExternalLink } from 'lucide-react';
import { CONTACT_INFO } from '../data/careData';

interface FooterProps {
  onNavigate?: (page: 'home' | 'values' | 'case-studies' | 'feedback' | 'why-choose-us' | 'working-with-us' | 'faq' | 'about' | 'contact') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (page: 'home' | 'values' | 'case-studies' | 'feedback' | 'why-choose-us' | 'working-with-us' | 'faq' | 'about' | 'contact') => {
    if (onNavigate) {
      onNavigate(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-cobalt-blueprint text-white pt-14 pb-10 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-3.5">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="text-left cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-amber-300 focus-visible:outline-offset-4"
              aria-label="Support to Lead Home"
            >
              <STLLogo variant="light" size="md" />
            </button>
            <p className="text-xs sm:text-sm text-blue-100/85 leading-relaxed font-normal max-w-sm">
              Person-centred domiciliary care and supported living supporting adults with mental health needs and learning disabilities to live independently across Oldham and Greater Manchester.
            </p>
            <div className="text-xs text-blue-200/90 font-medium">
              Permanent familiar teams matched and suited to each person we support.
            </div>
          </div>

          {/* Col 2: Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-2.5">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-blue-100/85 font-medium">
              <li>
                <button type="button" onClick={() => handleNav('home')} className="hover:text-white transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('values')} className="hover:text-white transition-colors cursor-pointer">
                  Our Mission
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('case-studies')} className="hover:text-white transition-colors cursor-pointer">
                  Case Studies
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('feedback')} className="hover:text-white transition-colors cursor-pointer">
                  Feedback
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('why-choose-us')} className="hover:text-white transition-colors cursor-pointer">
                  Why Choose Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('working-with-us')} className="hover:text-white transition-colors cursor-pointer">
                  Working With Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('faq')} className="hover:text-white transition-colors cursor-pointer">
                  FAQ
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('contact')} className="hover:text-white transition-colors cursor-pointer">
                  Contact &amp; Referrals
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-2.5">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300">
              Contact
            </h4>
            <div className="space-y-2 text-xs text-blue-100/85">
              <div className="flex items-start gap-1.5">
                <Phone className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                <a href={`tel:${CONTACT_INFO.mobile}`} className="hover:text-white font-semibold tabular-nums whitespace-nowrap">
                  {CONTACT_INFO.mobileFormatted}
                </a>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white whitespace-nowrap">
                  {CONTACT_INFO.email}
                </a>
              </div>
              <div className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                <span className="leading-snug">{CONTACT_INFO.address}</span>
              </div>
            </div>
          </div>

          {/* Col 4: Regulated Care CQC (3 cols) with Good rating next to ID */}
          <div className="lg:col-span-3 space-y-2.5">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300">
              Regulated Care
            </h4>
            <a
              href={CONTACT_INFO.cqcUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white/5 border border-white/15 rounded-xl p-4 space-y-2 hover:border-amber-300/60 transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-bold text-white text-xs">CQC Registered</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-blue-200 group-hover:text-white" />
              </div>
              <p className="text-[11px] text-blue-100/85 leading-snug">
                Care Quality Commission
              </p>
              <div className="text-xs font-bold text-emerald-300 flex items-center gap-2 pt-0.5">
                <span className="tabular-nums">ID: {CONTACT_INFO.cqcLocationId}</span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span className="text-emerald-200 font-bold uppercase tracking-wider text-[11px]">
                  Good
                </span>
              </div>
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-blue-200/75">
          <div>
            © 2026 Support to Lead. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
};
