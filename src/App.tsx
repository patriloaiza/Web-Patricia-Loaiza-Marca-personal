import React, { useState, useEffect, Suspense, lazy } from 'react';
import { ActiveView } from './types/index.ts';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { ReferenceHomepage } from './components/ReferenceHomepage.tsx';
import { CookieConsentBanner } from './components/CookieConsentBanner.tsx';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton.tsx';

// Code-splitting lazy loads to dramatically minimize initial mobile JS bundle
const ForAIView = lazy(() => import('./components/ForAIView.tsx').then(m => ({ default: m.ForAIView })));
const PilarDetailPage = lazy(() => import('./components/PilarDetailPage.tsx').then(m => ({ default: m.PilarDetailPage })));
const LegalModal = lazy(() => import('./components/LegalModal.tsx').then(m => ({ default: m.LegalModal })));

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('main');
  const [selectedPilarId, setSelectedPilarId] = useState<string>('pilar-1');
  const [isLegalModalOpen, setIsLegalModalOpen] = useState(false);
  const [legalDocId, setLegalDocId] = useState<'politica-datos' | 'aviso-privacidad' | 'autorizacion-datos'>('autorizacion-datos');

  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#autorizacion-datos' || hash === '#autorizacion' || hash === '#tratamiento-datos') {
        setLegalDocId('autorizacion-datos');
        setIsLegalModalOpen(true);
      } else if (hash === '#politica-datos' || hash === '#privacidad' || hash === '#politica-privacidad') {
        setLegalDocId('politica-datos');
        setIsLegalModalOpen(true);
      } else if (hash === '#aviso-privacidad' || hash === '#aviso-legal') {
        setLegalDocId('aviso-privacidad');
        setIsLegalModalOpen(true);
      } else if (hash.startsWith('#pilar-')) {
        const id = hash.replace('#', '');
        if (['pilar-1', 'pilar-2', 'pilar-3', 'pilar-4', 'pilar-5'].includes(id)) {
          setSelectedPilarId(id);
          setActiveView('pilar-detail');
        }
      } else if (hash === '#estrategia-de-negocio') {
        setSelectedPilarId('pilar-1');
        setActiveView('pilar-detail');
      } else if (hash === '#marca-personal') {
        setSelectedPilarId('pilar-2');
        setActiveView('pilar-detail');
      } else if (hash === '#sistema-de-contenidos') {
        setSelectedPilarId('pilar-3');
        setActiveView('pilar-detail');
      } else if (hash === '#dia-de-negocios-digitales') {
        setSelectedPilarId('pilar-4');
        setActiveView('pilar-detail');
      } else if (hash === '#ecosistema-digital') {
        setSelectedPilarId('pilar-5');
        setActiveView('pilar-detail');
      } else if (hash === '#for-ai') {
        setActiveView('for-ai');
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const handleOpenLegal = (docId: 'politica-datos' | 'aviso-privacidad' | 'autorizacion-datos') => {
    setLegalDocId(docId);
    setIsLegalModalOpen(true);
  };

  const scrollToServices = () => {
    setActiveView('main');
    window.history.pushState(null, '', window.location.pathname);
    setTimeout(() => {
      const el = document.getElementById('cinco-pilares');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleOpenPilar = (pilarId: string) => {
    setSelectedPilarId(pilarId);
    setActiveView('pilar-detail');
    window.history.pushState(null, '', `#${pilarId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Track Virtual Pageview and Service Selection in GA4
    if (typeof (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag === 'function') {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', 'select_item', {
        item_list_name: 'areas_consultoria',
        items: [{ item_id: pilarId, item_name: pilarId }]
      });
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', 'page_view', {
        page_title: `Patricia Loaiza · ${pilarId}`,
        page_location: `${window.location.origin}/#${pilarId}`
      });
    }
  };

  const handleBackToMain = () => {
    setActiveView('main');
    window.history.pushState(null, '', window.location.pathname);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Track return to home in GA4
    if (typeof (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag === 'function') {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', 'page_view', {
        page_title: 'Patricia Loaiza · Inicio',
        page_location: `${window.location.origin}/`
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F7] text-neutral-900 font-sans antialiased selection:bg-[#E30613] selection:text-white">
      {/* 1. Header with AI Bar on top */}
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
      />

      {/* Main View Router */}
      <main>
        {activeView === 'for-ai' ? (
          <Suspense fallback={<div className="min-h-screen bg-[#F7F7F7]" />}>
            <ForAIView 
              onBackToHuman={() => setActiveView('main')} 
              onSelectPilar={handleOpenPilar}
            />
          </Suspense>
        ) : activeView === 'pilar-detail' ? (
          <Suspense fallback={<div className="min-h-screen bg-[#F7F7F7]" />}>
            <PilarDetailPage
              pilarId={selectedPilarId}
              onBackToHome={handleBackToMain}
              onSelectPilar={(id) => {
                setSelectedPilarId(id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </Suspense>
        ) : (
          <>
            <ReferenceHomepage onSelectPilar={handleOpenPilar} />
          </>
        )}
      </main>

      {/* 12. Deep Black Footer */}
      <Footer 
        setActiveView={setActiveView} 
        onSelectPilar={handleOpenPilar}
        onOpenLegal={handleOpenLegal}
      />

      {/* 13. Legal Modal Overlay */}
      <Suspense fallback={null}>
        <LegalModal
          isOpen={isLegalModalOpen}
          initialDocId={legalDocId}
          onClose={() => {
            setIsLegalModalOpen(false);
            if (window.location.hash.startsWith('#')) {
              window.history.replaceState(null, '', window.location.pathname + window.location.search);
            }
          }}
        />
      </Suspense>
      {/* 14. Floating WhatsApp Button */}
      <WhatsAppFloatingButton />
      {/* 15. Cookie Consent Notice */}
      <CookieConsentBanner />
    </div>
  );
}

