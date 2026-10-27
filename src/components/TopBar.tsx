import React from 'react';
import { Phone, Shield, Eye, Sparkles } from 'lucide-react';
import { CONTACT_INFO } from '../data/careData';

interface TopBarProps {
  textSize: 'normal' | 'large' | 'xlarge';
  setTextSize: (size: 'normal' | 'large' | 'xlarge') => void;
  highContrast: boolean;
  setHighContrast: (val: boolean) => void;
  easyRead: boolean;
  setEasyRead: (val: boolean) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  textSize,
  setTextSize,
  highContrast,
  setHighContrast,
  easyRead,
  setEasyRead
}) => {
  return (
    <div className="bg-[#0A3679] text-white text-xs py-2 px-3 sm:px-6 md:px-8 border-b border-blue-900/40">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        {/* Left: Location & CQC Trust Banner */}
        <div className="flex items-center justify-between sm:justify-start w-full sm:w-auto gap-2">
          <span className="font-medium tracking-wide text-[11px] sm:text-xs">
            Domiciliary Care & Supported Living · Oldham
          </span>
          <span className="hidden md:inline text-blue-200/50" aria-hidden="true">|</span>
          <a
            href={CONTACT_INFO.cqcUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1 text-blue-100 hover:text-white transition-colors"
          >
            <Shield className="w-3.5 h-3.5 text-blue-300" />
            <span>CQC Good ({CONTACT_INFO.cqcLocationId})</span>
          </a>
        </div>

        {/* Right: Mobile Phone & Accessibility Controls (Always visible on mobile!) */}
        <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-2.5">
          <a 
            href={`tel:${CONTACT_INFO.mobile}`}
            className="flex items-center gap-1 font-semibold text-white hover:text-blue-200 transition-colors text-[11px] sm:text-xs"
          >
            <Phone className="w-3.5 h-3.5 text-blue-300" />
            <span className="tracking-wide">{CONTACT_INFO.mobileFormatted}</span>
          </a>

          <div className="flex items-center gap-1.5">
            <span className="text-blue-200/40" aria-hidden="true">|</span>
            
            {/* Easy Read button - visible on ALL screen sizes */}
            <button
              onClick={() => setEasyRead(!easyRead)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all flex items-center gap-1 cursor-pointer shadow-xs active:scale-95 ${
                easyRead 
                  ? 'bg-amber-400 text-slate-900 ring-2 ring-amber-300 ring-offset-1 ring-offset-blue-950 font-black' 
                  : 'bg-blue-800/90 hover:bg-blue-700 text-white border border-blue-600/40'
              }`}
              title="Toggle Easy Read mode with pictures and simple words"
              aria-pressed={easyRead}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Easy Read {easyRead ? 'ON' : 'OFF'}</span>
            </button>

            {/* Contrast button */}
            <button
              onClick={() => setHighContrast(!highContrast)}
              className={`px-2 py-1 rounded-md text-[11px] font-medium transition-colors flex items-center gap-1 cursor-pointer active:scale-95 ${
                highContrast ? 'bg-yellow-300 text-black font-bold' : 'bg-blue-800/80 hover:bg-blue-700 text-white'
              }`}
              title="Toggle High Contrast"
              aria-pressed={highContrast}
            >
              <Eye className="w-3 h-3" />
              <span className="hidden xs:inline">Contrast</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
