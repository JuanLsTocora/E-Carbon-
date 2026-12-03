import React from 'react';
import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND, NAV_LINKS, VersionId, buildWhatsAppUrl } from '../../data/brandData';
import { BrandLogo } from '../shared/BrandLogo';

interface FooterEditorialProps {
  variant: VersionId;
}

export const FooterEditorial: React.FC<FooterEditorialProps> = ({ variant }) => {
  const footerBg =
    variant === 'parrillero'
      ? 'bg-[#121212] text-[#F7F4ED] border-t border-white/15'
      : 'bg-[#142818] text-[#F7F4ED]';

  return (
    <footer className={`${footerBg} pt-16 pb-10`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <BrandLogo surface="dark" size="md" />
            <div>
              <p className="font-display font-bold text-xl tracking-tight text-[#F7F4ED]">
                {BRAND.closingMotto}
              </p>
              <p className="text-sm text-[#E7E3D8]/75 mt-2 leading-relaxed max-w-sm">
                {BRAND.name} ({BRAND.slogan}) — Briquetas de carbón ecológico 100% de cascarilla de arroz aprovechada.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#5A9E28]/50 bg-black/20 text-xs font-semibold tracking-wide text-[#F7F4ED]">
              <span className="w-2 h-2 rounded-full bg-[#5A9E28]" />
              <span>{BRAND.endorsement}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="uppercase tracking-widest text-xs font-semibold text-[#5A9E28] mb-4">
              Navegación
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#E7E3D8]/80 hover:text-[#F7F4ED] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct WhatsApp & Instagram Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="uppercase tracking-widest text-xs font-semibold text-[#5A9E28]">
              Contacto y Pedidos Directos
            </h3>

            <div className="space-y-3 text-sm">
              <a
                href={buildWhatsAppUrl(
                  'Hola E+Carbón, me gustaría hacer una consulta o cotización por WhatsApp.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#F7F4ED] hover:text-[#5A9E28] transition-colors font-medium"
              >
                <MessageCircle className="w-4 h-4 text-[#5A9E28] shrink-0" />
                <span>WhatsApp: {BRAND.whatsappPrimaryDisplay}</span>
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Hola E+Carbón, me comunico con la línea de atención comercial.',
                  BRAND.whatsappSecondaryNumber
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#E7E3D8]/85 hover:text-[#5A9E28] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#5A9E28] shrink-0" />
                <span>Línea Directa: {BRAND.whatsappSecondaryDisplay}</span>
              </a>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#E7E3D8]/85 hover:text-[#5A9E28] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#5A9E28] shrink-0" />
                <span>Instagram: {BRAND.handle}</span>
              </a>

              <div className="flex items-center gap-3 text-[#E7E3D8]/75">
                <MapPin className="w-4 h-4 text-[#5A9E28] shrink-0" />
                <span>{BRAND.locationFooter}, Colombia</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E7E3D8]/60">
          <div>
            © {new Date().getFullYear()} {BRAND.name} — {BRAND.slogan}. {BRAND.endorsement}.
          </div>
          <div>{BRAND.locationFooter} · Empaque 100% Biodegradable</div>
        </div>
      </div>
    </footer>
  );
};
