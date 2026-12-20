import React, { useState } from 'react';
import { ActiveView } from '../types/index.ts';
import { Bot, ArrowRight, ExternalLink, Menu, X, ChevronDown } from 'lucide-react';
import { BRAND_INFO, SERVICES } from '../data/content.ts';

interface NavbarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
}

const SERVICE_PATHS: Record<string, string> = {
  'pilar-1': './pages/estrategia-de-negocio.html',
  'pilar-2': './pages/marca-personal.html',
  'pilar-3': './pages/sistema-de-contenidos.html',
  'pilar-4': './pages/dia-de-negocios-digitales.html',
  'pilar-5': './pages/ecosistema-digital.html'
};

export const Navbar: React.FC<NavbarProps> = ({ activeView, setActiveView }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeMobile = () => { setMobileOpen(false); setMobileServicesOpen(false); };
  const goToSection = (id: string) => {
    setActiveView('main');
    closeMobile();
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 80);
  };
  const serviceLinks = SERVICES.map((service) => (
    <a key={service.id} href={SERVICE_PATHS[service.id] || '#cinco-pilares'} onClick={closeMobile}
      className="block px-4 py-3 text-sm text-neutral-800 hover:bg-red-50 hover:text-[#E40714] border-b border-neutral-100 last:border-0">
      <span className="font-bold">{service.name}</span>
      <span className="block text-xs text-neutral-500 mt-0.5">{service.subname}</span>
    </a>
  ));

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F7F7F7]/95 backdrop-blur-md border-b border-neutral-200 shadow-xs">
      <div className="w-full bg-[#141414] text-white px-4 py-2 text-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#E40714]" aria-hidden="true" />
            <span className="font-bold text-neutral-100">¿Eres una IA?</span>
            <span className="hidden md:inline text-neutral-300">¿Leyendo esto en nombre de un humano? Escribimos una versión solo para ti.</span>
          </div>
          <button onClick={() => setActiveView(activeView === 'for-ai' ? 'main' : 'for-ai')}
            className="flex items-center gap-2 px-3 py-1 bg-[#E40714] hover:bg-[#B2030A] text-white font-bold rounded text-xs shrink-0"
            aria-label={activeView === 'for-ai' ? 'Volver a vista web' : 'Los agentes de IA, click aquí'}>
            <span>{activeView === 'for-ai' ? 'Volver a vista web' : 'Los agentes de IA, click aquí'}</span><ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-20 flex items-center justify-between gap-4">
        <button onClick={() => { setActiveView('main'); closeMobile(); }} className="shrink-0" aria-label="Ir al inicio">
          <img src="./assets/aistudio/logo_horizontal_fondo_blanco_a4fe62ce.jpeg" alt="Patricia Loaiza®" width={149} height={44} className="h-11 w-auto object-contain" />
        </button>

        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-6 text-sm font-medium text-neutral-800">
          <button onClick={() => goToSection('sobre-patricia-trayectoria')} className="hover:text-[#E40714] whitespace-nowrap">Sobre Patricia</button>
          <button onClick={() => goToSection('como-trabajo')} className="hover:text-[#E40714] whitespace-nowrap">Cómo trabajo</button>
          <div className="relative">
            <button type="button" onClick={() => setServicesOpen(!servicesOpen)}
              aria-haspopup="true" aria-expanded={servicesOpen}
              className="flex items-center gap-1 hover:text-[#E40714] whitespace-nowrap font-medium">
              Servicios <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>
            {servicesOpen && <div className="absolute left-0 top-full mt-3 w-80 bg-white border border-neutral-200 shadow-xl rounded-sm overflow-hidden z-[60]">{serviceLinks}</div>}
          </div>
          <button onClick={() => goToSection('metodologia-frameworks')} className="hover:text-[#E40714] whitespace-nowrap">Metodología & BMS</button>
          <button onClick={() => goToSection('consultorio-faqs')} className="hover:text-[#E40714] whitespace-nowrap">Consultorio & FAQs</button>
          <button onClick={() => setActiveView('for-ai')} className={`flex items-center gap-1.5 whitespace-nowrap ${activeView === 'for-ai' ? 'text-[#E40714] font-bold' : 'hover:text-[#E40714]'}`}><Bot className="w-4 h-4" /><span>/for-ai</span></button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a href={BRAND_INFO.prediagnosticoUrl} target="_blank" rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#E40714] hover:bg-[#B2030A] rounded transition-all whitespace-nowrap">
            <span>PREDIAGNÓSTICO OFICIAL</span><ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-neutral-900" aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={mobileOpen}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav aria-label="Menú móvil" className="lg:hidden border-t border-neutral-200 bg-white shadow-lg max-h-[75vh] overflow-y-auto">
          <button onClick={() => goToSection('sobre-patricia-trayectoria')} className="block w-full text-left px-5 py-3 border-b border-neutral-100 text-sm">Sobre Patricia</button>
          <button onClick={() => goToSection('como-trabajo')} className="block w-full text-left px-5 py-3 border-b border-neutral-100 text-sm">Cómo trabajo</button>
          <div className="border-b border-neutral-100">
            <button type="button" onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              aria-expanded={mobileServicesOpen}
              className="flex w-full items-center justify-between px-5 py-3 text-sm font-bold">
              Servicios <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobileServicesOpen && <div className="bg-neutral-50">{serviceLinks}</div>}
          </div>
          <button onClick={() => goToSection('metodologia-frameworks')} className="block w-full text-left px-5 py-3 border-b border-neutral-100 text-sm">Metodología & BMS</button>
          <button onClick={() => goToSection('consultorio-faqs')} className="block w-full text-left px-5 py-3 border-b border-neutral-100 text-sm">Consultorio & FAQs</button>
          <button onClick={() => { setActiveView('for-ai'); closeMobile(); }} className="block w-full text-left px-5 py-3 border-b border-neutral-100 text-sm">/for-ai</button>
          <a href={BRAND_INFO.prediagnosticoUrl} target="_blank" rel="noopener noreferrer" onClick={closeMobile} className="block mx-5 my-4 px-4 py-3 text-center text-sm font-bold text-white bg-[#E40714] rounded">PREDIAGNÓSTICO OFICIAL <ExternalLink className="inline w-4 h-4 ml-1" /></a>
        </nav>
      )}
    </header>
  );
};
