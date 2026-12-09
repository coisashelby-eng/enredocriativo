import {
  LyricAdjustment,
  LyricChoice,
  LyricProposal,
  PlanId,
  RelationId,
  createLyrics,
  createOrder,
  getQuestions,
  makeWhatsAppLink,
  musicalOptions,
  orderMessage,
  plans,
  recipientOptions,
} from './motorApi';

export interface CompositionQuizState {
  relation: RelationId | '';
  name: string;
  useName: boolean;
  occasion: string;
  trait: string;
  memory: string;
  feeling: string;
  years: string;
  genre: string;
  voice: string;
  atmosphere: string;
  story: string;
  sender: string;
  lyrics: [LyricProposal, LyricProposal] | null;
  lyricsSignature: string | null;
  choice: LyricChoice | null;
  adjustment: LyricAdjustment;
  notes: string;
  plan: PlanId | null;
  customerName: string;
  customerEmail: string;
}

export const INITIAL_COMPOSITION_STATE: CompositionQuizState = {
  relation: 'casal',
  name: '',
  useName: true,
  occasion: '',
  trait: '',
  memory: '',
  feeling: '',
  years: '',
  genre: 'Prefiro que a Enredo escolha',
  voice: 'Prefiro que a Enredo escolha',
  atmosphere: 'Prefiro que a Enredo escolha',
  story: '',
  sender: '',
  lyrics: null,
  lyricsSignature: null,
  choice: null,
  adjustment: 'none',
  notes: '',
  plan: null,
  customerName: '',
  customerEmail: '',
};

export const LYRIC_AFFECTING_FIELDS: ReadonlyArray<keyof CompositionQuizState> = [
  'relation',
  'name',
  'useName',
  'occasion',
  'trait',
  'memory',
  'feeling',
  'years',
];

export function computeLyricsSignature(state: CompositionQuizState): string {
  return JSON.stringify({
    relation: state.relation,
    name: state.name.trim(),
    useName: state.useName,
    occasion: state.occasion,
    trait: state.trait,
    memory: state.memory,
    feeling: state.feeling,
    years: state.years.trim(),
  });
}

export function applyQuizUpdate<K extends keyof CompositionQuizState>(
  prev: CompositionQuizState,
  field: K,
  value: CompositionQuizState[K]
): CompositionQuizState {
  const next: CompositionQuizState = {
    ...prev,
    [field]: value,
  };

  if (field === 'relation' && value !== prev.relation) {
    next.occasion = '';
    next.trait = '';
    next.memory = '';
    next.feeling = '';
    next.years = '';
    next.lyrics = null;
    next.lyricsSignature = null;
    next.choice = null;
    next.adjustment = 'none';
    return next;
  }

  if (field === 'occasion' && value !== prev.occasion) {
    if (next.relation) {
      const q = getQuestions(next.relation, String(value));
      const feelingStillValid = q.feelings.some((f) => f.id === next.feeling);
      if (!feelingStillValid) {
        next.feeling = '';
      }
    }
    next.lyrics = null;
    next.lyricsSignature = null;
    next.choice = null;
    next.adjustment = 'none';
    return next;
  }

  if (field === 'useName' && value === false) {
    next.lyrics = null;
    next.lyricsSignature = null;
    next.choice = null;
    next.adjustment = 'none';
    return next;
  }

  if (LYRIC_AFFECTING_FIELDS.includes(field) && value !== prev[field]) {
    next.lyrics = null;
    next.lyricsSignature = null;
    next.choice = null;
    next.adjustment = 'none';
  }

  if (field === 'choice' && value === 'custom') {
    next.adjustment = 'none';
  }

  return next;
}

export function validateCompositionStep(
  step: number,
  state: CompositionQuizState
): { valid: boolean; error?: string } {
  if (step === 1) {
    if (!state.relation || !recipientOptions.some((r) => r.id === state.relation)) {
      return { valid: false, error: 'Selecione para quem é a música.' };
    }
    if (state.useName && !state.name.trim()) {
      return {
        valid: false,
        error: 'Informe o nome ou escolha não mencionar nomes na letra.',
      };
    }
    return { valid: true };
  }

  if (step === 2) {
    const step1 = validateCompositionStep(1, state);
    if (!step1.valid) return step1;
    const q = getQuestions(state.relation);
    if (!q.occasions.some((o) => o.id === state.occasion)) {
      return { valid: false, error: 'Escolha uma ocasião válida para continuar.' };
    }
    return { valid: true };
  }

  if (step === 3) {
    const step2 = validateCompositionStep(2, state);
    if (!step2.valid) return step2;
    const q = getQuestions(state.relation, state.occasion);
    if (!q.traits.some((t) => t.id === state.trait)) {
      return { valid: false, error: 'Selecione uma característica que você admira.' };
    }
    if (!q.memories.some((m) => m.id === state.memory)) {
      return { valid: false, error: 'Selecione uma lembrança ou a opção de não escolher.' };
    }
    if (!q.feelings.some((f) => f.id === state.feeling)) {
      return { valid: false, error: 'Selecione o sentimento principal da música.' };
    }
    const yearsTrimmed = state.years.trim();
    if (q.duration && yearsTrimmed !== '') {
      const parsed = Number(yearsTrimmed);
      if (!/^\d{1,3}$/.test(yearsTrimmed) || parsed < 1 || parsed > 120) {
        return {
          valid: false,
          error: 'Informe um número inteiro de 1 a 120 anos, ou deixe em branco.',
        };
      }
    }
    return { valid: true };
  }

  if (step === 4) {
    const step3 = validateCompositionStep(3, state);
    if (!step3.valid) return step3;
    if (!musicalOptions.genres.includes(state.genre)) {
      return { valid: false, error: 'Selecione um gênero musical válido.' };
    }
    if (!musicalOptions.voices.includes(state.voice)) {
      return { valid: false, error: 'Selecione um tipo de voz válido.' };
    }
    if (!musicalOptions.atmospheres.includes(state.atmosphere)) {
      return { valid: false, error: 'Selecione uma atmosfera válida.' };
    }
    return { valid: true };
  }

  if (step === 5) {
    const step4 = validateCompositionStep(4, state);
    if (!step4.valid) return step4;
    if (!state.choice || !['A', 'B', 'custom'].includes(state.choice)) {
      return {
        valid: false,
        error: 'Escolha a Letra A, a Letra B ou solicite uma composição mais personalizada.',
      };
    }
    const needsInstruction = state.choice === 'custom' || state.adjustment === 'add';
    if (needsInstruction && !state.notes.trim() && !state.story.trim()) {
      return {
        valid: false,
        error: 'Conte o que gostaria de acrescentar ou alterar na composição.',
      };
    }
    return { valid: true };
  }

  if (step === 6) {
    const step5 = validateCompositionStep(5, state);
    if (!step5.valid) return step5;
    if (!state.plan || !Object.hasOwn(plans, state.plan)) {
      return { valid: false, error: 'Selecione um plano para continuar.' };
    }
    return { valid: true };
  }

  if (step === 7) {
    const step6 = validateCompositionStep(6, state);
    if (!step6.valid) return step6;
    if (state.customerEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.customerEmail.trim())) {
      return { valid: false, error: 'Confira o e-mail informado.' };
    }
    return { valid: true };
  }

  return { valid: true };
}

export function generateProposalsFromState(
  state: CompositionQuizState
): [LyricProposal, LyricProposal] {
  return createLyrics({
    relation: state.relation,
    name: state.name,
    useName: state.useName,
    occasion: state.occasion,
    trait: state.trait,
    memory: state.memory,
    feeling: state.feeling,
    years: state.years.trim() ? state.years.trim() : null,
    genre: state.genre,
    voice: state.voice,
    atmosphere: state.atmosphere,
    story: state.story,
    sender: state.sender,
  });
}

export function buildMotorOrderAndWhatsApp(state: CompositionQuizState): {
  message: string;
  url: string;
} {
  if (!state.choice || !state.plan) {
    throw new Error('Escolha a letra e o plano antes de finalizar.');
  }
  const order = createOrder(
    {
      relation: state.relation,
      name: state.name,
      useName: state.useName,
      occasion: state.occasion,
      trait: state.trait,
      memory: state.memory,
      feeling: state.feeling,
      years: state.years.trim() ? state.years.trim() : null,
      genre: state.genre,
      voice: state.voice,
      atmosphere: state.atmosphere,
      story: state.story,
      sender: state.sender,
    },
    {
      choice: state.choice,
      adjustment: state.choice === 'custom' ? 'none' : state.adjustment,
      notes:
        state.choice === 'custom' || state.adjustment === 'add' ? state.notes : '',
      plan: state.plan,
    }
  );
  const message = [
    orderMessage(order),
    state.customerName.trim() && `Nome do cliente: ${state.customerName.trim()}`,
    state.customerEmail.trim() && `E-mail: ${state.customerEmail.trim()}`,
  ].filter(Boolean).join('\n');
  const url = makeWhatsAppLink(message);
  return { message, url };
}

export function mapLandingPresetToState(preset?: {
  recipient?: string;
  occasion?: string;
  musicalStyle?: string;
  plan?: PlanId;
}): Partial<CompositionQuizState> {
  if (!preset) return {};
  const result: Partial<CompositionQuizState> = {};

  if (preset.recipient) {
    const r = preset.recipient.toLowerCase();
    let mappedRelation: RelationId = 'especial';
    if (r.includes('amor') || r.includes('casal') || r.includes('parceir')) {
      mappedRelation = 'casal';
    } else if (r.includes('mãe') || r.includes('mae')) {
      mappedRelation = 'mae';
    } else if (r.includes('pai')) {
      mappedRelation = 'pai';
    } else if (r.includes('filh')) {
      mappedRelation = 'filho';
    } else if (r.includes('avô') || r.includes('avó') || r.includes('avo')) {
      mappedRelation = 'avos';
    } else if (r.includes('irmã') || r.includes('irmao')) {
      mappedRelation = 'irmao';
    } else if (r.includes('amig')) {
      mappedRelation = 'amizade';
    } else if (r.includes('família') || r.includes('familia')) {
      mappedRelation = 'familia';
    }
    result.relation = mappedRelation;
  }

  const targetRelation = result.relation || 'casal';
  const availableOccasions = getQuestions(targetRelation).occasions.map((o) => o.id);

  if (preset.occasion) {
    const o = preset.occasion.toLowerCase();
    let mappedOccasion = '';
    if (o.includes('namoro') || o.includes('declaração') || o.includes('casais')) {
      mappedOccasion = 'namoro';
    } else if (o.includes('casamento') || o.includes('bodas')) {
      mappedOccasion = 'casamento';
    } else if (o.includes('aniversário') || o.includes('aniversario')) {
      mappedOccasion = 'aniversario';
    } else if (o.includes('natal')) {
      mappedOccasion = 'natal';
    } else if (o.includes('formatura') || o.includes('conquista')) {
      mappedOccasion = 'formatura';
    } else if (o.includes('agradecimento')) {
      mappedOccasion = 'agradecimento';
    } else if (o.includes('mãe') || o.includes('mae')) {
      mappedOccasion = 'maes';
    } else if (o.includes('pai')) {
      mappedOccasion = 'pais';
    } else if (
      o.includes('homenagem') ||
      o.includes('família') ||
      o.includes('familia') ||
      o.includes('filho') ||
      o.includes('amizade') ||
      o.includes('ano novo')
    ) {
      mappedOccasion = 'homenagem';
    }
    if (mappedOccasion && availableOccasions.includes(mappedOccasion)) {
      result.occasion = mappedOccasion;
    }
  }

  if (preset.musicalStyle) {
    const g = preset.musicalStyle.toLowerCase();
    const matchedGenre = musicalOptions.genres.find(
      (item) => item.toLowerCase() === g || g.includes(item.toLowerCase())
    );
    if (matchedGenre) {
      result.genre = matchedGenre;
    }
  }

  if (preset.plan && Object.hasOwn(plans, preset.plan)) {
    result.plan = preset.plan;
  }

  return result;
}
