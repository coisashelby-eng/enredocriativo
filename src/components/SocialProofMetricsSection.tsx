import React, { useEffect, useRef, useState } from 'react';
import { Clock, Star, Users } from 'lucide-react';

export const SocialProofMetricsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAnimated) return;

    const startCountUp = () => {
      setHasAnimated(true);
      const target = 10000;
      const duration = 1800;
      const start = performance.now();

      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayCount(Math.round(eased * target));
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      };

      requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === 'undefined') {
      startCountUp();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        startCountUp();
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  const formattedClients =
    displayCount >= 10000
      ? '+10 mil'
      : `+${displayCount.toLocaleString('pt-BR')}`;

  return (
    <section
      ref={sectionRef}
      aria-label="Números da Enredo Criativo"
      className="relative py-10 md:py-14 border-t border-[#EDE6CF]/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Metric 1: +10 mil clientes satisfeitos */}
          <div className="enredo-glass-strong rounded-[24px] p-5 sm:p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#B5E34B]/15 border border-[#B5E34B]/35 flex items-center justify-center text-[#B5E34B] shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="font-display font-bold text-2xl sm:text-3xl text-[#B5E34B] tabular-nums leading-none">
                {formattedClients}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#EDE6CF]/85">
                Clientes satisfeitos
              </p>
            </div>
          </div>

          {/* Metric 2: Prazo de entrega 1h a 24h */}
          <div className="enredo-glass-strong rounded-[24px] p-5 sm:p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#B5E34B]/15 border border-[#B5E34B]/35 flex items-center justify-center text-[#B5E34B] shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="font-display font-bold text-2xl sm:text-3xl text-[#EDE6CF] tabular-nums leading-none">
                1h a 24h
              </p>
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#EDE6CF]/85">
                Prazo de entrega
              </p>
            </div>
          </div>

          {/* Metric 3: Avaliação 4.9/5 */}
          <div className="enredo-glass-strong rounded-[24px] p-5 sm:p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#B5E34B]/15 border border-[#B5E34B]/35 flex items-center justify-center text-[#B5E34B] shrink-0">
              <Star className="w-6 h-6 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-display font-bold text-2xl sm:text-3xl text-[#EDE6CF] tabular-nums leading-none">
                  4.9/5
                </p>
                <div className="flex items-center gap-0.5 text-[#B5E34B]" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#EDE6CF]/85">
                Avaliação média
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
