

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PlanId } from './data/enredoData';
import {
  CompositionQuizState,
  INITIAL_COMPOSITION_STATE,
  applyQuizUpdate,
  mapLandingPresetToState,
} from './features/composicao/composicaoState';
import { enredoAudio } from './utils/audioSynth';
import { trackEnredoEvent } from './utils/orderUtils';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SocialProofMetricsSection } from './components/SocialProofMetricsSection';
import { ReactionVideosSection } from './components/ReactionVideosSection';
import { MusicalExamplesSection } from './components/MusicalExamplesSection';
import { EmotionalAndOccasionsSection } from './components/EmotionalAndOccasionsSection';
import { HowItWorksAndMiniensaioSection } from './components/HowItWorksAndMiniensaioSection';
import { PlansFaqFooterSection } from './components/PlansFaqFooterSection';
import { PersonalizationModal } from './components/PersonalizationModal';
import { LegalModal } from './components/LegalModal';

import { SpecialMessageSection } from './components/SpecialMessageSection';

export default function App() {
  const [orderState, setOrderState] = useState<CompositionQuizState>(INITIAL_COMPOSITION_STATE);
  const [modalOpenKey, setModalOpenKey] = useState(0);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formInitialStep, setFormInitialStep] = useState(1);
  const [isVideoViewerOpen, setIsVideoViewerOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'terms' | 'privacy' | null>(null);
  const [showFloatingMobileCta, setShowFloatingMobileCta] = useState(false);

  useEffect(() => {
    trackEnredoEvent('page_view');

    // Support ?autostart=1 or ?form=1 for direct form inspection if desired
    const params = new URLSearchParams(window.location.search);
    if (params.get('form') === '1') {
      setIsFormOpen(true);
    }

    const handleScroll = () => {
      // Show compact mobile floating button after scrolling past the primary Hero CTA
      setShowFloatingMobileCta(window.scrollY > 560);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openPersonalizationForm = (preset?: {
    recipient?: string;
    occasion?: string;
    musicalStyle?: string;
    plan?: PlanId;
    startStep?: number;
  }) => {
    enredoAudio.stop();

    if (preset) {
      const mapped = mapLandingPresetToState(preset);
      setOrderState((prev) => {
        let next = prev;
        if (mapped.relation && mapped.relation !== prev.relation) {
          next = applyQuizUpdate(next, 'relation', mapped.relation);
        }
        if (mapped.occasion) {
          next = applyQuizUpdate(next, 'occasion', mapped.occasion);
        }
        if (mapped.genre) {
          next = applyQuizUpdate(next, 'genre', mapped.genre);
        }
        if (mapped.plan) {
          next = applyQuizUpdate(next, 'plan', mapped.plan);
        }
        return next;
      });
    }

    setFormInitialStep(preset?.startStep ?? 1);
    setModalOpenKey((k) => k + 1);
    setIsFormOpen(true);
    trackEnredoEvent('start_personalization_form', {
      preset_occasion: preset?.occasion ?? 'none',
      preset_plan: preset?.plan ?? 'none',
    });
  };

  const scrollToExamples = () => {
    const el = document.getElementById('exemplos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const [messageVisible, setMessageVisible] = useState(false);
  const hideFloatingCta = messageVisible ||
    !showFloatingMobileCta || isFormOpen || isVideoViewerOpen || legalModalType !== null;

  return (
    <div className="min-h-screen bg-[#101010] text-[#EDE6CF] relative selection:bg-[#B5E34B] selection:text-[#101010]">
      {/* Fixed Compact Glass Header */}
      <Header onOpenForm={() => openPersonalizationForm()} />

      {/* Main Content */}
      <main>
        {/* SEÇÃO 01 — APRESENTAÇÃO PRINCIPAL */}
        <HeroSection
          onOpenForm={(preset) => openPersonalizationForm(preset)}
          onScrollToExamples={scrollToExamples}
        />

        <SpecialMessageSection onOpenForm={() => openPersonalizationForm()} onVisibilityChange={setMessageVisible} />

        {/* MÉTRICAS DE PROVA SOCIAL */}
        <SocialProofMetricsSection />

        {/* SEÇÃO 02 — VÍDEOS DE REAÇÕES E EXPERIÊNCIAS */}
        <ReactionVideosSection
          onOpenFormWithPreset={(preset) => openPersonalizationForm(preset)}
          onModalStateChange={(isOpen) => setIsVideoViewerOpen(isOpen)}
        />

        {/* SEÇÃO 03 — EXEMPLOS MUSICAIS */}
        <MusicalExamplesSection
          onOpenFormWithPreset={(preset) => openPersonalizationForm(preset)}
        />

        {/* SEÇÃO 04 — VALOR EMOCIONAL & SEÇÃO 05 — OCASIÕES ESPECIAIS */}
        <EmotionalAndOccasionsSection
          onSelectOccasion={(preset) =>
            openPersonalizationForm({
              recipient: preset.recipient,
              occasion: preset.occasion,
              startStep: 1,
            })
          }
        />

        {/* SEÇÃO 06 — COMO FUNCIONA & SEÇÃO 07 — MINIENSAIO FOTOGRÁFICO DIGITAL */}
        <HowItWorksAndMiniensaioSection
          onSelectPlan={(planId) =>
            openPersonalizationForm({
              plan: planId,
              startStep: 1,
            })
          }
        />

        {/* SEÇÃO 08 — PLANOS, SEÇÃO 09 — INSTAGRAM, SEÇÃO 10 — FAQ & SEÇÃO 11 — ENCERRAMENTO */}
        <PlansFaqFooterSection
          onSelectPlan={(planId) =>
            openPersonalizationForm({
              plan: planId,
              startStep: 1,
            })
          }
          onOpenForm={() => openPersonalizationForm()}
          onOpenLegalModal={(type) => setLegalModalType(type)}
        />
      </main>

      {/* Compact Floating Mobile CTA Button (Hidden when form/modal is open or at top of page) */}
      {!hideFloatingCta && (
        <div className="fixed bottom-4 inset-x-4 z-30 md:hidden pointer-events-none flex justify-center">
          <button
            type="button"
            onClick={() => openPersonalizationForm()}
            className="pointer-events-auto w-full max-w-xs py-3.5 px-6 rounded-full font-bold text-sm enredo-pill-cta shadow-2xl flex items-center justify-center gap-2.5 transition-transform active:scale-95 cursor-pointer"
          >
            <span>Criar minha música</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 7-STEP INTERACTIVE COMPOSITION MODAL */}
      {isFormOpen && (
        <PersonalizationModal
          key={`${formInitialStep}-${modalOpenKey}`}
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          orderState={orderState}
          onChangeOrder={setOrderState}
          initialStep={formInitialStep}
        />
      )}

      {/* LEGAL MODAL (TERMOS DE USO / PRIVACIDADE) */}
      <LegalModal type={legalModalType} onClose={() => setLegalModalType(null)} />
    </div>
  );
}
