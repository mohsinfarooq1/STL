import React from 'react';
import { Phone, Eye, BookOpenCheck } from 'lucide-react';
import { CONTACT_INFO } from '../data/careData';
import { Button } from '@/src/components/ui/button';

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
    <div className="bg-[var(--cobalt-deep)] text-white text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-white/10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        {/* Left: Service Descriptor */}
        <div className="flex items-center justify-between sm:justify-start w-full sm:w-auto text-[11px] sm:text-xs text-blue-100/90">
          <span className="font-medium tracking-tight">
            Domiciliary Care &amp; Supported Living
          </span>
        </div>

        {/* Right: Direct Phone & Accessibility Modes */}
        <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-2 sm:gap-3 flex-wrap">
          <a
            href={`tel:${CONTACT_INFO.mobile}`}
            className="flex items-center gap-1.5 font-semibold tabular-nums text-white hover:text-amber-300 transition-colors duration-200 text-[11px] sm:text-xs whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>{CONTACT_INFO.mobileFormatted}</span>
          </a>

          <span className="text-white/20 hidden sm:inline" aria-hidden="true">|</span>

          {/* Segmented Text Size Controls */}
          <div
            className="flex items-center bg-white/10 rounded-md p-0.5 border border-white/15"
            role="group"
            aria-label="Text size controls"
          >
            <button
              type="button"
              onClick={() => setTextSize('normal')}
              aria-pressed={textSize === 'normal'}
              className={`min-h-[26px] min-w-[26px] px-2 py-0.5 rounded-[4px] text-[10px] font-bold transition-colors duration-150 cursor-pointer ${
                textSize === 'normal' ? 'bg-white text-primary' : 'text-blue-100 hover:text-white'
              }`}
              title="Normal text size"
            >
              A
            </button>
            <button
              type="button"
              onClick={() => setTextSize('large')}
              aria-pressed={textSize === 'large'}
              className={`min-h-[26px] min-w-[26px] px-2 py-0.5 rounded-[4px] text-[11px] font-bold transition-colors duration-150 cursor-pointer ${
                textSize === 'large' ? 'bg-white text-primary' : 'text-blue-100 hover:text-white'
              }`}
              title="Large text size"
            >
              A+
            </button>
            <button
              type="button"
              onClick={() => setTextSize('xlarge')}
              aria-pressed={textSize === 'xlarge'}
              className={`min-h-[26px] min-w-[28px] px-2 py-0.5 rounded-[4px] text-xs font-bold transition-colors duration-150 cursor-pointer ${
                textSize === 'xlarge' ? 'bg-white text-primary' : 'text-blue-100 hover:text-white'
              }`}
              title="Extra large text size"
            >
              A++
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              size="sm"
              variant={easyRead ? 'amber' : 'ghost'}
              onClick={() => setEasyRead(!easyRead)}
              className={`h-7 px-2.5 text-[11px] ${
                easyRead ? '' : 'bg-white/10 hover:bg-white/20 text-white border border-white/15'
              }`}
              title="Toggle Easy Read mode with simpler words"
              aria-pressed={easyRead}
            >
              <BookOpenCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Easy Read: {easyRead ? 'ON' : 'OFF'}</span>
            </Button>

            <Button
              type="button"
              size="sm"
              variant={highContrast ? 'amber' : 'ghost'}
              onClick={() => setHighContrast(!highContrast)}
              className={`h-7 px-2.5 text-[11px] ${
                highContrast ? '' : 'bg-white/10 hover:bg-white/20 text-white border border-white/15'
              }`}
              title="Toggle High Contrast"
              aria-pressed={highContrast}
            >
              <Eye className="w-3 h-3 shrink-0" />
              <span className="hidden xs:inline">Contrast</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
