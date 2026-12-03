import React from 'react';
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import {
  PRESENTATIONS_CATALOG,
  VersionId,
  buildWhatsAppUrl,
} from '../../data/brandData';
import { EditorialCard, EditorialReveal } from '../shared/MotionPrimitives';
import { KraftBagSilhouette } from '../shared/KraftBagSilhouette';

interface PresentationsCatalogProps {
  variant: VersionId;
}

export const PresentationsCatalog: React.FC<PresentationsCatalogProps> = ({
  variant,
}) => {
  const isB2B = variant === 'b2b';

  return (
    <section
      id="presentaciones"
      className="py-20 lg:py-24 bg-[#F7F4ED] text-[#121212] border-b border-[#DDD6C5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="uppercase tracking-widest text-xs font-semibold text-[#5A9E28]">
              Presentaciones Disponibles • Cotización Directa
            </span>
            <h2 className="font-display font-extrabold tracking-tight text-3xl sm:text-4xl mt-3">
              Elige tu próxima buena brasa
            </h2>
          </div>
          <p className="text-sm text-[#3D423E] max-w-md leading-relaxed">
            Tres tamaños de empaque kraft 100% biodegradable y suministro mayorista en Villavicencio y el Meta. Cotiza tu presentación directamente por WhatsApp.
          </p>
        </EditorialReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRESENTATIONS_CATALOG.map((item, idx) => {
            const isWholesaleDark = item.bagSize === 'wholesale' && isB2B;
            const isPopularBag = item.featured;

            return (
              <EditorialCard
                key={item.id}
                delay={idx * 0.06}
                className={`group rounded-2xl border flex flex-col justify-between p-6 transition-colors ${
                  isWholesaleDark
                    ? 'bg-[#142818] text-[#F7F4ED] border-[#142818]'
                    : isPopularBag
                      ? 'bg-[#EFECE3] text-[#121212] border-[#5A9E28]/60 hover:border-[#5A9E28]'
                      : 'bg-[#EFECE3] text-[#121212] border-[#DDD6C5] hover:border-[#5A9E28]'
                }`}
              >
                <div>
                  {/* Prominent Large Weight Badge */}
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`inline-flex items-baseline gap-1 px-4 py-2 rounded-xl border ${
                        isWholesaleDark
                          ? 'bg-[#F7F4ED] text-[#142818] border-[#F7F4ED]'
                          : isPopularBag
                            ? 'bg-[#142818] text-[#F7F4ED] border-[#142818]'
                            : 'bg-[#F7F4ED] text-[#142818] border-[#DDD6C5]'
                      }`}
                    >
                      <span className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight leading-none">
                        {item.bagSize === 'wholesale' ? 'Mayorista' : item.weightLabel}
                      </span>
                    </div>

                    <span className="uppercase tracking-widest text-[10px] font-semibold text-[#5A9E28] pt-1">
                      {item.bagSize === 'sm' && 'Pequeña'}
                      {item.bagSize === 'md' && 'Mediana'}
                      {item.bagSize === 'lg' && 'Grande'}
                      {item.bagSize === 'wholesale' && 'Volumen B2B'}
                    </span>
                  </div>

                  {/* Proportional Kraft Bag Silhouette */}
                  <div
                    className={`my-6 py-4 rounded-xl border flex items-end justify-center ${
                      isWholesaleDark
                        ? 'bg-[#102013] border-white/15'
                        : 'bg-[#F7F4ED] border-[#DDD6C5]'
                    }`}
                  >
                    <KraftBagSilhouette
                      size={item.bagSize}
                      label={item.weightLabel}
                      inverted={isWholesaleDark}
                    />
                  </div>

                  {/* Title & Ideal Usage Plan */}
                  <div>
                    <div className="text-[11px] uppercase tracking-widest font-semibold text-[#5A9E28]">
                      {item.subtitle}
                    </div>
                    <h3 className="font-display font-bold text-lg mt-1 leading-snug">
                      {item.planTitle}
                    </h3>
                    <p
                      className={`text-xs mt-2 leading-relaxed ${
                        isWholesaleDark ? 'text-[#E7E3D8]/80' : 'text-[#3D423E]'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  {/* Ideal Uses Checklist */}
                  <div
                    className={`mt-5 pt-4 border-t ${
                      isWholesaleDark ? 'border-white/15' : 'border-[#DDD6C5]'
                    }`}
                  >
                    <div className="text-[11px] uppercase tracking-widest font-semibold text-[#5A9E28] mb-2.5">
                      Plan ideal de uso
                    </div>
                    <ul className="space-y-1.5">
                      {item.idealUses.map((use) => (
                        <li
                          key={use}
                          className="flex items-center gap-2 text-xs font-medium"
                        >
                          <Check className="w-3.5 h-3.5 text-[#5A9E28] shrink-0" />
                          <span>{use}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Direct WhatsApp Quote CTA (No Fixed Prices) */}
                <div className="pt-6 mt-2">
                  <a
                    href={buildWhatsAppUrl(item.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-semibold tracking-tight transition-transform duration-150 active:scale-[0.97] ${
                      isWholesaleDark
                        ? 'bg-[#5A9E28] text-white hover:bg-[#4e8a22]'
                        : 'bg-[#142818] text-[#F7F4ED] hover:bg-[#1e3b24]'
                    }`}
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Cotizar por WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </EditorialCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
