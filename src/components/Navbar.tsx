import React, { useState } from 'react';
import { ActiveView } from '../types/index.ts';
import { ChevronDown, Menu, X, Search } from 'lucide-react';

interface NavbarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
}

const HOME = 'https://soypatricialoaiza.com';
const SERVICE_LINKS = [
  { label: 'Estrategia de Negocio', href: HOME + '/estrategia-de-negocio-para-profesionales/' },
  { label: 'Marca personal de autoridad', href: HOME + '/marca-personal-consultoria/' },
  { label: 'Sistema de Contenidos con IA', href: HOME + '/sistema-de-contenidos-con-ia/' },
  { label: 'Jornada de Negocios Digitales', href: HOME + '/consultoria-de-negocios-digitales/' },
  { label: 'Implementación de GoHighLevel', href: HOME + '/implementacion-de-gohighlevel/' }
];

export const Navbar: React.FC<NavbarProps> = ({ activeView, setActiveView }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const closeMenu = () => { setMobileOpen(false); setOpenDropdown(null); };
  const goHome = (e: React.MouseEvent) => {
    e.preventDefault(); closeMenu(); setActiveView('main'); window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const dropdown = (label: string, links: {label:string;href:string}[]) => (
    <div className={openDropdown === label ? 'rh-nav-dropdown is-open' : 'rh-nav-dropdown'} key={label}>
      <button className="rh-nav-dropdown-trigger" aria-expanded={openDropdown === label} onClick={() => setOpenDropdown(openDropdown === label ? null : label)}>
        {label}<ChevronDown className="rh-nav-chevron" />
      </button>
      <div className="rh-nav-dropdown-panel">
        {links.map(link => <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>)}
      </div>
    </div>
  );

  return (
    <header className="rh-navbar rh-navbar-global">
      <div className="rh-navbar-inner">
        <a className="rh-navbar-brand" href="/" aria-label="Patricia Loaiza, inicio" onClick={goHome}>
          <img src="./assets/aistudio/logo_horizontal_fondo_blanco_a4fe62ce.jpeg" alt="Patricia Loaiza Consultora" width="220" height="68" />
        </a>
        <nav className={mobileOpen ? 'rh-nav-links is-open' : 'rh-nav-links'} aria-label="Menú principal">
          <a href="/" className={activeView === 'main' ? 'is-current' : ''} onClick={goHome}>Inicio</a>
          <a href={HOME + '/sobre-patricia-loaiza-consultora/'} onClick={closeMenu}>Sobre Patricia</a>
          <a href={HOME + '/metodologia-crea-y-monetiza/'} onClick={closeMenu}>Metodología CREA Y MONETIZA</a>
          <a href={HOME + '/metodologia-crea-y-monetiza/#como-trabajamos'} onClick={closeMenu}>Cómo trabajamos</a>
          {dropdown('Servicios', SERVICE_LINKS)}
          <a href={HOME + '/blog/'} onClick={closeMenu}>Blog</a>
          {dropdown('Más', [
            { label: 'Para IA', href: HOME + '/patricia-loaiza-consultora-for-ia/' },
            { label: 'Contacto', href: HOME + '/prediagnostico-de-consultoria-contacto/' }
          ])}
          <a className="rh-nav-cta" href="https://app.soypatricialoaiza.com/" onClick={closeMenu}>Prediagnóstico oficial</a>
          <a className="rh-nav-search" href={HOME + '/?s='} aria-label="Buscar en el sitio" onClick={closeMenu}><Search /></a>
        </nav>
        <button className="rh-mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={mobileOpen}>
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
};
