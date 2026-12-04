import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Pause, Play, User, Volume2 } from 'lucide-react';
import { BRAND_CONFIG, REACTION_VIDEOS } from '../data/enredoData';
import { enredoAudio } from '../utils/audioSynth';
import { trackEnredoEvent } from '../utils/orderUtils';
import { SectionEyebrow, WaveformBarsIcon } from './BrandLogo';

interface ReactionVideosSectionProps {
  onOpenFormWithPreset: (preset: { recipient?: string; occasion?: string }) => void;
  onModalStateChange?: (isOpen: boolean) => void;
}

export const ReactionVideosSection: React.FC<ReactionVideosSectionProps> = () => {
  const [playingCardKey, setPlayingCardKey] = useState<string | null>(null);
  const [activeBaseIdx, setActiveBaseIdx] = useState(0);
  const [userStoppedAutoScroll, setUserStoppedAutoScroll] = useState(false);

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const isWrappingRef = useRef(false);
  const floatScrollRef = useRef<number | null>(null);

  // Mouse-drag state so desktop users can drag horizontally across video cards smoothly
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const didDragRef = useRef(false);

  const userStoppedRef = useRef(false);
  const playingKeyRef = useRef<string | null>(null);

  userStoppedRef.current = userStoppedAutoScroll;
  playingKeyRef.current = playingCardKey;

  const loopItems = [
    ...REACTION_VIDEOS.map((v, idx) => ({ video: v, baseIdx: idx, key: `set0-${v.id}` })),
    ...REACTION_VIDEOS.map((v, idx) => ({ video: v, baseIdx: idx, key: `set1-${v.id}` })),
    ...REACTION_VIDEOS.map((v, idx) => ({ video: v, baseIdx: idx, key: `set2-${v.id}` })),
  ];

  useEffect(() => {
    const container = carouselRef.current;
    if (!container) return;

    const ensureInitialCenter = () => {
      const oneSetWidth = container.scrollWidth / 3;
      if (oneSetWidth > 0 && floatScrollRef.current === null) {
        container.scrollLeft = oneSetWidth;
        floatScrollRef.current = oneSetWidth;
      }
    };
    ensureInitialCenter();

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;

      const oneSetWidth = container.scrollWidth / 3;
      if (oneSetWidth > 0) {
        if (floatScrollRef.current === null) {
          floatScrollRef.current = oneSetWidth;
          container.scrollLeft = oneSetWidth;
        }

        if (!userStoppedRef.current && !playingKeyRef.current && !isDraggingRef.current) {
          floatScrollRef.current += dt * 0.045;
          if (floatScrollRef.current >= oneSetWidth * 2) {
            floatScrollRef.current -= oneSetWidth;
          }
          isWrappingRef.current = true;
          container.scrollLeft = floatScrollRef.current;
          isWrappingRef.current = false;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const wrapIfNeeded = (container: HTMLDivElement) => {
    const oneSetWidth = container.scrollWidth / 3;
    if (oneSetWidth <= 0) return;

    if (container.scrollLeft < oneSetWidth * 0.35) {
      isWrappingRef.current = true;
      container.scrollLeft += oneSetWidth;
      floatScrollRef.current = container.scrollLeft;
      isWrappingRef.current = false;
    } else if (container.scrollLeft > oneSetWidth * 1.65) {
      isWrappingRef.current = true;
      container.scrollLeft -= oneSetWidth;
      floatScrollRef.current = container.scrollLeft;
      isWrappingRef.current = false;
    } else {
      floatScrollRef.current = container.scrollLeft;
    }
  };

  const handleScroll = () => {
    if (isWrappingRef.current) return;
    const container = carouselRef.current;
    if (!container) return;
    wrapIfNeeded(container);
  };

  const scrollByStep = (direction: -1 | 1) => {
    const container = carouselRef.current;
    if (!container) return;
    setUserStoppedAutoScroll(true);
    container.scrollBy({ left: direction * 200, behavior: 'smooth' });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return; // Touch uses native inertial scrolling
    const container = carouselRef.current;
    if (!container) return;
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = container.scrollLeft;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || e.pointerType === 'touch') return;
    const container = carouselRef.current;
    if (!container) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 5) {
      didDragRef.current = true;
      setUserStoppedAutoScroll(true);
      container.scrollLeft = dragStartScrollRef.current - dx;
      wrapIfNeeded(container);
    }
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleToggleCardVideo = (cardKey: string, baseIdx: number, videoId: string) => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }

    enredoAudio.stop();
    setActiveBaseIdx(baseIdx);

    const targetVideo = videoRefs.current[cardKey];
    if (!targetVideo) return;

    Object.entries(videoRefs.current).forEach(([k, el]) => {
      if (k !== cardKey && el && !el.paused) {
        el.pause();
      }
    });

    if (playingCardKey === cardKey && !targetVideo.paused) {
      targetVideo.pause();
      setPlayingCardKey(null);
      return;
    }

    targetVideo.muted = false;
    targetVideo
      .play()
      .then(() => {
        setPlayingCardKey(cardKey);
        trackEnredoEvent('interact_reaction_video', { video_id: videoId });
      })
      .catch(() => {
        setPlayingCardKey(null);
      });
  };

  if (!BRAND_CONFIG.enableReactionVideosSection || REACTION_VIDEOS.length === 0) {
    return null;
  }

  const featured = REACTION_VIDEOS[activeBaseIdx] ?? REACTION_VIDEOS[0];

  return (
    <section
      id="experiencias"
      className="relative py-16 md:py-24 border-t border-[#EDE6CF]/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Header & Infinite Looping Vertical 9:16 Reels Carousel */}
          <div className="lg:col-span-7 min-w-0">
            <div className="flex items-end justify-between gap-4">
              <div>
                <SectionEyebrow label="VÍDEOS DE REAÇÕES" />
                <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-tight text-[#EDE6CF]">
                  Existem emoções que palavras{' '}
                  <span className="italic text-[#B5E34B]">não explicam.</span>
                </h2>
                <p className="mt-3 text-base text-[#EDE6CF]/80 max-w-xl">
                  Toque em qualquer vídeo para assistir com som ou arraste para ver os outros.
                </p>
              </div>

              <div className="hidden sm:flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollByStep(-1)}
                  aria-label="Rolar vídeos para a esquerda"
                  className="w-9 h-9 rounded-full enredo-glass hover:border-[#B5E34B] flex items-center justify-center text-[#EDE6CF] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByStep(1)}
                  aria-label="Rolar vídeos para a direita"
                  className="w-9 h-9 rounded-full enredo-glass hover:border-[#B5E34B] flex items-center justify-center text-[#EDE6CF] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Infinite Horizontal 9:16 Reels Cards */}
            <div
              ref={carouselRef}
              onScroll={handleScroll}
              onWheel={() => setUserStoppedAutoScroll(true)}
              onTouchMove={() => setUserStoppedAutoScroll(true)}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="mt-7 flex gap-3.5 overflow-x-auto no-scrollbar pb-2 cursor-grab active:cursor-grabbing"
              role="region"
              aria-label="Carrossel contínuo de depoimentos e reações"
            >
              {loopItems.map(({ video, baseIdx, key }) => {
                const isPlaying = playingCardKey === key;
                const isCouple = video.id.includes('2') || video.id.includes('4');
                return (
                  <div
                    key={key}
                    className={`group relative shrink-0 w-[158px] sm:w-[178px] aspect-[9/16] rounded-[24px] overflow-hidden border transition-all text-left select-none ${
                      isPlaying
                        ? 'border-[#B5E34B] shadow-lg shadow-[#B5E34B]/20'
                        : 'border-[#EDE6CF]/20 hover:border-[#EDE6CF]/45'
                    }`}
                  >
                    <video
                      ref={(el) => {
                        videoRefs.current[key] = el;
                      }}
                      src={video.videoSrc}
                      poster={video.coverImage}
                      playsInline
                      preload="none"
                      onEnded={() => {
                        if (playingCardKey === key) setPlayingCardKey(null);
                      }}
                      className="w-full h-full object-cover pointer-events-none"
                    />

                    {!isPlaying && (
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#101010]/90 via-[#101010]/20 to-transparent pointer-events-none"
                        aria-hidden="true"
                      />
                    )}

                    <span className="absolute top-2.5 left-2.5 right-2.5 text-[10px] font-medium text-[#EDE6CF]/90 bg-[#101010]/65 backdrop-blur-md px-2 py-0.5 rounded-full truncate flex items-center justify-between gap-1 pointer-events-none">
                      <span>Depoimento · {video.duration}</span>
                      {isPlaying && <Volume2 className="w-3 h-3 text-[#B5E34B] shrink-0" />}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleToggleCardVideo(key, baseIdx, video.id)}
                      aria-label={
                        isPlaying
                          ? `Pausar vídeo ${video.title}`
                          : `Reproduzir vídeo ${video.title} com som`
                      }
                      className="absolute inset-0 w-full h-full flex flex-col justify-end items-center text-center p-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B5E34B]"
                    >
                      <span
                        className={`w-11 h-11 rounded-full backdrop-blur-md border flex items-center justify-center transition-all mb-2.5 ${
                          isPlaying
                            ? 'bg-[#B5E34B]/90 text-[#101010] border-[#B5E34B] opacity-85 group-hover:opacity-100'
                            : 'bg-[#101010]/55 text-[#EDE6CF] border-[#EDE6CF]/45 group-hover:bg-[#B5E34B] group-hover:text-[#101010] group-hover:border-[#B5E34B]'
                        }`}
                      >
                        {isPlaying ? (
                          <Pause className="w-4 h-4 fill-current" />
                        ) : (
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        )}
                      </span>
                      {!isPlaying && (
                        <>
                          <span className="text-[#EDE6CF]/85 mb-0.5" aria-hidden="true">
                            {isCouple ? <Heart className="w-4 h-4" /> : <User className="w-4 h-4" />}
                          </span>
                          <span className="text-xs sm:text-sm font-semibold text-[#EDE6CF]">
                            {video.title}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Featured Experience Summary Card */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="enredo-glass rounded-[28px] p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <SectionEyebrow label="EXPERIÊNCIA REAL" />
                <span className="text-[11px] text-[#EDE6CF]/60">Vídeo depoimento</span>
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#EDE6CF] leading-tight mb-4">
                Música que vira <span className="italic text-[#B5E34B]">lembrança.</span>
              </h3>

              <div className="relative rounded-2xl overflow-hidden aspect-[4/4.2] border border-[#EDE6CF]/20 group">
                <img
                  src={featured.coverImage}
                  alt={featured.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#101010]/90 via-[#101010]/25 to-transparent"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => {
                    const targetKey = `set1-${featured.id}`;
                    handleToggleCardVideo(targetKey, activeBaseIdx, featured.id);
                  }}
                  aria-label={`Reproduzir depoimento ${featured.title}`}
                  className="absolute inset-0 flex items-center justify-center cursor-pointer"
                >
                  <span className="w-16 h-16 rounded-full bg-[#101010]/55 backdrop-blur-md border border-[#EDE6CF]/60 flex items-center justify-center text-[#EDE6CF] group-hover:scale-105 group-hover:bg-[#B5E34B] group-hover:text-[#101010] group-hover:border-[#B5E34B] transition-all">
                    <Play className="w-7 h-7 fill-current ml-0.5" />
                  </span>
                </button>

                <div className="absolute bottom-4 inset-x-4 flex items-end justify-between pointer-events-none">
                  <div>
                    <p className="font-display font-bold text-lg text-[#EDE6CF]">
                      {featured.title}
                    </p>
                    <p className="text-xs text-[#EDE6CF]/85 flex items-center gap-1.5 mt-0.5">
                      <Heart className="w-3.5 h-3.5 text-[#B5E34B]" />
                      <span>{featured.subtitle}</span>
                    </p>
                  </div>
                  <span className="text-xs text-[#EDE6CF]/75 bg-[#101010]/65 px-2.5 py-1 rounded-full">
                    {featured.duration}
                  </span>
                </div>
              </div>
            </div>

            <div className="enredo-glass rounded-2xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#101010]/60 border border-[#EDE6CF]/15 flex items-center justify-center shrink-0">
                <WaveformBarsIcon active />
              </div>
              <div>
                <p className="text-sm font-bold text-[#EDE6CF] leading-snug">
                  Mais que uma música,{' '}
                  <span className="text-[#B5E34B]">uma recordação para sempre.</span>
                </p>
                <p className="text-xs text-[#EDE6CF]/75 mt-1 leading-relaxed">
                  Veja como uma canção personalizada eterniza sentimentos reais.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
