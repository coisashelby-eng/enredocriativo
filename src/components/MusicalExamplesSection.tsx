import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Heart,
  MoreHorizontal,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
  TreePine,
  Trophy,
} from 'lucide-react';
import { MUSICAL_EXAMPLES, MusicalExampleItem } from '../data/enredoData';
import { enredoAudio } from '../utils/audioSynth';
import {
  filterMusicalExamples,
  formatDuration,
  getAvailableGenres,
  trackEnredoEvent,
} from '../utils/orderUtils';
import { SectionEyebrow } from './BrandLogo';

interface MusicalExamplesSectionProps {
  onOpenFormWithPreset: (preset: {
    recipient?: string;
    occasion?: string;
    musicalStyle?: string;
  }) => void;
}

export const MusicalExamplesSection: React.FC<MusicalExamplesSectionProps> = ({
  onOpenFormWithPreset,
}) => {
  const availableGenres = getAvailableGenres(MUSICAL_EXAMPLES);
  const [selectedGenre, setSelectedGenre] = useState<string>('Todos');
  const filteredTracks = filterMusicalExamples(selectedGenre, MUSICAL_EXAMPLES);

  const [currentTrack, setCurrentTrack] = useState<MusicalExampleItem>(MUSICAL_EXAMPLES[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSeconds, setCurrentSeconds] = useState(0);

  useEffect(() => {
    enredoAudio.subscribe((state) => {
      if (state.trackId === currentTrack.id) {
        setIsPlaying(state.isPlaying);
        setCurrentSeconds(state.currentSeconds);
      } else {
        setIsPlaying(false);
      }
    });
  }, [currentTrack.id]);

  const handleGenreSelect = (genre: string) => {
    setSelectedGenre(genre);
    const nextTracks = filterMusicalExamples(genre, MUSICAL_EXAMPLES);
    if (nextTracks.length > 0 && !nextTracks.some((t) => t.id === currentTrack.id)) {
      enredoAudio.stop();
      setCurrentTrack(nextTracks[0]);
      setCurrentSeconds(0);
      setIsPlaying(false);
    }
  };

  const handleTogglePlay = (track: MusicalExampleItem = currentTrack) => {
    if (track.id !== currentTrack.id) {
      setCurrentTrack(track);
      setCurrentSeconds(0);
      trackEnredoEvent('play_musical_example', { track_id: track.id, genre: track.genre });
      enredoAudio.startTrack(track.id, track.baseFreq, track.durationSeconds, 0, track.audioSrc);
      return;
    }

    if (isPlaying) {
      enredoAudio.stop();
    } else {
      trackEnredoEvent('play_musical_example', { track_id: track.id, genre: track.genre });
      enredoAudio.startTrack(
        track.id,
        track.baseFreq,
        track.durationSeconds,
        currentSeconds,
        track.audioSrc
      );
    }
  };

  const handlePrevTrack = () => {
    const idx = filteredTracks.findIndex((t) => t.id === currentTrack.id);
    const prevIdx = idx <= 0 ? filteredTracks.length - 1 : idx - 1;
    const nextTrack = filteredTracks[prevIdx] ?? MUSICAL_EXAMPLES[0];
    setCurrentTrack(nextTrack);
    setCurrentSeconds(0);
    if (isPlaying) {
      enredoAudio.startTrack(nextTrack.id, nextTrack.baseFreq, nextTrack.durationSeconds, 0, nextTrack.audioSrc);
    }
  };

  const handleNextTrack = () => {
    const idx = filteredTracks.findIndex((t) => t.id === currentTrack.id);
    const nextIdx = idx < 0 || idx >= filteredTracks.length - 1 ? 0 : idx + 1;
    const nextTrack = filteredTracks[nextIdx] ?? MUSICAL_EXAMPLES[0];
    setCurrentTrack(nextTrack);
    setCurrentSeconds(0);
    if (isPlaying) {
      enredoAudio.startTrack(nextTrack.id, nextTrack.baseFreq, nextTrack.durationSeconds, 0, nextTrack.audioSrc);
    }
  };

  const progressRatio = Math.min(
    1,
    Math.max(0, currentSeconds / Math.max(1, currentTrack.durationSeconds))
  );
  const activeWaveBars = Math.round(progressRatio * currentTrack.waveformHeights.length);

  return (
    <section
      id="exemplos"
      className="relative py-16 md:py-24 border-t border-[#EDE6CF]/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header & Genre Filters */}
        <div className="max-w-2xl">
          <SectionEyebrow label="EXEMPLOS MUSICAIS" />
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-tight text-[#EDE6CF]">
            Histórias que ganharam <span className="italic text-[#B5E34B]">voz.</span>
          </h2>
          <p className="mt-3 text-base text-[#EDE6CF]/80">
            Ouça alguns exemplos e imagine como seria ouvir a sua própria história.
          </p>
        </div>

        {/* Horizontal Touch-Friendly Musical Style Filter Bar */}
        <div
          className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2"
          role="tablist"
          aria-label="Filtrar exemplos por estilo musical"
        >
          {availableGenres.map((genre) => {
            const active = selectedGenre === genre;
            return (
              <button
                key={genre}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleGenreSelect(genre)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#B5E34B] text-[#101010] shadow-md shadow-[#B5E34B]/25'
                    : 'enredo-glass text-[#EDE6CF]/85 hover:border-[#EDE6CF]/35 hover:text-[#EDE6CF]'
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>

        {/* Main Two-Column Streaming Layout matching Prancha 03 */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Frosted Glass Streaming Player Card */}
          <div className="lg:col-span-6">
            <div className="enredo-glass-strong rounded-[30px] p-5 sm:p-7 shadow-2xl border border-[#EDE6CF]/15">
              {/* Album Art with transition */}
              <div className="relative mx-auto w-full max-w-[280px] aspect-square rounded-2xl overflow-hidden border border-[#EDE6CF]/15 shadow-xl">
                <img
                  src={currentTrack.coverImage}
                  alt={`${currentTrack.title} — ${currentTrack.occasion}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#101010]/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#101010]/75 text-[#B5E34B] backdrop-blur-md border border-[#B5E34B]/30">
                  {currentTrack.genre} · Exemplo real
                </span>
              </div>

              {/* Track Title & Occasion Metadata */}
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#EDE6CF]">
                    {currentTrack.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#EDE6CF]/75 flex items-center gap-1.5 mt-1">
                    <Heart className="w-3.5 h-3.5 text-[#EDE6CF]/70" />
                    <span>{currentTrack.occasion}</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentTrack.voiceType}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenFormWithPreset({
                      recipient: currentTrack.recipientPreset,
                      occasion: currentTrack.occasionPreset,
                      musicalStyle: currentTrack.genre,
                    })
                  }
                  aria-label={`Criar música inspirada em ${currentTrack.title}`}
                  title="Usar este estilo na minha música"
                  className="p-2 rounded-full hover:bg-[#EDE6CF]/10 text-[#EDE6CF]/70 hover:text-[#EDE6CF] transition-colors cursor-pointer"
                >
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>

              {/* Lyric preview quote */}
              <p className="mt-3 text-xs sm:text-sm italic text-[#EDE6CF]/75 bg-[#101010]/45 rounded-xl px-3.5 py-2.5 border border-[#EDE6CF]/10">
                {currentTrack.lyricPreview}
              </p>

              {/* Stylized Synchronized Soundwave */}
              <div
                className="mt-5 flex items-center justify-between gap-[4px] h-11 px-1"
                aria-hidden="true"
              >
                {currentTrack.waveformHeights.map((barHeight, idx) => {
                  const isPlayed = idx <= activeWaveBars;
                  return (
                    <button
                      key={idx}
                      type="button"
                      tabIndex={-1}
                      onClick={() => {
                        const targetSec = Math.round(
                          (idx / currentTrack.waveformHeights.length) *
                            currentTrack.durationSeconds
                        );
                        setCurrentSeconds(targetSec);
                        enredoAudio.seek(targetSec);
                      }}
                      style={{ height: `${barHeight}%` }}
                      className={`flex-1 rounded-full transition-all duration-200 cursor-pointer ${
                        isPlayed
                          ? 'bg-[#B5E34B]'
                          : 'bg-[#EDE6CF]/25 hover:bg-[#EDE6CF]/45'
                      }`}
                    />
                  );
                })}
              </div>

              {/* Functional Progress Bar & Time */}
              <div className="mt-3">
                <input
                  type="range"
                  min={0}
                  max={currentTrack.durationSeconds}
                  value={currentSeconds}
                  aria-label={`Progresso da música ${currentTrack.title}`}
                  onChange={(e) => {
                    const sec = Number(e.target.value);
                    setCurrentSeconds(sec);
                    enredoAudio.seek(sec);
                  }}
                  className="w-full h-1.5 rounded-lg appearance-none bg-[#EDE6CF]/20 accent-[#B5E34B] cursor-pointer"
                />
                <div className="mt-1.5 flex items-center justify-between text-xs font-mono tabular-nums text-[#EDE6CF]/75">
                  <span>{formatDuration(currentSeconds)}</span>
                  <span>{currentTrack.durationFormatted}</span>
                </div>
              </div>

              {/* Playback Transport Controls matching Prancha 03 */}
              <div className="mt-4 flex items-center justify-between px-2 sm:px-6">
                <button
                  type="button"
                  onClick={handleNextTrack}
                  aria-label="Alternar exemplo aleatório"
                  className="p-2 text-[#EDE6CF]/65 hover:text-[#EDE6CF] transition-colors cursor-pointer"
                >
                  <Shuffle className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handlePrevTrack}
                  aria-label="Exemplo anterior"
                  className="p-2.5 text-[#EDE6CF] hover:text-[#B5E34B] transition-colors cursor-pointer"
                >
                  <SkipBack className="w-5 h-5 fill-current" />
                </button>

                <button
                  type="button"
                  onClick={() => handleTogglePlay(currentTrack)}
                  aria-label={
                    isPlaying
                      ? `Pausar exemplo ${currentTrack.title}`
                      : `Reproduzir exemplo ${currentTrack.title}`
                  }
                  className="w-14 h-14 rounded-full bg-[#EDE6CF] text-[#101010] hover:bg-[#B5E34B] flex items-center justify-center shadow-lg transition-all active:scale-95 cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 fill-current" />
                  ) : (
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleNextTrack}
                  aria-label="Próximo exemplo"
                  className="p-2.5 text-[#EDE6CF] hover:text-[#B5E34B] transition-colors cursor-pointer"
                >
                  <SkipForward className="w-5 h-5 fill-current" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCurrentSeconds(0);
                    enredoAudio.seek(0);
                  }}
                  aria-label="Reiniciar exemplo atual"
                  className="p-2 text-[#EDE6CF]/65 hover:text-[#EDE6CF] transition-colors cursor-pointer"
                >
                  <Repeat className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: "Explore mais exemplos." Track List Cards matching Prancha 03 right screen */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <SectionEyebrow label="EXPERIÊNCIA MUSICAL" />
              <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#EDE6CF]">
                Explore mais <span className="italic text-[#B5E34B]">exemplos.</span>
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#EDE6CF]/75">
                Descubra outras músicas personalizadas e inspire-se para criar a sua.
              </p>

              <div className="mt-5 flex flex-col gap-3">
                {filteredTracks.map((track) => {
                  const isCurrent = track.id === currentTrack.id;
                  const isTrackPlaying = isCurrent && isPlaying;
                  const IconComponent = track.occasion.toLowerCase().includes('conquista')
                    ? Trophy
                    : track.occasion.toLowerCase().includes('natal')
                    ? TreePine
                    : Heart;

                  return (
                    <div
                      key={track.id}
                      className={`rounded-2xl p-3 sm:p-3.5 flex items-center justify-between gap-3.5 transition-all ${
                        isCurrent ? 'enredo-glass-active' : 'enredo-glass hover:border-[#EDE6CF]/30'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleTogglePlay(track)}
                        className="flex items-center gap-3.5 text-left flex-1 min-w-0 cursor-pointer"
                      >
                        <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-xl overflow-hidden shrink-0 border border-[#EDE6CF]/15">
                          <img
                            src={track.coverImage}
                            alt={track.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-[#101010]/80 border border-[#EDE6CF]/40 flex items-center justify-center text-[#EDE6CF]">
                            {isTrackPlaying ? (
                              <Pause className="w-3 h-3 fill-current text-[#B5E34B]" />
                            ) : (
                              <Play className="w-3 h-3 fill-current ml-0.5" />
                            )}
                          </span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="font-display font-bold text-base sm:text-lg text-[#EDE6CF] truncate">
                            {track.title}
                          </p>
                          <p className="text-xs text-[#EDE6CF]/75 flex items-center gap-1.5 mt-1">
                            <IconComponent className="w-3.5 h-3.5 text-[#B5E34B] shrink-0" />
                            <span className="truncate">{track.occasion}</span>
                            <span aria-hidden="true">·</span>
                            <span>{track.genre}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{track.durationFormatted}</span>
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onOpenFormWithPreset({
                            recipient: track.recipientPreset,
                            occasion: track.occasionPreset,
                            musicalStyle: track.genre,
                          })
                        }
                        aria-label={`Criar música no estilo de ${track.title}`}
                        title="Criar minha música neste estilo"
                        className="w-9 h-9 rounded-full bg-[#101010]/50 border border-[#EDE6CF]/20 flex items-center justify-center text-[#EDE6CF]/80 hover:border-[#B5E34B] hover:text-[#B5E34B] shrink-0 transition-colors cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="mt-5 text-xs text-[#EDE6CF]/60">
              * Os trechos acima são demonstrações ilustrativas de estrutura e ambientação sonora. Sua prévia será criada exclusivamente com a sua letra e história.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
