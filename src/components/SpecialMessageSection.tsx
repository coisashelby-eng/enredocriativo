import { createElement, useEffect, useRef } from 'react';
import { SectionEyebrow } from './BrandLogo';
import { enredoAudio } from '../utils/audioSynth';

const mediaId = 'z7j7deawfh';

export function SpecialMessageSection({ onOpenForm, onVisibilityChange }: {
  onOpenForm: () => void;
  onVisibilityChange: (visible: boolean) => void;
}) {
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = frame.current!;
    const player = container.querySelector('wistia-player')!;
    const observer = new IntersectionObserver(([entry]) => {
      onVisibilityChange(entry.isIntersecting);
      if (!entry.isIntersecting) return;
      for (const src of ['https://fast.wistia.com/player.js', 'https://fast.wistia.com/embed/' + mediaId + '.js']) {
        if (document.querySelector('script[src="' + src + '"]')) continue;
        const script = document.createElement('script');
        script.async = true;
        if (src.includes('/embed/')) script.type = 'module';
        script.src = src;
        document.head.appendChild(script);
      }
    });
    observer.observe(container);
    const stopOtherMedia = () => {
      enredoAudio.stop();
      document.querySelectorAll<HTMLMediaElement>('video,audio').forEach(media => {
        if (!player.contains(media)) media.pause();
      });
    };
    player.addEventListener('play', stopOtherMedia);
    return () => {
      observer.disconnect();
      player.removeEventListener('play', stopOtherMedia);
    };
  }, [onVisibilityChange]);

  return (
    <section aria-labelledby="special-message" className="mx-auto grid max-w-5xl gap-6 px-6 py-12 md:grid-cols-2 md:items-center md:gap-x-14 md:py-16">
      <div className="md:self-end">
        <SectionEyebrow label="UMA MENSAGEM ESPECIAL" />
        <h2 id="special-message" className="mt-4 font-display text-3xl font-bold leading-tight sm:text-5xl">Antes de continuar,<br /><em className="text-[#B5E34B]">ouça este recado.</em></h2>
        <p className="mt-4 text-[#EDE6CF]/80">Talvez ele faça você lembrar de alguém muito especial.</p>
      </div>
      <figure className="mx-auto w-full max-w-[min(18rem,40svh)] md:col-start-2 md:row-span-2 md:row-start-1">
        <div ref={frame} className="aspect-[9/16] overflow-hidden rounded-3xl border border-[#EDE6CF]/15 shadow-xl" style={{background: 'center / contain no-repeat url(https://fast.wistia.com/embed/medias/z7j7deawfh/swatch)'}}>
          {createElement('wistia-player', { 'media-id': mediaId, aspect: '0.5625', style: {display:'block', width:'100%', height:'100%'} })}
        </div>
        <figcaption className="mt-3 text-center text-xs text-[#EDE6CF]/75">Toque para assistir com som.<br />Mensagem ilustrativa com personagem criada por IA.</figcaption>
      </figure>
      <div className="md:self-start">
        <p className="max-w-md font-display text-xl">Existem presentes que guardamos em uma gaveta. E outros que guardamos no coração.</p>
        <button type="button" onClick={onOpenForm} className="enredo-pill-cta mt-6 rounded-full px-6 py-3 font-bold">Criar minha música →</button>
        <p className="mt-2 text-xs text-[#EDE6CF]/75">Ouça a prévia antes de pagar.</p>
      </div>
    </section>
  );
}
