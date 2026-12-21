import React, { useState } from 'react';
import { ActiveView } from '../types/index.ts';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
}

const HOME = 'https://soypatricialoaiza.com';
const NAV_ITEMS = [
  { label: 'Inicio', href: '/' },
  { label: 'Sobre Patricia', href: HOME + '/sobre-patricia-loaiza-consultora/' },
  { label: 'Metodología', href: HOME + '/metodologia-crea-y-monetiza/' },
  { label: 'Cómo trabajamos', href: HOME + '/metodologia-crea-y-monetiza/#como-trabajamos' },
  {
    label: 'Servicios', href: HOME + '/#servicios',
    children: [
      { label: 'Estrategia de Negocio', href: HOME + '/estrategia-de-negocio-para-profesionales/' },
      { label: 'Marca personal de autoridad', href: HOME + '/marca-personal-consultoria/' },
      { label: 'Sistema de Contenidos con IA', href: HOME + '/sistema-de-contenidos-con-ia/' },
      { label: 'Jornada de Negocios Digitales', href: HOME + '/consultoria-de-negocios-digitales/' },
      { label: 'Implementación de GoHighLevel llave en mano', href: HOME + '/implementacion-de-gohighlevel/' }
    ]
  },
  { label: 'Blog', href: HOME + '/blog/' },
  { label: 'Para IA', href: HOME + '/patricia-loaiza-consultora-for-ia/' }
];

export const Navbar: React.FC<NavbarProps> = ({ activeView, setActiveView }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMenu = () => { setMobileOpen(false); setServicesOpen(false); };
  const handleLink = (href: string) => {
    closeMenu();
    if (href === '/') {
      setActiveView('main');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.href = href;
  };

  return (
    <header className="rh-navbar rh-navbar-global">
      <div className="rh-navbar-inner">
        <a className="rh-navbar-brand" href="/" aria-label="Patricia Loaiza, inicio" onClick={(e) => { e.preventDefault(); handleLink('/'); }}>
          <img src="./assets/aistudio/logo_horizontal_fondo_blanco_a4fe62ce.jpeg" alt="Patricia Loaiza Consultora" width="170" height="48" />
        </a>
        <nav className={mobileOpen ? 'rh-nav-links is-open' : 'rh-nav-links'} aria-label="Menú principal">
          {NAV_ITEMS.map((item) => item.children ? (
            <div className={servicesOpen ? 'rh-nav-dropdown is-open' : 'rh-nav-dropdown'} key={item.label}>
              <button className="rh-nav-dropdown-trigger" aria-expanded={servicesOpen} onClick={() => setServicesOpen(!servicesOpen)}>
                {item.label}<ChevronDown className="rh-nav-chevron" />
              </button>
              <div className="rh-nav-dropdown-panel">
                {item.children.map(child => <a key={child.href} href={child.href} onClick={closeMenu}>{child.label}</a>)}
              </div>
            </div>
          ) : (
            <a key={item.label} href={item.href} className={item.label === 'Inicio' && activeView === 'main' ? 'is-current' : ''} onClick={(e) => { if (item.href === '/') { e.preventDefault(); handleLink('/'); } else closeMenu(); }}>
              {item.label}
            </a>
          ))}
          <a className="rh-nav-cta" href="https://app.soypatricialoaiza.com/" onClick={closeMenu}>Iniciar prediagnóstico <ArrowRight className="w-3.5 h-3.5" /></a>
        </nav>
        <button className="rh-mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={mobileOpen}>
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
};
