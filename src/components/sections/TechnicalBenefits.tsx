import React from 'react';
import { Flame, PackageCheck, Recycle, Wind, Zap } from 'lucide-react';
import { TECHNICAL_BENEFITS, VersionId } from '../../data/brandData';
import { EditorialCard, EditorialReveal } from '../shared/MotionPrimitives';

interface TechnicalBenefitsProps {
  variant: VersionId;
}

const ICON_MAP = {
  Flame,
  Zap,
  Wind,
  PackageCheck,
  Recycle,
};

export const TechnicalBenefits: React.FC<TechnicalBenefitsProps> = ({
  variant,
}) => {
  const isForestBand = variant === 'parrillero';
  const isB2B = variant === 'b2b';

  const sectionBg = isForestBand
    ? 'bg-[#142818] text-[#F7F4ED] border-b border-white/10'
    : 'bg-[#EFECE3] text-[#121212] border-b border-[#DDD6C5]';

  if (isB2B) {
    // Architectural numbered table layout for Corporativo GEI
    return (
      <section id="beneficios" className={`py-20 lg:py-24 ${sectionBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EditorialReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#DDD6C5]">
            <div className="lg:col-span-5">
              <span className="uppercase tracking-widest text-xs font-semibold text-[#5A9E28]">
                Especificaciones de Desempeño
              </span>
              <h2 className="font-display font-extrabold tracking-tight text-3xl sm:text-4xl mt-3">
                Rendimiento térmico validado para hogar y comercio
              </h2>
            </div>
            <div className="lg:col-span-7 flex items-end">
              <p className="text-sm sm:text-base text-[#3D423E] leading-relaxed max-w-2xl">
                Cada lote de briquetas E+Carbón se compacta a alta densidad en Villavicencio sin aditivos químicos, ofreciendo eficiencia energética comprobada y trazabilidad ambiental para supermercados, distribuidores y cocinas profesionales.
              </p>
            </div>
          </EditorialReveal>

          <div className="divide-y divide-[#DDD6C5]">
            {TECHNICAL_BENEFITS.map((item, idx) => {
              const Icon = ICON_MAP[item.iconName];
              return (
                <EditorialReveal
                  key={item.id}
                  delay={idx * 0.05}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center"
                >
                  <div className="md:col-span-1 text-xs font-semibold uppercase tracking-widest text-[#5A9E28]">
                    0{idx + 1}
                  </div>
                  <div className="md:col-span-4 flex items-center gap-3.5">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#142818] text-[#F7F4ED] shrink-0">
                      <Icon className="w-5 h-5 text-[#5A9E28]" />
                    </span>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#121212]">
                      {item.title}
                    </h3>
                  </div>
                  <div className="md:col-span-5">
                    <p className="text-sm text-[#3D423E] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="md:col-span-2 md:text-right">
                    <span className="inline-block px-3 py-1 rounded-full border border-[#142818]/20 bg-[#F7F4ED] text-[11px] font-semibold uppercase tracking-wider text-[#142818]">
                      {item.metric}
                    </span>
                  </div>
                </EditorialReveal>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // Editorial card grid layout for Eco & Parrillero
  return (
    <section id="beneficios" className={`py-20 lg:py-24 ${sectionBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <EditorialReveal className="max-w-3xl mb-14">
          <span className="uppercase tracking-widest text-xs font-semibold text-[#5A9E28]">
            Beneficios Técnicos
          </span>
          <h2 className="font-display font-extrabold tracking-tight text-3xl sm:text-4xl mt-3">
            Ingeniería ecológica diseñada para brasas superiores
          </h2>
          <p
            className={`text-base mt-4 leading-relaxed ${
              isForestBand ? 'text-[#E7E3D8]/80' : 'text-[#3D423E]'
            }`}
          >
            Cinco ventajas técnicas reales que transforman la experiencia frente al asador mientras protegen los bosques del Meta.
          </p>
        </EditorialReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECHNICAL_BENEFITS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            const isLast = idx === TECHNICAL_BENEFITS.length - 1;
            return (
              <EditorialCard
                key={item.id}
                delay={idx * 0.06}
                className={`rounded-2xl border p-7 flex flex-col justify-between transition-colors ${
                  isLast ? 'md:col-span-2 lg:col-span-2' : ''
                } ${
                  isForestBand
                    ? 'bg-[#121212]/45 border-white/15 hover:border-[#5A9E28]/60'
                    : 'bg-[#F7F4ED] border-[#DDD6C5] hover:border-[#5A9E28]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span
                      className={`inline-flex items-center justify-center w-11 h-11 rounded-xl border ${
                        isForestBand
                          ? 'bg-[#142818] border-white/15 text-[#5A9E28]'
                          : 'bg-[#142818] border-[#142818] text-[#F7F4ED]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="uppercase tracking-widest text-[11px] font-semibold text-[#5A9E28]">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl leading-snug">
                    {item.title}
                  </h3>
                  <p
                    className={`text-sm mt-3 leading-relaxed ${
                      isForestBand ? 'text-[#E7E3D8]/75' : 'text-[#3D423E]'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </EditorialCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
