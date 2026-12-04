import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Instagram,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  COMMON_PLAN_BENEFITS,
  FAQ_ITEMS,
  PLANS,
  PlanId,
} from '../data/enredoData';
import { trackEnredoEvent } from '../utils/orderUtils';
import {
  BrandLogo,
  OrganicGreenWave,
  SectionEyebrow,
  WaveformBarsIcon,
} from './BrandLogo';

interface PlansFaqFooterSectionProps {
  onSelectPlan: (planId: PlanId) => void;
  onOpenForm: () => void;
  onOpenLegalModal: (type: 'terms' | 'privacy') => void;
}

export const PlansFaqFooterSection: React.FC<PlansFaqFooterSectionProps> = ({
  onSelectPlan,
  onOpenForm,
  onOpenLegalModal,
}) => {
  // All accordions initially closed per Briefing §4 Seção 10
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => {
      const next = prev === id ? null : id;
      trackEnredoEvent('toggle_faq', { faq_id: id, opened: next !== null });
      return next;
    });
  };

  return (
    <>
      {/* SEÇÃO 08 — PLANOS E PREÇOS (Prancha 06 Left) */}
      <section
        id="planos"
        className="relative py-16 md:py-24 border-t border-[#EDE6CF]/10"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <SectionEyebrow label="PLANOS E PREÇOS" />
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-tight text-[#EDE6CF]">
              Duas maneiras de eternizar{' '}
              <span className="italic text-[#B5E34B]">sua história.</span>
            </h2>
            <p className="mt-3 text-base text-[#EDE6CF]/80">
              Músicas personalizadas que transformam memórias, sentimentos e momentos especiais em uma trilha sonora única.
            </p>
          </div>

          {/* Mobile: Vertical Stack | Desktop: Side-by-Side Cards */}
          <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl items-stretch">
            {/* Plano 1: ENREDO MUSICAL — R$ 29,90 */}
            <div className="enredo-glass rounded-[28px] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4">
                  <div className="w-13 h-13 rounded-2xl bg-[#101010]/55 border border-[#EDE6CF]/15 flex items-center justify-center shrink-0">
                    <WaveformBarsIcon />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#EDE6CF]">
                      {PLANS.musical.name}
                    </h3>
                    <p className="font-display font-bold text-2xl sm:text-3xl text-[#B5E34B] mt-0.5 tabular-nums">
                      {PLANS.musical.priceFormatted}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs sm:text-sm text-[#EDE6CF]/75">
                  {PLANS.musical.shortDescription}
                </p>

                <ul className="mt-5 space-y-3">
                  {PLANS.musical.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#EDE6CF]/90">
                      <CheckCircle2 className="w-4 h-4 text-[#B5E34B] shrink-0 mt-0.5" />
                      <span>{feat.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#EDE6CF]/10">
                <button
                  type="button"
                  onClick={() => {
                    trackEnredoEvent('select_plan', { plan: 'musical', price: 29.9 });
                    onSelectPlan('musical');
                  }}
                  className="w-full py-3.5 px-6 rounded-full font-bold text-sm bg-[#EDE6CF]/10 hover:bg-[#EDE6CF]/20 border border-[#EDE6CF]/25 text-[#EDE6CF] flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>{PLANS.musical.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Plano 2: ENREDO MEMÓRIAS — R$ 44,90 (Highlighted) */}
            <div className="relative enredo-glass-active rounded-[28px] p-6 sm:p-7 flex flex-col justify-between">
              {PLANS.memorias.badge && (
                <span className="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full text-[11px] font-extrabold tracking-wider uppercase bg-[#B5E34B] text-[#101010] shadow-md">
                  {PLANS.memorias.badge}
                </span>
              )}

              <div>
                <div className="flex items-center gap-4">
                  <div className="w-13 h-13 rounded-2xl bg-[#101010]/55 border border-[#B5E34B]/40 flex items-center justify-center text-[#B5E34B] shrink-0">
                    <Layers className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#EDE6CF]">
                      {PLANS.memorias.name}
                    </h3>
                    <p className="font-display font-bold text-2xl sm:text-3xl text-[#B5E34B] mt-0.5 tabular-nums">
                      {PLANS.memorias.priceFormatted}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs sm:text-sm text-[#EDE6CF]/85 font-medium">
                  {PLANS.memorias.shortDescription}
                </p>

                <ul className="mt-5 space-y-3.5">
                  {PLANS.memorias.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#EDE6CF]/95">
                      <CheckCircle2 className="w-4 h-4 text-[#B5E34B] shrink-0 mt-0.5" />
                      <span>
                        {feat.highlight && (
                          <strong className="text-[#B5E34B] font-semibold">
                            {feat.highlight}{' '}
                          </strong>
                        )}
                        {feat.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#EDE6CF]/15">
                <button
                  type="button"
                  onClick={() => {
                    trackEnredoEvent('select_plan', { plan: 'memorias', price: 44.9 });
                    onSelectPlan('memorias');
                  }}
                  className="w-full py-3.5 px-6 rounded-full font-bold text-sm enredo-pill-cta flex items-center justify-center gap-2 transition-transform active:scale-98 cursor-pointer"
                >
                  <span>{PLANS.memorias.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Common Benefits Guarantee Box */}
          <div className="mt-6 max-w-4xl enredo-glass rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#B5E34B] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-[#EDE6CF]">
                Ambos os planos incluem:
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#EDE6CF]/80">
              {COMMON_PLAN_BENEFITS.map((benefit, idx) => (
                <span key={idx} className="inline-flex items-center gap-1.5">
                  <span className="text-[#B5E34B]" aria-hidden="true">·</span>
                  <span>{benefit}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 09 — PRESENÇA DIGITAL & SEÇÃO 10 — PERGUNTAS FREQUENTES (Prancha 06 Right) */}
      <section
        id="duvidas"
        className="relative py-16 md:py-24 border-t border-[#EDE6CF]/10"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Presença Digital — Instagram @enredoct */}
          <div className="mb-14">
            <SectionEyebrow label="ACOMPANHE NOSSA HISTÓRIA" />
            <p className="mt-2 text-sm sm:text-base text-[#EDE6CF]/80">
              Conheça nossas criações e acompanhe a Enredo.
            </p>

            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 enredo-glass-strong hover:border-[#B5E34B]/60 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#101010]/60 border border-[#EDE6CF]/15 flex items-center justify-center text-[#EDE6CF] group-hover:text-[#B5E34B] transition-colors shrink-0">
                  <Instagram className="w-6 h-6" />
                </div>
                <div className="h-8 w-[1px] bg-[#EDE6CF]/15 hidden sm:block" aria-hidden="true" />
                <div>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-display font-bold text-xl sm:text-2xl text-[#B5E34B]">
                      {BRAND_CONFIG.followersText}
                    </span>
                    <span className="text-xs sm:text-sm text-[#EDE6CF]/85">
                      seguidores no Instagram
                    </span>
                  </div>
                  <p className="text-xs text-[#EDE6CF]/65 mt-0.5">
                    {BRAND_CONFIG.name} · {BRAND_CONFIG.instagramHandle}
                  </p>
                </div>
              </div>

              <span className="w-10 h-10 rounded-full bg-[#101010]/50 border border-[#EDE6CF]/20 flex items-center justify-center text-[#EDE6CF] group-hover:bg-[#B5E34B] group-hover:text-[#101010] group-hover:border-[#B5E34B] transition-all shrink-0">
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </a>
          </div>

          {/* Perguntas Frequentes (Expandable Accordions) */}
          <div>
            <SectionEyebrow label="PERGUNTAS FREQUENTES" />
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-[#EDE6CF]">
              Tire suas <span className="italic text-[#B5E34B]">dúvidas.</span>
            </h2>

            <div className="mt-7 space-y-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl transition-colors ${
                      isOpen ? 'enredo-glass-strong border-[#B5E34B]/40' : 'enredo-glass'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(item.id)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-display font-semibold text-sm sm:text-base text-[#EDE6CF]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#EDE6CF]/70 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#B5E34B]' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-4 pt-1 text-sm text-[#EDE6CF]/80 leading-relaxed border-t border-[#EDE6CF]/10">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 11 — ENCERRAMENTO E RODAPÉ (Prancha 06 Right Bottom) */}
      <section className="relative pt-12 pb-20 md:py-24 border-t border-[#EDE6CF]/10 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-[32px] overflow-hidden border border-[#EDE6CF]/20 shadow-2xl">
            <img
              src="/assets/enredo/cover-couple-sunset.jpg"
              alt="Casal contemplando o pôr do sol"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#101010]/95 via-[#101010]/75 to-[#101010]/45"
              aria-hidden="true"
            />

            <div className="relative z-10 p-7 sm:p-12 md:p-14 max-w-xl">
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-tight text-[#EDE6CF]">
                Toda história merece ser{' '}
                <span className="italic text-[#B5E34B]">eternizada.</span>
              </h2>
              <p className="mt-3 text-base sm:text-lg text-[#EDE6CF]/85">
                A sua pode ser a próxima. Transforme a sua história em uma música única e inesquecível.
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => {
                    trackEnredoEvent('click_cta', { location: 'footer_banner' });
                    onOpenForm();
                  }}
                  className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-base enredo-pill-cta flex items-center justify-center gap-3 transition-transform active:scale-98 cursor-pointer"
                >
                  <span>Criar minha música</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <OrganicGreenWave className="-mt-8" />
          </div>
        </div>
      </section>

      {/* RODAPÉ OFICIAL */}
      <footer className="border-t border-[#EDE6CF]/10 bg-[#0c0c0c] py-12 pb-24 md:pb-12 text-xs sm:text-sm text-[#EDE6CF]/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2.5">
            <BrandLogo size="sm" />
            <p className="font-semibold text-[#EDE6CF]">{BRAND_CONFIG.name}</p>
            <p>{BRAND_CONFIG.tagline}</p>
            <p className="text-xs text-[#EDE6CF]/55">
              {BRAND_CONFIG.responsibleEntity} · {BRAND_CONFIG.commercialContactText}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B5E34B] transition-colors"
            >
              Instagram {BRAND_CONFIG.instagramHandle}
            </a>
            <button
              type="button"
              onClick={() => onOpenLegalModal('terms')}
              className="hover:text-[#B5E34B] transition-colors cursor-pointer"
            >
              Termos de uso
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('privacy')}
              className="hover:text-[#B5E34B] transition-colors cursor-pointer"
            >
              Política de privacidade
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 pt-6 border-t border-[#EDE6CF]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#EDE6CF]/50">
          <p>© {new Date().getFullYear()} {BRAND_CONFIG.name}. Todos os direitos reservados.</p>
          <p>
            Músicas e retratos digitais produzidos com processo criativo autoral e auxílio de inteligência artificial.
          </p>
        </div>
      </footer>
    </>
  );
};
