import React from 'react';
import { ActiveView } from '../types/index.ts';
import { BRAND_INFO } from '../data/content.ts';

interface FooterProps {
  setActiveView: (view: ActiveView) => void;
  onSelectPilar?: (pilarId: string) => void;
  onOpenLegal?: (docId: 'politica-datos' | 'aviso-privacidad' | 'autorizacion-datos') => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveView }) => {
  const scrollTo = (id: string) => {
    setActiveView('main');
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 80);
  };

  return (
    <footer className="pl-global-footer" aria-label="Pie de página">
      <div className="pl-global-footer__inner">
        <div className="pl-global-footer__grid">
          <div className="pl-global-footer__brand">
            <a href="/" className="pl-global-footer__brand-name">PATRICIA LOAIZA</a>
            <strong>CONSULTORA</strong>
            <p>Marketing · Estrategia · Negocios</p>
          </div>

          <nav aria-label="Explora">
            <h2>EXPLORA</h2>
            <a href="/">Inicio</a>
            <a href="/about/">Sobre Patricia</a>
            <button onClick={() => scrollTo('metodologia-frameworks')}>CREA Y MONETIZA</button>
            <button onClick={() => scrollTo('cuatro-servicios')}>Servicios</button>
            <a href="/blog/">Blog</a>
          </nav>

          <div>
            <h2>CONTACTO</h2>
            <p>Medellín, Colombia</p>
            <a href={`mailto:${BRAND_INFO.contactEmail}`}>{BRAND_INFO.contactEmail}</a>
            <a href="/contacto/">Contacto</a>
          </div>

          <nav aria-label="Información legal">
            <h2>INFORMACIÓN LEGAL</h2>
            <a href="/docs/politica-tratamiento-datos.pdf" target="_blank" rel="noreferrer">Tratamiento de datos</a>
            <a href="/docs/aviso-privacidad.pdf" target="_blank" rel="noreferrer">Aviso de privacidad</a>
            <a href="/docs/autorizacion-tratamiento-datos.pdf" target="_blank" rel="noreferrer">Autorización de tratamiento de datos</a>
            <a href="/docs/politica-cookies.pdf" target="_blank" rel="noreferrer">Política de cookies</a>
          </nav>

          <nav aria-label="Redes sociales">
            <h2>SÍGUEME</h2>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">YouTube</a>
          </nav>
        </div>
        <div className="pl-global-footer__copyright">
          © 2026 Patricia Loaiza · CREA Y MONETIZA®. Todos los derechos reservados.
        </div>
      </div>
      <style>{`
        .pl-global-footer{background:#141414;color:#d8d8d8;border-top:1px solid #292929;font-family:Inter,Arial,sans-serif}
        .pl-global-footer__inner{max-width:1560px;margin:0 auto;padding:42px 5.5% 26px}
        .pl-global-footer__grid{display:grid;grid-template-columns:1.12fr 1fr 1fr 1.05fr .8fr;gap:42px;min-height:222px}
        .pl-global-footer__grid>div,.pl-global-footer__grid>nav{display:flex;flex-direction:column;align-items:flex-start;gap:16px}
        .pl-global-footer__brand{gap:18px!important}
        .pl-global-footer__brand-name{font-family:Montserrat,Arial,sans-serif;font-weight:800;font-size:23px;letter-spacing:.01em;color:#fff;text-decoration:none}
        .pl-global-footer__brand strong{font-family:Montserrat,Arial,sans-serif;font-size:14px;letter-spacing:.04em;color:#fff}
        .pl-global-footer__brand p{margin-top:4px}
        .pl-global-footer h2{font-family:Montserrat,Arial,sans-serif;font-size:14px;font-weight:800;letter-spacing:.13em;color:#fff;margin:0 0 8px;position:relative;padding-left:14px}
        .pl-global-footer h2:before{content:"";position:absolute;left:0;top:6px;width:7px;height:7px;background:#E40714}
        .pl-global-footer p,.pl-global-footer a,.pl-global-footer button{font-size:15px;line-height:1.55;color:#d0d0d0;margin:0;text-decoration:none;text-align:left}
        .pl-global-footer a:hover,.pl-global-footer button:hover{color:#fff}
        .pl-global-footer button{background:none;border:0;padding:0;cursor:pointer}
        .pl-global-footer__copyright{border-top:1px solid #777;margin-top:24px;padding-top:27px;text-align:center;color:#eee;font-size:16px;line-height:1.5}
        @media(max-width:900px){.pl-global-footer__grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:34px 28px}}
        @media(max-width:600px){.pl-global-footer__inner{padding:34px 24px 22px}.pl-global-footer__grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:30px 22px}.pl-global-footer__brand{grid-column:1/-1}.pl-global-footer p,.pl-global-footer a,.pl-global-footer button{font-size:14px}.pl-global-footer__copyright{font-size:13px;margin-top:28px;padding-top:20px}}
      `}</style>
    </footer>
  );
};
