import React, { useState } from 'react';
import { ActiveView } from '../types/index.ts';
import { ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeView, setActiveView }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const goTo = (id: string) => {
    setActiveView('main');
    setMobileOpen(false);
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  };
  return (
    <header className="rh-navbar">
      <div className="rh-navbar-inner">
        <button className="rh-navbar-brand" onClick={() => goTo('inicio')} aria-label="Ir al inicio">
          <img src="./assets/aistudio/logo_horizontal_fondo_blanco_a4fe62ce.jpeg" alt="Patricia Loaiza Consultora" width="170" height="48" />
        </button>
        <nav className={mobileOpen ? 'rh-nav-links is-open' : 'rh-nav-links'} aria-label="Navegación principal">
          <button className={activeView === 'main' ? 'is-current' : ''} onClick={() => goTo('inicio')}>Inicio</button>
          <button onClick={() => goTo('cinco-pilares')}>Consultoría</button>
          <button onClick={() => goTo('metodologia-frameworks')}>Metodología</button>
          <button onClick={() => goTo('alcance')}>Alcance</button>
          <button onClick={() => goTo('consultorio-faqs')}>Preguntas</button>
          <button className="rh-nav-cta" onClick={() => { setMobileOpen(false); window.open('https://app.soypatricialoaiza.com','_blank','noopener,noreferrer'); }}>Prediagnóstico <ArrowRight className="w-3.5 h-3.5" /></button>
          <button className="rh-nav-ai" onClick={() => { setMobileOpen(false); setActiveView('for-ai'); }}>Agentes de IA</button>
        </nav>
        <button className="rh-mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}>
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
};
