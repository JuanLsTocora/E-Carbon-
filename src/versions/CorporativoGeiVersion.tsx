import React from 'react';
import { NavbarEditorial } from '../components/sections/NavbarEditorial';
import { HeroAsymmetric } from '../components/sections/HeroAsymmetric';
import { BrandHistoryGei } from '../components/sections/BrandHistoryGei';
import { TechnicalBenefits } from '../components/sections/TechnicalBenefits';
import { SalesPointsDirectory } from '../components/sections/SalesPointsDirectory';
import { PresentationsCatalog } from '../components/sections/PresentationsCatalog';
import { ComparisonTable } from '../components/sections/ComparisonTable';
import { EmberGuideSteps } from '../components/sections/EmberGuideSteps';
import { FooterEditorial } from '../components/sections/FooterEditorial';

export const CorporativoGeiVersion: React.FC = () => {
  return (
    <div className="bg-[#FCFBF7] text-[#121212]">
      <NavbarEditorial variant="b2b" />
      <main>
        <HeroAsymmetric variant="b2b" />
        <BrandHistoryGei variant="b2b" />
        <TechnicalBenefits variant="b2b" />
        <SalesPointsDirectory variant="b2b" />
        <PresentationsCatalog variant="b2b" />
        <ComparisonTable variant="b2b" />
        <EmberGuideSteps variant="b2b" />
      </main>
      <FooterEditorial variant="b2b" />
    </div>
  );
};
