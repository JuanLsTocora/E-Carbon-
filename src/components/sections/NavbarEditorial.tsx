import React, { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import {
  BRAND,
  HERO_CONTENT,
  NAV_LINKS,
  VersionId,
  buildWhatsAppUrl,
} from '../../data/brandData';
import { BrandLogo } from '../shared/BrandLogo';

interface NavbarEditorialProps {
  variant: VersionId;
}

export const NavbarEditorial: React.FC<NavbarEditorialProps> = ({ variant }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const isDarkNav = variant === 'parrillero';
  const navBg = isDarkNav
    ? 'bg-[#121212]/95 border-b border-white/15 text-[#F7F4ED]'
    : variant === 'b2b'
      ? 'bg-[#FCFBF7]/95 border-b border-[#DDD6C5] text-[#121212]'
      : 'bg-[#F7F4ED]/95 border-b border-[#DDD6C5] text-[#121212]';

  const linkClass = isDarkNav
    ? 'text-sm font-medium text-[#E7E3D8]/80 hover:text-[#5A9E28] transition-colors'
    : 'text-sm font-medium text-[#3D423E] hover:text-[#142818] transition-colors';

  const ctaClass = isDarkNav
    ? 'inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#5A9E28] text-white px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold tracking-tight hover:bg-[#4c8820] transition-colors whitespace-nowrap'
    : 'inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#142818] text-[#F7F4ED] px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold tracking-tight hover:bg-[#1e3a23] transition-colors border border-[#142818] whitespace-nowrap';

  return (
    <header className={`sticky top-14 z-40 backdrop-blur-md ${navBg}`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
        <a
          href="#inicio"
          className="flex items-center gap-3 shrink-0 focus:outline-none"
          aria-label={BRAND.name}
        >
          <BrandLogo surface={isDarkNav ? 'dark' : 'light'} size="md" />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={linkClass}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl(HERO_CONTENT.primaryWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className={ctaClass}
          >
            <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="sm:hidden">Cotizar</span>
            <span className="hidden sm:inline">Cotizar por WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors cursor-pointer ${
              isDarkNav
                ? 'border-white/20 text-[#F7F4ED] hover:bg-white/10'
                : 'border-[#DDD6C5] text-[#121212] hover:bg-[#EFECE3]'
            }`}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div
          className={`lg:hidden border-t px-4 py-5 space-y-3 ${
            isDarkNav
              ? 'bg-[#121212] border-white/15'
              : 'bg-[#F7F4ED] border-[#DDD6C5]'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block py-2 text-sm font-medium border-b ${
                isDarkNav
                  ? 'text-[#F7F4ED] border-white/10'
                  : 'text-[#121212] border-[#DDD6C5]'
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 text-xs uppercase tracking-widest text-[#5A9E28] font-semibold">
            {BRAND.endorsement} · {BRAND.location}
          </div>
        </div>
      )}
    </header>
  );
};
