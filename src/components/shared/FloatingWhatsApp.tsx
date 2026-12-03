import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { BRAND, VersionId, buildWhatsAppUrl } from '../../data/brandData';

interface FloatingWhatsAppProps {
  version: VersionId;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ version }) => {
  const contextualMessage =
    version === 'parrillero'
      ? 'Hola E+Carbón, me gustaría cotizar briquetas para asado o barril ahumador.'
      : version === 'b2b'
        ? 'Hola E+Carbón, me gustaría solicitar información comercial y distribución B2B.'
        : 'Hola E+Carbón, me gustaría cotizar un pedido a domicilio en Villavicencio.';

  return (
    <motion.a
      href={buildWhatsAppUrl(contextualMessage)}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Cotizar por WhatsApp E+Carbón"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2.5 sm:gap-3 rounded-full bg-[#142818] text-[#F7F4ED] pl-2.5 pr-3.5 sm:pl-3.5 sm:pr-4 py-2 sm:py-2.5 border border-[#5A9E28]/50 shadow-md hover:bg-[#19331E] transition-colors max-w-[calc(100vw-2rem)]"
    >
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#5A9E28] text-white shrink-0">
        <MessageCircle className="w-4 h-4" />
      </span>
      <span className="flex flex-col text-left leading-tight">
        <span className="hidden sm:inline text-[11px] uppercase tracking-widest text-[#F7F4ED]/70 font-semibold">
          WhatsApp Directo
        </span>
        <span className="text-xs font-semibold tracking-tight whitespace-nowrap">
          <span className="sm:hidden">Cotizar WhatsApp</span>
          <span className="hidden sm:inline">{BRAND.whatsappPrimaryDisplay}</span>
        </span>
      </span>
    </motion.a>
  );
};
