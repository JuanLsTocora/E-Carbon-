import React from 'react';
import { NavbarEditorial } from '../components/sections/NavbarEditorial';
import { HeroAsymmetric } from '../components/sections/HeroAsymmetric';
import { ComparisonTable } from '../components/sections/ComparisonTable';
import { TechnicalBenefits } from '../components/sections/TechnicalBenefits';
import { EmberGuideSteps } from '../components/sections/EmberGuideSteps';
import { PresentationsCatalog } from '../components/sections/PresentationsCatalog';
import { SalesPointsDirectory } from '../components/sections/SalesPointsDirectory';
import { BrandHistoryGei } from '../components/sections/BrandHistoryGei';
import { FooterEditorial } from '../components/sections/FooterEditorial';

export const ParrilleroEditorialVersion: React.FC = () => {
  return (
    <div className="bg-[#121212] text-[#F7F4ED]">
      <NavbarEditorial variant="parrillero" />
      <main>
        <HeroAsymmetric variant="parrillero" />
        <ComparisonTable variant="parrillero" />
        <TechnicalBenefits variant="parrillero" />
        <EmberGuideSteps variant="parrillero" />
        <PresentationsCatalog variant="parrillero" />
        <SalesPointsDirectory variant="parrillero" />
        <BrandHistoryGei variant="parrillero" />
      </main>
      <FooterEditorial variant="parrillero" />
    </div>
  );
};
