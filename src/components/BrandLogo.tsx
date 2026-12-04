import React, { useState } from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', size = 'md' }) => {
  const [imgError, setImgError] = useState(false);

  const heightClass =
    size === 'sm' ? 'h-7' : size === 'lg' ? 'h-11 md:h-12' : 'h-8 md:h-9';

  if (imgError) {
    return (
      <span
        className={`inline-flex items-baseline font-display font-bold tracking-tight text-[#EDE6CF] select-none ${className}`}
        aria-label="Enredo Criativo"
      >
        <span className="text-2xl">ENR.</span>
        <span className="text-[#B5E34B] text-xl -ml-1 -translate-y-2">*</span>
      </span>
    );
  }

  return (
    <img
      src="/assets/enredo/logo-enr.png"
      alt="Enredo Criativo — Logotipo Oficial"
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`${heightClass} w-auto object-contain select-none ${className}`}
    />
  );
};

interface SectionEyebrowProps {
  label: string;
  className?: string;
}

export const SectionEyebrow: React.FC<SectionEyebrowProps> = ({ label, className = '' }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <span className="w-6 h-[2px] rounded-full bg-[#B5E34B] shrink-0" aria-hidden="true" />
    <span className="text-[11px] md:text-xs font-semibold tracking-[0.22em] uppercase text-[#EDE6CF]/80">
      {label}
    </span>
  </div>
);

interface WaveformIconProps {
  active?: boolean;
  className?: string;
}

export const WaveformBarsIcon: React.FC<WaveformIconProps> = ({ active = false, className = '' }) => (
  <div className={`inline-flex items-center gap-[3px] h-6 ${className}`} aria-hidden="true">
    {[35, 65, 25, 100, 55, 80, 40].map((heightPct, idx) => (
      <span
        key={idx}
        style={{ height: `${heightPct}%` }}
        className={`w-[2.5px] rounded-full bg-[#B5E34B] transition-transform duration-300 ${
          active ? 'animate-pulse' : ''
        }`}
      />
    ))}
  </div>
);

export const OrganicGreenWave: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`pointer-events-none select-none overflow-hidden w-full ${className}`}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 1440 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-16 md:h-24 preserve-3d"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="enredoWaveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B5E34B" stopOpacity="0.02" />
          <stop offset="45%" stopColor="#B5E34B" stopOpacity="0.22" />
          <stop offset="85%" stopColor="#B5E34B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#B5E34B" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id="enredoWaveGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B5E34B" stopOpacity="0.35" />
          <stop offset="50%" stopColor="#7C9F29" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#101010" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 140C320 155 580 95 920 65C1160 44 1320 18 1440 8V160H0V140Z"
        fill="url(#enredoWaveGrad2)"
      />
      <path
        d="M0 142C340 154 620 92 950 58C1180 34 1330 14 1440 6"
        stroke="url(#enredoWaveGrad1)"
        strokeWidth="2.5"
      />
    </svg>
  </div>
);
