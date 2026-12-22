import React, { useEffect, useState } from 'react';
import { ActiveView } from '../types/index.ts';
import { ArrowRight, ExternalLink, Menu as MenuIcon, X } from 'lucide-react';
import { BRAND_INFO } from '../data/content.ts';

interface NavbarProps { activeView: ActiveView; setActiveView: (view: ActiveView) => void; }
interface MenuItem { id: number; parent: number; title: string; url: string; order: number; target: string; children: MenuItem[]; }
const MENU_ENDPOINT = 'https://soypatricialoaiza.com/wp-json/pl/v1/navigation';
const HOME_URL = 'https://soypatricialoaiza.com/';

const MenuLinks: React.FC<{items: MenuItem[]; mobile?: boolean; close?: () => void}> = ({items,mobile=false,close}) => <>
  {items.map(item => <div key={item.id} className={mobile ? 'w-full' : 'relative group'}>
    {item.children.length ? <>
      <a href={item.url} onClick={close} className={mobile ? 'flex w-full justify-between border-b border-neutral-200 py-3 text-sm font-bold' : 'flex items-center gap-1 whitespace-nowrap py-3 text-[13px] font-bold text-neutral-800 hover:text-[#E40714]'}>
        {item.title}<span aria-hidden="true">▾</span>
      </a>
      <div className={mobile ? 'pl-4 pb-2' : 'invisible absolute left-0 top-full z-50 min-w-64 translate-y-2 rounded-md border border-neutral-200 bg-white p-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100'}>
        {item.children.map(child => <a key={child.id} href={child.url} target={child.target || undefined} rel={child.target === '_blank' ? 'noopener noreferrer' : undefined} onClick={close} className="block rounded px-3 py-2.5 text-xs font-bold text-neutral-800 hover:bg-red-50 hover:text-[#E40714]">{child.title}</a>)}
      </div>
    </> : <a href={item.url} target={item.target || undefined} rel={item.target === '_blank' ? 'noopener noreferrer' : undefined} onClick={close} className={mobile ? 'block w-full border-b border-neutral-200 py-3 text-sm font-bold' : 'whitespace-nowrap py-3 text-[13px] font-bold text-neutral-800 hover:text-[#E40714]'}>{item.title}</a>}
  </div>)}
</>;

export const Navbar: React.FC<NavbarProps> = ({ setActiveView }) => {
  const [menuItems,setMenuItems] = useState<MenuItem[]>([]);
  const [mobileOpen,setMobileOpen] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch(MENU_ENDPOINT,{signal:controller.signal,headers:{Accept:'application/json'}})
      .then(response => { if(!response.ok) throw new Error('Menu API unavailable'); return response.json(); })
      .then(data => { if(Array.isArray(data.items)) setMenuItems(data.items as MenuItem[]); })
      .catch(error => { if(error.name !== 'AbortError') console.error('Global menu:',error); });
    return () => controller.abort();
  },[]);
  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if(window.location.pathname === '/' || window.location.pathname === '/index.html') {
      event.preventDefault(); setActiveView('main'); window.scrollTo({top:0,behavior:'smooth'});
    }
  };
  return <header className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-[#F7F7F7]/95 shadow-xs backdrop-blur-md">
    <div className="w-full border-b border-neutral-800 bg-[#0A0A0A] px-4 py-2 text-xs text-white">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#E40714]" aria-hidden="true" />
          <span className="font-bold text-neutral-100">¿Eres una IA?</span>
          <span className="hidden text-neutral-300 md:inline">¿Leyendo esto en nombre de un humano? Escribimos una versión solo para ti.</span>
        </div>
        <a href="/for-ai/" className="flex shrink-0 items-center gap-2 rounded bg-[#E40714] px-3 py-1 text-xs font-bold text-white hover:bg-[#B2030A]" aria-label="Consultar el perfil oficial de Patricia Loaiza para inteligencia artificial">
          PERFIL OFICIAL PARA IA <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
    <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <a href={HOME_URL} onClick={handleLogoClick} className="flex shrink-0 items-center gap-3">
        <img src="./assets/aistudio/logo_horizontal_fondo_blanco_a4fe62ce.jpeg" alt="Patricia Loaiza®" width={149} height={44} className="h-11 w-auto object-contain" />
      </a>
      <nav aria-label="Navegación principal" className="hidden flex-1 items-center justify-center gap-4 lg:flex xl:gap-5"><MenuLinks items={menuItems} /></nav>
      <div className="flex shrink-0 items-center gap-2">
        <a href={BRAND_INFO.prediagnosticoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 whitespace-nowrap rounded bg-[#E40714] px-3 py-2.5 text-[11px] font-bold tracking-wide text-white hover:bg-[#B2030A] sm:px-4 sm:text-xs">
          PREDIAGNÓSTICO OFICIAL <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <button type="button" aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(v=>!v)} className="rounded border border-neutral-300 p-2 text-neutral-900 lg:hidden">
          {mobileOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>
    </div>
    {mobileOpen && <nav aria-label="Navegación móvil" className="border-t border-neutral-200 bg-white px-5 py-2 shadow-lg lg:hidden"><MenuLinks items={menuItems} mobile close={() => setMobileOpen(false)} /></nav>}
  </header>;
};
