import React from 'react';

interface STLLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const STLLogo: React.FC<STLLogoProps> = ({
  variant = 'dark',
  className = '',
  size = 'md'
}) => {
  const isLight = variant === 'light';
  const textColor = isLight ? '#FFFFFF' : '#161E2E';
  const accentColor = isLight ? '#FCD34D' : '#0A3679';

  const heights = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-14',
  };

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${heights[size]} ${className}`}>
      {/* Clean Display STL Monogram */}
      <div className="flex items-center">
        <span
          className="font-display font-bold text-2xl md:text-[1.75rem] tracking-tight leading-none"
          style={{ color: textColor }}
        >
          STL
        </span>
      </div>

      {/* Hairline vertical rule */}
      <div
        className="w-px h-6 md:h-7"
        style={{ backgroundColor: isLight ? 'rgba(255,255,255,0.28)' : 'rgba(22,30,46,0.22)' }}
      />

      {/* Stacked Wordmark SUPPORT TO LEAD */}
      <div className="flex flex-col justify-center leading-none font-sans">
        <span
          className="text-[9px] md:text-[10px] font-bold tracking-[0.22em] uppercase leading-tight"
          style={{ color: textColor }}
        >
          SUPPORT
        </span>
        <span
          className="text-[7.5px] md:text-[8.5px] font-bold tracking-[0.28em] uppercase leading-tight my-px"
          style={{ color: accentColor }}
        >
          TO
        </span>
        <span
          className="text-[9px] md:text-[10px] font-bold tracking-[0.22em] uppercase leading-tight"
          style={{ color: textColor }}
        >
          LEAD
        </span>
      </div>
    </div>
  );
};
