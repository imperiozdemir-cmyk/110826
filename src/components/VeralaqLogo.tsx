import React from 'react';

interface VeralaqLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtext?: boolean;
}

const widths = {
  sm: 'w-[145px]',
  md: 'w-[185px] sm:w-[205px]',
  lg: 'w-[205px] sm:w-[235px]',
  xl: 'w-[250px] sm:w-[285px]',
};

export const VeralaqLogo: React.FC<VeralaqLogoProps> = ({
  className = '',
  size = 'md',
}) => {
  return (
    <img
      src="/assets/brand/veralaq-logo-original.jpg"
      alt="VERALAQ Premium Lake"
      className={`${widths[size]} ${className} h-auto max-w-full object-contain`}
    />
  );
};
