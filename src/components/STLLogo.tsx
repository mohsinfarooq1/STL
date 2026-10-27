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
  const textColor = isLight ? '#FFFFFF' : '#0F172A';
  const accentColor = isLight ? '#93C5FD' : '#0A3679';

  const heights = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-14',
  };

  return (
    <div className={`inline-flex items-center gap-2.5 font-sans select-none ${heights[size]} ${className}`}>
      {/* Bold Stylised STL mark */}
      <div className="flex items-center tracking-tight">
        <span 
          className="font-extrabold text-2xl md:text-3xl tracking-tighter leading-none"
          style={{ color: textColor }}
        >
          STL
        </span>
      </div>

      {/* Subtle vertical separator */}
      <div 
        className="w-px h-6 md:h-7 opacity-30"
        style={{ backgroundColor: isLight ? '#FFFFFF' : '#475569' }}
      />

      {/* Stacked Wordmark SUPPORT TO LEAD */}
      <div className="flex flex-col justify-center leading-none">
        <span 
          className="text-[9px] md:text-[10px] font-bold tracking-[0.22em] uppercase leading-tight"
          style={{ color: textColor }}
        >
          SUPPORT
        </span>
        <span 
          className="text-[7.5px] md:text-[8.5px] font-semibold tracking-[0.28em] uppercase leading-tight my-px"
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
