import React, { useState } from 'react';
import {
  ArrowRight,
  Cake,
  Check,
  Gift,
  GraduationCap,
  Heart,
  Sparkles,
  Star,
  TreePine,
  Users,
  X,
} from 'lucide-react';
import { OCCASION_CATEGORIES, OccasionCategoryItem } from '../data/enredoData';
import { trackEnredoEvent } from '../utils/orderUtils';
import { SectionEyebrow, WaveformBarsIcon } from './BrandLogo';

interface EmotionalAndOccasionsSectionProps {
  onSelectOccasion: (preset: { recipient: string; occasion: string }) => void;
}

export const EmotionalAndOccasionsSection: React.FC<EmotionalAndOccasionsSectionProps> = ({
  onSelectOccasion,
}) => {
  const [showAllOccasions, setShowAllOccasions] = useState(false);

  const visibleOccasions = showAllOccasions
    ? OCCASION_CATEGORIES
    : OCCASION_CATEGORIES.slice(0, 6);

  const renderOccasionIcon = (iconName: OccasionCategoryItem['iconName']) => {
    switch (iconName) {
      case 'heart':
        return <Heart className="w-5 h-5 text-[#EDE6CF]" />;
      case 'users':
        return <Users className="w-5 h-5 text-[#EDE6CF]" />;
      case 'cake':
        return <Cake className="w-5 h-5 text-[#EDE6CF]" />;
      case 'graduation':
        return <GraduationCap className="w-5 h-5 text-[#EDE6CF]" />;
      case 'tree':
        return <TreePine className="w-5 h-5 text-[#EDE6CF]" />;
      case 'star':
        return <Star className="w-5 h-5 text-[#EDE6CF]" />;
      case 'gift':
        return <Gift className="w-5 h-5 text-[#EDE6CF]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#EDE6CF]" />;
    }
  };

  return (
    <>
      {/* SEÇÃO 04 — VALOR EMOCIONAL DO PRESENTE (Prancha 04 Left) */}
      <section
        id="valor-emocional"
        className="relative py-16 md:py-24 border-t border-[#EDE6CF]/10"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <SectionEyebrow label="VALOR EMOCIONAL" />
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-tight text-[#EDE6CF]">
              Alguns presentes são comprados.{' '}
              <span className="block italic text-[#B5E34B]">Outros são criados.</span>
            </h2>
            <p className="mt-3 text-base text-[#EDE6CF]/80">
              Mais do que um presente, uma música Enredo transforma a sua história em emoção, memórias e conexão real.
            </p>
          </div>

          {/* Side-by-Side Comparison matching Prancha 04 */}
          <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl">
            {/* Conventional Gifts Card (Visually communicated as generic/limited) */}
            <div className="rounded-[28px] overflow-hidden flex flex-col border border-red-500/25 bg-gradient-to-b from-[#1e1515]/95 to-[#161111]/95 backdrop-blur-xl">
              <div className="relative h-44 sm:h-48 overflow-hidden">
                <img
                  src="/assets/enredo/gift-box.jpg"
                  alt="Caixa de presente tradicional com laço dourado"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale-[55%] brightness-75"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#1a1111] via-[#1a1111]/45 to-transparent"
                  aria-hidden="true"
                />
                <span
                  className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-red-500/15 border border-red-400/40 text-red-400 flex items-center justify-center shadow-lg"
                  aria-hidden="true"
                >
                  <X className="w-4 h-4 stroke-[2.75]" />
                </span>
                <h3 className="absolute bottom-4 left-5 right-5 font-display font-bold text-xl sm:text-2xl text-[#EDE6CF]/80 leading-tight">
                  Presentes convencionais
                </h3>
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between divide-y divide-red-400/10">
                <div className="py-3.5 first:pt-0 flex items-start gap-3.5">
                  <span className="w-5 h-5 rounded-full bg-red-500/15 border border-red-400/30 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3 h-3 text-red-400 stroke-[2.5]" />
                  </span>
                  <p className="text-sm text-[#EDE6CF]/65 leading-relaxed">
                    Escolhidos entre produtos já existentes e impessoais.
                  </p>
                </div>
                <div className="py-3.5 flex items-start gap-3.5">
                  <span className="w-5 h-5 rounded-full bg-red-500/15 border border-red-400/30 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3 h-3 text-red-400 stroke-[2.5]" />
                  </span>
                  <p className="text-sm text-[#EDE6CF]/65 leading-relaxed">
                    Podem ser encontrados iguais por qualquer outra pessoa.
                  </p>
                </div>
                <div className="py-3.5 last:pb-0 flex items-start gap-3.5">
                  <span className="w-5 h-5 rounded-full bg-red-500/15 border border-red-400/30 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3 h-3 text-red-400 stroke-[2.5]" />
                  </span>
                  <p className="text-sm text-[#EDE6CF]/65 leading-relaxed">
                    Acabam esquecidos com o tempo, sem contar a sua história.
                  </p>
                </div>
              </div>
            </div>

            {/* Uma música Enredo Card (Highlighted with #B5E34B border & Check badge) */}
            <div className="enredo-glass-active rounded-[28px] overflow-hidden flex flex-col">
              <div className="relative h-44 sm:h-48 overflow-hidden">
                <img
                  src="/assets/enredo/cover-couple-sunset.jpg"
                  alt="Casal contemplando o pôr do sol ao som de uma música personalizada"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#212814] via-[#212814]/35 to-transparent"
                  aria-hidden="true"
                />
                <span
                  className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#B5E34B] text-[#101010] flex items-center justify-center shadow-lg"
                  aria-hidden="true"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                </span>
                <h3 className="absolute bottom-4 left-5 right-5 font-display font-bold text-xl sm:text-2xl text-[#EDE6CF] leading-tight">
                  Uma música <span className="italic text-[#B5E34B]">Enredo</span>
                </h3>
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between divide-y divide-[#EDE6CF]/15">
                <div className="py-3 first:pt-0 flex items-start gap-3.5">
                  <WaveformBarsIcon className="shrink-0 scale-90" />
                  <p className="text-sm text-[#EDE6CF] font-medium leading-relaxed">
                    Criada a partir de uma história pessoal.
                  </p>
                </div>
                <div className="py-3 flex items-start gap-3.5">
                  <Heart className="w-5 h-5 text-[#B5E34B] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#EDE6CF] font-medium leading-relaxed">
                    Carrega nomes, sentimentos e lembranças.
                  </p>
                </div>
                <div className="py-3 flex items-start gap-3.5">
                  <Sparkles className="w-5 h-5 text-[#B5E34B] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#EDE6CF] font-medium leading-relaxed">
                    Pode ser ouvida e compartilhada novamente.
                  </p>
                </div>
                <div className="py-3 last:pb-0 flex items-start gap-3.5">
                  <Star className="w-5 h-5 text-[#B5E34B] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#EDE6CF] font-medium leading-relaxed">
                    É pensada especialmente para quem vai recebê-la.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-8 text-center md:text-left font-display italic text-lg sm:text-xl text-[#EDE6CF]/90 max-w-2xl">
            “Porque ninguém mais viveu exatamente a mesma história que vocês.”
          </p>
        </div>
      </section>

      {/* SEÇÃO 05 — OCASIÕES ESPECIAIS (Prancha 04 Right) */}
      <section
        id="ocasioes"
        className="relative py-16 md:py-24 border-t border-[#EDE6CF]/10"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-xl">
              <SectionEyebrow label="OCASIÕES" />
              <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-tight text-[#EDE6CF]">
                Para cada história, uma <span className="italic text-[#B5E34B]">canção.</span>
              </h2>
              <p className="mt-3 text-base text-[#EDE6CF]/80">
                Transforme momentos especiais em músicas únicas e personalizadas. Selecione uma ocasião para começar.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAllOccasions((prev) => !prev)}
              className="self-start md:self-auto px-4 py-2 rounded-full text-xs sm:text-sm font-semibold enredo-glass hover:border-[#B5E34B]/50 text-[#EDE6CF] transition-colors cursor-pointer"
            >
              {showAllOccasions
                ? 'Mostrar principais ocasiões'
                : `Ver todas as ${OCCASION_CATEGORIES.length} ocasiões`}
            </button>
          </div>

          {/* Horizontal Touch Carousel on Small Screens / 2-Column Editorial Banner Cards on Desktop */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {visibleOccasions.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  trackEnredoEvent('select_occasion_card', { occasion_id: item.id });
                  onSelectOccasion({
                    recipient: item.recipientPreset,
                    occasion: item.occasionPreset,
                  });
                }}
                className="group relative h-24 sm:h-28 rounded-[22px] overflow-hidden enredo-glass hover:border-[#B5E34B]/60 flex items-center justify-between text-left transition-all active:scale-[0.99] cursor-pointer"
              >
                {/* Right-side Blended Photography matching Prancha 04 Right */}
                <div className="absolute inset-y-0 right-0 w-[55%] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-[#23251d] via-[#23251d]/55 to-[#101010]/30"
                    aria-hidden="true"
                  />
                </div>

                {/* Left Icon + Text */}
                <div className="relative z-10 pl-4 sm:pl-5 pr-3 flex items-center gap-3.5 max-w-[75%]">
                  <span className="w-10 h-10 rounded-xl bg-[#101010]/45 border border-[#EDE6CF]/15 flex items-center justify-center shrink-0 group-hover:border-[#B5E34B]/50 transition-colors">
                    {renderOccasionIcon(item.iconName)}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#EDE6CF] group-hover:text-[#B5E34B] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#EDE6CF]/80 line-clamp-2 leading-snug mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                {/* Right Circular Arrow Button */}
                <div className="relative z-10 pr-4 sm:pr-5 shrink-0">
                  <span className="w-9 h-9 rounded-full bg-[#101010]/60 backdrop-blur-md border border-[#EDE6CF]/25 flex items-center justify-center text-[#EDE6CF] group-hover:bg-[#B5E34B] group-hover:text-[#101010] group-hover:border-[#B5E34B] transition-all">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
