import React from 'react';

interface FeatureIconProps {
  featureId: string;
  className?: string;
  tone?: 'default' | 'gold' | 'silver';
}

const iconMap: Record<string, string> = {
  'darbe-direnci': '/assets/features/darbe.png',
  'kimyasal-dayanim': '/assets/features/kimyasal.png',
  'nem-dayanimi': '/assets/features/nem.png',
  'isi-dayanimi': '/assets/features/isi.png',
  antibakteriyel: '/assets/features/antibakteriyel.png',
  'uv-dayanimi': '/assets/features/uv.png',
};

export const FeatureIcon: React.FC<FeatureIconProps> = ({ featureId, className = '', tone = 'default' }) => {
  const src = iconMap[featureId] || '/assets/features/darbe.png';

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      className={`object-contain ${className}`}
      style={
        tone === 'gold'
          ? { filter: 'invert(62%) sepia(55%) saturate(536%) hue-rotate(355deg) brightness(93%) contrast(90%)' }
          : tone === 'silver'
            ? { filter: 'grayscale(1) brightness(1.75) contrast(.92)' }
            : undefined
      }
    />
  );
};
