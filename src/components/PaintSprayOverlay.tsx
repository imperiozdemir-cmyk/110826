import React from 'react';

export const PaintSprayOverlay: React.FC<{ active?: boolean; colorHex?: string }> = ({
  active = false,
  colorHex = '#ffffff',
}) => {
  if (!active) return null;

  return (
    <div className="paint-spray-overlay" aria-hidden="true">
      <div className="paint-spray-sweep">
        <div className="paint-spray-mist" style={{ '--spray-color': colorHex } as React.CSSProperties} />
        <svg className="paint-spray-gun" viewBox="0 0 150 120" role="presentation">
          <defs>
            <linearGradient id="sprayYellow" x1="0" x2="1">
              <stop offset="0" stopColor="#f2b51e" />
              <stop offset=".48" stopColor="#d88900" />
              <stop offset="1" stopColor="#f6c53a" />
            </linearGradient>
            <linearGradient id="sprayMetal" x1="0" x2="1">
              <stop offset="0" stopColor="#eeeeec" />
              <stop offset=".45" stopColor="#777976" />
              <stop offset="1" stopColor="#d8d9d6" />
            </linearGradient>
          </defs>
          <path d="M51 41h58c10 0 17 7 17 16v10H75v12H53V66H38V50c0-5 5-9 13-9z" fill="url(#sprayYellow)" stroke="#494943" strokeWidth="2.2" />
          <path d="M126 51h20v14h-20z" fill="url(#sprayMetal)" stroke="#4e4f4d" strokeWidth="2" />
          <path d="M75 74h25l10 40H82L69 84z" fill="#242421" stroke="#151513" strokeWidth="2.5" />
          <path d="M70 72c-8 13-11 24-8 35" fill="none" stroke="url(#sprayMetal)" strokeWidth="7" strokeLinecap="round" />
          <path d="M30 46h18v18H30z" fill="url(#sprayMetal)" stroke="#555" strokeWidth="2" />
          <path d="M48 53H17" stroke="url(#sprayMetal)" strokeWidth="8" strokeLinecap="round" />
          <path d="M71 40L67 26" stroke="#595a56" strokeWidth="6" strokeLinecap="round" />
          <path d="M50 5h45l7 30H43z" fill="rgba(238,244,244,.78)" stroke="#777b79" strokeWidth="2" />
          <path d="M53 12h39" stroke="rgba(255,255,255,.8)" strokeWidth="3" />
          <circle cx="110" cy="50" r="7" fill="url(#sprayMetal)" stroke="#555" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
};
