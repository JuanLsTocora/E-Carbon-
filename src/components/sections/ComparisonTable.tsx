import React from 'react';
import { Check, X } from 'lucide-react';
import { BRAND_HISTORY, COMPARISON_DATA, VersionId } from '../../data/brandData';
import { EditorialReveal } from '../shared/MotionPrimitives';

interface ComparisonTableProps {
  variant: VersionId;
}

export const ComparisonTable: React.FC<ComparisonTableProps> = ({ variant }) => {
  const isDark = variant === 'parrillero';

  const sectionBg = isDark
    ? 'bg-[#121212] text-[#F7F4ED] border-b border-white/10'
    : 'bg-[#F7F4ED] text-[#121212] border-b border-[#DDD6C5]';

  return (
    <section className={`py-20 lg:py-24 ${sectionBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <EditorialReveal className="max-w-3xl mb-14">
          <span className="uppercase tracking-widest text-xs font-semibold text-[#5A9E28]">
            {COMPARISON_DATA.eyebrow}
          </span>
          <h2 className="font-display font-extrabold tracking-tight text-3xl sm:text-4xl mt-3">
            {COMPARISON_DATA.title}
          </h2>
          <p
            className={`text-base mt-4 leading-relaxed ${
              isDark ? 'text-[#E7E3D8]/80' : 'text-[#3D423E]'
            }`}
          >
            {COMPARISON_DATA.subtitle}
          </p>
        </EditorialReveal>

        {/* Visual Split Header Cards */}
        <EditorialReveal className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Traditional Wood Charcoal */}
          <div
            className={`group rounded-2xl border overflow-hidden flex flex-col sm:flex-row items-stretch ${
              isDark
                ? 'bg-[#1a1a1a] border-white/15'
                : 'bg-[#EFECE3] border-[#DDD6C5]'
            }`}
          >
            <div className="sm:w-44 h-44 sm:h-auto shrink-0 overflow-hidden">
              <img
                src={BRAND_HISTORY.editorialImages.traditionalCharcoal}
                alt="Carbón vegetal tradicional de leña generando humo"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6 flex flex-col justify-center">
              <span className="uppercase tracking-widest text-[11px] font-semibold opacity-60">
                Opción Convencional
              </span>
              <h3 className="font-display font-bold text-xl mt-1">
                Carbón Tradicional (Leña)
              </h3>
              <p
                className={`text-xs mt-2 leading-relaxed ${
                  isDark ? 'text-[#E7E3D8]/70' : 'text-[#3D423E]'
                }`}
              >
                Trozos irregulares provenientes de tala de madera, con mayor emisión de humo, chispas y ceniza volátil.
              </p>
            </div>
          </div>

          {/* E+Carbón Rice Husk Briquettes */}
          <div className="group rounded-2xl border border-[#5A9E28] bg-[#142818] text-[#F7F4ED] overflow-hidden flex flex-col sm:flex-row items-stretch">
            <div className="sm:w-44 h-44 sm:h-auto shrink-0 overflow-hidden">
              <img
                src="/images/briquetas-cascarilla-macro.jpg"
                alt="Briquetas E+Carbón de cascarilla de arroz"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6 flex flex-col justify-center">
              <span className="uppercase tracking-widest text-[11px] font-semibold text-[#5A9E28]">
                Alternativa E+Carbón
              </span>
              <h3 className="font-display font-bold text-xl mt-1">
                E+Carbón (Cascarilla de Arroz)
              </h3>
              <p className="text-xs text-[#E7E3D8]/80 mt-2 leading-relaxed">
                Briquetas uniformes compactadas con cascarilla de arroz del Meta. Combustión limpia, prolongada y cero tala.
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* Clean Editorial Comparison Matrix */}
        <EditorialReveal
          delay={0.1}
          className={`rounded-2xl border overflow-hidden ${
            isDark
              ? 'bg-[#181818] border-white/15'
              : 'bg-white border-[#DDD6C5]'
          }`}
        >
          <div
            className={`hidden md:grid md:grid-cols-12 px-6 py-4 text-xs uppercase tracking-widest font-semibold border-b ${
              isDark
                ? 'bg-[#142818]/40 border-white/15 text-[#E7E3D8]/80'
                : 'bg-[#EFECE3] border-[#DDD6C5] text-[#142818]'
            }`}
          >
            <div className="md:col-span-3">Variable Evaluada</div>
            <div className="md:col-span-4">Carbón Tradicional (Leña)</div>
            <div className="md:col-span-5 text-[#5A9E28]">
              E+Carbón (Cascarilla de Arroz)
            </div>
          </div>

          <div
            className={`divide-y ${
              isDark ? 'divide-white/10' : 'divide-[#DDD6C5]'
            }`}
          >
            {COMPARISON_DATA.rows.map((row) => (
              <div
                key={row.criterion}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-6 items-start"
              >
                <div className="md:col-span-3 font-display font-bold text-base">
                  {row.criterion}
                </div>

                <div className="md:col-span-4 flex items-start gap-2.5">
                  <span
                    className={`mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full shrink-0 border ${
                      isDark
                        ? 'border-white/20 text-[#E7E3D8]/60'
                        : 'border-[#DDD6C5] text-[#3D423E]'
                    }`}
                  >
                    <X className="w-3 h-3" />
                  </span>
                  <p
                    className={`text-sm leading-relaxed ${
                      isDark ? 'text-[#E7E3D8]/70' : 'text-[#3D423E]'
                    }`}
                  >
                    {row.traditional}
                  </p>
                </div>

                <div className="md:col-span-5 flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full shrink-0 bg-[#5A9E28] text-white">
                    <Check className="w-3 h-3" />
                  </span>
                  <p className="text-sm font-medium leading-relaxed">
                    {row.ecarbon}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};
