import React from 'react';
import { ShieldAlert, Flame } from 'lucide-react';
import { EMBER_GUIDE_STEPS, VersionId } from '../../data/brandData';
import { EditorialCard, EditorialReveal } from '../shared/MotionPrimitives';

interface EmberGuideStepsProps {
  variant: VersionId;
}

export const EmberGuideSteps: React.FC<EmberGuideStepsProps> = ({ variant }) => {
  const isDarkContrast = variant === 'eco' || variant === 'b2b';

  const sectionBg = isDarkContrast
    ? 'bg-[#142818] text-[#F7F4ED] border-b border-white/10'
    : 'bg-[#121212] text-[#F7F4ED] border-b border-white/10';

  const cardBg = isDarkContrast
    ? 'bg-[#102013] border-white/15 hover:border-[#5A9E28]'
    : 'bg-[#191919] border-white/15 hover:border-[#5A9E28]';

  return (
    <section id="como-encender" className={`py-20 lg:py-24 ${sectionBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="uppercase tracking-widest text-xs font-semibold text-[#5A9E28]">
              Guía del Maestro Parrillero • Método Técnico
            </span>
            <h2 className="font-display font-extrabold tracking-tight text-3xl sm:text-4xl mt-3">
              ¿Cómo lograr la mejor brasa?
            </h2>
          </div>
          <p className="text-sm text-[#E7E3D8]/75 max-w-md leading-relaxed">
            A diferencia del carbón común de madera, las briquetas densificadas de cascarilla de arroz funcionan mejor cuando se controla su flujo de aire en tres pasos simples.
          </p>
        </EditorialReveal>

        {/* 3 Animated Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {EMBER_GUIDE_STEPS.map((step, idx) => (
            <EditorialCard
              key={step.number}
              delay={idx * 0.08}
              className={`group rounded-2xl border overflow-hidden flex flex-col justify-between transition-colors ${cardBg}`}
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden border-b border-white/10 bg-black/30">
                  <img
                    src={step.image}
                    alt={step.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-display font-extrabold text-2xl text-[#5A9E28] tracking-tight">
                      {step.number}.
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest font-semibold text-[#E7E3D8]/60">
                      <Flame className="w-3.5 h-3.5 text-[#5A9E28]" />
                      Paso {idx + 1} de 3
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#E7E3D8]/80 mt-3 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-white/10">
                <p className="text-xs text-[#E7E3D8]/70 leading-relaxed">
                  <strong className="text-[#F7F4ED] font-semibold">Detalle técnico: </strong>
                  {step.tip}
                </p>
              </div>
            </EditorialCard>
          ))}
        </div>

        {/* Highlighted Ash Coat Note */}
        <EditorialReveal
          delay={0.15}
          className="mt-8 rounded-2xl border border-[#5A9E28]/50 bg-[#121212]/45 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="flex items-start gap-4 max-w-3xl">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#5A9E28]/20 border border-[#5A9E28]/40 text-[#5A9E28] shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </span>
            <div>
              <div className="text-xs uppercase tracking-widest font-semibold text-[#5A9E28]">
                Nota clave de rendimiento
              </div>
              <h4 className="font-display font-bold text-lg text-[#F7F4ED] mt-1">
                No sacudas la capa de ceniza gris
              </h4>
              <p className="text-sm text-[#E7E3D8]/80 mt-1.5 leading-relaxed">
                Por la naturaleza mineral de la cascarilla de arroz, cada briqueta forma un abrigo firme que mantiene la forma del trozo. Esta capa actúa como escudo térmico frente al viento, concentrando el calor hacia tus alimentos y alargando la vida de la brasa.
              </p>
            </div>
          </div>
          <div className="shrink-0 w-full md:w-52 rounded-xl overflow-hidden border border-white/15 bg-black/30">
            <img
              src="/images/empaque-usos-lateral.jpg"
              alt="Usos ideales en el empaque E+Carbón"
              className="w-full h-36 object-cover object-top"
            />
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};
