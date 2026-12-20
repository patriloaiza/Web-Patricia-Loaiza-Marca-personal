import React from 'react';
import { Lightbulb, Gem, Megaphone, PackageCheck, Workflow, ArrowRight, Compass, Target, Layers, Sparkles } from 'lucide-react';

const steps = [
  { n: '01', title: 'CREA VALOR', text: 'Ordena tu conocimiento en una oferta clara.', icon: Gem, image: 'https://blog.soypatricialoaiza.com/wp-content/uploads/2026/12/portada-editorial-estrategia-de-negocio.webp' },
  { n: '02', title: 'CREA AUTORIDAD', text: 'Haz visible tu experiencia y diferenciación.', icon: Target, image: 'https://blog.soypatricialoaiza.com/wp-content/uploads/2026/12/portada-editorial-marca-de-autoridad.png' },
  { n: '03', title: 'CREA DEMANDA', text: 'Convierte tus ideas en conversaciones relevantes.', icon: Megaphone, image: 'https://blog.soypatricialoaiza.com/wp-content/uploads/2026/12/portada-editorial-sistema-de-contenidos-ia.png' },
  { n: '04', title: 'CREA Y LANZA', text: 'Lleva tu conocimiento a un producto digital.', icon: PackageCheck, image: 'https://blog.soypatricialoaiza.com/wp-content/uploads/2026/12/portada-editorial-jornada-negocios-digitales.png' },
  { n: '05', title: 'CREA Y MONETIZA', text: 'Conecta páginas, CRM y automatizaciones.', icon: Workflow, image: 'https://blog.soypatricialoaiza.com/wp-content/uploads/2026/12/ecosistema-digital-embudo-crm.png' },
];

export const VisualTransformationSection: React.FC = () => (
  <>
    <section className="py-16 sm:py-20 bg-[#F5EDE8] border-b border-[#eadbd2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 bg-[#E40714]" />
              <span className="text-[11px] font-bold uppercase tracking-[.18em] text-neutral-700">De experiencia a negocio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black leading-[1.05] text-[#141414] mb-5">
              Tu conocimiento tiene valor. <span className="text-[#E40714]">Démosle estructura.</span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed mb-6">
              No se trata de publicar más ni de sumar herramientas. Se trata de conectar lo que sabes con una oferta, una marca y un sistema comercial.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B2030A]">
              <Compass className="w-4 h-4" /> Una ruta estratégica, no acciones aisladas
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="relative bg-white/80 border border-white p-5 sm:p-7 shadow-[0_18px_55px_rgba(80,35,25,.08)]">
              <div className="absolute top-0 left-0 w-2 h-full bg-[#E40714]" />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 items-stretch">
                <div className="col-span-2 sm:col-span-1 flex flex-col items-center justify-center text-center p-4 bg-[#141414] text-white min-h-[150px]">
                  <Lightbulb className="w-8 h-8 text-[#F36B70] mb-3" />
                  <span className="text-[10px] uppercase tracking-widest text-neutral-300 mb-1">Punto de partida</span>
                  <strong className="text-sm leading-tight">Tu experiencia</strong>
                </div>
                <div className="hidden sm:flex items-center justify-center text-[#E40714]"><ArrowRight className="w-6 h-6" /></div>
                <div className="col-span-2 sm:col-span-1 flex flex-col items-center justify-center text-center p-4 bg-[#F8E8E3] min-h-[150px]">
                  <Gem className="w-8 h-8 text-[#B2030A] mb-3" />
                  <span className="text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Se convierte en</span>
                  <strong className="text-sm leading-tight text-[#141414]">Una oferta clara</strong>
                </div>
                <div className="col-span-2 sm:col-span-1 flex flex-col items-center justify-center text-center p-4 bg-[#F8E8E3] min-h-[150px]">
                  <Target className="w-8 h-8 text-[#B2030A] mb-3" />
                  <span className="text-[10px] uppercase tracking-widest text-neutral-600 mb-1">Se hace visible</span>
                  <strong className="text-sm leading-tight text-[#141414]">Autoridad y demanda</strong>
                </div>
                <div className="col-span-2 sm:col-span-1 flex flex-col items-center justify-center text-center p-4 bg-[#141414] text-white min-h-[150px]">
                  <Workflow className="w-8 h-8 text-[#F36B70] mb-3" />
                  <span className="text-[10px] uppercase tracking-widest text-neutral-300 mb-1">Se conecta en</span>
                  <strong className="text-sm leading-tight">Un sistema comercial</strong>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-4">
                <span className="text-[10px] font-bold uppercase tracking-[.16em] text-neutral-500">CREA Y MONETIZA®</span>
                <span className="text-xs font-semibold text-[#B2030A]">Estrategia · Autoridad · Demanda · Sistema</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 bg-[#E40714]" />
            <span className="text-[11px] font-bold uppercase tracking-[.18em] text-neutral-600">Cinco pilares conectados</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#141414] leading-tight mb-3">Cada pieza cumple una función en tu negocio.</h2>
          <p className="text-sm sm:text-base text-neutral-600">Un recorrido que empieza por la estrategia y puede llegar hasta la implementación de tu ecosistema digital.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <article key={step.n} className="group bg-[#FAF7F5] border border-[#eadbd2] overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                <div className="relative aspect-[5/4] overflow-hidden bg-[#F5EDE8]">
                  <img src={step.image} alt={step.title + ': ilustración conceptual de la línea visual de Patricia Loaiza.'} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500" />
                  <span className="absolute top-3 left-3 bg-[#E40714] text-white text-[10px] font-black px-2 py-1">{step.n}</span>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-4 h-4 text-[#E40714]" />
                    <h3 className="text-xs font-black tracking-wide text-[#141414]">{step.title}</h3>
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed">{step.text}</p>
                </div>
                {index < steps.length - 1 && <div className="hidden lg:flex justify-end px-3 pb-3 text-[#E40714]"><ArrowRight className="w-4 h-4" /></div>}
              </article>
            );
          })}
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-3 text-xs text-neutral-600">
          <Sparkles className="w-4 h-4 text-[#E40714]" />
          <span>Los pilares 1 al 4 se trabajan en modalidad colaborativa. El pilar 5 corresponde a implementación tecnológica.</span>
        </div>
      </div>
    </section>
  </>
);
