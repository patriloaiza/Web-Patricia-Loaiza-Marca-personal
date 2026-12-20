import React, { useState } from 'react';
import { PROCESS_5_STEPS } from '../data/content.ts';
import { ArrowRight, Plus, Minus, ClipboardList, ScanSearch, Compass, Sparkles, Flag } from 'lucide-react';

const phaseVisuals = [
  { Icon: ClipboardList, name: 'Contexto y acuerdos', detail: 'Punto de partida' },
  { Icon: ScanSearch, name: 'Brechas y prioridades', detail: 'Lectura del negocio' },
  { Icon: Compass, name: 'Dirección estratégica', detail: 'Decisiones y ruta' },
  { Icon: Sparkles, name: 'Herramientas inteligentes', detail: 'Activos de IA' },
  { Icon: Flag, name: 'Transferencia y autonomía', detail: 'Cierre del proceso' },
];

export const Process5StepsSection: React.FC = () => {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="como-trabajo" className="relative overflow-hidden py-20 sm:py-24 bg-[#F6ECE7] border-b border-[#E7D8D1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-[2px] bg-[#E40714]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-700">Cómo trabajamos contigo</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-serif text-[#171414] leading-[1.08] tracking-tight">
              Cinco fases para pasar de la claridad a la autonomía
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-neutral-600">
            CREA Y MONETIZA organiza el acompañamiento en un recorrido con principio, decisiones y cierre. Primero entendemos tu realidad; después definimos qué necesita tu negocio y dejamos los recursos documentados para que puedas continuar.
          </p>
        </div>

        <div className="relative mb-9">
          <div className="hidden lg:block absolute left-[9%] right-[9%] top-[82px] h-px bg-gradient-to-r from-[#E40714]/20 via-[#B2030A]/70 to-[#E40714]/20" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROCESS_5_STEPS.map((step, idx) => {
              const visual = phaseVisuals[idx];
              const Icon = visual.Icon;
              const isOpen = expanded === idx;
              return (
                <article key={step.step} className={`relative flex flex-col min-h-full rounded-[18px] border border-[#E7D8D1] border-t-[3px] border-t-[#E40714] bg-white/90 shadow-[0_10px_30px_rgba(70,35,30,0.06)] transition-all duration-300 ${isOpen ? 'ring-1 ring-[#E40714]/25 shadow-[0_14px_34px_rgba(70,35,30,0.11)]' : 'hover:-translate-y-1'}`}>
                  <div className="px-5 pt-5 pb-4 flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-extrabold tracking-[0.18em] text-[#B2030A]">FASE {step.step}</span>
                      <span className="text-[10px] font-semibold tracking-wider text-neutral-400">0{idx + 1} / 05</span>
                    </div>

                    <div className="relative mx-auto mb-3 flex h-[112px] items-center justify-center">
                      <div className="absolute bottom-2 h-7 w-28 rounded-[50%] border border-white/90 bg-gradient-to-b from-white/80 via-[#F5D9D4]/65 to-[#D6B7B0]/30 shadow-[0_9px_16px_rgba(105,54,49,0.12)]" />
                      <div className="absolute bottom-5 h-[72px] w-[72px] rounded-[24px] border border-white/90 bg-gradient-to-br from-white/80 via-[#FBE9E5]/50 to-[#E40714]/15 shadow-[inset_0_1px_8px_rgba(255,255,255,0.95),0_8px_18px_rgba(150,45,45,0.12)] backdrop-blur-sm rotate-[-8deg]" />
                      <div className="relative z-10 flex h-[66px] w-[66px] items-center justify-center rounded-[20px] border border-white/90 bg-gradient-to-br from-white/90 via-white/35 to-[#E40714]/20 text-[#B2030A] shadow-[inset_0_2px_10px_rgba(255,255,255,0.95),0_5px_15px_rgba(140,30,30,0.16)] backdrop-blur-md">
                        <Icon className="h-8 w-8 drop-shadow-[0_2px_2px_rgba(178,3,10,0.15)]" strokeWidth={1.5} />
                      </div>
                      <span className="absolute right-[calc(50%-52px)] top-3 h-3 w-3 rounded-full bg-white/90 shadow-[0_0_12px_5px_rgba(255,255,255,0.8)]" />
                    </div>

                    <h3 className="text-[17px] font-bold leading-snug text-[#171414] mb-2">{step.title}</h3>
                    <p className="text-xs leading-relaxed text-neutral-600 mb-4">{step.subtitle}</p>
                    <div className="border-t border-[#E9E2DE] pt-3">
                      <p className="text-[11px] leading-relaxed text-neutral-700">{step.action}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpanded(isOpen ? null : idx)}
                    className="mx-5 mb-4 flex items-center justify-between border-t border-[#E9E2DE] pt-3 text-left text-xs font-bold text-[#A80710] hover:text-[#E40714] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E40714]"
                  >
                    <span>{isOpen ? 'Cerrar detalle' : 'Ver qué ocurre'}</span>
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </button>

                  {isOpen && (
                    <div className="mx-4 mb-4 rounded-xl bg-[#F8F1EE] p-4 animate-fade-in">
                      <p className="text-[10px] font-extrabold tracking-[0.16em] text-[#B2030A] uppercase mb-2">Qué queda al finalizar</p>
                      <p className="text-xs leading-relaxed text-neutral-700">{step.output}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 border-t border-[#DDCFC9] pt-5 text-center text-[11px] tracking-wide text-neutral-500">
          <span>Metodología propia de Patricia Loaiza</span>
          <span className="hidden sm:inline text-[#E40714]">•</span>
          <span>Marcos BMS de Vilma Núñez &amp; Journi, adaptados con atribución explícita</span>
        </div>
      </div>
    </section>
  );
};
