import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onOpenForm: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenForm }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Exemplos', href: '#exemplos' },
    { label: 'Ocasiões', href: '#ocasioes' },
    { label: 'Como funciona', href: '#como-funciona' },
    { label: 'Miniensaio', href: '#miniensaio' },
    { label: 'Planos', href: '#planos' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#101010]/80 backdrop-blur-xl border-b border-[#EDE6CF]/10 py-3'
          : 'bg-transparent py-4 md:py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark / Logo */}
        <a
          href="#topo"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B5E34B] rounded-lg"
          aria-label="Enredo Criativo — Início"
        >
          <BrandLogo size="md" />
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#EDE6CF]/80"
          aria-label="Navegação principal"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#B5E34B] transition-colors whitespace-nowrap shrink-0 py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action & Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenForm}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs md:text-sm font-bold enredo-pill-cta transition-transform active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Criar minha música</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
            className="w-11 h-11 rounded-full enredo-glass flex items-center justify-center text-[#EDE6CF] hover:border-[#B5E34B]/50 transition-colors md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 mx-4 rounded-2xl enredo-glass-strong p-5 shadow-2xl border border-[#EDE6CF]/15 animate-fadeIn">
          <nav className="flex flex-col gap-3" aria-label="Menu mobile">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl text-base font-medium text-[#EDE6CF] hover:bg-[#EDE6CF]/10 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#duvidas"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl text-base font-medium text-[#EDE6CF] hover:bg-[#EDE6CF]/10 transition-colors"
            >
              Perguntas frequentes
            </a>
          </nav>
          <div className="mt-4 pt-4 border-t border-[#EDE6CF]/10">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenForm();
              }}
              className="w-full py-3.5 px-6 rounded-full font-bold text-sm enredo-pill-cta flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Criar minha música</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
