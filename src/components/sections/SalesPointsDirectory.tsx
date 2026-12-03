import React from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  MapPin,
  MessageCircle,
  Store,
} from 'lucide-react';
import {
  BRAND_HISTORY,
  SALES_POINTS,
  VersionId,
  buildWhatsAppUrl,
} from '../../data/brandData';
import { EditorialCard, EditorialReveal } from '../shared/MotionPrimitives';

interface SalesPointsDirectoryProps {
  variant: VersionId;
}

export const SalesPointsDirectory: React.FC<SalesPointsDirectoryProps> = ({
  variant,
}) => {
  const isB2B = variant === 'b2b';

  return (
    <section
      id="puntos-de-venta"
      className="py-20 lg:py-24 bg-[#F7F4ED] text-[#121212] border-b border-[#DDD6C5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="uppercase tracking-widest text-xs font-semibold text-[#5A9E28]">
              Directorio Oficial • Villavicencio, Meta
            </span>
            <h2 className="font-display font-extrabold tracking-tight text-3xl sm:text-4xl mt-3">
              Puntos de venta autorizados en Villavicencio
            </h2>
          </div>
          <p className="text-sm text-[#3D423E] max-w-md leading-relaxed">
            Encuentra nuestras bolsas kraft biodegradables en establecimientos aliados de Villavicencio o solicita envío directo a domicilio por WhatsApp.
          </p>
        </EditorialReveal>

        {/* 6 Sales Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SALES_POINTS.map((point, idx) => (
            <EditorialCard
              key={point.id}
              delay={idx * 0.05}
              className="group rounded-2xl border border-[#DDD6C5] bg-[#EFECE3] overflow-hidden flex flex-col justify-between hover:border-[#5A9E28] transition-colors"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden border-b border-[#DDD6C5] bg-[#142818]/10">
                  <img
                    src={point.image}
                    alt={point.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="uppercase tracking-widest text-[11px] font-semibold text-[#5A9E28]">
                      {point.zone}
                    </span>
                    <span className="text-[11px] font-medium text-[#3D423E]">
                      {point.city}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl leading-snug text-[#121212]">
                    {point.name}
                  </h3>

                  <div className="mt-4 space-y-2 text-xs text-[#3D423E]">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#142818] shrink-0 mt-0.5" />
                      <span>{point.address}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Store className="w-4 h-4 text-[#5A9E28] shrink-0 mt-0.5" />
                      <span>{point.schedule}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center gap-3">
                <a
                  href={point.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#142818]/30 bg-[#F7F4ED] text-[#142818] px-4 py-2.5 text-xs font-semibold hover:bg-[#142818] hover:text-[#F7F4ED] transition-colors"
                >
                  <span>Abrir en mapa</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hola E+Carbón, quisiera confirmar disponibilidad en ${point.name} (${point.city}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#142818] text-[#F7F4ED] hover:bg-[#5A9E28] transition-colors shrink-0"
                  aria-label={`Consultar disponibilidad en ${point.name}`}
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </EditorialCard>
          ))}
        </div>

        {/* New Commercial Allies Callout Block */}
        <EditorialReveal
          delay={0.12}
          className={`mt-12 rounded-2xl border overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch ${
            isB2B
              ? 'bg-[#142818] text-[#F7F4ED] border-[#142818]'
              : 'bg-[#121212] text-[#F7F4ED] border-[#121212]'
          }`}
        >
          <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
            <span className="uppercase tracking-widest text-xs font-semibold text-[#5A9E28]">
              Expansión Comercial • Meta y Llanos Orientales
            </span>
            <h3 className="font-display font-extrabold tracking-tight text-2xl sm:text-3xl mt-3">
              Conviértete en un nuevo aliado comercial E+Carbón
            </h3>
            <p className="text-sm sm:text-base text-[#E7E3D8]/80 mt-4 leading-relaxed max-w-xl">
              Lleva a tu supermercado, carnicería, fruver o restaurante una marca ecológica respaldada por GEI con alta rotación, exhibidor de marca en punto de venta y abastecimiento directo en Villavicencio.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl(
                  'Hola Gerencia Comercial E+Carbón, tengo un punto de venta y deseo convertirme en aliado comercial.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#5A9E28] text-white px-6 py-3.5 text-sm font-semibold hover:bg-[#4e8a22] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Postular punto de venta por WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[280px] overflow-hidden border-t lg:border-t-0 lg:border-l border-white/15 group">
            <img
              src={BRAND_HISTORY.editorialImages.promoterExhibitor}
              alt="Exhibidor y asesoría comercial E+Carbón en punto de venta"
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};
