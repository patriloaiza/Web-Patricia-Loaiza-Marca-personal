import React, { useMemo, useState } from 'react';
import {
  BRAND_INFO,
  SERVICES,
  PROCESS_5_STEPS,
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
  methodInfographic: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/infografia-metodologia-crea-y-monetiza-cinco-pilares.webp',
  compass: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/portada-editorial-jornada-negocios-digitales.png',
  handshake: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/01-portada-como-vender-sin-presionar-al-cliente-v2.png',
  contentSystem: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/sistema-de-contenidos-con-ia-estrategia-editorial.webp',
  clientSystem: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/25-portada-como-organizar-mis-clientes-patricia-loaiza-scaled.jpg',
  ghl: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/implementacion-gohighlevel-embudo-crm.webp'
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

const PILLAR_CARD_COPY: Record<string, { title: string; description: string }> = {
  'pilar-1': {
    title: 'Estrategia de negocio para profesionales',
    description: 'Ordena tu modelo, convierte tu experiencia en una oferta clara y decide qué hacer primero'
  },
  'pilar-2': {
    title: 'Marca personal de autoridad',
    description: 'Haz visible tu criterio, fortalece tu posicionamiento y explica con claridad por qué elegirte'
  },
  'pilar-3': {
    title: 'Sistema de contenidos con IA',
    description: 'Crea contenido con tu voz y una estrategia alineada con tus objetivos comerciales'
  },
  'pilar-4': {
    title: 'Un producto digital listo para lanzar',
    description: 'En una jornada intensiva de 8 horas, convierte tu conocimiento en un producto de pago y prepara su recorrido de venta y entrega'
  },
  'pilar-5': {
    title: 'Un ecosistema digital conectado',
    description: 'Conecta tu web, embudos, CRM y automatizaciones en GoHighLevel para gestionar prospectos y clientes desde un solo sistema'
  }
};

const METHOD_STAGES = [
  { number: '00', title: 'Onboarding', short: 'Contexto, expectativas y acuerdos', image: ART.handshake },
  { number: '01', title: 'Diagnóstico inicial', short: 'Brechas, prioridades y oportunidades', image: ART.diagnosis },
  { number: '02', title: 'Estrategia y consultoría', short: 'Investigación y decisiones de negocio', image: ART.chess },
  { number: '03', title: 'Activos de IA', short: 'Herramientas y recursos con criterio', image: ART.contentSystem },
  { number: '04', title: 'Offboarding', short: 'Transferencia y autonomía para continuar', image: ART.system }
];

const PhaseCrystalIcon: React.FC<{ index: number }> = ({ index }) => {
  const common = { stroke: '#B2030A', strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg className="rh-phase-crystal-svg" viewBox="0 0 180 132" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="phaseGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".95"/><stop offset=".45" stopColor="#f4d9d2" stopOpacity=".55"/><stop offset="1" stopColor="#fff" stopOpacity=".85"/></linearGradient>
        <linearGradient id="phaseRed" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff7b7f"/><stop offset=".5" stopColor="#E40714"/><stop offset="1" stopColor="#8f0008"/></linearGradient>
        <filter id="phaseShadow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3"/></filter>
      </defs>
      <ellipse cx="90" cy="119" rx="52" ry="6" fill="#7d2b2b" opacity=".12" filter="url(#phaseShadow)"/>
      {index === 0 && <g>
        <path d="M47 38h30v19h18V38h31v31h-18v18H90V69H77v18H47V69H29V50h18z" fill="url(#phaseGlass)" stroke="#d8aaa0" strokeWidth="2"/>
        <path d="M105 22h29v18h17v29h-17v17h-29V69H88V40h17z" fill="url(#phaseRed)" opacity=".9" stroke="#a80c15" strokeWidth="2"/>
        <path d="M54 43l17 0M112 28l15 0" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".9"/>
      </g>}
      {index === 1 && <g>
        <circle cx="78" cy="58" r="35" fill="url(#phaseGlass)" stroke="#d5aaa1" strokeWidth="5"/>
        <circle cx="78" cy="58" r="27" fill="none" stroke="#fff" strokeWidth="3" opacity=".9"/>
        <path d="M103 84l31 29q7 6 12-1l-5-8-28-29" fill="url(#phaseRed)" stroke="#aa1017" strokeWidth="2"/>
        <path d="M62 69V57h9v12m7 0V48h9v21m7 0V40h8v29" fill="none" {...common}/>
      </g>}
      {index === 2 && <g>
        <circle cx="90" cy="64" r="43" fill="url(#phaseGlass)" stroke="#d8aaa0" strokeWidth="5"/>
        <circle cx="90" cy="64" r="34" fill="none" stroke="#fff" strokeWidth="2"/>
        <path d="M90 28l9 30-9 42-9-42z" fill="url(#phaseRed)" stroke="#9d0a12" strokeWidth="1.5"/>
        <path d="M54 64l29-8 14 8-14 8z" fill="#fff" opacity=".8" stroke="#c89d94" strokeWidth="1"/>
        <circle cx="90" cy="64" r="5" fill="#fff" stroke="#B2030A" strokeWidth="2"/>
      </g>}
      {index === 3 && <g>
        <path d="M55 34l35-17 35 17v42l-35 18-35-18z" fill="url(#phaseGlass)" stroke="#d4aaa0" strokeWidth="2"/>
        <path d="M90 17l35 17-35 19-35-19z" fill="#fff" fillOpacity=".75" stroke="#d4aaa0" strokeWidth="2"/>
        <path d="M90 53v41l35-18V34z" fill="url(#phaseRed)" opacity=".88" stroke="#a30b13" strokeWidth="2"/>
        <path d="M55 34l35 19v41L55 76z" fill="#fff" fillOpacity=".42" stroke="#d4aaa0" strokeWidth="2"/>
        <text x="90" y="69" textAnchor="middle" fontSize="19" fontWeight="900" fill="#fff">IA</text>
        <circle cx="43" cy="45" r="5" fill="#E40714"/><circle cx="137" cy="45" r="5" fill="#E40714"/><path d="M48 45h7m70 0h7" stroke="#E40714" strokeWidth="2"/>
      </g>}
      {index === 4 && <g>
        <path d="M43 31q24-12 47 5v65q-23-17-47-5z" fill="url(#phaseGlass)" stroke="#d4aaa0" strokeWidth="2"/>
        <path d="M137 31q-24-12-47 5v65q23-17 47-5z" fill="url(#phaseGlass)" stroke="#d4aaa0" strokeWidth="2"/>
        <path d="M90 36v65" stroke="#B2030A" strokeWidth="2"/>
        {[0,1,2].map(n=><g key={n} stroke="#d8aaa0" strokeWidth="2"><path d={`M53 ${48+n*14}h26M101 ${48+n*14}h26`}/></g>)}
        <path d="M117 19l6 7 13-16" fill="none" stroke="#E40714" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
      </g>}
      <path d="M26 111q64 13 128 0" fill="none" stroke="#dcbab2" strokeWidth="2" opacity=".65"/>
    </svg>
  );
};

export const ReferenceHomepage: React.FC<ReferenceHomepageProps> = ({ onSelectPilar }) => {
  const [faqMode, setFaqMode] = useState<'service' | 'strategic'>('service');
  const [activeFaqIndex, setActiveFaqIndex] = useState<number>(0);

  const shortServiceFaqs = PEOPLE_ALSO_ASK_FAQS.slice(0, 5);
  const strategicQuestions = STRATEGIC_QUESTIONS.slice(0, 10);

  const journey = useMemo(() => [...HITOS_EVOLUCION].reverse(), []);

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

      <section className="rh-pillars rh-services-showcase" id="cinco-pilares">
        <div className="rh-wrap">
          <div className="rh-services-heading">
            <span className="rh-services-kicker">Servicios de consultoría</span>
            <h2>Cinco servicios para estructurar, posicionar y hacer crecer tu negocio</h2>
            <p>Descubre con el prediagnóstico qué atender primero y qué servicio te conviene</p>
          </div>
          <div className="rh-services-grid">
            {SERVICES.map((service) => {
              const copy = PILLAR_CARD_COPY[service.id];
              return (
                <article className="rh-service-card" key={service.id}>
                  <div className="rh-service-image">
                    <img
                      src={PILLAR_ART[service.id]}
                      alt={PILLAR_ART_ALT[service.id]}
                      loading="lazy"
                      width="1672"
                      height="941"
                    />
                  </div>
                  <div className="rh-service-content">
                    <span className="rh-service-tag">{service.number} · {service.name}</span>
                    <h3>{copy.title}</h3>
                    <p>{copy.description}</p>
                    <button type="button" onClick={() => onSelectPilar(service.id)}>
                      Conocer el servicio <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="rh-services-footnote">
            En los servicios estratégicos trabajamos juntos: analizamos, decidimos y construimos los entregables; la ejecución acordada corresponde al cliente. La implementación técnica llave en mano se aborda en CREA Y MONETIZA CON GOHIGHLEVEL.
          </div>
        </div>
      </section>

      <section className="rh-method-visual" id="metodologia-frameworks">
        <div className="rh-wrap">
          <div className="rh-method-intro">
            <div className="rh-method-copy">
              <span className="rh-kicker">Metodología propia</span>
              <h2>CREA Y MONETIZA®: comprende, decide, construye y transfiere</h2>
              <p>Una metodología de consultoría que conecta el diagnóstico de tu negocio con una estrategia, cinco pilares de intervención y activos que te permiten continuar con autonomía</p>
              <a href="./pages/crea-y-monetiza.html">Explorar la metodología completa <span>→</span></a>
              <small>CREA Y MONETIZA® es una metodología propia de Patricia Loaiza. Integra herramientas y marcos de referencia con atribución explícita</small>
            </div>
            <figure className="rh-method-infographic">
              <img
                src={ART.methodInfographic}
                alt="Infografía circular CREA Y MONETIZA®: cinco pilares conectados —estrategia de negocio, marca de autoridad, sistema de contenidos con IA, jornada de negocio digital y ecosistema digital llave en mano— con una reina roja de cristal"
                width="768"
                height="512"
                loading="lazy"
              />
              <figcaption>Los cinco pilares que articulan la transformación de tu negocio</figcaption>
            </figure>
          </div>
          <div className="rh-method-process">
            <div className="rh-method-process-heading">
              <span className="rh-kicker">Cómo trabajamos contigo</span>
              <h3>Cinco fases para pasar de la claridad a la autonomía</h3>
            </div>
            <div className="rh-method-process-grid">
              {PROCESS_5_STEPS.map((step, index) => (
                <article className="rh-method-process-card" key={step.step}>
                  <div className="rh-phase-art"><PhaseCrystalIcon index={index} /></div>
                  <div className="rh-method-process-top">
                    <span>FASE {step.step}</span>
                    <b>{METHOD_STAGES[index].title}</b>
                  </div>
                  <p>{METHOD_STAGES[index].short}</p>
                  <details>
                    <summary>Ver qué ocurre <b>＋</b></summary>
                    <div>
                      <p><strong>Trabajo:</strong> {step.action}</p>
                      <p><strong>Resultado:</strong> {step.output}</p>
                    </div>
                  </details>
                </article>
              ))}
            </div>
          </div>
          <div className="rh-method-credit">
            <span>Metodología propia de Patricia Loaiza</span>
            <i aria-hidden="true"></i>
            <span>Marcos BMS de {METHODOLOGY_CREDITS.bmsFramework.authors}, adaptados con atribución explícita</span>
          </div>
        </div>
      </section>

      <section className="rh-value-band rh-transformation" id="que-te-llevas">
        <div className="rh-wrap">
          <div className="rh-transformation-heading">
            <span className="rh-kicker">Lo que cambia después del proceso</span>
            <h2>De tener experiencia a dirigir un <em>negocio con estructura.</em></h2>
            <p>No te llevas más tareas sueltas. Te llevas decisiones claras, activos conectados y una ruta para avanzar.</p>
          </div>
          <div className="rh-transformation-grid">
            <article className="rh-transformation-outcome">
              <div className="rh-transformation-art">
                <img src={ART.strategy} alt="Estructura digital representada por un portátil de cristal y un gráfico ascendente" loading="lazy" />
              </div>
              <div className="rh-transformation-copy">
                <span className="rh-transformation-label">EL RESULTADO</span>
                <h3>Una base que puedes dirigir</h3>
                <ul>
                  <li><b>Oferta definida</b><span>Sabes qué vendes, a quién y cómo explicarlo.</span></li>
                  <li><b>Activos con propósito</b><span>Contenido y recursos alineados con tu estrategia.</span></li>
                  <li><b>Procesos claros</b><span>Una ruta documentada para decidir y avanzar.</span></li>
                </ul>
              </div>
            </article>
            <article className="rh-transformation-collaboration">
              <div className="rh-transformation-collab-art">
                <img src={ART.handshake} alt="Símbolo visual de colaboración y trabajo conjunto" loading="lazy" />
              </div>
              <div className="rh-transformation-collab-copy">
                <span className="rh-transformation-label">PILARES 01–04 · CONSULTORÍA</span>
                <h3>Lo hacemos juntos.</h3>
                <p>Yo aporto análisis, dirección estratégica y desarrollo de los entregables acordados. Tú lideras la implementación y las decisiones de tu negocio con una ruta clara.</p>
                <a href="#fases">Conoce cómo trabajamos <span aria-hidden="true">→</span></a>
              </div>
            </article>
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
