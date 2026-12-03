import React from 'react';
import { FloatingWhatsApp } from './components/shared/FloatingWhatsApp';
import { CorporativoGeiVersion } from './versions/CorporativoGeiVersion';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FCFBF7]">
      <CorporativoGeiVersion />
      <FloatingWhatsApp version="b2b" />
    </div>
  );
};

export default App;
