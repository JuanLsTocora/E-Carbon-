import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  BRAND,
  BRAND_HISTORY,
  HERO_CONTENT,
  VersionId,
  buildWhatsAppUrl,
} from '../../data/brandData';
import BlurText from '../reactbits/BlurText/BlurText';
import CountUp from '../reactbits/CountUp/CountUp';

interface HeroAsymmetricProps {
  variant: VersionId;
}

export const HeroAsymmetric: React.FC<HeroAsymmetricProps> = ({ variant }) => {
  const isDark = variant === 'parrillero';
  const isB2B = variant === 'b2b';

  const sectionBg = isDark
    ? 'bg-[#121212] text-[#F7F4ED] border-b border-white/10'
    : isB2B
      ? 'bg-[#FCFBF7] text-[#121212] border-b border-[#DDD6C5]'
      : 'bg-[#F7F4ED] text-[#121212] border-b border-[#DDD6C5]';

  const subtitleColor = isDark ? 'text-[#E7E3D8]/80' : 'text-[#3D423E]';

  const secondaryBtnClass = isDark
    ? 'inline-flex items-center justify-center gap-2 rounded-full border border-white/25 text-[#F7F4ED] px-6 py-3.5 text-sm font-semibold hover:border-[#5A9E28] hover:text-[#5A9E28] transition-colors'
    : 'inline-flex items-center justify-center gap-2 rounded-full border border-[#142818]/30 text-[#142818] px-6 py-3.5 text-sm font-semibold hover:bg-[#EFECE3] transition-colors';

  const mainVisual =
    variant === 'parrillero'
      ? BRAND_HISTORY.editorialImages.darkGrillHero
      : variant === 'b2b'
        ? '/images/exhibidor-supermercado.jpg'
        : '/images/hero-kraft-briquetas.jpg';

  const mainVisualAlt =
    variant === 'parrillero'
      ? 'Brasas de carbón ecológico en parrilla de asado profesional'
      : variant === 'b2b'
        ? 'Exhibidor oficial E+Carbón en punto de venta en Villavicencio'
        : 'Bolsa de papel kraft biodegradable E+Carbón y briquetas de cascarilla de arroz';

  const secondaryInset =
    variant === 'parrillero'
      ? '/images/barril-ahumador.jpg'
      : variant === 'b2b'
        ? BRAND_HISTORY.editorialImages.riceHarvest
        : '/images/briquetas-cascarilla-macro.jpg';

  const secondaryCaption =
    variant === 'parrillero'
      ? 'Rendimiento en barril ahumador y parrilla abierta'
      : variant === 'b2b'
        ? 'Trazabilidad agroindustrial: cascarilla del Meta'
        : 'Briquetas compactadas 100% de cascarilla de arroz';

  return (
    <section id="inicio" className={`relative overflow-hidden ${sectionBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        {/* Asymmetric 60% Text / 40% Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 60% (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="uppercase tracking-widest text-xs font-semibold text-[#5A9E28]">
                {HERO_CONTENT.eyebrow}
              </span>
              {isB2B && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#142818] text-[#F7F4ED] text-[11px] font-semibold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#5A9E28]" />
                  {BRAND.endorsement}
                </span>
              )}
            </div>

            <h1 className="font-display font-extrabold tracking-tight text-[32px] sm:text-5xl lg:text-[56px] leading-[1.08] break-words">
              <BlurText
                text={HERO_CONTENT.title}
                delay={55}
                animateBy="words"
                direction="bottom"
                stepDuration={0.32}
                trigger="load"
                className="font-display font-extrabold tracking-tight"
              />
            </h1>

            <p
              className={`text-sm sm:text-lg leading-relaxed max-w-2xl ${subtitleColor}`}
            >
              {HERO_CONTENT.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2">
              <a
                href={buildWhatsAppUrl(HERO_CONTENT.primaryWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#5A9E28] text-white px-6 sm:px-7 py-3.5 text-sm font-semibold tracking-tight hover:bg-[#4d8922] transition-transform duration-150 active:scale-[0.97] border border-[#5A9E28]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              <a href="#puntos-de-venta" className={secondaryBtnClass}>
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{HERO_CONTENT.secondaryCta}</span>
              </a>
            </div>

            {/* Editorial Key Specs Strip */}
            <div
              className={`grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t ${
                isDark ? 'border-white/15' : 'border-[#DDD6C5]'
              }`}
            >
              <div>
                <div className="text-[11px] uppercase tracking-widest font-semibold text-[#5A9E28]">
                  Materia Prima
                </div>
                <div className="text-sm font-semibold mt-1">
                  <CountUp
                    to={100}
                    from={65}
                    duration={0.9}
                    trigger="load"
                    suffix="% "
                  />
                  Cascarilla de Arroz
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-widest font-semibold text-[#5A9E28]">
                  Conservación
                </div>
                <div className="text-sm font-semibold mt-1">
                  Cero Deforestación
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-widest font-semibold text-[#5A9E28]">
                  Respaldo
                </div>
                <div className="text-sm font-semibold mt-1">
                  {BRAND.endorsement}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right 40% (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div
              className={`group relative rounded-2xl overflow-hidden border p-3 ${
                isDark
                  ? 'bg-[#142818]/40 border-white/15'
                  : isB2B
                    ? 'bg-[#142818] border-[#142818] text-[#F7F4ED]'
                    : 'bg-[#EFECE3] border-[#DDD6C5]'
              }`}
            >
              <div className="relative aspect-[4/4.5] rounded-xl overflow-hidden bg-[#142818]/10">
                <img
                  src={mainVisual}
                  alt={mainVisualAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Clean editorial inset caption bar */}
              <div
                className={`mt-3 rounded-xl border p-3 flex items-center gap-3.5 ${
                  isDark || isB2B
                    ? 'bg-[#121212] border-white/15 text-[#F7F4ED]'
                    : 'bg-[#F7F4ED] border-[#DDD6C5]'
                }`}
              >
                <div className="w-16 h-14 rounded-lg overflow-hidden shrink-0 border border-black/10">
                  <img
                    src={secondaryInset}
                    alt={secondaryCaption}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-widest font-semibold text-[#5A9E28]">
                    {BRAND.slogan}
                  </p>
                  <p className="text-xs font-medium leading-snug mt-0.5 line-clamp-2">
                    {secondaryCaption}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
