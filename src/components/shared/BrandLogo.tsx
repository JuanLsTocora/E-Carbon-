import React from 'react';
import { BRAND } from '../../data/brandData';

interface BrandLogoProps {
  surface?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  surface = 'light',
  size = 'md',
}) => {
  const heightClasses = {
    sm: 'h-10 sm:h-11',
    md: 'h-11 sm:h-14',
    lg: 'h-14 sm:h-16',
  };

  if (surface === 'dark') {
    return (
      <div className="inline-flex items-center rounded-xl bg-white px-2.5 sm:px-3 py-1 border border-[#DFD9C9]/30 transition-transform duration-300 hover:opacity-95">
        <img
          src={BRAND.logoOfficial}
          alt={`${BRAND.name} — ${BRAND.slogan} (${BRAND.endorsement})`}
          className={`${heightClasses[size]} w-auto object-contain select-none`}
        />
      </div>
    );
  }

  return (
    <div className="inline-flex items-center">
      <img
        src={BRAND.logoOfficial}
        alt={`${BRAND.name} — ${BRAND.slogan} (${BRAND.endorsement})`}
        className={`${heightClasses[size]} w-auto object-contain mix-blend-multiply select-none`}
      />
    </div>
  );
};
