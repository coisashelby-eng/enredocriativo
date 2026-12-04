import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Heart,
  Layers,
  MessageCircle,
  Mic,
  Music,
  Pencil,
  ShieldCheck,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import {
  CompositionQuizState,
  applyQuizUpdate,
  buildMotorOrderAndWhatsApp,
  computeLyricsSignature,
  generateProposalsFromState,
  validateCompositionStep,
} from '../features/composicao/composicaoState';
import {
  PlanId,
  RelationId,
  WHATSAPP,
  formatPrice,
  getQuestions,
  musicalOptions,
  plans,
  recipientOptions,
} from '../features/composicao/motorApi';
import { trackEnredoEvent } from '../utils/orderUtils';
import { BrandLogo, OrganicGreenWave, SectionEyebrow, WaveformBarsIcon } from './BrandLogo';

interface PersonalizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderState: CompositionQuizState;
  onChangeOrder: React.Dispatch<React.SetStateAction<CompositionQuizState>>;
  initialStep?: number;
}

const RELATION_CARD_META: Record<
  RelationId,
  { shortLabel: string; image?: string; icon: 'heart' | 'user' | 'users' }
> = {
  casal: { shortLabel: 'Meu amor', image: '/assets/enredo/rec-amor.jpg', icon: 'heart' },
  mae: { shortLabel: 'Minha mãe', image: '/assets/enredo/rec-mae.jpg', icon: 'user' },
  pai: { shortLabel: 'Meu pai', image: '/assets/enredo/rec-pai.jpg', icon: 'user' },
  filho: { shortLabel: 'Filho(a)', image: '/assets/enredo/rec-filho.jpg', icon: 'user' },
  avos: { shortLabel: 'Avô / Avó', image: '/assets/enredo/occ-homenagens.jpg', icon: 'users' },
  irmao: { shortLabel: 'Irmão / Irmã', image: '/assets/enredo/occ-familia.jpg', icon: 'users' },
  amizade: { shortLabel: 'Amigo(a)', image: '/assets/enredo/occ-aniversarios.jpg', icon: 'users' },
  familia: { shortLabel: 'Outro familiar', image: '/assets/enredo/hero-natal.jpg', icon: 'users' },
  especial: { shortLabel: 'Outra pessoa especial', icon: 'heart' },
};

const TOTAL_STEPS = 7;

export const PersonalizationModal: React.FC<PersonalizationModalProps> = ({
  isOpen,
  onClose,
  orderState,
  onChangeOrder,
  initialStep = 1,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(
    Math.min(TOTAL_STEPS, Math.max(1, initialStep))
  );
  const [validationError, setValidationError] = useState<string | null>(null);
  const [waLaunched, setWaLaunched] = useState(false);
  const [showMessagePreview, setShowMessagePreview] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);

  const modalScrollRef = useRef<HTMLDivElement | null>(null);
  const messageTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    modalScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep]);

  // Generate deterministic A/B lyrics upon reaching Step 5 when missing or invalidated
  useEffect(() => {
    if (!isOpen || currentStep !== 5) return;
    const signature = computeLyricsSignature(orderState);
    if (orderState.lyrics && orderState.lyricsSignature === signature) return;

    const check = validateCompositionStep(4, orderState);
    if (!check.valid) return;

    try {
      const generated = generateProposalsFromState(orderState);
      onChangeOrder((prev) => ({
        ...prev,
        lyrics: generated,
        lyricsSignature: signature,
      }));
    } catch (err) {
      setValidationError(err instanceof Error ? err.message : 'Erro ao montar as propostas de letra.');
    }
  }, [isOpen, currentStep, orderState, onChangeOrder]);

  if (!isOpen) return null;

  const formattedStepCounter = `0${currentStep}/0${TOTAL_STEPS}`;
  const currentQuestions = orderState.relation
    ? getQuestions(orderState.relation, orderState.occasion || undefined)
    : null;

  const updateField = <K extends keyof CompositionQuizState>(
    field: K,
    value: CompositionQuizState[K]
  ) => {
    setValidationError(null);
    setWaLaunched(false);
    setCopyFeedback(null);
    onChangeOrder((prev) => applyQuizUpdate(prev, field, value));

    // Track categorical selections without PII (never send name, story, sender, or notes)
    const trackableFields: ReadonlyArray<keyof CompositionQuizState> = [
      'relation',
      'useName',
      'occasion',
      'trait',
      'memory',
      'feeling',
      'genre',
      'voice',
      'atmosphere',
      'choice',
      'adjustment',
      'plan',
    ];
    if (trackableFields.includes(field)) {
      if (field === 'plan' && (value === 'musical' || value === 'memorias')) {
        trackEnredoEvent('select_plan', {
          plan: value,
          value: value === 'memorias' ? 44.9 : 29.9,
        });
      } else {
        trackEnredoEvent('quiz_field_select', {
          field: String(field),
          value: String(value),
        });
      }
    }
  };

  const handleNextStep = () => {
    const check = validateCompositionStep(currentStep, orderState);
    if (!check.valid) {
      setValidationError(check.error ?? 'Verifique os campos obrigatórios antes de continuar.');
      return;
    }
    setValidationError(null);

    if (currentStep < TOTAL_STEPS) {
      const next = currentStep + 1;
      if (next === 5) {
        const signature = computeLyricsSignature(orderState);
        if (!orderState.lyrics || orderState.lyricsSignature !== signature) {
          try {
            const generated = generateProposalsFromState(orderState);
            onChangeOrder((prev) => ({
              ...prev,
              lyrics: generated,
              lyricsSignature: signature,
            }));
          } catch (err) {
            setValidationError(
              err instanceof Error ? err.message : 'Verifique os dados antes de gerar as letras.'
            );
            return;
          }
        }
      }
      setCurrentStep(next);
      trackEnredoEvent('advance_form_step', { step: next });
    }
  };

  const handlePrevStep = () => {
    setValidationError(null);
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    } else {
      onClose();
    }
  };

  const jumpToStep = (targetStep: number) => {
    setValidationError(null);
    setWaLaunched(false);
    setShowMessagePreview(false);
    setCurrentStep(targetStep);
  };

  let preparedOrder: { message: string; url: string } | null = null;
  if (currentStep === 7 && orderState.confirmed && orderState.choice && orderState.plan) {
    try {
      preparedOrder = buildMotorOrderAndWhatsApp(orderState);
    } catch {
      preparedOrder = null;
    }
  }

  const handleSendWhatsApp = () => {
    const check = validateCompositionStep(7, orderState);
    if (!check.valid) {
      setValidationError(check.error ?? 'Confirme as informações obrigatórias.');
      return;
    }
    try {
      const orderPayload = buildMotorOrderAndWhatsApp(orderState);
      setValidationError(null);
      setWaLaunched(true);
      setShowMessagePreview(true);
      trackEnredoEvent('complete_form', { plan: orderState.plan ?? 'none' });
      trackEnredoEvent('click_whatsapp_order', { plan: orderState.plan ?? 'none' });
      window.open(orderPayload.url, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setValidationError(err instanceof Error ? err.message : 'Não foi possível preparar o pedido.');
    }
  };

  const handleCopyFullOrder = async (messageText: string) => {
    trackEnredoEvent('copy_order_message', { plan: orderState.plan ?? 'none' });
    try {
      await navigator.clipboard.writeText(messageText);
      setCopyFeedback('Pedido completo copiado.');
    } catch {
      messageTextareaRef.current?.focus();
      messageTextareaRef.current?.select();
      setCopyFeedback('Texto selecionado. Use a opção Copiar do seu dispositivo.');
    }
  };

  const selectedPlanDef = orderState.plan ? plans[orderState.plan] : null;
  const selectedLyricObj =
    orderState.lyrics && (orderState.choice === 'A' || orderState.choice === 'B')
      ? orderState.lyrics.find((l) => l.id === orderState.choice) ?? null
      : null;

  const occasionLabel =
    currentQuestions?.occasions.find((o) => o.id === orderState.occasion)?.label ?? 'Não selecionada';
  const traitLabel =
    currentQuestions?.traits.find((t) => t.id === orderState.trait)?.label ?? 'Não selecionada';
  const memoryLabel =
    currentQuestions?.memories.find((m) => m.id === orderState.memory)?.label ?? 'Não selecionada';
  const feelingLabel =
    currentQuestions?.feelings.find((f) => f.id === orderState.feeling)?.label ?? 'Não selecionado';
  const relationLabel =
    recipientOptions.find((r) => r.id === orderState.relation)?.label ?? 'Não selecionado';

  const cardRecipients = recipientOptions.filter((r) => r.id !== 'especial');
  const specialRecipient = recipientOptions.find((r) => r.id === 'especial');

  return (
    <div
      ref={modalScrollRef}
      className="fixed inset-0 z-50 bg-[#101010]/95 backdrop-blur-2xl overflow-y-auto flex flex-col justify-between"
      role="dialog"
      aria-modal="true"
      aria-label="Criar minha música Enredo"
    >
      <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 pt-5 pb-12 flex-1 flex flex-col justify-between">
        {/* Top Navigation Header: Back, Original Logo, Close & 7-Segment Progress Bar */}
        <div>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrevStep}
                aria-label={currentStep > 1 ? 'Voltar para a etapa anterior' : 'Sair do formulário'}
                className="w-10 h-10 rounded-full enredo-glass flex items-center justify-center text-[#EDE6CF] hover:border-[#B5E34B] focus-visible:outline-2 focus-visible:outline-[#B5E34B] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <BrandLogo size="sm" />
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar formulário de personalização"
              className="w-10 h-10 rounded-full enredo-glass flex items-center justify-center text-[#EDE6CF] hover:border-[#B5E34B] focus-visible:outline-2 focus-visible:outline-[#B5E34B] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 7-Segment Progress Bar */}
          <div className="mt-5 flex items-center justify-between gap-3">
            <div className="flex-1 grid grid-cols-7 gap-1.5" aria-hidden="true">
              {[1, 2, 3, 4, 5, 6, 7].map((stepNum) => {
                const isCompletedOrCurrent = stepNum <= currentStep;
                return (
                  <span
                    key={stepNum}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isCompletedOrCurrent ? 'bg-[#B5E34B]' : 'bg-[#EDE6CF]/20'
                    }`}
                  />
                );
              })}
            </div>
            <span className="text-xs font-mono tabular-nums font-semibold text-[#EDE6CF]/85">
              {formattedStepCounter}
            </span>
          </div>
        </div>

        {/* Validation Error Alert */}
        {validationError && (
          <div
            role="alert"
            className="mt-4 rounded-2xl bg-red-950/75 border border-red-400/50 px-4 py-3 text-xs sm:text-sm text-red-100 flex items-center justify-between gap-3"
          >
            <span>{validationError}</span>
            <button
              type="button"
              onClick={() => setValidationError(null)}
              aria-label="Fechar aviso"
              className="text-red-200 hover:text-white shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP CONTENT AREA */}
        <div className="my-6 flex-1 min-w-0">
          {/* ETAPA 1 — DESTINATÁRIO */}
          {currentStep === 1 && (
            <div className="animate-fadeIn">
              <SectionEyebrow label="CRIAR MINHA MÚSICA" />
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#EDE6CF] leading-tight">
                Para quem vamos criar essa <span className="italic text-[#B5E34B]">música?</span>
              </h2>
              <p className="mt-2 text-sm text-[#EDE6CF]/75">
                Escolha o relacionamento que vai guiar a composição. Outras relações podem ser selecionadas em &ldquo;Outra pessoa especial&rdquo;.
              </p>

              {/* Photographic Recipient Cards Grid */}
              <div
                className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3"
                role="radiogroup"
                aria-label="Para quem é a música"
              >
                {cardRecipients.map((opt) => {
                  const meta = RELATION_CARD_META[opt.id];
                  const isSelected = orderState.relation === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => updateField('relation', opt.id)}
                      className={`group relative h-24 rounded-2xl overflow-hidden text-left transition-all focus-visible:outline-2 focus-visible:outline-[#B5E34B] cursor-pointer ${
                        isSelected
                          ? 'border-2 border-[#B5E34B] shadow-lg shadow-[#B5E34B]/15'
                          : 'border border-[#EDE6CF]/20 hover:border-[#EDE6CF]/45'
                      }`}
                    >
                      {meta.image && (
                        <img
                          src={meta.image}
                          alt={opt.label}
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      )}
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#101010]/95 via-[#101010]/40 to-transparent"
                        aria-hidden="true"
                      />
                      {isSelected && (
                        <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#B5E34B] text-[#101010] flex items-center justify-center shadow">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                      )}
                      <div className="absolute bottom-2 left-2.5 right-2 flex items-center gap-1.5 text-[#EDE6CF]">
                        {meta.icon === 'heart' ? (
                          <Heart className="w-3.5 h-3.5 text-[#B5E34B] shrink-0" />
                        ) : meta.icon === 'users' ? (
                          <Users className="w-3.5 h-3.5 text-[#B5E34B] shrink-0" />
                        ) : (
                          <User className="w-3.5 h-3.5 text-[#B5E34B] shrink-0" />
                        )}
                        <span className="text-xs font-semibold truncate">{meta.shortLabel}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {specialRecipient && (
                <button
                  type="button"
                  role="radio"
                  aria-checked={orderState.relation === specialRecipient.id}
                  onClick={() => updateField('relation', specialRecipient.id)}
                  className={`mt-3 w-full py-3 px-4 rounded-2xl text-left text-sm font-medium flex items-center justify-between transition-all focus-visible:outline-2 focus-visible:outline-[#B5E34B] cursor-pointer ${
                    orderState.relation === specialRecipient.id
                      ? 'enredo-glass-active text-[#EDE6CF]'
                      : 'enredo-glass text-[#EDE6CF]/85 hover:text-[#EDE6CF]'
                  }`}
                >
                  <span>••• {specialRecipient.label}</span>
                  {orderState.relation === specialRecipient.id && (
                    <Check className="w-4 h-4 text-[#B5E34B]" />
                  )}
                </button>
              )}

              {/* Name / Nickname & explicit no-name option */}
              <div className="mt-5 space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="recipient-name-input"
                      className="block text-xs font-semibold text-[#EDE6CF]/90"
                    >
                      Nome ou apelido {orderState.useName ? '*' : '(opcional)'}
                    </label>
                    <span className="text-[11px] font-mono tabular-nums text-[#EDE6CF]/55">
                      {orderState.name.length}/60
                    </span>
                  </div>
                  <input
                    id="recipient-name-input"
                    type="text"
                    maxLength={60}
                    value={orderState.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder={
                      orderState.useName
                        ? 'Ex.: Rafael, Ana Paula, Dona Helena...'
                        : 'Opcional quando não mencionado na letra'
                    }
                    className="w-full rounded-xl enredo-glass px-4 py-3 text-sm text-[#EDE6CF] placeholder-[#EDE6CF]/40 focus:outline-none focus:border-[#B5E34B]"
                  />
                </div>

                <label className="flex items-start gap-3 rounded-2xl enredo-glass p-3.5 cursor-pointer select-none">
                  <input
                    id="omit-name-checkbox"
                    type="checkbox"
                    checked={!orderState.useName}
                    onChange={(e) => updateField('useName', !e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded accent-[#B5E34B] cursor-pointer shrink-0"
                  />
                  <span className="text-xs sm:text-sm text-[#EDE6CF]/90 leading-snug">
                    <strong className="text-[#EDE6CF]">Não mencionar o nome na letra</strong>
                    <span className="block text-xs text-[#EDE6CF]/65 mt-0.5">
                      Se marcado, você pode deixar o nome em branco ou apenas para referência do atendimento.
                    </span>
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* ETAPA 2 — OCASIÃO */}
          {currentStep === 2 && (
            <div className="animate-fadeIn">
              <SectionEyebrow label="MOMENTO ESPECIAL" />
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#EDE6CF] leading-tight">
                Qual momento vamos transformar em <span className="italic text-[#B5E34B]">música?</span>
              </h2>
              <p className="mt-2 text-sm text-[#EDE6CF]/75">
                Exibindo as ocasiões compatíveis com <strong className="text-[#EDE6CF]">{relationLabel}</strong>.
              </p>

              <div
                className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                role="radiogroup"
                aria-label="Ocasião da música"
              >
                {(currentQuestions?.occasions ?? []).map((occ) => {
                  const isSelected = orderState.occasion === occ.id;
                  return (
                    <button
                      key={occ.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => updateField('occasion', occ.id)}
                      className={`p-3.5 rounded-2xl text-left text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 transition-all focus-visible:outline-2 focus-visible:outline-[#B5E34B] cursor-pointer ${
                        isSelected
                          ? 'enredo-glass-active text-[#B5E34B]'
                          : 'enredo-glass text-[#EDE6CF]/85 hover:border-[#EDE6CF]/35'
                      }`}
                    >
                      <span className="leading-snug">{occ.label}</span>
                      {isSelected && <Check className="w-4 h-4 text-[#B5E34B] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ETAPA 3 — HISTÓRIA */}
          {currentStep === 3 && (
            <div className="animate-fadeIn space-y-6">
              <div>
                <SectionEyebrow label="SOBRE A HISTÓRIA" />
                <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#EDE6CF] leading-tight">
                  Construa a base da <span className="italic text-[#B5E34B]">letra.</span>
                </h2>
                <p className="mt-2 text-sm text-[#EDE6CF]/75">
                  Escolha uma característica, uma lembrança e um sentimento para montar as duas propostas.
                </p>
              </div>

              {/* Característica */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#EDE6CF]/80 mb-2.5">
                  1. O que você mais admira nessa pessoa? *
                </p>
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                  role="radiogroup"
                  aria-label="Característica que mais admira"
                >
                  {(currentQuestions?.traits ?? []).map((t) => {
                    const active = orderState.trait === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => updateField('trait', t.id)}
                        className={`px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition-all focus-visible:outline-2 focus-visible:outline-[#B5E34B] cursor-pointer ${
                          active
                            ? 'enredo-glass-active text-[#B5E34B]'
                            : 'enredo-glass text-[#EDE6CF]/85 hover:border-[#EDE6CF]/35'
                        }`}
                      >
                        <span>{t.label}</span>
                        {active && <Check className="w-3.5 h-3.5 text-[#B5E34B] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Lembrança */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#EDE6CF]/80 mb-2.5">
                  2. Qual lembrança representa vocês? *
                </p>
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                  role="radiogroup"
                  aria-label="Lembrança que representa vocês"
                >
                  {(currentQuestions?.memories ?? []).map((m) => {
                    const active = orderState.memory === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => updateField('memory', m.id)}
                        className={`px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition-all focus-visible:outline-2 focus-visible:outline-[#B5E34B] cursor-pointer ${
                          active
                            ? 'enredo-glass-active text-[#B5E34B]'
                            : 'enredo-glass text-[#EDE6CF]/85 hover:border-[#EDE6CF]/35'
                        }`}
                      >
                        <span>{m.label}</span>
                        {active && <Check className="w-3.5 h-3.5 text-[#B5E34B] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sentimento */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#EDE6CF]/80 mb-2.5">
                  3. Qual sentimento deseja transmitir? *
                </p>
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                  role="radiogroup"
                  aria-label="Sentimento principal"
                >
                  {(currentQuestions?.feelings ?? []).map((f) => {
                    const active = orderState.feeling === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => updateField('feeling', f.id)}
                        className={`px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition-all focus-visible:outline-2 focus-visible:outline-[#B5E34B] cursor-pointer ${
                          active
                            ? 'enredo-glass-active text-[#B5E34B]'
                            : 'enredo-glass text-[#EDE6CF]/85 hover:border-[#EDE6CF]/35'
                        }`}
                      >
                        <span>{f.label}</span>
                        {active && <Check className="w-3.5 h-3.5 text-[#B5E34B] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Anos (apenas casal e amizade) */}
              {currentQuestions?.duration && (
                <div>
                  <label
                    htmlFor="years-input"
                    className="block text-xs font-semibold text-[#EDE6CF]/90 mb-1.5"
                  >
                    {currentQuestions.duration}
                  </label>
                  <input
                    id="years-input"
                    type="number"
                    min={1}
                    max={120}
                    step={1}
                    inputMode="numeric"
                    value={orderState.years}
                    onChange={(e) => updateField('years', e.target.value)}
                    placeholder="Ex.: 12 (entre 1 e 120, ou deixe em branco)"
                    className="w-full rounded-xl enredo-glass px-4 py-3 text-sm text-[#EDE6CF] placeholder-[#EDE6CF]/40 focus:outline-none focus:border-[#B5E34B]"
                  />
                </div>
              )}

              {/* Campo livre de história */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="story-textarea"
                    className="block text-xs font-semibold text-[#EDE6CF]/90"
                  >
                    Detalhes livres da história (opcional)
                  </label>
                  <span className="text-[11px] font-mono tabular-nums text-[#EDE6CF]/55">
                    {orderState.story.length}/800
                  </span>
                </div>
                <textarea
                  id="story-textarea"
                  rows={3}
                  maxLength={800}
                  value={orderState.story}
                  onChange={(e) => updateField('story', e.target.value)}
                  placeholder="Ex.: Gostaria de mencionar nossa filha Sofia, a viagem para Minas ou uma frase especial..."
                  className="w-full rounded-2xl enredo-glass p-4 text-sm text-[#EDE6CF] placeholder-[#EDE6CF]/40 focus:outline-none focus:border-[#B5E34B] leading-relaxed resize-y"
                />
                <p className="mt-1.5 text-[11px] text-[#EDE6CF]/65 leading-relaxed">
                  Os detalhes livres serão incorporados pela nossa equipe antes da produção — não entram automaticamente nos versos iniciais. Não informe documentos, endereços ou dados sensíveis.
                </p>
              </div>

              {/* Remetente */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="sender-input"
                    className="block text-xs font-semibold text-[#EDE6CF]/90"
                  >
                    De quem é a homenagem? (opcional)
                  </label>
                  <span className="text-[11px] font-mono tabular-nums text-[#EDE6CF]/55">
                    {orderState.sender.length}/60
                  </span>
                </div>
                <input
                  id="sender-input"
                  type="text"
                  maxLength={60}
                  value={orderState.sender}
                  onChange={(e) => updateField('sender', e.target.value)}
                  placeholder="Seu nome (segue no pedido; não é inserido automaticamente na letra)"
                  className="w-full rounded-xl enredo-glass px-4 py-2.5 text-sm text-[#EDE6CF] placeholder-[#EDE6CF]/40 focus:outline-none focus:border-[#B5E34B]"
                />
              </div>
            </div>
          )}

          {/* ETAPA 4 — PERSONALIZAÇÃO MUSICAL */}
          {currentStep === 4 && (
            <div className="animate-fadeIn">
              <SectionEyebrow label="PERSONALIZAR SUA MÚSICA" />
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#EDE6CF] leading-tight">
                Como você quer sua <span className="italic text-[#B5E34B]">música?</span>
              </h2>
              <p className="mt-2 text-sm text-[#EDE6CF]/75">
                Escolha o gênero, a voz e a atmosfera. Essas preferências guiam a produção musical e não alteram as duas propostas de letra.
              </p>

              <div className="mt-5 space-y-3.5">
                {/* Card 1: Gênero musical */}
                <div className="rounded-[24px] enredo-glass overflow-hidden">
                  <div className="relative w-full p-4 sm:p-5 flex items-center justify-between text-left">
                    <div className="absolute inset-y-0 right-0 w-[44%] overflow-hidden pointer-events-none">
                      <img
                        src="/assets/enredo/step4-guitar.jpg"
                        alt="Violão acústico"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover opacity-80"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-r from-[#23251d] via-[#23251d]/65 to-transparent"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="relative z-10 flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-[#101010]/55 border border-[#EDE6CF]/15 flex items-center justify-center text-[#EDE6CF] shrink-0">
                        <Music className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-base sm:text-lg text-[#EDE6CF]">
                          Gênero musical
                        </p>
                        <p className="text-xs text-[#B5E34B] font-semibold mt-0.5">
                          Selecionado: {orderState.genre}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div
                    className="px-4 pb-4 pt-2 flex flex-wrap gap-1.5 border-t border-[#EDE6CF]/10"
                    role="radiogroup"
                    aria-label="Gênero musical"
                  >
                    {musicalOptions.genres.map((genre) => {
                      const active = orderState.genre === genre;
                      return (
                        <button
                          key={genre}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => updateField('genre', genre)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-[#B5E34B] cursor-pointer ${
                            active
                              ? 'bg-[#B5E34B] text-[#101010]'
                              : 'bg-[#101010]/55 text-[#EDE6CF]/80 hover:text-[#EDE6CF] border border-[#EDE6CF]/15'
                          }`}
                        >
                          {genre}
                        </button>
                      );
                    })}
                  </div>

                  {orderState.genre === 'Outro' && (
                    <p className="px-4 pb-3.5 text-xs text-[#EDE6CF]/75">
                      Você escolheu &ldquo;Outro&rdquo;. Se quiser, detalhe o estilo desejado nos detalhes da história (etapa 3) ou nas observações da letra (etapa 5).
                    </p>
                  )}
                </div>

                {/* Card 2: Voz */}
                <div className="rounded-[24px] enredo-glass overflow-hidden">
                  <div className="relative w-full p-4 sm:p-5 flex items-center justify-between text-left">
                    <div className="absolute inset-y-0 right-0 w-[44%] overflow-hidden pointer-events-none">
                      <img
                        src="/assets/enredo/step4-mic.jpg"
                        alt="Microfone de estúdio"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover opacity-80"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-r from-[#23251d] via-[#23251d]/65 to-transparent"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="relative z-10 flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-[#101010]/55 border border-[#EDE6CF]/15 flex items-center justify-center text-[#EDE6CF] shrink-0">
                        <Mic className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-base sm:text-lg text-[#EDE6CF]">
                          Tipo de voz
                        </p>
                        <p className="text-xs text-[#B5E34B] font-semibold mt-0.5">
                          Selecionado: {orderState.voice}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div
                    className="px-4 pb-4 pt-2 flex flex-wrap gap-1.5 border-t border-[#EDE6CF]/10"
                    role="radiogroup"
                    aria-label="Tipo de voz"
                  >
                    {musicalOptions.voices.map((voice) => {
                      const active = orderState.voice === voice;
                      return (
                        <button
                          key={voice}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => updateField('voice', voice)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-[#B5E34B] cursor-pointer ${
                            active
                              ? 'bg-[#B5E34B] text-[#101010]'
                              : 'bg-[#101010]/55 text-[#EDE6CF]/80 hover:text-[#EDE6CF] border border-[#EDE6CF]/15'
                          }`}
                        >
                          {voice}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Card 3: Atmosfera */}
                <div className="rounded-[24px] enredo-glass overflow-hidden">
                  <div className="relative w-full p-4 sm:p-5 flex items-center justify-between text-left">
                    <div className="absolute inset-y-0 right-0 w-[44%] overflow-hidden pointer-events-none">
                      <img
                        src="/assets/enredo/step4-emotion.jpg"
                        alt="Céu dourado ao entardecer"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover opacity-80"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-r from-[#23251d] via-[#23251d]/65 to-transparent"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="relative z-10 flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-[#101010]/55 border border-[#EDE6CF]/15 flex items-center justify-center text-[#EDE6CF] shrink-0">
                        <Heart className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-base sm:text-lg text-[#EDE6CF]">
                          Atmosfera
                        </p>
                        <p className="text-xs text-[#B5E34B] font-semibold mt-0.5">
                          Selecionado: {orderState.atmosphere}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div
                    className="px-4 pb-4 pt-2 flex flex-wrap gap-1.5 border-t border-[#EDE6CF]/10"
                    role="radiogroup"
                    aria-label="Atmosfera da música"
                  >
                    {musicalOptions.atmospheres.map((atmosphere) => {
                      const active = orderState.atmosphere === atmosphere;
                      return (
                        <button
                          key={atmosphere}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => updateField('atmosphere', atmosphere)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-[#B5E34B] cursor-pointer ${
                            active
                              ? 'bg-[#B5E34B] text-[#101010]'
                              : 'bg-[#101010]/55 text-[#EDE6CF]/80 hover:text-[#EDE6CF] border border-[#EDE6CF]/15'
                          }`}
                        >
                          {atmosphere}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ETAPA 5 — PROPOSTAS DE LETRA A E B + PERSONALIZAÇÕES */}
          {currentStep === 5 && (
            <div className="animate-fadeIn">
              <SectionEyebrow label="SUAS PROPOSTAS DE LETRA" />
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#EDE6CF] leading-tight">
                Escolha a sua <span className="italic text-[#B5E34B]">composição.</span>
              </h2>
              <p className="mt-2 text-sm text-[#EDE6CF]/75">
                Leia as duas propostas completas abaixo. Você pode aprovar uma delas, acrescentar detalhes ou pedir uma composição ainda mais personalizada.
              </p>

              {/* Two complete readable proposals side by side on desktop, stacked on mobile */}
              <div
                className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4"
                role="radiogroup"
                aria-label="Escolha da composição de letra"
              >
                {(orderState.lyrics ?? []).map((lyric) => {
                  const isSelected = orderState.choice === lyric.id;
                  return (
                    <div
                      key={lyric.id}
                      className={`rounded-[24px] p-4 sm:p-5 flex flex-col transition-all min-w-0 ${
                        isSelected ? 'enredo-glass-active' : 'enredo-glass'
                      }`}
                    >
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="lyric-choice"
                          value={lyric.id}
                          checked={isSelected}
                          onChange={() => updateField('choice', lyric.id)}
                          className="mt-1 w-4 h-4 accent-[#B5E34B] shrink-0 cursor-pointer"
                        />
                        <div className="min-w-0">
                          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#B5E34B]">
                            Proposta {lyric.id} · {lyric.style}
                          </span>
                          <h3 className="font-display font-bold text-lg text-[#EDE6CF] leading-snug mt-0.5">
                            {lyric.title}
                          </h3>
                        </div>
                      </label>

                      <pre className="mt-4 pt-3 border-t border-[#EDE6CF]/10 font-sans text-xs sm:text-[13px] leading-relaxed text-[#EDE6CF]/90 whitespace-pre-wrap break-words">
                        {lyric.text}
                      </pre>
                    </div>
                  );
                })}
              </div>

              {/* 3rd option: Custom composition (neither A nor B) */}
              <label
                className={`mt-4 flex items-start gap-3 rounded-2xl p-4 cursor-pointer transition-all ${
                  orderState.choice === 'custom' ? 'enredo-glass-active' : 'enredo-glass'
                }`}
              >
                <input
                  type="radio"
                  name="lyric-choice"
                  value="custom"
                  checked={orderState.choice === 'custom'}
                  onChange={() => updateField('choice', 'custom')}
                  className="mt-1 w-4 h-4 accent-[#B5E34B] shrink-0 cursor-pointer"
                />
                <span className="text-xs sm:text-sm text-[#EDE6CF]/95 leading-snug">
                  <strong className="text-[#EDE6CF]">
                    Quero uma composição ainda mais personalizada (nenhuma das duas)
                  </strong>
                  <span className="block text-xs text-[#EDE6CF]/70 mt-0.5">
                    As duas propostas-base seguirão para nossa equipe com a indicação de que nenhuma foi aprovada, junto com suas orientações.
                  </span>
                </span>
              </label>

              {/* Adjustment toggle when A or B is chosen */}
              {(orderState.choice === 'A' || orderState.choice === 'B') && (
                <div className="mt-4 enredo-glass rounded-2xl p-4 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#EDE6CF]/80">
                    Sobre a Proposta {orderState.choice}:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <label
                      className={`flex items-center gap-2.5 p-3 rounded-xl cursor-pointer text-xs sm:text-sm transition-all ${
                        orderState.adjustment === 'none'
                          ? 'bg-[#B5E34B]/15 border border-[#B5E34B] text-[#EDE6CF] font-semibold'
                          : 'bg-[#101010]/45 border border-[#EDE6CF]/15 text-[#EDE6CF]/80'
                      }`}
                    >
                      <input
                        type="radio"
                        name="lyric-adjustment"
                        checked={orderState.adjustment === 'none'}
                        onChange={() => updateField('adjustment', 'none')}
                        className="w-4 h-4 accent-[#B5E34B] shrink-0 cursor-pointer"
                      />
                      <span>Gostei da letra</span>
                    </label>

                    <label
                      className={`flex items-center gap-2.5 p-3 rounded-xl cursor-pointer text-xs sm:text-sm transition-all ${
                        orderState.adjustment === 'add'
                          ? 'bg-[#B5E34B]/15 border border-[#B5E34B] text-[#EDE6CF] font-semibold'
                          : 'bg-[#101010]/45 border border-[#EDE6CF]/15 text-[#EDE6CF]/80'
                      }`}
                    >
                      <input
                        type="radio"
                        name="lyric-adjustment"
                        checked={orderState.adjustment === 'add'}
                        onChange={() => updateField('adjustment', 'add')}
                        className="w-4 h-4 accent-[#B5E34B] shrink-0 cursor-pointer"
                      />
                      <span>Gostei, mas quero acrescentar detalhes</span>
                    </label>
                  </div>
                </div>
              )}

              {/* Notes field when requesting adjustments or custom composition */}
              {(orderState.choice === 'custom' ||
                ((orderState.choice === 'A' || orderState.choice === 'B') &&
                  orderState.adjustment === 'add')) && (
                <div className="mt-4 enredo-glass-strong rounded-2xl p-4 space-y-2 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="adjustment-notes-textarea"
                      className="block text-xs sm:text-sm font-semibold text-[#EDE6CF]"
                    >
                      {orderState.choice === 'custom'
                        ? 'O que você gostaria na sua composição personalizada?'
                        : 'Quais detalhes ou alterações você gostaria de acrescentar?'}
                    </label>
                    <span className="text-[11px] font-mono tabular-nums text-[#EDE6CF]/55">
                      {orderState.notes.length}/800
                    </span>
                  </div>
                  <textarea
                    id="adjustment-notes-textarea"
                    rows={3}
                    maxLength={800}
                    value={orderState.notes}
                    onChange={(e) => updateField('notes', e.target.value)}
                    placeholder="Ex.: Incluir o nascimento da nossa filha Sofia, mencionar a cidade onde nos conhecemos ou ajustar o refrão..."
                    className="w-full rounded-xl bg-[#101010]/65 border border-[#EDE6CF]/20 p-3.5 text-sm text-[#EDE6CF] placeholder-[#EDE6CF]/40 focus:outline-none focus:border-[#B5E34B] leading-relaxed resize-y"
                  />
                  <p className="text-xs text-[#B5E34B]/90 font-medium">
                    Nossa equipe vai ajustar a composição antes de produzir sua música.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* ETAPA 6 — PLANOS */}
          {currentStep === 6 && (
            <div className="animate-fadeIn">
              <SectionEyebrow label="PLANOS E VALORES" />
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#EDE6CF] leading-tight">
                Escolha o seu <span className="italic text-[#B5E34B]">plano.</span>
              </h2>
              <p className="mt-2 text-sm text-[#EDE6CF]/75">
                Pagamento agora: <strong className="text-[#EDE6CF]">R$ 0,00</strong>. Você ouve a prévia antes de pagar.
              </p>

              <div
                className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
                role="radiogroup"
                aria-label="Seleção de plano"
              >
                {(['musical', 'memorias'] as PlanId[]).map((planKey) => {
                  const planObj = plans[planKey];
                  const active = orderState.plan === planKey;
                  const isMemorias = planKey === 'memorias';
                  return (
                    <button
                      key={planKey}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => updateField('plan', planKey)}
                      className={`relative p-5 rounded-[26px] text-left flex flex-col justify-between transition-all focus-visible:outline-2 focus-visible:outline-[#B5E34B] cursor-pointer ${
                        active ? 'enredo-glass-active' : 'enredo-glass hover:border-[#EDE6CF]/35'
                      }`}
                    >
                      {isMemorias && (
                        <span className="self-start mb-2 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#B5E34B] text-[#101010]">
                          Mais completo
                        </span>
                      )}
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display font-bold text-lg text-[#EDE6CF]">
                            {planObj.label}
                          </h3>
                          {active && (
                            <span className="w-6 h-6 rounded-full bg-[#B5E34B] text-[#101010] flex items-center justify-center shrink-0">
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </span>
                          )}
                        </div>
                        <p className="font-display font-bold text-2xl text-[#B5E34B] mt-1 tabular-nums">
                          {formatPrice(planObj.cents)}
                        </p>
                        <ul className="mt-4 space-y-2">
                          {planObj.includes.map((inc, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-xs sm:text-sm text-[#EDE6CF]/90"
                            >
                              <Check className="w-4 h-4 text-[#B5E34B] shrink-0 mt-0.5" />
                              <span>{inc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 enredo-glass rounded-2xl p-4 text-xs text-[#EDE6CF]/75 leading-relaxed">
                <strong className="text-[#EDE6CF]">Sobre o miniensaio digital (Plano Memórias):</strong>{' '}
                Os retratos são digitais, produzidos com inteligência artificial a partir de fotografias autorizadas. Não enviamos nem coletamos fotos neste quiz — caso escolha o Enredo Memórias, nossa equipe solicitará as fotos pelo WhatsApp após o contato, mediante sua autorização.
              </div>
            </div>
          )}

          {/* ETAPA 7 — RESUMO E ENVIO PELO WHATSAPP */}
          {currentStep === 7 && (
            <div className="animate-fadeIn">
              <SectionEyebrow label="REVISAR E ENVIAR PEDIDO" />
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#EDE6CF] leading-tight">
                Confira tudo antes de <span className="italic text-[#B5E34B]">enviar.</span>
              </h2>
              <p className="mt-2 text-sm text-[#EDE6CF]/75">
                Revise suas escolhas abaixo. Você pode editar qualquer etapa antes de prosseguir para o WhatsApp.
              </p>

              {/* Summary Card with Direct Edit Buttons */}
              <div className="mt-5 enredo-glass-strong rounded-[26px] p-4 sm:p-5 divide-y divide-[#EDE6CF]/10">
                {/* Destinatário */}
                <div className="py-3 first:pt-0 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <User className="w-5 h-5 text-[#EDE6CF]/80 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#EDE6CF]/65">Destinatário</p>
                      <p className="text-sm font-bold text-[#EDE6CF] break-words">
                        {orderState.name.trim() || 'Sem nome informado'} · {relationLabel}
                      </p>
                      <p className="text-xs text-[#EDE6CF]/70">
                        Mencionar nome na letra: {orderState.useName ? 'Sim' : 'Não'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToStep(1)}
                    className="px-3 py-1 rounded-full text-xs font-medium enredo-glass hover:border-[#B5E34B] text-[#EDE6CF]/85 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Editar</span>
                  </button>
                </div>

                {/* Ocasião */}
                <div className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Sparkles className="w-5 h-5 text-[#EDE6CF]/80 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#EDE6CF]/65">Ocasião</p>
                      <p className="text-sm font-bold text-[#EDE6CF]">{occasionLabel}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToStep(2)}
                    className="px-3 py-1 rounded-full text-xs font-medium enredo-glass hover:border-[#B5E34B] text-[#EDE6CF]/85 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Editar</span>
                  </button>
                </div>

                {/* História */}
                <div className="py-3 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <Heart className="w-5 h-5 text-[#EDE6CF]/80 shrink-0 mt-0.5" />
                    <div className="min-w-0 space-y-1 text-xs text-[#EDE6CF]/85">
                      <p className="text-[11px] text-[#EDE6CF]/65">História e sentimentos</p>
                      <p>
                        <strong className="text-[#EDE6CF]">Característica:</strong> {traitLabel}
                      </p>
                      <p>
                        <strong className="text-[#EDE6CF]">Lembrança:</strong> {memoryLabel}
                      </p>
                      <p>
                        <strong className="text-[#EDE6CF]">Sentimento:</strong> {feelingLabel}
                      </p>
                      {orderState.years.trim() && (
                        <p>
                          <strong className="text-[#EDE6CF]">Tempo:</strong> {orderState.years.trim()} ano(s)
                        </p>
                      )}
                      {orderState.story.trim() && (
                        <p className="break-words">
                          <strong className="text-[#EDE6CF]">Detalhes livres:</strong>{' '}
                          {orderState.story.trim()}
                        </p>
                      )}
                      {orderState.sender.trim() && (
                        <p>
                          <strong className="text-[#EDE6CF]">De:</strong> {orderState.sender.trim()}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToStep(3)}
                    className="px-3 py-1 rounded-full text-xs font-medium enredo-glass hover:border-[#B5E34B] text-[#EDE6CF]/85 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Editar</span>
                  </button>
                </div>

                {/* Preferências musicais */}
                <div className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Music className="w-5 h-5 text-[#EDE6CF]/80 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#EDE6CF]/65">Preferências musicais</p>
                      <p className="text-xs sm:text-sm font-semibold text-[#EDE6CF] break-words">
                        {orderState.genre} · Voz: {orderState.voice} · Atmosfera: {orderState.atmosphere}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToStep(4)}
                    className="px-3 py-1 rounded-full text-xs font-medium enredo-glass hover:border-[#B5E34B] text-[#EDE6CF]/85 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Editar</span>
                  </button>
                </div>

                {/* Composição selecionada */}
                <div className="py-3 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <Mic className="w-5 h-5 text-[#B5E34B] shrink-0 mt-0.5" />
                    <div className="min-w-0 space-y-1">
                      <p className="text-[11px] text-[#EDE6CF]/65">Composição escolhida</p>
                      {orderState.choice === 'custom' ? (
                        <p className="text-xs sm:text-sm font-bold text-[#EDE6CF]">
                          Nenhuma aprovada — solicitação de composição personalizada (as duas letras-base serão enviadas como referência)
                        </p>
                      ) : selectedLyricObj ? (
                        <p className="text-xs sm:text-sm font-bold text-[#EDE6CF]">
                          Letra {selectedLyricObj.id} — {selectedLyricObj.title} (
                          {orderState.adjustment === 'add'
                            ? 'com pedido de ajustes'
                            : 'sem ajustes adicionais'}
                          )
                        </p>
                      ) : null}
                      {orderState.notes.trim() && (
                        <p className="text-xs text-[#EDE6CF]/80 break-words">
                          <strong className="text-[#EDE6CF]">Alterações/detalhes:</strong>{' '}
                          {orderState.notes.trim()}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToStep(5)}
                    className="px-3 py-1 rounded-full text-xs font-medium enredo-glass hover:border-[#B5E34B] text-[#EDE6CF]/85 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Editar</span>
                  </button>
                </div>

                {/* Plano & Total */}
                <div className="pt-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Layers className="w-5 h-5 text-[#B5E34B] shrink-0" />
                    <div>
                      <p className="text-[11px] text-[#EDE6CF]/65">Plano selecionado</p>
                      <p className="font-display font-bold text-base text-[#EDE6CF]">
                        {selectedPlanDef?.label ?? 'Nenhum'} ·{' '}
                        <span className="text-[#B5E34B]">
                          {selectedPlanDef ? formatPrice(selectedPlanDef.cents) : ''}
                        </span>
                      </p>
                      <p className="text-xs text-[#EDE6CF]/75">
                        Valor a pagar agora: <strong className="text-[#EDE6CF]">R$ 0,00</strong>
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToStep(6)}
                    className="px-3 py-1 rounded-full text-xs font-medium enredo-glass hover:border-[#B5E34B] text-[#EDE6CF]/85 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Editar</span>
                  </button>
                </div>
              </div>

              {/* Trust & Seriousness Disclosure */}
              <div className="mt-4 enredo-glass rounded-2xl p-4 flex items-start gap-3">
                <WaveformBarsIcon active className="shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#EDE6CF]/85 leading-relaxed">
                  Cada música é criada especialmente para você. Envie o pedido somente se tiver interesse real em adquirir o produto caso goste do resultado. Você ouvirá a prévia antes de pagar.
                </p>
              </div>

              {/* Mandatory Unchecked Confirmation Checkbox */}
              <label className="mt-4 flex items-start gap-3 cursor-pointer select-none">
                <input
                  id="final-confirmation-checkbox"
                  type="checkbox"
                  checked={orderState.confirmed}
                  onChange={(e) => {
                    setValidationError(null);
                    trackEnredoEvent('confirm_order_intent', {
                      confirmed: e.target.checked,
                      plan: orderState.plan ?? 'none',
                    });
                    onChangeOrder((prev) => ({
                      ...prev,
                      confirmed: e.target.checked,
                    }));
                  }}
                  className="mt-0.5 w-5 h-5 rounded-md accent-[#B5E34B] cursor-pointer shrink-0"
                />
                <span className="text-xs sm:text-sm text-[#EDE6CF]/90 leading-snug">
                  Estou ciente do valor informado e tenho intenção real de adquirir o produto caso goste da prévia.
                </span>
              </label>

              {/* Optional toggle to inspect/copy full message once confirmed */}
              {preparedOrder && (
                <div className="mt-4 space-y-3">
                  {!waLaunched && (
                    <button
                      type="button"
                      onClick={() => setShowMessagePreview((prev) => !prev)}
                      className="text-xs font-semibold text-[#B5E34B] hover:underline cursor-pointer"
                    >
                      {showMessagePreview
                        ? 'Ocultar mensagem integral do pedido'
                        : 'Conferir ou copiar mensagem integral do pedido'}
                    </button>
                  )}

                  {(waLaunched || showMessagePreview) && (
                    <div className="p-4 rounded-2xl enredo-glass-active space-y-3 animate-fadeIn">
                      {waLaunched && (
                        <p className="text-xs sm:text-sm font-bold text-[#B5E34B]" role="status">
                          Continue no WhatsApp e envie a mensagem para concluir.
                        </p>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label
                          htmlFor="whatsapp-full-message"
                          className="text-xs font-bold text-[#EDE6CF] uppercase tracking-wider"
                        >
                          Mensagem integral do pedido
                        </label>
                        <button
                          type="button"
                          onClick={() => handleCopyFullOrder(preparedOrder.message)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-[#101010]/75 text-[#EDE6CF] hover:text-[#B5E34B] border border-[#EDE6CF]/25 cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar pedido completo</span>
                        </button>
                      </div>

                      {copyFeedback && (
                        <p className="text-xs font-semibold text-[#B5E34B]" role="status">
                          {copyFeedback}
                        </p>
                      )}

                      <textarea
                        ref={messageTextareaRef}
                        id="whatsapp-full-message"
                        readOnly
                        rows={10}
                        value={preparedOrder.message}
                        className="w-full text-xs text-[#EDE6CF]/90 font-sans bg-[#101010]/70 p-3 rounded-xl border border-[#EDE6CF]/15 resize-y focus:outline-none focus:border-[#B5E34B]"
                      />

                      <div className="flex flex-col sm:flex-row gap-2.5">
                        <a
                          href={preparedOrder.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-3 px-5 rounded-full font-bold text-xs sm:text-sm enredo-pill-cta flex items-center justify-center gap-2"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>Abrir WhatsApp</span>
                        </a>
                        <a
                          href={`https://wa.me/${WHATSAPP}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-3 px-5 rounded-full font-semibold text-xs sm:text-sm enredo-glass hover:border-[#B5E34B] text-[#EDE6CF] flex items-center justify-center gap-2"
                        >
                          <span>Abrir conversa sem texto</span>
                        </a>
                      </div>

                      <p className="text-[11px] text-[#EDE6CF]/70 leading-relaxed">
                        Caso o link longo falhe no seu dispositivo, clique em &ldquo;Copiar pedido completo&rdquo;, abra a conversa sem texto e cole a mensagem integral no WhatsApp.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom Navigation Button */}
        <div className="pt-2">
          {currentStep < TOTAL_STEPS ? (
            <button
              type="button"
              onClick={handleNextStep}
              className="w-full py-4 px-8 rounded-full font-bold text-base enredo-pill-cta flex items-center justify-center gap-3 transition-transform active:scale-98 cursor-pointer"
            >
              <span>Continuar</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <div className="space-y-3">
              <button
                type="button"
                disabled={!orderState.confirmed}
                onClick={handleSendWhatsApp}
                className={`w-full py-4 px-6 rounded-full font-bold text-base flex items-center justify-center gap-3 transition-all ${
                  orderState.confirmed
                    ? 'enredo-pill-cta active:scale-98 cursor-pointer'
                    : 'bg-[#242424] text-[#EDE6CF]/40 border border-[#EDE6CF]/15 cursor-not-allowed'
                }`}
              >
                <MessageCircle className="w-5 h-5" />
                <span>Enviar pedido pelo WhatsApp</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="flex items-start gap-2.5 px-2 text-xs text-[#EDE6CF]/70">
                <ShieldCheck className="w-4 h-4 text-[#B5E34B] shrink-0 mt-0.5" />
                <p>
                  <strong className="text-[#EDE6CF]">Pagamento agora: R$ 0,00.</strong> Este envio não é uma compra confirmada nem cobrança. Você ouve a prévia pelo WhatsApp e só paga se gostar.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <OrganicGreenWave className="-mt-6" />
    </div>
  );
};
