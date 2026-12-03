import React from 'react';
import { Monitor, Smartphone, Layers } from 'lucide-react';
import { VersionId } from '../../data/brandData';

interface AgencySwitcherBarProps {
  activeVersion: VersionId;
  onSelectVersion: (version: VersionId) => void;
  viewportMode: 'desktop' | 'mobile';
  onSelectViewport: (mode: 'desktop' | 'mobile') => void;
}

const VERSION_TABS: {
  id: VersionId;
  code: string;
  shortLabel: string;
  label: string;
  audience: string;
}[] = [
  {
    id: 'eco',
    code: '01',
    shortLabel: 'Eco',
    label: 'Eco-Editorial',
    audience: 'Hogares & Retail',
  },
  {
    id: 'parrillero',
    code: '02',
    shortLabel: 'Parrillero',
    label: 'Maestro Parrillero',
    audience: 'Fuego & Barril',
  },
  {
    id: 'b2b',
    code: '03',
    shortLabel: 'B2B GEI',
    label: 'Corporativo GEI',
    audience: 'B2B & Aliados',
  },
];

export const AgencySwitcherBar: React.FC<AgencySwitcherBarProps> = ({
  activeVersion,
  onSelectVersion,
  viewportMode,
  onSelectViewport,
}) => {
  return (
    <div className="sticky top-0 z-50 w-full bg-[#121212] text-[#F7F4ED] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-3 min-w-0">
        {/* Presentation Tag */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <span className="inline-flex items-center justify-center w-6 h-6 rounded border border-white/15 bg-[#142818] text-[#5A9E28]">
            <Layers className="w-3.5 h-3.5" />
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-widest text-[#F7F4ED]/80">
            E+Carbón · 3 Versiones Definitivas
          </span>
        </div>

        {/* Version Switcher Pills */}
        <nav
          aria-label="Selector de versiones de diseño"
          className="flex-1 md:flex-initial min-w-0 flex items-center justify-center sm:justify-start gap-1.5 overflow-x-auto py-1"
        >
          {VERSION_TABS.map((tab) => {
            const isActive = activeVersion === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectVersion(tab.id)}
                className={`group flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-medium transition-colors duration-200 border whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#F7F4ED] text-[#121212] border-[#F7F4ED]'
                    : 'bg-transparent text-[#F7F4ED]/70 border-white/15 hover:text-[#F7F4ED] hover:border-white/30'
                }`}
              >
                <span
                  className={`font-semibold tracking-wider ${
                    isActive ? 'text-[#5A9E28]' : 'text-[#5A9E28]/80'
                  }`}
                >
                  {tab.code}
                </span>
                <span className="sm:hidden font-semibold tracking-tight">
                  {tab.shortLabel}
                </span>
                <span className="hidden sm:inline font-semibold tracking-tight">
                  {tab.label}
                </span>
                <span
                  className={`hidden lg:inline text-[11px] ${
                    isActive ? 'text-[#121212]/60' : 'text-[#F7F4ED]/45'
                  }`}
                >
                  · {tab.audience}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Viewport Simulator Controls */}
        <div className="hidden sm:flex items-center gap-1 shrink-0 border border-white/15 rounded-full p-0.5 bg-white/5">
          <button
            type="button"
            onClick={() => onSelectViewport('desktop')}
            aria-label="Vista escritorio"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
              viewportMode === 'desktop'
                ? 'bg-[#5A9E28] text-white'
                : 'text-[#F7F4ED]/70 hover:text-white'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectViewport('mobile')}
            aria-label="Vista móvil"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
              viewportMode === 'mobile'
                ? 'bg-[#5A9E28] text-white'
                : 'text-[#F7F4ED]/70 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Móvil</span>
          </button>
        </div>
      </div>
    </div>
  );
};
