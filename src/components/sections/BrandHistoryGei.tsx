import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { BRAND, BRAND_HISTORY, VersionId } from '../../data/brandData';
import { EditorialReveal } from '../shared/MotionPrimitives';
import { BrandLogo } from '../shared/BrandLogo';

interface BrandHistoryGeiProps {
  variant: VersionId;
}

export const BrandHistoryGei: React.FC<BrandHistoryGeiProps> = ({ variant }) => {
  const isForest = variant === 'b2b';

  return (
    <section
      id="historia"
      className={`py-20 lg:py-24 border-b ${
        isForest
          ? 'bg-[#142818] text-[#F7F4ED] border-white/10'
          : 'bg-[#EFECE3] text-[#121212] border-[#DDD6C5]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Editorial Storytelling (60%) */}
          <EditorialReveal className="lg:col-span-7 space-y-6">
            <span className="uppercase tracking-widest text-xs font-semibold text-[#5A9E28]">
              {BRAND_HISTORY.eyebrow}
            </span>

            <h2 className="font-display font-extrabold tracking-tight text-3xl sm:text-4xl leading-tight">
              {BRAND_HISTORY.title}
            </h2>

            <p
              className={`text-base sm:text-lg font-medium leading-relaxed ${
                isForest ? 'text-[#F7F4ED]' : 'text-[#142818]'
              }`}
            >
              {BRAND_HISTORY.lead}
            </p>

            <div
              className={`space-y-4 text-sm sm:text-base leading-relaxed ${
                isForest ? 'text-[#E7E3D8]/80' : 'text-[#3D423E]'
              }`}
            >
              {BRAND_HISTORY.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Key Credentials Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {BRAND_HISTORY.highlights.map((item) => (
                <div
                  key={item.label}
                  className={`rounded-xl border p-4 ${
                    isForest
                      ? 'bg-[#102013] border-white/15'
                      : 'bg-[#F7F4ED] border-[#DDD6C5]'
                  }`}
                >
                  <div className="text-[10px] uppercase tracking-widest font-semibold text-[#5A9E28]">
                    {item.label}
                  </div>
                  <div className="text-xs sm:text-sm font-bold mt-1.5 leading-snug">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`pt-4 flex flex-wrap items-center gap-4 border-t ${
                isForest ? 'border-white/15' : 'border-[#DDD6C5]'
              }`}
            >
              <BrandLogo surface={isForest ? 'dark' : 'light'} size="sm" />
              <div className="inline-flex items-center gap-2 text-xs font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#5A9E28]" />
                <span>
                  {BRAND.slogan} · Respaldo corporativo {BRAND.endorsement}
                </span>
              </div>
            </div>
          </EditorialReveal>

          {/* Editorial Photography Stack (40%) */}
          <EditorialReveal delay={0.1} className="lg:col-span-5 space-y-4">
            <div
              className={`group rounded-2xl border overflow-hidden ${
                isForest
                  ? 'border-white/15 bg-[#102013]'
                  : 'border-[#DDD6C5] bg-[#F7F4ED]'
              }`}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={BRAND_HISTORY.editorialImages.riceHarvest}
                  alt="Cultivo y cosecha dorada de arroz base de nuestra cascarilla aprovechada"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] uppercase tracking-widest font-semibold text-[#5A9E28]">
                    Origen Agroindustrial
                  </div>
                  <div className="text-xs font-semibold mt-0.5">
                    Cosecha de arroz del Meta convertida en energía limpia
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`group rounded-2xl border overflow-hidden ${
                isForest
                  ? 'border-white/15 bg-[#102013]'
                  : 'border-[#DDD6C5] bg-[#F7F4ED]'
              }`}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={BRAND_HISTORY.editorialImages.packagingDetail}
                  alt="Diseño oficial de empaque biodegradable E+Carbón"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <div className="text-[10px] uppercase tracking-widest font-semibold text-[#5A9E28]">
                  Empaque Kraft Biodegradable
                </div>
                <div className="text-xs font-semibold mt-0.5">
                  De la cascarilla de arroz a una nueva energía · Villavicencio, Meta
                </div>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
};
