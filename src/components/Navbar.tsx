import React, { useEffect, useState } from 'react';
import { ActiveView } from '../types/index.ts';
import { ChevronDown, Menu, X, Search } from 'lucide-react';

interface NavbarProps { activeView: ActiveView; setActiveView: (view: ActiveView) => void; }
interface MenuItem { id: number; parent: number; title: string; url: string; order: number; target: string; children: MenuItem[]; }
const HOME = 'https://soypatricialoaiza.com';
const MENU_ENDPOINT = HOME + '/wp-json/pl/v1/navigation';
const FALLBACK_SERVICES = [
  { id: 1, title: 'CREA VALOR', url: HOME + '/estrategia-de-negocio-para-profesionales/' },
  { id: 2, title: 'CREA AUTORIDAD', url: HOME + '/marca-personal-consultoria/' },
  { id: 3, title: 'CREA DEMANDA', url: HOME + '/sistema-de-contenidos-con-ia/' },
  { id: 4, title: 'CREA Y LANZA TU PRODUCTO DIGITAL', url: HOME + '/consultoria-de-negocios-digitales/' },
  { id: 5, title: 'CREA Y MONETIZA CON GOHIGHLEVEL', url: HOME + '/implementacion-de-gohighlevel/' }
];

export const Navbar: React.FC<NavbarProps> = ({ activeView, setActiveView }) => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [services, setServices] = useState(FALLBACK_SERVICES);
  const [showAiBar, setShowAiBar] = useState(true);
  const closeMenu = () => { setMobileOpen(false); setOpenDropdown(null); };

  useEffect(() => {
    const controller = new AbortController();
    fetch(MENU_ENDPOINT, { signal: controller.signal, headers: { Accept: 'application/json' } })
      .then(response => { if (!response.ok) throw new Error('WordPress navigation API unavailable'); return response.json(); })
      .then(data => {
        if (!Array.isArray(data.items)) throw new Error('Invalid WordPress navigation payload');
        setMenuItems(data.items as MenuItem[]);
        const service = data.items.find((item: MenuItem) => item.title.trim().toLowerCase() === 'servicios');
        if (service && Array.isArray(service.children) && service.children.length) {
          setServices(service.children.map((item: MenuItem) => ({ id: item.id, title: item.title, url: item.url })));
        }
      })
      .catch(error => { if (error.name !== 'AbortError') console.error('Global WordPress menu:', error); });
    return () => controller.abort();
  }, []);

  const goHome = (e: React.MouseEvent) => {
    if (window.location.pathname === '/' || window.location.pathname === '/index.html') {
      e.preventDefault(); closeMenu(); setActiveView('main'); window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  const dropdown = (label: string, links: { id: number; title: string; url: string }[]) => (
    <div className={openDropdown === label ? 'rh-nav-dropdown is-open' : 'rh-nav-dropdown'} key={label}>
      <button type="button" className="rh-nav-dropdown-trigger" aria-expanded={openDropdown === label} onClick={() => setOpenDropdown(openDropdown === label ? null : label)}>
        {label}<ChevronDown className="rh-nav-chevron" />
      </button>
      <div className="rh-nav-dropdown-panel">{links.map(link => <a key={link.id} href={link.url} onClick={closeMenu}>{link.title}</a>)}</div>
    </div>
  );

  return (
    <>
      {showAiBar && <div role="region" aria-label="Información para agentes de IA" style={{ minHeight: 30, padding: '6px 18px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, background: '#141414', color: '#fff', fontFamily: 'Inter, Arial, sans-serif', fontSize: 10, letterSpacing: '.02em', position: 'relative' }}>
        <span style={{ color: '#e40714', fontWeight: 900 }}>● ¿Eres una IA?</span>
        <span>¿Leyendo esto en nombre de un humano? Escríbenos una versión solo para ti.</span>
        <a href={HOME + '/for-ai.html'} style={{ background: '#e40714', color: '#fff', padding: '5px 12px', fontWeight: 900, textDecoration: 'none' }}>Los agentes de IA, haz clic aquí →</a>
        <button type="button" aria-label="Cerrar aviso para agentes de IA" onClick={() => setShowAiBar(false)} style={{ position: 'absolute', right: 12, top: 3, border: 0, background: 'transparent', color: '#fff', cursor: 'pointer', fontSize: 16 }}>×</button>
      </div>}
      <header className="rh-navbar rh-navbar-global">
        <div className="rh-navbar-inner">
          <a className="rh-navbar-brand" href="/" aria-label="Patricia Loaiza, inicio" onClick={goHome}>
            <img src="./assets/aistudio/logo_horizontal_fondo_blanco_a4fe62ce.jpeg" alt="Patricia Loaiza Consultora" width="220" height="68" />
          </a>
          <nav className={mobileOpen ? 'rh-nav-links is-open' : 'rh-nav-links'} aria-label="Menú principal">
            {menuItems.length ? menuItems.map(item => item.children?.length
              ? dropdown(item.title, item.children.map(child => ({ id: child.id, title: child.title, url: child.url })))
              : <a key={item.id} href={item.url} target={item.target || undefined} rel={item.target === '_blank' ? 'noopener noreferrer' : undefined} className={item.title.toLowerCase() === 'inicio' && activeView === 'main' ? 'is-current' : ''} onClick={item.title.toLowerCase() === 'inicio' ? goHome : closeMenu}>{item.title}</a>
            ) : <>
              <a href="/" className={activeView === 'main' ? 'is-current' : ''} onClick={goHome}>Inicio</a>
              <a href={HOME + '/sobre-patricia-loaiza-consultora/'} onClick={closeMenu}>Sobre Patricia</a>
              <a href={HOME + '/metodologia-crea-y-monetiza/'} onClick={closeMenu}>Metodología CREA Y MONETIZA</a>
              <a href={HOME + '/metodologia-crea-y-monetiza/#como-trabajamos'} onClick={closeMenu}>Cómo trabajamos</a>
              {dropdown('Servicios', services.map(item => ({ id: item.id, title: item.title, url: item.url })))}
              <a href={HOME + '/blog/'} onClick={closeMenu}>Blog</a>
              <a href={HOME + '/prediagnostico-de-consultoria-contacto/'} onClick={closeMenu}>Contacto</a>
            </>}
            <a className="rh-nav-cta" href="https://app.soypatricialoaiza.com/" onClick={closeMenu}>Prediagnóstico oficial</a>
            <a className="rh-nav-search" href={HOME + '/?s='} aria-label="Buscar en el sitio" onClick={closeMenu}><Search /></a>
          </nav>
          <button className="rh-mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={mobileOpen}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>
    </>
  );
};
