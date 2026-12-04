import {
  VERSION as rawVersion,
  WHATSAPP as rawWhatsApp,
  createLyrics as rawCreateLyrics,
  createOrder as rawCreateOrder,
  formatPrice as rawFormatPrice,
  getQuestions as rawGetQuestions,
  makeWhatsAppLink as rawMakeWhatsAppLink,
  musicalOptions as rawMusicalOptions,
  normalizeAnswers as rawNormalizeAnswers,
  orderMessage as rawOrderMessage,
  plans as rawPlans,
  recipientOptions as rawRecipientOptions,
} from './motor.mjs';

export type RelationId =
  | 'casal'
  | 'mae'
  | 'pai'
  | 'filho'
  | 'avos'
  | 'irmao'
  | 'amizade'
  | 'familia'
  | 'especial';

export type PlanId = 'musical' | 'memorias';

export type LyricChoice = 'A' | 'B' | 'custom';
export type LyricAdjustment = 'none' | 'add';

export interface OptionItem {
  id: string;
  label: string;
}

export interface PlanDefinition {
  label: string;
  cents: number;
  includes: string[];
}

export interface QuestionsSet {
  occasions: OptionItem[];
  traits: OptionItem[];
  memories: OptionItem[];
  feelings: OptionItem[];
  duration: string | null;
}

export interface CompositionAnswersInput {
  relation: string;
  name?: string;
  useName?: boolean;
  occasion: string;
  trait: string;
  memory: string;
  feeling: string;
  years?: number | string | null;
  genre?: string;
  voice?: string;
  atmosphere?: string;
  story?: string;
  sender?: string;
}

export interface NormalizedAnswers {
  relation: RelationId;
  occasion: string;
  trait: string;
  memory: string;
  feeling: string;
  name: string;
  useName: boolean;
  years: number | null;
  genre: string;
  voice: string;
  atmosphere: string;
  story: string;
  sender: string;
}

export interface LyricSection {
  label: string;
  lines: string[];
}

export interface LyricProposal {
  id: 'A' | 'B';
  title: string;
  style: string;
  sections: LyricSection[];
  text: string;
}

export interface CreateOrderOptions {
  choice: LyricChoice;
  adjustment?: LyricAdjustment;
  notes?: string;
  plan: PlanId;
  confirmed: boolean;
}

export interface CompositionOrder {
  version: string;
  answers: NormalizedAnswers;
  choice: LyricChoice;
  adjustment: LyricAdjustment | 'custom';
  notes: string;
  plan: PlanId;
  confirmed: boolean;
  lyrics: LyricProposal[];
}

export const VERSION: string = rawVersion;
export const WHATSAPP: string = rawWhatsApp;
export const plans: Record<PlanId, PlanDefinition> = rawPlans as Record<PlanId, PlanDefinition>;
export const recipientOptions: Array<{ id: RelationId; label: string }> =
  rawRecipientOptions as Array<{ id: RelationId; label: string }>;
export const musicalOptions: {
  genres: string[];
  voices: string[];
  atmospheres: string[];
} = rawMusicalOptions;

export const getQuestions = rawGetQuestions as (
  relation: string,
  occasion?: string
) => QuestionsSet;

export const normalizeAnswers = rawNormalizeAnswers as (
  raw: Partial<CompositionAnswersInput>
) => NormalizedAnswers;

export const createLyrics = rawCreateLyrics as (
  raw: Partial<CompositionAnswersInput>
) => [LyricProposal, LyricProposal];

export const createOrder = rawCreateOrder as (
  raw: Partial<CompositionAnswersInput>,
  options?: CreateOrderOptions
) => CompositionOrder;

export const orderMessage = rawOrderMessage as (order: CompositionOrder) => string;
export const makeWhatsAppLink = rawMakeWhatsAppLink as (message: string, phone?: string) => string;
export const formatPrice = rawFormatPrice as (cents: number) => string;

