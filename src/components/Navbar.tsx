import React, { useState } from 'react';
import { STLLogo } from './STLLogo';
import { Menu, X, HeartHandshake, Sparkles, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/careData';

export type NavPageId = 
  | 'home' 
  | 'values' 
  | 'case-studies' 
  | 'feedback' 
  | 'why-choose-us' 
  | 'working-with-us' 
  | 'about' 
  | 'contact';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: NavPageId) => void;
  onOpenReferral: () => void;
  easyRead: boolean;
  setEasyRead: (val: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenReferral,
  easyRead,
  setEasyRead
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { label: string; page: NavPageId }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Our Values', page: 'values' },
    { label: 'Case Studies', page: 'case-studies' },
    { label: 'Feedback', page: 'feedback' },
    { label: 'Why Choose Us', page: 'why-choose-us' },
    { label: 'Working With Us', page: 'working-with-us' },
    { label: 'Contact & Referrals', page: 'contact' },
  ];

  const handleLinkClick = (page: NavPageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-colors shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16 sm:h-18">
          
          {/* Zone 1: Brand wordmark */}
          <button 
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-2 group whitespace-nowrap shrink-0 text-left cursor-pointer"
          >
            <STLLogo variant="dark" size="md" />
          </button>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden xl:flex items-center gap-5 text-[13px] font-semibold text-slate-700">
            {navLinks.map((link) => {
              const isActive = currentPage === link.page;
              return (
                <button
                  key={link.label}
                  onClick={() => handleLinkClick(link.page)}
                  className={`transition-colors whitespace-nowrap shrink-0 py-1.5 border-b-2 cursor-pointer ${
                    isActive 
                      ? 'text-[#0A3679] border-[#0A3679] font-bold' 
                      : 'border-transparent text-slate-600 hover:text-[#0A3679] hover:border-slate-300'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action & Quick Mobile Easy Read Button */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Direct Easy Read button visible on mobile header if desired */}
            <button
              onClick={() => setEasyRead(!easyRead)}
              className={`xl:hidden px-2.5 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-1 cursor-pointer active:scale-95 ${
                easyRead
                  ? 'bg-amber-400 text-slate-900 ring-2 ring-amber-300 font-extrabold'
                  : 'bg-amber-50 text-amber-900 border border-amber-300 hover:bg-amber-100'
              }`}
              title="Toggle Easy Read"
              aria-label="Toggle Easy Read Mode"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
              <span>Easy Read {easyRead ? 'ON' : ''}</span>
            </button>

            <button
              onClick={onOpenReferral}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold text-white bg-[#0A3679] hover:bg-[#082a5e] active:scale-[0.98] transition-all rounded-md shadow-xs cursor-pointer whitespace-nowrap shrink-0"
            >
              <HeartHandshake className="w-4 h-4" />
              <span>Make a Referral</span>
            </button>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-md text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-1">
            
            {/* Mobile Easy Read Banner in Drawer */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-2 flex items-center justify-between gap-3">
              <div className="text-left">
                <div className="text-xs font-bold text-amber-900 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Easy Read Mode
                </div>
                <div className="text-[11px] text-amber-800">
                  Pictures and simple plain English
                </div>
              </div>
              <button
                onClick={() => setEasyRead(!easyRead)}
                className={`px-3 py-1.5 rounded-md text-xs font-black transition-all cursor-pointer shadow-2xs ${
                  easyRead
                    ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-500'
                    : 'bg-white text-slate-800 border border-amber-300 hover:bg-amber-100'
                }`}
              >
                {easyRead ? 'Turn OFF' : 'Turn ON'}
              </button>
            </div>

            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleLinkClick(link.page)}
                className={`text-left text-sm sm:text-base font-semibold py-2 px-3 rounded-md transition-colors cursor-pointer ${
                  currentPage === link.page 
                    ? 'bg-blue-50 text-[#0A3679] font-bold border-l-4 border-[#0A3679]' 
                    : 'text-slate-800 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            ))}

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReferral();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs sm:text-sm font-bold text-white bg-[#0A3679] rounded-md shadow-xs cursor-pointer"
              >
                <HeartHandshake className="w-4 h-4" />
                <span>Make a Referral</span>
              </button>
              <a
                href={`tel:${CONTACT_INFO.mobile}`}
                className="w-full flex items-center justify-center gap-2 py-2 text-xs sm:text-sm font-semibold text-[#0A3679] border border-blue-200 rounded-md bg-blue-50/50"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call: {CONTACT_INFO.mobileFormatted}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
