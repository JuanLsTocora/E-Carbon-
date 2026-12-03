import React, { useEffect, useRef } from 'react';
import { Flame, Play } from 'lucide-react';
import { EMBER_GUIDE_STEPS, VersionId } from '../../data/brandData';
import { EditorialCard, EditorialReveal } from '../shared/MotionPrimitives';

interface EmberGuideStepsProps {
  variant: VersionId;
}

export const EmberGuideSteps: React.FC<EmberGuideStepsProps> = ({ variant }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // Autoplay fallback handled by native controls
          });
        } else {
          video.pause();
          // Reset to start when user scrolls back up above the video
          if (entry.boundingClientRect.top > 0) {
            video.currentTime = 0;
          }
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);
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

        {/* Video Demonstration + 3 Steps Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Clean 9:16 Vertical Video Frame */}
          <EditorialReveal className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[340px] rounded-2xl border border-white/15 bg-black/40 p-3">
              <div className="relative w-full aspect-[9/16] rounded-xl overflow-hidden bg-[#0a140c]">
                <video
                  ref={videoRef}
                  src="/videos/carbon-e-plus.mp4"
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-contain block"
                >
                  Tu navegador no soporta la reproducción de video HTML5.
                </video>
              </div>
              <div className="mt-3 px-1 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#F7F4ED]">
                  <Play className="w-3.5 h-3.5 text-[#5A9E28] shrink-0" />
                  <span>Demostración real E+Carbón</span>
                </div>
                <span className="text-[10px] uppercase tracking-widest font-semibold text-[#5A9E28] shrink-0">
                  Villavicencio
                </span>
              </div>
            </div>
          </EditorialReveal>

          {/* Right: 3 Animated Steps */}
          <div className="lg:col-span-7 space-y-5">
            {EMBER_GUIDE_STEPS.map((step, idx) => (
              <EditorialCard
                key={step.number}
                delay={idx * 0.08}
                className={`rounded-2xl border p-6 transition-colors ${cardBg}`}
              >
                <div className="flex items-center justify-between gap-3 mb-3">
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
                <p className="text-sm text-[#E7E3D8]/80 mt-2.5 leading-relaxed">
                  {step.description}
                </p>

                <div className="mt-4 pt-3.5 border-t border-white/10">
                  <p className="text-xs text-[#E7E3D8]/70 leading-relaxed">
                    <strong className="text-[#F7F4ED] font-semibold">
                      Detalle técnico:{' '}
                    </strong>
                    {step.tip}
                  </p>
                </div>
              </EditorialCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
