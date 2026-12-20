import React from 'react';
import { ActiveView } from '../types/index.ts';
import { BRAND_INFO } from '../data/content.ts';

interface FooterProps {
  setActiveView: (view: ActiveView) => void;
  onSelectPilar?: (pilarId: string) => void;
  onOpenLegal?: (docId: 'politica-datos' | 'aviso-privacidad' | 'autorizacion-datos') => void;
}

const links = [
  { label: 'CREA VALOR', id: 'pilar-1', href: './pages/estrategia-de-negocio.html' },
  { label: 'CREA AUTORIDAD', id: 'pilar-2', href: './pages/marca-personal.html' },
  { label: 'CREA DEMANDA', id: 'pilar-3', href: './pages/sistema-de-contenidos.html' },
  { label: 'CREA Y LANZA TU PRODUCTO DIGITAL', id: 'pilar-4', href: './pages/dia-de-negocios-digitales.html' },
  { label: 'CREA Y MONETIZA CON GOHIGHLEVEL', id: 'pilar-5', href: './pages/ecosistema-digital.html' }
];

export const Footer: React.FC<FooterProps> = ({ setActiveView, onSelectPilar, onOpenLegal }) => {
  const scroll = (id: string) => {
    setActiveView('main');
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 70);
  };
  return (
    <footer className="rh-footer">
      <div className="rh-footer-main">
        <div className="rh-footer-brand">
          <img src="./assets/aistudio/Logo_horizontal_fondo_negro_17c39b50.jpeg" alt="Patricia Loaiza Consultora" width="190" height="55" />
          <span>Medellín, Colombia · Atención en Iberoamérica y España</span>
          <a href={`mailto:${BRAND_INFO.contactEmail}`}>{BRAND_INFO.contactEmail}</a>
        </div>
        <nav className="rh-footer-nav" aria-label="Enlaces de pie de página">
          <button onClick={() => scroll('inicio')}>Inicio</button>
          <button onClick={() => scroll('cinco-pilares')}>Consultoría</button>
          <button onClick={() => scroll('metodologia-frameworks')}>Metodología</button>
          <button onClick={() => scroll('alcance')}>Alcance</button>
          <button onClick={() => scroll('consultorio-faqs')}>Preguntas</button>
          <button onClick={() => setActiveView('for-ai')}>Agentes de IA</button>
        </nav>
        <div className="rh-footer-social">
          <a href="https://www.instagram.com/patricialoaiza/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">IG</a>
          <a href="https://www.linkedin.com/in/patricialoaiza/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
          <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube">▶</a>
        </div>
      </div>
      <div className="rh-footer-lower">
        <span>© {new Date().getFullYear()} Patricia Loaiza Consultora · Todos los derechos reservados.</span>
        <div>
          <button onClick={() => onOpenLegal?.('aviso-privacidad')}>Aviso de privacidad</button>
          <button onClick={() => onOpenLegal?.('politica-datos')}>Tratamiento de datos</button>
          <button onClick={() => onOpenLegal?.('autorizacion-datos')}>Autorización de datos</button>
        </div>
      </div>
    </footer>
  );
};
