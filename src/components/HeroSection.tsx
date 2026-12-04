import React, { useEffect, useState } from 'react';
import { ArrowRight, Play, Tag } from 'lucide-react';
import { BRAND_CONFIG, HERO_MEMORIES } from '../data/enredoData';
import { OrganicGreenWave, SectionEyebrow, WaveformBarsIcon } from './BrandLogo';

interface HeroSectionProps {
  onOpenForm: (preset?: { recipient?: string; occasion?: string }) => void;
  onScrollToExamples: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenForm,
  onScrollToExamples,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    let swapTimer: number | null = null;
    const interval = window.setInterval(() => {
      setIsTransitioning(true);
      swapTimer = window.setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % HERO_MEMORIES.length);
        setIsTransitioning(false);
      }, 200);
    }, 1800);

    return () => {
      window.clearInterval(interval);
      if (swapTimer !== null) {
        window.clearTimeout(swapTimer);
      }
    };
  }, []);

  const currentMemory = HERO_MEMORIES[activeIndex] ?? HERO_MEMORIES[0];

  return (
    <section
      id="topo"
      className="relative min-h-[92vh] pt-24 pb-12 md:pt-32 md:pb-20 overflow-hidden flex flex-col justify-between"
    >
      {/* Full-bleed smooth crossfading emotional background images */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        {HERO_MEMORIES.map((item, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <img
              key={item.id}
              src={item.heroImage}
              alt={item.heroAlt}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-out ${isCurrent ? 'opacity-65' : 'opacity-0'
                }`}
            />
          );
        })}
        {/* Targeted blur & dark editorial gradient over text area for crisp readability */}
        <div
          className="absolute inset-y-0 left-0 w-full lg:w-[68%] backdrop-blur-[8px] bg-gradient-to-r from-[#101010]/95 via-[#101010]/82 to-transparent"
          style={{
            WebkitMaskImage: 'linear-gradient(to right, black 55%, transparent 100%)',
            maskImage: 'linear-gradient(to right, black 55%, transparent 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#101010]/70 via-[#101010]/30 to-[#101010]" />
      </div>

      {/* Ambient diffused studio lighting */}
      <div
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[540px] h-[340px] rounded-full bg-[#B5E34B]/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          {/* Left Column: Identification, Dynamic Headline, Description, Primary CTA & Trust Info */}
          <div className="lg:col-span-8 flex flex-col items-start">
            <div className="mb-4">
              <SectionEyebrow label="MÚSICAS PERSONALIZADAS" />
            </div>

            {/* Dynamic Headline with fixed spatial reservation so buttons never shift */}
            <h1 className="font-display font-bold text-[2.1rem] leading-[1.1] sm:text-5xl lg:text-[3.65rem] tracking-tight text-[#EDE6CF] w-full">
              <span className="block">Transforme</span>
              <span className="relative flex items-center min-h-[1.25em] my-0.5 overflow-hidden">
                <span
                  className={`block italic text-[#B5E34B] transition-all duration-300 ease-out ${isTransitioning
                      ? 'opacity-0 translate-y-3 blur-[4px]'
                      : 'opacity-100 translate-y-0 blur-0'
                    }`}
                >
                  {currentMemory.phrase}
                </span>
              </span>
              <span className="block">em música.</span>
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#EDE6CF]/85 max-w-xl leading-relaxed">
              Uma música única, criada a partir das suas histórias, sentimentos e lembranças.
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[#EDE6CF]/75 max-w-xl leading-relaxed">
              Escolha sua letra, personalize os detalhes e ouça a prévia antes de pagar.
            </p>

            {/* Primary CTA Button */}
            <div className="mt-7 w-full sm:w-auto flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenForm()}
                className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-base sm:text-lg enredo-pill-cta flex items-center justify-center gap-3 transition-transform active:scale-[0.98] cursor-pointer"
              >
                <span>Criar minha música</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Trust Info & Starting Price */}
            <div className="mt-5 flex flex-col gap-2.5 text-sm text-[#EDE6CF]/90">
              <button
                type="button"
                onClick={onScrollToExamples}
                className="inline-flex items-center gap-2.5 text-left group cursor-pointer w-fit"
              >
                <span className="w-7 h-7 rounded-full border border-[#EDE6CF]/40 bg-[#101010]/45 flex items-center justify-center group-hover:border-[#B5E34B] group-hover:text-[#B5E34B] transition-colors">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
                <span className="underline underline-offset-4 decoration-[#EDE6CF]/50 group-hover:decoration-[#B5E34B] transition-colors font-medium">
                  Ouça sua prévia antes de pagar.
                </span>
              </button>

              <div className="inline-flex items-center gap-2.5 text-[#EDE6CF]/85 pl-1">
                <Tag className="w-4 h-4 text-[#EDE6CF]/70" />
                <span>
                  A partir de{' '}
                  <strong className="text-[#EDE6CF] font-semibold">
                    {BRAND_CONFIG.startingPrice}
                  </strong>
                </span>
              </div>
            </div>

            {/* Quick memory selector dots */}
            <div
              className="mt-6 flex items-center gap-1.5"
              role="tablist"
              aria-label="Exemplos de lembranças"
            >
              {HERO_MEMORIES.slice(0, 6).map((item, idx) => {
                const isSelected = idx === activeIndex % 6;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Ver frase: Transforme ${item.phrase} em música`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${isSelected
                        ? 'w-6 bg-[#B5E34B]'
                        : 'w-2 bg-[#EDE6CF]/30 hover:bg-[#EDE6CF]/55'
                      }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Right Column: Floating Frosted Glass Soundwave Pill */}
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="w-full sm:w-auto sm:min-w-[260px] enredo-glass-strong rounded-2xl px-4 py-3.5 flex items-center gap-3.5 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-[#101010]/55 border border-[#EDE6CF]/15 flex items-center justify-center shrink-0">
                <WaveformBarsIcon active />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#EDE6CF] leading-snug">
                  Sua história
                </p>
                <p className="text-xs sm:text-sm text-[#EDE6CF]/80 leading-snug">
                  em forma de música
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Organic green luminous wave transition at bottom of Hero */}
      <OrganicGreenWave className="mt-8 -mb-12 relative z-10" />
    </section>
  );
};
