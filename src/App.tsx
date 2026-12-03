import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { VersionId } from './data/brandData';
import { AgencySwitcherBar } from './components/shared/AgencySwitcherBar';
import { FloatingWhatsApp } from './components/shared/FloatingWhatsApp';
import { EcoEditorialVersion } from './versions/EcoEditorialVersion';
import { ParrilleroEditorialVersion } from './versions/ParrilleroEditorialVersion';
import { CorporativoGeiVersion } from './versions/CorporativoGeiVersion';

function getInitialVersionFromHash(): VersionId {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'parrillero' || hash === 'maestro-parrillero') return 'parrillero';
  if (hash === 'b2b' || hash === 'corporativo') return 'b2b';
  return 'eco';
}

export const App: React.FC = () => {
  const [activeVersion, setActiveVersion] = useState<VersionId>(getInitialVersionFromHash);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    const hashMap: Record<VersionId, string> = {
      eco: '#eco',
      parrillero: '#parrillero',
      b2b: '#corporativo',
    };
    if (window.location.hash !== hashMap[activeVersion]) {
      window.history.replaceState(null, '', hashMap[activeVersion]);
    }
  }, [activeVersion]);

  const handleSelectVersion = (version: VersionId) => {
    setActiveVersion(version);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#121212]">
      <AgencySwitcherBar
        activeVersion={activeVersion}
        onSelectVersion={handleSelectVersion}
        viewportMode={viewportMode}
        onSelectViewport={setViewportMode}
      />

      {/* Responsive Frame Container */}
      <div
        className={`mx-auto transition-all duration-300 ${
          viewportMode === 'mobile'
            ? 'max-w-[390px] my-6 rounded-[36px] overflow-hidden border-4 border-[#2b2b2b]'
            : 'w-full'
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeVersion}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {activeVersion === 'eco' && <EcoEditorialVersion />}
            {activeVersion === 'parrillero' && <ParrilleroEditorialVersion />}
            {activeVersion === 'b2b' && <CorporativoGeiVersion />}
          </motion.div>
        </AnimatePresence>
      </div>

      <FloatingWhatsApp version={activeVersion} />
    </div>
  );
};

export default App;
