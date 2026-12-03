import React from 'react';
import { NavbarEditorial } from '../components/sections/NavbarEditorial';
import { HeroAsymmetric } from '../components/sections/HeroAsymmetric';
import { TechnicalBenefits } from '../components/sections/TechnicalBenefits';
import { PresentationsCatalog } from '../components/sections/PresentationsCatalog';
import { ComparisonTable } from '../components/sections/ComparisonTable';
import { EmberGuideSteps } from '../components/sections/EmberGuideSteps';
import { SalesPointsDirectory } from '../components/sections/SalesPointsDirectory';
import { BrandHistoryGei } from '../components/sections/BrandHistoryGei';
import { FooterEditorial } from '../components/sections/FooterEditorial';

export const EcoEditorialVersion: React.FC = () => {
  return (
    <div className="bg-[#F7F4ED] text-[#121212]">
      <NavbarEditorial variant="eco" />
      <main>
        <HeroAsymmetric variant="eco" />
        <TechnicalBenefits variant="eco" />
        <PresentationsCatalog variant="eco" />
        <ComparisonTable variant="eco" />
        <EmberGuideSteps variant="eco" />
        <SalesPointsDirectory variant="eco" />
        <BrandHistoryGei variant="eco" />
      </main>
      <FooterEditorial variant="eco" />
    </div>
  );
};
