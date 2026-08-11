import React, { useEffect, useMemo, useState } from 'react';
import { PaintSprayOverlay } from './PaintSprayOverlay';

interface DoorRendererProps {
  modelSlug: string;
  colorHex: string;
  colorName: string;
  className?: string;
  aspectRatio?: 'standard' | 'tall' | 'drawer';
  isSpraying?: boolean;
  sprayColorHex?: string;
}

const PHOTO_MODELS: Record<string, { src: string; alt: string }> = {
  damlatas: { src: '/assets/models/damlatas/DAMLATAS.png', alt: 'VERALAQ DAMLATAŞ Kapak Modeli' },
  silyon: { src: '/assets/models/silyon/SILYON.png', alt: 'VERALAQ SİLYON Kapak Modeli' },
  kemer: { src: '/assets/models/kemer/KEMER-IBIZA.png', alt: 'VERALAQ KEMER Kapak Modeli' },
  phaselis: { src: '/assets/models/phaselis/PHASELIS.png', alt: 'VERALAQ PHASELİS Kapak Modeli' },
  yesemek: { src: '/assets/models/yesemek/YESEMEK.png', alt: 'VERALAQ YESEMEK Kapak Modeli' },
  agora: { src: '/assets/models/agora/AGORA.png', alt: 'VERALAQ AGORA Kapak Modeli' },
  duz: { src: '/assets/models/duz/DUZ.png', alt: 'VERALAQ DÜZ Kapak Modeli' },
  tarama: { src: '/assets/models/tarama/TARAMA.png', alt: 'VERALAQ TARAMA Kapak Modeli' },
  adrasan: { src: '/assets/models/adrasan/ADRASAN.png', alt: 'VERALAQ ADRASAN Kapak Modeli' },
  demre: { src: '/assets/models/demre/DEMRE.png', alt: 'VERALAQ DEMRE Kapak Modeli' },
  termessos: { src: '/assets/models/termessos/TERMESSOS.png', alt: 'VERALAQ TERMESSOS Kapak Modeli' },
  'u-kulp': { src: '/assets/models/u-kulp/U-KULP.png', alt: 'VERALAQ U KULP Kapak Modeli' },
};

const tone = (hex: string, amount: number) => {
  const value = hex.replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(value)) return hex;
  const n = parseInt(value, 16);
  const channel = (shift: number) => Math.max(0, Math.min(255, ((n >> shift) & 255) + amount));
  return `#${[channel(16), channel(8), channel(0)].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
};

export const DoorRenderer: React.FC<DoorRendererProps> = ({
  modelSlug,
  colorHex,
  colorName,
  className = '',
  aspectRatio = 'standard',
  isSpraying = false,
  sprayColorHex,
}) => {
  const normalizedModelSlug = modelSlug.trim().toLocaleLowerCase('tr-TR').replace(/ı/g, 'i');
  const photoConfig = PHOTO_MODELS[normalizedModelSlug];
  const [hasImgError, setHasImgError] = useState(false);
  const frameHeight = aspectRatio === 'tall' ? 580 : aspectRatio === 'drawer' ? 280 : 540;
  const modelInset = '2.5%';

  useEffect(() => setHasImgError(false), [normalizedModelSlug, photoConfig?.src]);

  const makePaint = (hex: string) => ({
    light: tone(hex, 22),
    base: hex,
    dark: tone(hex, -30),
  });

  const basePaint = useMemo(() => makePaint(colorHex), [colorHex]);
  const sprayPaint = useMemo(() => makePaint(sprayColorHex ?? colorHex), [sprayColorHex, colorHex]);

  const maskedStyle = (paint: { light: string; base: string; dark: string }) => ({
    background: `linear-gradient(132deg, ${paint.light} 0%, ${paint.base} 38%, ${paint.dark} 78%, ${paint.light} 100%)`,
    WebkitMaskImage: `url("${photoConfig?.src ?? ''}")`,
    maskImage: `url("${photoConfig?.src ?? ''}")`,
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center',
    maskPosition: 'center',
    WebkitMaskSize: 'contain',
    maskSize: 'contain',
    zIndex: 1,
    WebkitMaskMode: 'alpha',
    maskMode: 'alpha',
  } as React.CSSProperties);

  return (
    <div className={`door-render-shell relative flex flex-col items-center justify-center border border-[#B8B9BA] p-2 ${className}`}>
      <div
        className="door-render-scene relative flex w-full items-center justify-center overflow-hidden p-0"
        style={{ maxWidth: '540px', height: `${frameHeight}px` }}
      >
        {photoConfig && !hasImgError ? (
          <div className="relative flex h-full w-full items-center justify-center">
            {/* Base selected paint. Model geometry never changes; only hue does. */}
            <div aria-hidden="true" className="absolute pointer-events-none" style={{ ...maskedStyle(basePaint), inset: modelInset }} />

            {/* During spray, reveal the new paint over the SAME master geometry. */}
            {isSpraying && sprayColorHex && (
              <div
                aria-hidden="true"
                className="paint-color-reveal absolute pointer-events-none"
                style={{ ...maskedStyle(sprayPaint), inset: modelInset, zIndex: 3 }}
              />
            )}

            {/* Neutral luminance preserves grooves, frames and CNC profile detail. */}
            <img
              src={photoConfig.src}
              alt={photoConfig.alt}
              className="absolute object-contain pointer-events-none drop-shadow-[0_26px_32px_rgba(45,34,26,.24)]"
              style={{
                inset: modelInset,
                width: '95%',
                height: '95%',
                zIndex: 8,
                mixBlendMode: 'luminosity',
                filter: 'grayscale(1) contrast(1.48) brightness(1.03)',
                opacity: 0.90,
              }}
              onError={() => setHasImgError(true)}
            />

            {/* Very subtle lacquer highlight, still from the same model master. */}
            <img
              src={photoConfig.src}
              alt=""
              aria-hidden="true"
              className="absolute object-contain pointer-events-none"
              style={{
                inset: modelInset,
                width: '95%',
                height: '95%',
                zIndex: 9,
                mixBlendMode: 'screen',
                filter: 'grayscale(1) contrast(1.22) brightness(1.18)',
                opacity: 0.11,
              }}
            />

            <PaintSprayOverlay active={isSpraying} colorHex={sprayColorHex ?? colorHex} />
          </div>
        ) : (
          <div className="flex h-full w-full items-center justify-center border border-dashed border-[#AEB0B2] bg-[#E7E5E2] p-6 text-center">
            <span className="text-sm font-medium tracking-wide text-[#5B5C5E]">Model görseli yüklenemedi</span>
          </div>
        )}
      </div>

      <div className="mt-3 flex w-full max-w-[480px] items-center gap-2 px-1">
        <span className="h-4 w-4 shrink-0 rounded-full border border-black/20" style={{ backgroundColor: colorHex }} />
        <span className="font-semibold uppercase tracking-wider text-[14px] text-[#1A1A1A]">{colorName}</span>
      </div>
    </div>
  );
};
