import React from 'react';
import { ActiveView } from '../types/index.ts';
import { BRAND_INFO } from '../data/content.ts';

interface FooterProps {
  setActiveView: (view: ActiveView) => void;
  onSelectPilar?: (pilarId: string) => void;
  onOpenLegal?: (docId: 'politica-datos' | 'aviso-privacidad' | 'autorizacion-datos') => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveView, onOpenLegal }) => {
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
        <div className="rh-footer-contact"><span>ESTRATEGIA · EXPERIENCIA · IMPACTO</span><a href="mailto:{BRAND_INFO.contactEmail}">Escríbeme →</a></div>
      </div>
        <div className="rh-footer-services">
          <a href="./pages/estrategia-de-negocio.html">01 · CREA VALOR</a>
          <a href="./pages/marca-personal.html">02 · CREA AUTORIDAD</a>
          <a href="./pages/sistema-de-contenidos.html">03 · CREA DEMANDA</a>
          <a href="./pages/dia-de-negocios-digitales.html">04 · CREA Y LANZA TU PRODUCTO DIGITAL</a>
          <a href="./pages/ecosistema-digital.html">05 · CREA Y MONETIZA CON GOHIGHLEVEL</a>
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
