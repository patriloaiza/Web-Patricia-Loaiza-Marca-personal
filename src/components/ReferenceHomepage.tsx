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
  strategy: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/resultado-base-dirigir.png',
  authority: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/pilar-02-autoridad-3d.png',
  demand: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/pilar-03-contenidos-3d.png',
  product: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/Pilar-4-Jornada-de-Negocio-Digital-set-8.jpg',
  system: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/Pilar-5-Ecosistema-Digital-Llave-en-Mano-set-8.jpg',
  diagnosis: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/portada-prediagnostico-consultoria-sin-logo.png',
  method: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/metodologia-crea-y-monetiza-patricia-loaiza.png',
  methodInfographic: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/metodologia-crea-y-monetiza-patricia-loaiza.png',
  compass: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/portada-editorial-jornada-negocios-digitales.png',
  handshake: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/lo-hacemos-juntos.png',
  contentSystem: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/sistema-de-contenidos-con-ia-estrategia-editorial.webp',
  clientSystem: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/25-portada-como-organizar-mis-clientes-patricia-loaiza-scaled.jpg',
  ghl: 'https://soypatricialoaiza.com/wp-content/uploads/2026/12/implementa-ghl-patricia-loaiza.png'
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

const PHASE_ICON_URLS = [
  'https://soypatricialoaiza.com/wp-content/uploads/2026/12/fase-00-onboarding.webp',
  'https://soypatricialoaiza.com/wp-content/uploads/2026/12/fase-01-diagnostico.webp',
  'https://soypatricialoaiza.com/wp-content/uploads/2026/12/fase-02-estrategia.webp',
  'https://soypatricialoaiza.com/wp-content/uploads/2026/12/fase-03-activos-ia.webp',
  'https://soypatricialoaiza.com/wp-content/uploads/2026/12/fase-04-offboarding.webp'
];

const PhaseCrystalIcon: React.FC<{ index: number }> = ({ index }) => (
  <div className="rh-phase-crystal-art" aria-hidden="true">
    <img src={PHASE_ICON_URLS[index]} alt="" width="220" height="260" loading="lazy" />
  </div>
);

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
            <h1>Convierte tu experiencia en un <em>negocio digital</em> con estructura</h1>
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
              <h2>CREA Y MONETIZA: comprende, decide, construye y transfiere</h2>
              <p>Una metodología de consultoría que conecta el diagnóstico de tu negocio con una estrategia, cinco pilares de intervención y activos que te permiten continuar con autonomía</p>
              <a href="./pages/crea-y-monetiza.html">Explorar la metodología completa <span>→</span></a>
              <small>CREA Y MONETIZA® es una metodología propia de Patricia Loaiza que integra herramientas y enfoques de referentes del marketing y las ventas de Hispanoamérica.</small>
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
                    <span className="rh-phase-number">FASE {step.step}</span>
                    <b>{METHOD_STAGES[index].title}</b>
                  </div>
                  <div className="rh-phase-details">
                    <b className="rh-phase-details-label">Ver qué ocurre</b>
                    <div>
                      <p><strong>Trabajo:</strong> {step.action}</p>
                      <p><strong>Resultado:</strong> {step.output}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="rh-value-band rh-transformation" id="que-te-llevas">
        <div className="rh-wrap">
          <div className="rh-transformation-hero">
            <div className="rh-transformation-heading">
              <span className="rh-kicker">Lo que cambia después del proceso</span>
              <h2>De tener experiencia a dirigir un <em>negocio con estructura</em></h2>
              <p>No te llevas más tareas sueltas. Te llevas decisiones claras, activos conectados y una ruta para avanzar.</p>
            </div>
            <div className="rh-transformation-hero-art">
              <img src="https://soypatricialoaiza.com/wp-content/uploads/2026/12/01-visual-encabezado-ajedrez.png" alt="Reina roja de cristal y gráfico ascendente que representan dirección y crecimiento del negocio" loading="lazy" />
            </div>
          </div>
          <div className="rh-transformation-services">
            <article className="rh-transformation-consulting">
              <div className="rh-transformation-consulting-heading">
                <span className="rh-transformation-redline"></span>
                <span>CONSULTORÍA · 4 SERVICIOS PARA CONSTRUIR TU NEGOCIO DIGITAL</span>
              </div>
              <div className="rh-transformation-products">
                <article>
                  <img src="https://soypatricialoaiza.com/wp-content/uploads/2026/12/01-crea-valor.png" alt="Icono 3D de una diana roja con una flecha" loading="lazy" />
                  <h3>CREA VALOR</h3>
                  <span className="rh-transformation-pillar">PILAR 01 · ESTRATEGIA DE NEGOCIO</span>
                  <p>Define un modelo de negocio rentable y una oferta clara, alineada con tu experiencia.</p>
                </article>
                <article>
                  <img src="https://soypatricialoaiza.com/wp-content/uploads/2026/12/02-crea-autoridad.png" alt="Icono 3D de una gema roja de cristal" loading="lazy" />
                  <h3>CREA AUTORIDAD</h3>
                  <span className="rh-transformation-pillar">PILAR 02 · MARCA DE AUTORIDAD</span>
                  <p>Posiciona tu experiencia con una marca de autoridad diferenciada y confiable.</p>
                </article>
                <article>
                  <img src="https://soypatricialoaiza.com/wp-content/uploads/2026/12/03-crea-demanda.png" alt="Icono 3D de una ventana de vídeo con símbolo de reproducción" loading="lazy" />
                  <h3>CREA DEMANDA</h3>
                  <span className="rh-transformation-pillar">PILAR 03 · SISTEMA DE CONTENIDOS</span>
                  <p>Diseña un sistema de contenido estratégico que atrae, educa y genera oportunidades.</p>
                </article>
                <article>
                  <img src="https://soypatricialoaiza.com/wp-content/uploads/2026/12/04-crea-conversion.png" alt="Icono 3D de calendario con marca de verificación" loading="lazy" />
                  <h3>CREA CONVERSIÓN</h3>
                  <span className="rh-transformation-pillar">PILAR 04 · JORNADA DE NEGOCIO DIGITAL</span>
                  <p>Estructura la ruta de conversión y tu producto digital mínimo viable, listo para presentarlo.</p>
                </article>
              </div>
            </article>
            <article className="rh-transformation-implementation">
              <div className="rh-transformation-implementation-art">
                <img src={ART.ghl} alt="Ecosistema digital con embudo, CRM y automatizaciones conectadas en GoHighLevel" loading="lazy" />
              </div>
              <div className="rh-transformation-implementation-copy">
                <span className="rh-transformation-redline"></span>
                <span className="rh-transformation-implementation-kicker">IMPLEMENTACIÓN · PILAR 05</span>
                <h3>CREA Y MONETIZA <em>CON GoHighLevel</em></h3>
                <p>Implementación llave en mano de tu ecosistema digital en GoHighLevel: páginas, embudos, CRM y automatizaciones adaptadas a tu marca y oferta.</p>
              </div>
            </article>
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
