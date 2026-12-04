import { BRAND_CONFIG, MUSICAL_EXAMPLES, MusicalExampleItem, PLANS, PlanId } from '../data/enredoData';

export interface PersonalizationOrderState {
  recipientCategory: string;
  recipientName: string;
  relationship: string;
  pronunciationNote: string;
  occasion: string;
  customOccasion: string;
  storyText: string;
  importantDetails: string;
  musicalStyle: string;
  voiceType: string;
  desiredEmotion: string;
  selectedPlan: PlanId;
  miniensaioStyle: string;
  confirmedTerms: boolean;
}

export const INITIAL_ORDER_STATE: PersonalizationOrderState = {
  recipientCategory: 'Meu amor',
  recipientName: '',
  relationship: 'Esposo(a) / Namorado(a)',
  pronunciationNote: '',
  occasion: 'Declaração de amor',
  customOccasion: '',
  storyText: '',
  importantDetails: '',
  musicalStyle: 'Pop Romântico',
  voiceType: 'Voz masculina',
  desiredEmotion: 'Amor e gratidão',
  selectedPlan: 'memorias',
  miniensaioStyle: 'Luz dourada de pôr do sol (Editorial)',
  confirmedTerms: false,
};

export function getAvailableGenres(examples: MusicalExampleItem[] = MUSICAL_EXAMPLES): string[] {
  const uniqueGenres = Array.from(new Set(examples.map((item) => item.genre)));
  return ['Todos', ...uniqueGenres];
}

export function filterMusicalExamples(
  genre: string,
  examples: MusicalExampleItem[] = MUSICAL_EXAMPLES
): MusicalExampleItem[] {
  if (!genre || genre === 'Todos') {
    return examples;
  }
  return examples.filter((item) => item.genre.toLowerCase() === genre.toLowerCase());
}

export function formatDuration(seconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export function calculatePlanPrice(planId: PlanId): {
  priceNumber: number;
  priceComma: string;
  priceFormatted: string;
} {
  const plan = PLANS[planId] ?? PLANS.memorias;
  const priceComma = plan.priceNumber.toFixed(2).replace('.', ',');
  return {
    priceNumber: plan.priceNumber,
    priceComma,
    priceFormatted: `R$ ${priceComma}`,
  };
}

export function validateOrderStep(
  step: number,
  state: PersonalizationOrderState
): { valid: boolean; error?: string } {
  if (step === 1) {
    if (!state.recipientCategory.trim()) {
      return { valid: false, error: 'Selecione para quem vamos criar a música.' };
    }
    if (!state.recipientName.trim()) {
      return { valid: false, error: 'Informe o nome ou apelido de quem vai receber a música.' };
    }
    return { valid: true };
  }

  if (step === 2) {
    const resolvedOccasion =
      state.occasion === 'Outra ocasião' ? state.customOccasion.trim() : state.occasion.trim();
    if (!resolvedOccasion) {
      return { valid: false, error: 'Escolha ou descreva qual momento vamos transformar em música.' };
    }
    return { valid: true };
  }

  if (step === 3) {
    if (state.storyText.trim().length < 10) {
      return {
        valid: false,
        error: 'Conte pelo menos um breve resumo da história ou sentimento (mínimo de 10 caracteres).',
      };
    }
    return { valid: true };
  }

  if (step === 4) {
    if (!state.musicalStyle.trim() || !state.voiceType.trim() || !state.desiredEmotion.trim()) {
      return {
        valid: false,
        error: 'Escolha o estilo musical, tipo de voz e sentimento principal da música.',
      };
    }
    return { valid: true };
  }

  if (step === 5) {
    const step1 = validateOrderStep(1, state);
    if (!step1.valid) return step1;
    const step2 = validateOrderStep(2, state);
    if (!step2.valid) return step2;
    const step3 = validateOrderStep(3, state);
    if (!step3.valid) return step3;
    const step4 = validateOrderStep(4, state);
    if (!step4.valid) return step4;

    if (!state.confirmedTerms) {
      return {
        valid: false,
        error: 'Confirme que está ciente do valor e das condições antes de enviar pelo WhatsApp.',
      };
    }
    return { valid: true };
  }

  return { valid: true };
}

export function buildWhatsAppOrderMessage(state: PersonalizationOrderState): string {
  const plan = PLANS[state.selectedPlan] ?? PLANS.memorias;
  const { priceComma } = calculatePlanPrice(state.selectedPlan);

  const recipientDisplay = state.recipientName.trim()
    ? `${state.recipientName.trim()} (${state.recipientCategory})`
    : state.recipientCategory;

  const relationDisplay = state.relationship.trim() || state.recipientCategory;

  const occasionDisplay =
    state.occasion === 'Outra ocasião' && state.customOccasion.trim()
      ? state.customOccasion.trim()
      : state.occasion;

  const detailsParts: string[] = [];
  if (state.importantDetails.trim()) {
    detailsParts.push(state.importantDetails.trim());
  }
  if (state.pronunciationNote.trim()) {
    detailsParts.push(`Pronúncia: ${state.pronunciationNote.trim()}`);
  }
  const detailsDisplay = detailsParts.length > 0 ? detailsParts.join(' | ') : 'Não informado';

  const miniensaioDisplay = plan.includesMiniensaio
    ? `Incluso (2 fotografias personalizadas — Estilo: ${state.miniensaioStyle || 'A definir pelo WhatsApp'})`
    : 'Não incluído (Plano Enredo Musical)';

  const lines = [
    'Olá, Enredo! Gostaria de solicitar uma música personalizada.',
    '',
    '*Informações do pedido*',
    '',
    `Destinatário: ${recipientDisplay}`,
    `Relação: ${relationDisplay}`,
    `Ocasião: ${occasionDisplay}`,
    `História: ${state.storyText.trim()}`,
    `Detalhes importantes: ${detailsDisplay}`,
    `Estilo musical: ${state.musicalStyle}`,
    `Tipo de voz: ${state.voiceType}`,
    `Sentimento desejado: ${state.desiredEmotion}`,
    '',
    `*Plano escolhido:* ${plan.name}`,
    `*Miniensaio:* ${miniensaioDisplay}`,
    `*Valor total:* R$ ${priceComma}`,
    '',
    'Estou ciente do valor e tenho interesse na criação deste pedido. Entendo que poderei ouvir uma prévia antes de decidir pelo pagamento.',
  ];

  return lines.join('\n');
}

export function buildWhatsAppUrl(
  state: PersonalizationOrderState,
  phone: string = BRAND_CONFIG.whatsappPhone
): string {
  const message = buildWhatsAppOrderMessage(state);
  const encoded = encodeURIComponent(message);
  const cleanDigits = phone.replace(/\D/g, '');
  if (cleanDigits.length >= 10) {
    return `https://wa.me/${cleanDigits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

// Privacy-safe analytics event tracker (Meta Pixel + GA4 + dataLayer without leaking PII)
export type EnredoAnalyticsEvent =
  | 'page_view'
  | 'play_musical_example'
  | 'interact_reaction_video'
  | 'view_plans'
  | 'start_personalization_form'
  | 'advance_form_step'
  | 'quiz_field_select'
  | 'select_plan'
  | 'confirm_order_intent'
  | 'copy_order_message'
  | 'complete_form'
  | 'click_whatsapp_order'
  | 'toggle_faq'
  | 'select_occasion_card'
  | 'select_miniensaio_tab'
  | 'click_cta';

const META_STANDARD_EVENT_MAP: Partial<Record<EnredoAnalyticsEvent, string>> = {
  start_personalization_form: 'InitiateCheckout',
  select_plan: 'AddToCart',
  complete_form: 'Lead',
  click_whatsapp_order: 'Contact',
  view_plans: 'ViewContent',
  play_musical_example: 'ViewContent',
};

export function trackEnredoEvent(
  eventName: EnredoAnalyticsEvent,
  safeMetadata?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return;
  const win = window as unknown as {
    dataLayer?: Record<string, unknown>[];
    gtag?: (cmd: string, event: string, params?: Record<string, unknown>) => void;
    fbq?: (action: string, event: string, params?: Record<string, unknown>) => void;
  };

  const payload = safeMetadata ? { ...safeMetadata } : {};

  // 1. Google Tag Manager dataLayer
  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({
      event: `enredo_${eventName}`,
      ...payload,
    });
  }

  // 2. Google Analytics 4 (gtag)
  if (typeof win.gtag === 'function') {
    win.gtag('event', `enredo_${eventName}`, payload);
  }

  // 3. Meta Pixel (standard + custom events without PII)
  if (typeof win.fbq === 'function') {
    const standardEvent = META_STANDARD_EVENT_MAP[eventName];
    if (standardEvent) {
      win.fbq('track', standardEvent, {
        content_name: eventName,
        currency: 'BRL',
        ...payload,
      });
    } else if (eventName !== 'page_view') {
      win.fbq('trackCustom', `Enredo_${eventName}`, payload);
    }
  }
}
