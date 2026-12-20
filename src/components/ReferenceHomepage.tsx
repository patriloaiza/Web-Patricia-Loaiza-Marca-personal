import React, { useMemo, useState } from 'react';
import {
  BRAND_INFO,
  SERVICES,
  PROCESS_5_STEPS,
  DELIVERABLES_BY_PILAR,
  CLIENT_DELIVERY_INFRASTRUCTURE,
  INCLUDED_NOT_INCLUDED,
  HITOS_EVOLUCION,
  FORMACION_ACADEMICA,
  METHODOLOGY_CREDITS,
  CONSULTING_PRINCIPLES,
  PEOPLE_ALSO_ASK_FAQS,
  STRATEGIC_QUESTIONS
} from '../data/content.ts';
import './ReferenceHomepage.css';

interface ReferenceHomepageProps {
  onSelectPilar: (pilarId: string) => void;
}

const ART = {
  hero: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/patricia-loaiza-consultora-portada.webp',
  chess: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/portada-editorial-estrategia-de-negocio.webp',
  strategy: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/pilar-01-estrategia-3d.png',
  authority: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/pilar-02-autoridad-3d.png',
  demand: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/pilar-03-contenidos-3d.png',
  product: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/Pilar-4-Jornada-de-Negocio-Digital-set-8.jpg',
  system: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/Pilar-5-Ecosistema-Digital-Llave-en-Mano-set-8.jpg',
  diagnosis: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/portada-prediagnostico-consultoria-sin-logo.png',
  method: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/portada-metodologia-crea-y-monetiza.webp',
  compass: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/portada-editorial-jornada-negocios-digitales.png',
  handshake: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/01-portada-como-vender-sin-presionar-al-cliente-v2.png',
  contentSystem: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/sistema-de-contenidos-con-ia-estrategia-editorial.webp',
  clientSystem: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/25-portada-como-organizar-mis-clientes-patricia-loaiza-scaled.jpg',
  ghl: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/implementacion-gohighlevel-embudo-crm.webp'
};

const PILLAR_SHORT: Record<string, { promise: string; micro: string; output: string }> = {
  'pilar-1': {
    promise: 'Una oferta que representa tu valor.',
    micro: 'Modelo · propuesta de valor · precios',
    output: 'De servicios dispersos a ofertas productizadas con alcance, entregables y una ruta comercial.'
  },
  'pilar-2': {
    promise: 'Una marca que hace visible tu autoridad.',
    micro: 'Identidad · narrativa · posicionamiento',
    output: 'De mensajes genéricos a una marca diferenciada que comunica por qué tu experiencia importa.'
  },
  'pilar-3': {
    promise: 'Contenido que trabaja conectado con tu oferta.',
    micro: 'Voz · sistema editorial · IA',
    output: 'De publicaciones aisladas a un sistema de contenidos con dirección y producción asistida por IA.'
  },
  'pilar-4': {
    promise: 'Tu conocimiento convertido en un producto de pago.',
    micro: 'MVP · oferta · venta y entrega',
    output: 'Una jornada intensiva de 8 horas para coproducir un producto digital mínimo viable y preparar su recorrido comercial.'
  },
  'pilar-5': {
    promise: 'Un ecosistema comercial conectado.',
    micro: 'Páginas · embudos · CRM · automatización',
    output: 'Implementación prediseñada en GoHighLevel, adaptada a tu marca y oferta, con transferencia para operarlo.'
  }
};

const PILLAR_ART: Record<string, string> = {
  'pilar-1': 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/portada-editorial-estrategia-de-negocio.webp',
  'pilar-2': 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/portada-marca-de-autoridad.webp',
  'pilar-3': 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/portada-editorial-sistema-de-contenidos-ia.png',
  'pilar-4': 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/portada-editorial-jornada-negocios-digitales.png',
  'pilar-5': 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/portada-editorial-ecosistema-digital-llave-en-mano.png'
};

const PILLAR_ART_ALT: Record<string, string> = {
  'pilar-1': 'Reina roja de cristal y piezas transparentes sobre un tablero: estrategia y dirección de negocio',
  'pilar-2': 'Estrella roja de cristal sobre tablero oscuro: autoridad y diferenciación profesional',
  'pilar-3': 'Paneles transparentes con símbolos de ideas, objetivos, video y calendario: sistema de contenidos con IA',
  'pilar-4': 'Brújula roja de cristal sobre una ruta luminosa: dirección para crear y lanzar un producto digital',
  'pilar-5': 'Cubo rojo de cristal y paneles conectados de web, embudo, contactos y canales: ecosistema GoHighLevel'
};

const METHOD_STAGES = [
  { number: '00', title: 'Comprender', short: 'Contexto y antecedentes', image: ART.strategy },
  { number: '01', title: 'Diagnosticar', short: 'Brechas y prioridades', image: ART.diagnosis },
  { number: '02', title: 'Decidir', short: 'Estrategia y oferta', image: ART.diagnosis },
  { number: '03', title: 'Construir', short: 'Activos y sistemas con IA', image: ART.contentSystem },
  { number: '04', title: 'Transferir', short: 'Autonomía para continuar', image: ART.system }
];

export const ReferenceHomepage: React.FC<ReferenceHomepageProps> = ({ onSelectPilar }) => {
  const [selectedPilarId, setSelectedPilarId] = useState('pilar-1');
  const [faqMode, setFaqMode] = useState<'service' | 'strategic'>('service');
  const [activeFaqIndex, setActiveFaqIndex] = useState<number>(0);

  const selectedService = SERVICES.find((item) => item.id === selectedPilarId) || SERVICES[0];
  const selectedDeliverables = DELIVERABLES_BY_PILAR.find((item) => item.pilarNumber === selectedService.number);
  const selectedCopy = PILLAR_SHORT[selectedPilarId];

  const shortServiceFaqs = PEOPLE_ALSO_ASK_FAQS.slice(0, 5);
  const strategicQuestions = STRATEGIC_QUESTIONS.slice(0, 10);

  const journey = useMemo(() => [...HITOS_EVOLUCION].reverse(), []);

  const choosePilar = (id: string) => {
    setSelectedPilarId(id);
    const el = document.getElementById('pilar-detail-preview');
    if (el && window.innerWidth < 720) {
      window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 30);
    }
  };

  return (
    <div className="reference-home">
      <section className="rh-hero" id="inicio">
        <div className="rh-wrap rh-hero-grid">
          <div className="rh-hero-copy">
            <span className="rh-kicker">Estrategia · Marketing · Negocios</span>
            <h1>Convierte tu experiencia en un <em>negocio digital</em> con estructura.</h1>
            <p>Consultoría estratégica para profesionales con trayectoria que buscan una oferta clara, marca de autoridad y procesos que puedan dirigir.</p>
            <div className="rh-actions">
              <a className="rh-button" href={BRAND_INFO.prediagnosticoUrl} target="_blank" rel="noopener noreferrer">Descubre tu punto de partida <span>→</span></a>
              <a className="rh-text-link" href="#metodologia-frameworks">Conocer CREA Y MONETIZA®</a>
            </div>
          </div>
          <div className="rh-hero-image">
            <img src={ART.hero} alt="Patricia Loaiza con blazer rojo frente a un tablero de ajedrez, acompañada de piezas de cristal transparente y una reina roja protagonista" fetchPriority="high" />
            <div className="rh-hero-signature"><span>Patricia Loaiza</span><small>Consultora de marketing<br />y negocios digitales</small></div>
          </div>
        </div>
      </section>

      <section className="rh-avatar-evolution" id="problemas">
        <div className="rh-wrap">
          <div className="rh-avatar-heading">
            <span className="rh-kicker">El desafío de los profesionales con trayectoria</span>
            <h2>Consultoría de marketing y negocios: identifica qué está frenando tu negocio</h2>
            <p>Tu experiencia merece una oferta que se entienda, una autoridad visible y procesos que puedas sostener</p>
          </div>
          <div className="rh-avatar-cards">
            <article className="rh-avatar-card">
              <div className="rh-avatar-art"><img src="https://soypatricialoaiza.com/wp-content/uploads/2026/12/avatar-experto-invisible-3d.jpg" alt="Experto Invisible: figura de cristal con signo de interrogación rojo" loading="lazy" width="280" height="280" /></div>
              <div className="rh-avatar-copy">
                <span className="rh-avatar-level">Nivel 1</span>
                <h3>El Experto Invisible</h3>
                <b>Sabes mucho, pero tu oferta no lo refleja</b>
                <p>Define tus servicios y muestra qué los hace diferentes</p>
              </div>
            </article>
            <article className="rh-avatar-card">
              <div className="rh-avatar-art"><img src="https://soypatricialoaiza.com/wp-content/uploads/2026/12/avatar-profesional-saturado-3d.jpg" alt="Profesional Saturado: figura de cristal con gafas y estrella roja" loading="lazy" width="280" height="280" /></div>
              <div className="rh-avatar-copy">
                <span className="rh-avatar-level">Nivel 2</span>
                <h3>El Profesional Saturado</h3>
                <b>Tienes trayectoria, pero aún no te ven como referente</b>
                <p>Haz visible tu criterio y el valor de lo que sabes</p>
              </div>
            </article>
            <article className="rh-avatar-card">
              <div className="rh-avatar-art"><img src="https://soypatricialoaiza.com/wp-content/uploads/2026/12/avatar-visionario-legado-3d.jpg" alt="Visionario del Legado: figura de cristal observando el horizonte con binoculares rojos" loading="lazy" width="280" height="280" /></div>
              <div className="rh-avatar-copy">
                <span className="rh-avatar-level">Nivel 3</span>
                <h3>El Visionario del Legado</h3>
                <b>El negocio depende demasiado de ti</b>
                <p>Ordena y documenta los procesos para ganar autonomía y proyectar a largo plazo</p>
              </div>
            </article>
          </div>
          <div className="rh-avatar-challenge">
            <span className="rh-challenge-target" aria-hidden="true">◎</span>
            <p><b>El reto:</b> dejar de improvisar y construir una estructura que puedas dirigir con criterio</p>
          </div>
        </div>
      </section>

      <section className="rh-pillars" id="cinco-pilares">
        <div className="rh-wrap">
          <div className="rh-centered-heading">
            <span className="rh-kicker">Cinco pilares · Un mismo propósito</span>
            <h2>El ecosistema que impulsa <em>tu negocio digital.</em></h2>
          </div>
          <div className="rh-pillar-row" role="tablist" aria-label="Cinco pilares de consultoría">
            {SERVICES.map((service, index) => {
              const shortName = service.name;
              const subtitle = service.id === 'pilar-1' ? 'Estrategia de negocio' :
                service.id === 'pilar-2' ? 'Marca de autoridad' :
                service.id === 'pilar-3' ? 'Sistema de contenidos con IA' :
                service.id === 'pilar-4' ? 'Producto digital · jornada de 8 horas' : 'Ecosistema digital · GoHighLevel';
              return (
                <button
                  type="button"
                  className={'rh-pillar' + (selectedPilarId === service.id ? ' is-active' : '')}
                  key={service.id}
                  onClick={() => choosePilar(service.id)}
                  role="tab"
                  aria-selected={selectedPilarId === service.id}
                >
                  <span className="rh-pillar-art"><img src={PILLAR_ART[service.id]} alt={PILLAR_ART_ALT[service.id]} loading="lazy" width="1672" height="941" /></span>
                  <b>{shortName}</b>
                  <small>{subtitle}</small>
                  <span className="rh-pillar-index">{service.number} · {service.id === 'pilar-5' ? 'Implementación técnica' : 'Consultoría'}</span>
                </button>
              );
            })}
          </div>
          <div className="rh-pillar-detail" id="pilar-detail-preview">
            <div className="rh-detail-intro">
              <span className="rh-detail-label">{selectedService.number} · {selectedService.name}</span>
              <h3>{selectedCopy.promise}</h3>
              <p>{selectedCopy.output}</p>
            </div>
            <div className="rh-detail-work">
              <span className="rh-detail-label">Lo que trabajamos</span>
              <p>{selectedCopy.micro}</p>
              <details className="rh-inline-details">
                <summary>Ver alcance y entregables <b>＋</b></summary>
                <div className="rh-detail-columns">
                  <div><h4>Entregables</h4><ul>{(selectedDeliverables?.deliverables || selectedService.deliverablesTangibles || []).map((item, index) => <li key={index}>{item}</li>)}</ul></div>
                  <div><h4>Espacio y transferencia</h4><ul>{(selectedDeliverables?.notionWorkspace || []).map((item, index) => <li key={index}>{item}</li>)}{(selectedDeliverables?.aiPlatform || []).slice(0, 2).map((item, index) => <li key={'ai-' + index}>{item}</li>)}</ul></div>
                </div>
                {selectedDeliverables?.modalityNote && <p className="rh-modal-note">{selectedDeliverables.modalityNote}</p>}
              </details>
            </div>
            <div className="rh-detail-cta">
              <button type="button" className="rh-button" onClick={() => onSelectPilar(selectedService.id)}>Conocer este servicio <span>→</span></button>
            </div>
          </div>
          <p className="rh-pillar-footnote">Los pilares 01–04 se desarrollan en modalidad colaborativa. El pilar 05 corresponde a implementación tecnológica sobre GoHighLevel.</p>
        </div>
      </section>

      <section className="rh-method-band" id="metodologia-frameworks">
        <div className="rh-wrap rh-method-grid">
          <div className="rh-method-brand">
            <span>Metodología propia</span>
            <strong>CREA Y<br /><em>MONETIZA®</em></strong>
            <small>Un proceso con dirección para convertir experiencia en estructura.</small>
          </div>
          <div className="rh-method-stages">
            {METHOD_STAGES.map((stage, index) => (
              <article className="rh-method-stage" key={stage.number}>
                <div className="rh-method-stage-art"><img src={stage.image} alt="" loading="lazy" /></div>
                <b>{stage.number}. {stage.title}</b>
                <small>{stage.short}</small>
              </article>
            ))}
          </div>
        </div>
        <div className="rh-method-credit">{METHODOLOGY_CREDITS.creaYMonetiza.author} · Metodología propia CREA Y MONETIZA® · Referencias BMS de {METHODOLOGY_CREDITS.bmsFramework.authors}, adaptadas con atribución explícita.</div>
      </section>

      <section className="rh-value-band" id="que-te-llevas">
        <div className="rh-wrap rh-value-grid">
          <div className="rh-value-art"><img src={ART.strategy} alt="Portátil de cristal con gráfico ascendente: negocio estructurado y crecimiento" loading="lazy" /></div>
          <div className="rh-value-list">
            <ul>
              <li>Oferta clara y diferenciada</li>
              <li>Activos digitales y sistemas con IA</li>
              <li>Procesos que puedes dirigir</li>
              <li>Autonomía real para continuar</li>
            </ul>
          </div>
          <div className="rh-collab-art"><img src={ART.handshake} alt="Conversación comercial clara y colaboración con el cliente" loading="lazy" /></div>
          <div className="rh-collab-copy">
            <span className="rh-kicker">Pilares 01–04</span>
            <h3>Lo hacemos juntos</h3>
            <p>Consultoría estratégica. Construimos contigo la dirección y los activos; tú lideras la ejecución acordada.</p>
            <a href="#fases">Cómo trabajamos →</a>
          </div>
        </div>
      </section>

      <section className="rh-infrastructure">
        <div className="rh-wrap rh-infrastructure-grid">
          <article>
            <div className="rh-infra-art"><img src={ART.clientSystem} alt="Sistema visual para organizar información y clientes" loading="lazy" /></div>
            <div className="rh-infra-copy"><span className="rh-kicker">01 · Organización</span><h3>{CLIENT_DELIVERY_INFRASTRUCTURE.notionPortal.title}</h3><p>Un espacio privado para tus cimientos, fases, tareas, entregables aprobados y acuerdos.</p>
              <details><summary>Qué contiene <b>＋</b></summary><ul>{CLIENT_DELIVERY_INFRASTRUCTURE.notionPortal.sections.map((item, index) => <li key={index}><b>{item.name}:</b> {item.desc}</li>)}</ul></details>
            </div>
          </article>
          <article>
            <div className="rh-infra-art"><img src={ART.contentSystem} alt="Sistema de contenidos y herramientas de inteligencia artificial" loading="lazy" /></div>
            <div className="rh-infra-copy"><span className="rh-kicker">02 · Capacidad con IA</span><h3>{CLIENT_DELIVERY_INFRASTRUCTURE.aiPlatform.title}</h3><p>Herramientas y asistentes metodológicos conectados con el conocimiento estructurado de tu negocio.</p>
              <details><summary>Qué contiene <b>＋</b></summary><ul>{CLIENT_DELIVERY_INFRASTRUCTURE.aiPlatform.resources.map((item, index) => <li key={index}><b>{item.name}:</b> {item.desc}</li>)}</ul></details>
            </div>
          </article>
        </div>
      </section>

      <section className="rh-implementation-strip">
        <div className="rh-wrap rh-implementation-grid">
          <img src={ART.ghl} alt="Embudo y CRM conectados: implementación tecnológica en GoHighLevel" loading="lazy" />
          <div><span className="rh-kicker">Pilar 05 · Lo hago por ti</span><h3>La tecnología también puede quedar instalada.</h3><p>Implementación prediseñada en GoHighLevel: páginas, embudos, CRM y automatizaciones adaptadas a tu marca y oferta.</p></div>
          <button type="button" className="rh-button" onClick={() => onSelectPilar('pilar-5')}>Ver implementación <span>→</span></button>
        </div>
      </section>

      <section className="rh-phases" id="fases">
        <div className="rh-wrap rh-phases-wrap">
          <div className="rh-phase-title"><b>Fases 0–4</b><span>Un proceso con dirección para dejar de improvisar.</span></div>
          <div className="rh-phase-row">
            {PROCESS_5_STEPS.map((step, index) => (
              <article className="rh-phase" key={step.step}>
                <img src={METHOD_STAGES[index].image} alt="" loading="lazy" />
                <span>Fase {step.step}</span>
                <b>{index === 0 ? 'Radiografía del negocio' : index === 1 ? 'Diagnóstico y brechas' : index === 2 ? 'Estrategia y oferta' : index === 3 ? 'Activos y sistemas con IA' : 'Transferencia y autonomía'}</b>
              </article>
            ))}
          </div>
          <div className="rh-phase-highlight">
            <img src={ART.compass} alt="Brújula de cristal: autonomía y dirección" loading="lazy" />
            <div><span>Fase 04 · Autonomía</span><b>Construyes un negocio digital que puedes dirigir por tu cuenta.</b></div>
          </div>
        </div>
      </section>

      <section className="rh-responsibilities" id="alcance">
        <div className="rh-wrap rh-responsibility-grid">
          <div className="rh-responsibility-lead"><span className="rh-kicker">Alcance y responsabilidades</span><h2>Trabajamos juntos con <em>alcance claro.</em></h2><p>Responsabilidades transparentes desde el primer día.</p></div>
          <article>
            <img src={ART.handshake} alt="" loading="lazy" />
            <h3>Lo que hacemos juntos</h3>
            <ul><li>Analizar tu negocio y brechas</li><li>Diseñar la estrategia y oferta</li><li>Crear entregables acordados</li><li>Documentar y orientar tus decisiones</li></ul>
          </article>
          <article>
            <img src={ART.diagnosis} alt="" loading="lazy" />
            <h3>Lo que queda instalado</h3>
            <ul><li>Oferta clara y posicionamiento sólido</li><li>Ruta priorizada de decisiones</li><li>Activos y flujos documentados</li><li>Autonomía para continuar</li></ul>
          </article>
          <article>
            <img src={ART.ghl} alt="" loading="lazy" />
            <h3>Lo que no prometemos</h3>
            <ul className="rh-no-promises"><li>Cifras de ventas garantizadas</li><li>Viralidad o volumen de seguidores</li><li>Resultados automáticos sin acción</li><li>Disponibilidad operativa ilimitada</li></ul>
          </article>
        </div>
        <div className="rh-wrap rh-scope-more">
          <details>
            <summary>Ver criterios completos de encaje, alcance y límites <b>＋</b></summary>
            <div className="rh-scope-detail-grid">
              <div><h4>Para quién es</h4><ul>{INCLUDED_NOT_INCLUDED.forWhom.map((item, index) => <li key={index}>{item}</li>)}</ul></div>
              <div><h4>Para quién no es</h4><ul>{INCLUDED_NOT_INCLUDED.notForWhom.map((item, index) => <li key={index}>{item}</li>)}</ul></div>
              <div><h4>Qué incluye</h4><ul>{INCLUDED_NOT_INCLUDED.includes.map((item, index) => <li key={index}>{item}</li>)}</ul></div>
              <div><h4>Qué no incluye</h4><ul>{INCLUDED_NOT_INCLUDED.notIncludes.map((item, index) => <li key={index}>{item}</li>)}</ul></div>
            </div>
          </details>
        </div>
      </section>

      <section className="rh-principles">
        <div className="rh-wrap">
          <div className="rh-principles-heading"><span className="rh-kicker">Principios de consultoría</span><h2>Trabajar con criterio cambia <em>las decisiones.</em></h2></div>
          <div className="rh-principles-row">
            {CONSULTING_PRINCIPLES.slice(0,4).map((item, index) => {
              const arts = [ART.chess, ART.handshake, ART.contentSystem, ART.system];
              return <article key={index}><img src={arts[index]} alt="" loading="lazy" /><b>{item.title}</b><p>{item.description}</p></article>;
            })}
          </div>
        </div>
      </section>

      <section className="rh-credibility" id="sobre-patricia-trayectoria">
        <div className="rh-wrap">
          <div className="rh-credibility-head">
            <div><span className="rh-kicker">Mi trayectoria respalda tu proceso</span><h2>Experiencia profesional que conecta <em>negocio, territorio y marketing digital.</em></h2></div>
            <a href="#trayectoria-completa">Ver trayectoria completa ↓</a>
          </div>
          <div className="rh-credibility-stats">
            <div><b>30</b><span>Años de trayectoria<br />profesional</span></div>
            <div><b>+9</b><span>Años en marketing<br />digital y negocios</span></div>
            <div><b>40</b><span>Organizaciones fortalecidas<br />en 11 municipios</span></div>
            <div><b>2</b><span>Publicaciones<br />coautoría CISP</span></div>
          </div>
          <div className="rh-credibility-detail" id="trayectoria-completa">
            <div className="rh-career-photo"><img src={ART.hero} alt="Patricia Loaiza junto a piezas de ajedrez de cristal transparentes y rojas" loading="lazy" /></div>
            <div className="rh-career-timeline">
              {journey.map((item) => (
                <article key={item.id}><span>{item.period.split(' · ')[0]}</span><b>{item.organization}</b><small>{item.tag}</small></article>
              ))}
            </div>
          </div>
          <div className="rh-credentials">
            {FORMACION_ACADEMICA.map((item, index) => (
              <div key={index}><b>{item.title}</b><span>{item.institution} · {item.status || item.year}</span>{item.credentialUrl && <a href={item.credentialUrl} target="_blank" rel="noopener noreferrer">Ver insignia ↗</a>}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="rh-faq" id="consultorio-faqs">
        <div className="rh-wrap rh-faq-grid">
          <div className="rh-faq-intro"><span className="rh-kicker">Preguntas frecuentes</span><h2>Sobre la consultoría de <em>marketing y negocios.</em></h2><p>Respuestas para entender el proceso y decidir con claridad.</p></div>
          <div className="rh-faq-content">
            <div className="rh-faq-tabs">
              <button type="button" className={faqMode === 'service' ? 'active' : ''} onClick={() => { setFaqMode('service'); setActiveFaqIndex(0); }}>Contratación <span>05</span></button>
              <button type="button" className={faqMode === 'strategic' ? 'active' : ''} onClick={() => { setFaqMode('strategic'); setActiveFaqIndex(0); }}>Consultorio estratégico <span>10</span></button>
            </div>
            {faqMode === 'service' ? shortServiceFaqs.map((faq, index) => (
              <details className="rh-faq-item" key={faq.question} open={activeFaqIndex === index}>
                <summary onClick={(event) => { event.preventDefault(); setActiveFaqIndex(activeFaqIndex === index ? -1 : index); }}>{faq.question}<b>{activeFaqIndex === index ? '⌃' : '⌄'}</b></summary>
                {activeFaqIndex === index && <p>{faq.answer}</p>}
              </details>
            )) : strategicQuestions.map((faq, index) => (
              <details className="rh-faq-item" key={faq.id} open={activeFaqIndex === index}>
                <summary onClick={(event) => { event.preventDefault(); setActiveFaqIndex(activeFaqIndex === index ? -1 : index); }}>{faq.question}<b>{activeFaqIndex === index ? '⌃' : '⌄'}</b></summary>
                {activeFaqIndex === index && <div className="rh-faq-answer"><p>{faq.excerpt}</p><p>{faq.howICanHelp}</p></div>}
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="rh-resources" id="recursos">
        <div className="rh-wrap">
          <div className="rh-resources-heading"><span className="rh-kicker">Recursos para continuar</span><h2>Explora el siguiente paso <em>con intención.</em></h2></div>
          <div className="rh-resource-row">
            <a href={BRAND_INFO.prediagnosticoUrl} target="_blank" rel="noopener noreferrer"><img src={ART.diagnosis} alt="" loading="lazy" /><b>Prediagnóstico oficial</b><span>Identifica brechas y define tu prioridad.</span><i>Comenzar →</i></a>
            <a href="./pages/crea-y-monetiza.html"><img src={ART.method} alt="" loading="lazy" /><b>CREA Y MONETIZA®</b><span>Conoce la metodología y sus fases.</span><i>Explorar →</i></a>
            <a href="#cinco-pilares"><img src={ART.handshake} alt="" loading="lazy" /><b>Cinco pilares</b><span>Revisa las áreas de consultoría e implementación.</span><i>Ver servicios →</i></a>
            <a href="#consultorio-faqs"><img src={ART.compass} alt="" loading="lazy" /><b>Consultorio estratégico</b><span>Profundiza en preguntas de negocio.</span><i>Consultar →</i></a>
          </div>
        </div>
      </section>

      <section className="rh-final-cta" id="prediagnostico">
        <div className="rh-wrap rh-final-grid">
          <div className="rh-final-compass"><img src={ART.compass} alt="Brújula de cristal rojo: tu punto de partida estratégico" loading="lazy" /></div>
          <div className="rh-final-copy">
            <span className="rh-kicker">El siguiente paso</span>
            <h2>¿Cuál es tu punto de partida?</h2>
            <p>Descúbrelo con mi prediagnóstico estratégico y define qué necesitas resolver primero en tu negocio.</p>
            <a className="rh-button" href={BRAND_INFO.prediagnosticoUrl} target="_blank" rel="noopener noreferrer">Haz tu prediagnóstico ahora <span>→</span></a>
          </div>
        </div>
      </section>
    </div>
  );
};
