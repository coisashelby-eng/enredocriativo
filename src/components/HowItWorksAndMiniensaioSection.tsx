import React, { useRef, useState } from 'react';
import { ArrowLeftRight, Gift, Pencil, Sparkles } from 'lucide-react';
import { HOW_IT_WORKS_STEPS, MINIENSAIO_EXAMPLES, PlanId } from '../data/enredoData';
import { trackEnredoEvent } from '../utils/orderUtils';
import { SectionEyebrow, WaveformBarsIcon } from './BrandLogo';

interface HowItWorksAndMiniensaioSectionProps {
  onSelectPlan: (planId: PlanId) => void;
}

export const HowItWorksAndMiniensaioSection: React.FC<HowItWorksAndMiniensaioSectionProps> = ({
  onSelectPlan,
}) => {
  const [activeExampleIdx, setActiveExampleIdx] = useState(0);
  const [sliderPercent, setSliderPercent] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);

  const currentExample = MINIENSAIO_EXAMPLES[activeExampleIdx] ?? MINIENSAIO_EXAMPLES[0];

  const updateSliderFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPercent(Math.max(5, Math.min(95, Math.round(rawPct))));
  };

  return (
    <>
      {/* SEÇÃO 06 — COMO FUNCIONA (Prancha 05 Left) */}
      <section
        id="como-funciona"
        className="relative py-16 md:py-24 border-t border-[#EDE6CF]/10"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-xl">
            <SectionEyebrow label="COMO FUNCIONA" />
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-tight text-[#EDE6CF]">
              Como <span className="italic text-[#B5E34B]">funciona.</span>
            </h2>
            <p className="mt-3 text-base text-[#EDE6CF]/80">
              De forma simples, rápida e personalizada — sem pagamento antecipado obrigatório.
            </p>
          </div>

          {/* 3 Steps matching Prancha 05 Left */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div
                key={step.number}
                className="enredo-glass rounded-[26px] p-5 sm:p-6 flex items-start gap-4 transition-transform hover:-translate-y-0.5"
              >
                <div className="relative shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-[#101010]/55 border border-[#EDE6CF]/15 flex items-center justify-center text-[#EDE6CF]">
                    {step.icon === 'pen' && <Pencil className="w-6 h-6" />}
                    {step.icon === 'waveform' && <WaveformBarsIcon active />}
                    {step.icon === 'gift' && <Gift className="w-6 h-6" />}
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#B5E34B] text-[#101010] font-display font-bold text-xs flex items-center justify-center shadow-md">
                    {step.number}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#EDE6CF]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#EDE6CF]/80 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 enredo-glass rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="font-display font-bold text-sm sm:text-base text-[#EDE6CF]">
                Sua história. Duas propostas de letra.{' '}
                <span className="text-[#B5E34B]">Uma música feita para você.</span>
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#EDE6CF]/75">
                Escolha a versão que mais combina com seus sentimentos e acrescente os detalhes que quiser antes de enviá-la à nossa equipe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 07 — MINIENSAIO FOTOGRÁFICO DIGITAL (Prancha 05 Right) */}
      <section
        id="miniensaio"
        className="relative py-16 md:py-24 border-t border-[#EDE6CF]/10"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy & Category Tabs */}
            <div className="lg:col-span-5">
              <SectionEyebrow label="MINIENSAIO DIGITAL" />
              <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-tight text-[#EDE6CF]">
                Algumas histórias também merecem ser{' '}
                <span className="italic text-[#B5E34B]">vistas.</span>
              </h2>
              <p className="mt-3 text-base text-[#EDE6CF]/80 leading-relaxed">
                Transformamos suas fotos em retratos personalizados com estética de estúdio, sem precisar sair de casa.
              </p>

              {/* Category selector tabs */}
              <div
                className="mt-6 flex flex-wrap gap-2"
                role="tablist"
                aria-label="Exemplos de miniensaio fotográfico digital"
              >
                {MINIENSAIO_EXAMPLES.map((item, idx) => {
                  const active = idx === activeExampleIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setActiveExampleIdx(idx);
                        setSliderPercent(50);
                        trackEnredoEvent('select_miniensaio_tab', { tab_id: item.id });
                      }}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#B5E34B] text-[#101010] shadow-md'
                          : 'enredo-glass text-[#EDE6CF]/80 hover:text-[#EDE6CF]'
                      }`}
                    >
                      {item.categoryLabel}
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-sm text-[#EDE6CF]/75 leading-relaxed">
                {currentExample.description}
              </p>

              {/* Exclusive Plan Badge matching Prancha 05 Right */}
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onSelectPlan('memorias')}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full enredo-glass-strong hover:border-[#B5E34B]/60 text-sm text-[#EDE6CF] transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#B5E34B]" />
                  <span>
                    Incluso exclusivamente no plano{' '}
                    <strong className="text-[#B5E34B] font-bold">Enredo Memórias</strong>
                  </span>
                </button>
              </div>

              <p className="mt-3 text-xs text-[#EDE6CF]/60 leading-relaxed">
                * Retratos criados digitalmente com inteligência artificial a partir de fotografias autorizadas enviadas pelo cliente, preservando a identidade das pessoas retratadas.
              </p>
            </div>

            {/* Right Interactive Before / After Photo Comparator */}
            <div className="lg:col-span-7">
              <div className="enredo-glass-strong rounded-[30px] p-4 sm:p-5">
                <div
                  ref={containerRef}
                  onPointerDown={(e) => {
                    isDraggingRef.current = true;
                    updateSliderFromClientX(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (!isDraggingRef.current) return;
                    updateSliderFromClientX(e.clientX);
                  }}
                  onPointerUp={() => {
                    isDraggingRef.current = false;
                  }}
                  onPointerLeave={() => {
                    isDraggingRef.current = false;
                  }}
                  className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden select-none touch-pan-y cursor-ew-resize border border-[#EDE6CF]/20"
                >
                  {/* Base Layer: AFTER (IA Studio Result) */}
                  <img
                    src={currentExample.afterImage}
                    alt={`${currentExample.categoryLabel} — Resultado digital Depois (IA)`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  />

                  {/* Clipped Overlay Layer: BEFORE (Reference photo) */}
                  <div
                    style={{ clipPath: `inset(0 ${100 - sliderPercent}% 0 0)` }}
                    className="absolute inset-0 overflow-hidden pointer-events-none"
                  >
                    <img
                      src={currentExample.beforeImage}
                      alt={`${currentExample.categoryLabel} — Fotografia de referência Antes`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      style={{
                        filter: 'saturate(0.55) brightness(0.88) contrast(0.92)',
                      }}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Top Badges: "Antes" and "Depois (IA)" matching Prancha 05 Right */}
                  <span className="absolute top-3.5 left-3.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-[#101010]/75 text-[#EDE6CF] backdrop-blur-md border border-[#EDE6CF]/20 pointer-events-none">
                    Antes
                  </span>
                  <span className="absolute top-3.5 right-3.5 px-3.5 py-1 rounded-full text-xs font-bold bg-[#B5E34B] text-[#101010] shadow-md pointer-events-none">
                    Depois (IA)
                  </span>

                  {/* Vertical Divider Line & Center Handle */}
                  <div
                    style={{ left: `${sliderPercent}%` }}
                    className="absolute inset-y-0 -translate-x-1/2 w-[2px] bg-[#EDE6CF] shadow-[0_0_12px_rgba(0,0,0,0.8)] pointer-events-none"
                    aria-hidden="true"
                  >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#242424]/90 backdrop-blur-md border-2 border-[#EDE6CF] text-[#EDE6CF] flex items-center justify-center shadow-xl">
                      <ArrowLeftRight className="w-4 h-4 text-[#B5E34B]" />
                    </div>
                  </div>
                </div>

                {/* Accessible Keyboard / Touch Range Control */}
                <div className="mt-3.5 flex items-center justify-between gap-4 px-1">
                  <span className="text-xs text-[#EDE6CF]/70">Arraste para comparar</span>
                  <input
                    type="range"
                    min={5}
                    max={95}
                    value={sliderPercent}
                    aria-label={`Comparador antes e depois: ${currentExample.categoryLabel}`}
                    onChange={(e) => setSliderPercent(Number(e.target.value))}
                    className="w-44 h-1.5 rounded-lg appearance-none bg-[#EDE6CF]/20 accent-[#B5E34B] cursor-pointer"
                  />
                  <span className="text-xs font-mono tabular-nums text-[#B5E34B]">
                    {sliderPercent}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
