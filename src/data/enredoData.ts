export interface BrandConfig {
  name: string;
  shortName: string;
  instagramHandle: string;
  instagramUrl: string;
  followersText: string;
  tagline: string;
  whatsappPhone: string; // Configurable commercial number (empty uses wa.me/?text= or configured number)
  startingPrice: string;
  responsibleEntity: string;
  commercialContactText: string;
  enableReactionVideosSection: boolean;
}

export const BRAND_CONFIG: BrandConfig = {
  name: 'Enredo Criativo',
  shortName: 'ENR.',
  instagramHandle: '@enredoct',
  instagramUrl: 'https://www.instagram.com/enredoct/',
  followersText: '+40 mil',
  tagline: 'Toda história merece ser eternizada.',
  // Configurable commercial WhatsApp number (standard wa.me digits format; easily editable by studio)
  whatsappPhone: '5588999065051',
  startingPrice: 'R$ 29,90',
  responsibleEntity: 'Enredo Criativo — Estúdio de Músicas Personalizadas',
  commercialContactText: 'Atendimento comercial via WhatsApp e Instagram @enredoct',
  enableReactionVideosSection: true,
};

export interface HeroMemoryItem {
  id: string;
  phrase: string;
  heroImage: string;
  heroAlt: string;
  occasionBadge: string;
}

export const HERO_MEMORIES: HeroMemoryItem[] = [
  {
    id: 'primeiro-beijo',
    phrase: 'o primeiro beijo',
    heroImage: '/assets/enredo/hero/hero-01-primeiro-beijo.webp',
    heroAlt: 'Casal em momento romântico sob luz dourada',
    occasionBadge: 'História de amor',
  },
  {
    id: 'memorias-natal',
    phrase: 'as memórias do Natal',
    heroImage: '/assets/enredo/hero/hero-02-natal.webp',
    heroAlt: 'Luzes natalinas douradas em clima acolhedor de Natal',
    occasionBadge: 'Especial de Natal',
  },
  {
    id: 'colo-mae',
    phrase: 'o colo da sua mãe',
    heroImage: '/assets/enredo/hero/hero-03-mae.webp',
    heroAlt: 'Mãe e filho em abraço emocionante',
    occasionBadge: 'Homenagem para mãe',
  },
  {
    id: 'abraco-pai',
    phrase: 'o abraço do seu pai',
    heroImage: '/assets/enredo/hero/hero-04-pai.webp',
    heroAlt: 'Pai emocionado ouvindo música com fones de ouvido',
    occasionBadge: 'Homenagem para pai',
  },
  {
    id: 'casamento-31',
    phrase: '31 anos de casamento',
    heroImage: '/assets/enredo/hero/hero-05-casamento.webp',
    heroAlt: 'Casal de mãos dadas contemplando o pôr do sol',
    occasionBadge: 'Casamentos e bodas',
  },
  {
    id: 'almoco-domingo',
    phrase: 'o almoço de domingo',
    heroImage: '/assets/enredo/hero/hero-06-familia.webp',
    heroAlt: 'Família reunida ao redor da mesa em momento de carinho',
    occasionBadge: 'Família reunida',
  },
  {
    id: 'primeiros-passos',
    phrase: 'os primeiros passos do seu filho',
    heroImage: '/assets/enredo/hero/hero-07-filho.webp',
    heroAlt: 'Mão pequena de criança segurando o dedo dos pais',
    occasionBadge: 'Para filhos',
  },
  {
    id: 'amizade-anos',
    phrase: 'uma amizade de anos',
    heroImage: '/assets/enredo/hero/hero-08-amizade.webp',
    heroAlt: 'Amigos sorrindo juntos sob luzes acolhedoras',
    occasionBadge: 'Amizades e aniversários',
  },
  {
    id: 'grande-conquista',
    phrase: 'uma grande conquista',
    heroImage: '/assets/enredo/hero/hero-09-conquista.webp',
    heroAlt: 'Formanda sorrindo emocionada sob luz dourada',
    occasionBadge: 'Formaturas e conquistas',
  },
  {
    id: 'historia-voces',
    phrase: 'a história de vocês',
    heroImage: '/assets/enredo/hero/hero-10-historia.webp',
    heroAlt: 'Violão acústico ao lado de fotografias e memórias especiais',
    occasionBadge: 'Sua história em música',
  },
];

export interface ReactionVideoItem {
  id: string;
  title: string;
  occasionLabel: string;
  subtitle: string;
  coverImage: string;
  videoSrc: string;
  captionExcerpt: string[];
  duration: string;
  musicalStyle: string;
  isIllustrativeDemo: boolean;
  recipientPreset: string;
  occasionPreset: string;
  synthMood: 'warm' | 'romantic' | 'acoustic' | 'festive';
}

export const REACTION_VIDEOS: ReactionVideoItem[] = [
  {
    id: 'depoimento-1',
    title: 'Reação e depoimento',
    occasionLabel: 'Homenagem real',
    subtitle: 'O presente que emocionou.',
    coverImage: '/assets/enredo/videos/depoimento-1-poster.jpg',
    videoSrc: '/assets/enredo/videos/depoimento-1.mp4',
    captionExcerpt: [],
    duration: '0:32',
    musicalStyle: 'Personalizada',
    isIllustrativeDemo: false,
    recipientPreset: 'Minha mãe',
    occasionPreset: 'Homenagens',
    synthMood: 'warm',
  },
  {
    id: 'depoimento-2',
    title: 'História em música',
    occasionLabel: 'Homenagem real',
    subtitle: 'Nossa trajetória em cada verso.',
    coverImage: '/assets/enredo/videos/depoimento-2-poster.jpg',
    videoSrc: '/assets/enredo/videos/depoimento-2.mp4',
    captionExcerpt: [],
    duration: '0:36',
    musicalStyle: 'Personalizada',
    isIllustrativeDemo: false,
    recipientPreset: 'Meu amor',
    occasionPreset: 'Declaração de amor',
    synthMood: 'romantic',
  },
  {
    id: 'depoimento-3',
    title: 'Momento especial',
    occasionLabel: 'Homenagem real',
    subtitle: 'Um legado cantado com carinho.',
    coverImage: '/assets/enredo/videos/depoimento-3-poster.jpg',
    videoSrc: '/assets/enredo/videos/depoimento-3.mp4',
    captionExcerpt: [],
    duration: '0:37',
    musicalStyle: 'Personalizada',
    isIllustrativeDemo: false,
    recipientPreset: 'Meu pai',
    occasionPreset: 'Agradecimentos',
    synthMood: 'acoustic',
  },
  {
    id: 'depoimento-4',
    title: 'Amor em Canção',
    occasionLabel: 'História completa',
    subtitle: 'Músicas personalizadas criadas para você.',
    coverImage: '/assets/enredo/videos/depoimento-4-poster.jpg',
    videoSrc: '/assets/enredo/videos/depoimento-4.mp4',
    captionExcerpt: [],
    duration: '2:46',
    musicalStyle: 'Personalizada',
    isIllustrativeDemo: false,
    recipientPreset: 'Meu amor',
    occasionPreset: 'Homenagens',
    synthMood: 'festive',
  },
];

export interface MusicalExampleItem {
  id: string;
  title: string;
  genre: string;
  occasion: string;
  coverImage: string;
  audioSrc: string;
  durationSeconds: number;
  durationFormatted: string;
  lyricPreview: string;
  voiceType: string;
  isDemoPreview: boolean;
  recipientPreset: string;
  occasionPreset: string;
  tempoBpm: number;
  baseFreq: number;
  waveformHeights: number[];
}

export const MUSICAL_EXAMPLES: MusicalExampleItem[] = [
  {
    id: 'hoje-e-dia-do-rafa',
    title: 'Hoje É Dia do Rafa',
    genre: 'Pagode',
    occasion: 'Aniversário',
    coverImage: '/assets/enredo/occ-aniversarios.jpg',
    audioSrc: '/assets/enredo/audios/hoje-e-dia-do-rafa.m4a',
    durationSeconds: 121,
    durationFormatted: '2:01',
    lyricPreview: 'Exemplo real de Pagode personalizado para celebração de aniversário.',
    voiceType: 'Voz masculina',
    isDemoPreview: false,
    recipientPreset: 'Meu amigo ou amiga',
    occasionPreset: 'Aniversário',
    tempoBpm: 104,
    baseFreq: 293.66,
    waveformHeights: [44, 72, 86, 62, 78, 94, 68, 52, 74, 88, 64, 48, 70, 90, 76, 58, 46, 72, 84, 60, 50, 68, 48, 34],
  },
  {
    id: 'bia-brilha',
    title: 'Bia, Brilha',
    genre: 'Pop',
    occasion: 'Aniversário de amiga',
    coverImage: '/assets/enredo/occ-homenagens.jpg',
    audioSrc: '/assets/enredo/audios/bia-brilha.m4a',
    durationSeconds: 103,
    durationFormatted: '1:43',
    lyricPreview: 'Exemplo real de Pop animado para comemorar a vida de uma grande amiga.',
    voiceType: 'Voz feminina',
    isDemoPreview: false,
    recipientPreset: 'Meu amigo ou amiga',
    occasionPreset: 'Aniversário',
    tempoBpm: 112,
    baseFreq: 261.63,
    waveformHeights: [28, 45, 72, 95, 64, 38, 52, 84, 68, 42, 30, 58, 90, 76, 48, 34, 62, 80, 54, 36, 44, 70, 50, 32],
  },
  {
    id: 'cinco-anos-de-nos-clara',
    title: 'Cinco Anos de Nós, Clara',
    genre: 'MPB',
    occasion: 'Aniversário de namoro',
    coverImage: '/assets/enredo/cover-couple-sunset.jpg',
    audioSrc: '/assets/enredo/audios/cinco-anos-de-nos-clara.m4a',
    durationSeconds: 173,
    durationFormatted: '2:53',
    lyricPreview: 'Exemplo real de MPB intimista celebrando 5 anos de namoro.',
    voiceType: 'Voz masculina',
    isDemoPreview: false,
    recipientPreset: 'Meu amor',
    occasionPreset: 'Declaração de amor',
    tempoBpm: 84,
    baseFreq: 293.66,
    waveformHeights: [32, 54, 68, 46, 82, 94, 60, 40, 58, 74, 52, 36, 66, 88, 70, 44, 38, 64, 78, 50, 34, 56, 42, 28],
  },
  {
    id: 'pra-sempre-ana-e-lucas',
    title: 'Pra Sempre, Ana e Lucas',
    genre: 'Sertanejo',
    occasion: 'Casamento',
    coverImage: '/assets/enredo/hero-couple.jpg',
    audioSrc: '/assets/enredo/audios/pra-sempre-ana-e-lucas.m4a',
    durationSeconds: 145,
    durationFormatted: '2:25',
    lyricPreview: 'Exemplo real de Sertanejo romântico criado para casamento.',
    voiceType: 'Dueto',
    isDemoPreview: false,
    recipientPreset: 'Meu amor',
    occasionPreset: 'Casamento ou bodas',
    tempoBpm: 96,
    baseFreq: 246.94,
    waveformHeights: [40, 68, 90, 74, 52, 64, 86, 94, 70, 46, 58, 82, 76, 54, 40, 66, 88, 72, 48, 54, 74, 58, 40, 30],
  },
  {
    id: 'fita-cassete-marcos',
    title: 'Fita Cassete, Marcos',
    genre: 'Rock',
    occasion: 'Declaração de amor',
    coverImage: '/assets/enredo/reaction-couple.jpg',
    audioSrc: '/assets/enredo/audios/fita-cassete-marcos.m4a',
    durationSeconds: 210,
    durationFormatted: '3:30',
    lyricPreview: 'Exemplo real de Rock romântico em forma de declaração de amor.',
    voiceType: 'Voz feminina',
    isDemoPreview: false,
    recipientPreset: 'Meu amor',
    occasionPreset: 'Declaração de amor',
    tempoBpm: 100,
    baseFreq: 329.63,
    waveformHeights: [36, 60, 82, 68, 48, 74, 92, 78, 54, 38, 62, 86, 72, 50, 42, 68, 84, 64, 46, 56, 70, 52, 38, 26],
  },
  {
    id: 'meu-lugar-e-voce-julia',
    title: 'Meu Lugar É Você, Júlia',
    genre: 'Romântica',
    occasion: 'Declaração de amor',
    coverImage: '/assets/enredo/occ-casais.jpg',
    audioSrc: '/assets/enredo/audios/meu-lugar-e-voce-julia.m4a',
    durationSeconds: 200,
    durationFormatted: '3:20',
    lyricPreview: 'Exemplo real de balada romântica para declaração de amor.',
    voiceType: 'Voz masculina',
    isDemoPreview: false,
    recipientPreset: 'Meu amor',
    occasionPreset: 'Declaração de amor',
    tempoBpm: 80,
    baseFreq: 261.63,
    waveformHeights: [30, 50, 74, 88, 66, 44, 60, 82, 70, 46, 36, 62, 86, 72, 52, 38, 64, 80, 58, 42, 48, 68, 46, 30],
  },
  {
    id: 'mae-lucia-presente-de-deus',
    title: 'Mãe Lúcia, Presente de Deus',
    genre: 'Gospel',
    occasion: 'Homenagem à mãe',
    coverImage: '/assets/enredo/reaction-mother.jpg',
    audioSrc: '/assets/enredo/audios/mae-lucia-presente-de-deus.m4a',
    durationSeconds: 194,
    durationFormatted: '3:14',
    lyricPreview: 'Exemplo real de Gospel emocionante em homenagem à mãe.',
    voiceType: 'Voz feminina',
    isDemoPreview: false,
    recipientPreset: 'Minha mãe',
    occasionPreset: 'Homenagens',
    tempoBpm: 78,
    baseFreq: 329.63,
    waveformHeights: [24, 48, 76, 88, 70, 52, 64, 96, 84, 58, 40, 50, 78, 92, 66, 46, 54, 72, 60, 42, 36, 58, 44, 30],
  },
];

export interface OccasionCategoryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  iconName: 'heart' | 'users' | 'cake' | 'graduation' | 'tree' | 'star' | 'sparkles' | 'gift';
  featuredSeason?: boolean;
  recipientPreset: string;
  occasionPreset: string;
}

// Prioritizing December occasions (Natal, Formaturas, Homenagens) + core studio categories
export const OCCASION_CATEGORIES: OccasionCategoryItem[] = [
  {
    id: 'casais',
    title: 'Casais',
    subtitle: 'Celebre o amor de vocês em uma música.',
    image: '/assets/enredo/occ-casais.jpg',
    iconName: 'heart',
    featuredSeason: true,
    recipientPreset: 'Meu amor',
    occasionPreset: 'Declaração de amor',
  },
  {
    id: 'familia',
    title: 'Família',
    subtitle: 'Homenageie quem sempre esteve com você.',
    image: '/assets/enredo/occ-familia.jpg',
    iconName: 'users',
    featuredSeason: true,
    recipientPreset: 'Minha família',
    occasionPreset: 'Reunião de família',
  },
  {
    id: 'aniversarios',
    title: 'Aniversários',
    subtitle: 'Torne o aniversário ainda mais inesquecível.',
    image: '/assets/enredo/occ-aniversarios.jpg',
    iconName: 'cake',
    featuredSeason: true,
    recipientPreset: 'Meu amor',
    occasionPreset: 'Aniversário',
  },
  {
    id: 'formaturas',
    title: 'Formaturas',
    subtitle: 'Marque essa conquista com uma canção sua.',
    image: '/assets/enredo/occ-formaturas.jpg',
    iconName: 'graduation',
    featuredSeason: true,
    recipientPreset: 'Meu filho ou filha',
    occasionPreset: 'Formatura',
  },
  {
    id: 'natal',
    title: 'Natal',
    subtitle: 'Espalhe o espírito do Natal com a sua história.',
    image: '/assets/enredo/occ-natal.jpg',
    iconName: 'tree',
    featuredSeason: true,
    recipientPreset: 'Minha família',
    occasionPreset: 'Natal',
  },
  {
    id: 'homenagens',
    title: 'Homenagens',
    subtitle: 'Eternize histórias, conquistas e legados.',
    image: '/assets/enredo/occ-homenagens.jpg',
    iconName: 'star',
    featuredSeason: true,
    recipientPreset: 'Minha mãe',
    occasionPreset: 'Homenagem especial',
  },
  {
    id: 'casamentos-bodas',
    title: 'Casamentos e bodas',
    subtitle: 'Celebre anos de união com uma trilha própria.',
    image: '/assets/enredo/cover-couple-sunset.jpg',
    iconName: 'heart',
    recipientPreset: 'Meu amor',
    occasionPreset: 'Casamento ou bodas',
  },
  {
    id: 'filhos',
    title: 'Filhos',
    subtitle: 'Guarde cada fase do crescimento em forma de canção.',
    image: '/assets/enredo/cover-baby-hand.jpg',
    iconName: 'sparkles',
    recipientPreset: 'Meu filho ou filha',
    occasionPreset: 'Homenagem para filho(a)',
  },
  {
    id: 'maes-pais',
    title: 'Mães e pais',
    subtitle: 'Transforme sua gratidão em uma lembrança eterna.',
    image: '/assets/enredo/reaction-mother.jpg',
    iconName: 'heart',
    recipientPreset: 'Minha mãe',
    occasionPreset: 'Homenagem para mãe ou pai',
  },
  {
    id: 'ano-novo',
    title: 'Ano Novo',
    subtitle: 'Comece um novo ciclo celebrando tudo o que viveram.',
    image: '/assets/enredo/occ-natal.jpg',
    iconName: 'sparkles',
    recipientPreset: 'Minha família',
    occasionPreset: 'Ano Novo',
  },
  {
    id: 'amizades',
    title: 'Amizades',
    subtitle: 'Para quem divide a vida e as melhores memórias com você.',
    image: '/assets/enredo/occ-aniversarios.jpg',
    iconName: 'users',
    recipientPreset: 'Meu amigo ou amiga',
    occasionPreset: 'Amizade',
  },
  {
    id: 'conquistas',
    title: 'Conquistas',
    subtitle: 'Reconheça vitórias pessoais e profissionais.',
    image: '/assets/enredo/cover-conquista.jpg',
    iconName: 'star',
    recipientPreset: 'Para mim',
    occasionPreset: 'Grande conquista',
  },
  {
    id: 'agradecimentos',
    title: 'Agradecimentos',
    subtitle: 'Diga muito obrigado de uma forma que nunca será esquecida.',
    image: '/assets/enredo/reaction-father.jpg',
    iconName: 'gift',
    recipientPreset: 'Outra pessoa',
    occasionPreset: 'Agradecimento',
  },
];

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
  icon: 'pen' | 'waveform' | 'gift';
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: '1',
    title: 'Conte sua história',
    description: 'Responda às perguntas sobre quem vai receber, a ocasião, lembranças e preferências musicais.',
    icon: 'pen',
  },
  {
    number: '2',
    title: 'Escolha e ajuste sua letra',
    description: 'Veja duas propostas completas de letra, escolha sua favorita e peça os detalhes que quiser.',
    icon: 'waveform',
  },
  {
    number: '3',
    title: 'Ouça a prévia e pague se gostar',
    description: 'Receba sua prévia pelo WhatsApp antes de pagar e só conclua o pagamento se aprovar.',
    icon: 'gift',
  },
];

export interface MiniensaioExampleItem {
  id: string;
  categoryLabel: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  splitScreenBeforeCrop?: string;
  splitScreenAfterCrop?: string;
}

export const MINIENSAIO_EXAMPLES: MiniensaioExampleItem[] = [
  {
    id: 'ensaio-casal',
    categoryLabel: 'Ensaio de casal',
    description: 'Luz cinematográfica de pôr do sol e acabamento de estúdio preservando a identidade do casal.',
    beforeImage: '/assets/enredo/ensaio-couple-before.jpg',
    afterImage: '/assets/enredo/ensaio-couple-after.jpg',
    splitScreenBeforeCrop: '/assets/enredo/ensaio-before-half.jpg',
    splitScreenAfterCrop: '/assets/enredo/ensaio-after-half.jpg',
  },
  {
    id: 'ensaio-individual',
    categoryLabel: 'Ensaio individual',
    description: 'Retrato emocional com iluminação suave de estúdio a partir de uma foto simples de celular.',
    beforeImage: '/assets/enredo/ensaio-mother-before.jpg',
    afterImage: '/assets/enredo/ensaio-mother-after.jpg',
  },
  {
    id: 'ensaio-familiar',
    categoryLabel: 'Ensaio familiar',
    description: 'Harmonia de cores e atmosfera acolhedora para eternizar o retrato da sua família.',
    beforeImage: '/assets/enredo/ensaio-family-before.jpg',
    afterImage: '/assets/enredo/ensaio-family-after.jpg',
  },
  {
    id: 'ensaio-comemorativo',
    categoryLabel: 'Ensaio comemorativo',
    description: 'Estética editorial para formaturas, bodas e conquistas especiais.',
    beforeImage: '/assets/enredo/occ-formaturas.jpg',
    afterImage: '/assets/enredo/occ-formaturas.jpg',
  },
  {
    id: 'ensaio-natalino',
    categoryLabel: 'Ensaio natalino',
    description: 'Atmosfera calorosa de Natal com luzes douradas para presentes de fim de ano.',
    beforeImage: '/assets/enredo/hero-natal.jpg',
    afterImage: '/assets/enredo/hero-natal.jpg',
  },
];

export type PlanId = 'musical' | 'memorias';

export interface PlanOption {
  id: PlanId;
  name: string;
  priceNumber: number;
  priceFormatted: string;
  badge?: string;
  shortDescription: string;
  features: {
    highlight?: string;
    text: string;
  }[];
  ctaLabel: string;
  includesMiniensaio: boolean;
}

export const PLANS: Record<PlanId, PlanOption> = {
  musical: {
    id: 'musical',
    name: 'Enredo Musical',
    priceNumber: 29.9,
    priceFormatted: 'R$ 29,90',
    shortDescription: 'Sua história transformada em uma canção exclusiva.',
    features: [
      { text: 'Música completa e personalizada.' },
      { text: 'Letra criada a partir da sua história.' },
      { text: 'Estilo musical à sua escolha.' },
    ],
    ctaLabel: 'Escolher Musical',
    includesMiniensaio: false,
  },
  memorias: {
    id: 'memorias',
    name: 'Enredo Memórias',
    priceNumber: 44.9,
    priceFormatted: 'R$ 44,90',
    badge: 'MAIS COMPLETO',
    shortDescription: 'Por R$ 15 adicionais, receba também a capa musical e o miniensaio digital.',
    features: [
      {
        highlight: 'Tudo do plano Musical:',
        text: 'música completa e personalizada com letra criada a partir da sua história.',
      },
      {
        highlight: 'Capa musical personalizada,',
        text: 'com a sua foto e o estilo da sua história.',
      },
      {
        highlight: 'Miniensaio digital',
        text: 'com 2 fotografias personalizadas, para eternizar ainda mais esse momento.',
      },
    ],
    ctaLabel: 'Escolher Memórias',
    includesMiniensaio: true,
  },
};

export const COMMON_PLAN_BENEFITS: string[] = [
  'Prévia musical antes do pagamento.',
  'Uma rodada de ajustes pontuais, conforme as condições do serviço.',
  'Entrega digital pelo WhatsApp.',
  'Pagamento único, sem assinaturas.',
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'pagar-antes',
    question: 'Quando pago?',
    answer: 'Depois de ouvir a prévia e aprovar. Você não paga nada para enviar o pedido pelo WhatsApp.',
  },
  {
    id: 'como-personalizada',
    question: 'Como minha música será personalizada?',
    answer: 'Utilizamos as histórias, nomes, sentimentos e informações que você compartilhar durante o pedido.',
  },
  {
    id: 'escolher-estilo',
    question: 'Posso escolher o estilo musical?',
    answer: 'Sim. Você poderá escolher o estilo e o tipo de voz ou deixar essas decisões a critério da Enredo.',
  },
  {
    id: 'prazo-entrega',
    question: 'Qual é o prazo de entrega?',
    answer: 'O prazo será confirmado pelo WhatsApp antes do início da produção.',
  },
  {
    id: 'como-recebo',
    question: 'Como recebo minha música?',
    answer: 'Após o pagamento, os materiais do plano escolhido serão enviados digitalmente pelo WhatsApp.',
  },
  {
    id: 'como-funciona-miniensaio',
    question: 'Como funciona o miniensaio digital?',
    answer: 'Criamos duas fotografias personalizadas com inteligência artificial a partir das imagens autorizadas que você enviar.',
  },
  {
    id: 'solicitar-alteracoes',
    question: 'Posso alterar a letra?',
    answer: 'Sim. Você pode indicar ajustes no quiz ao escolher uma das propostas ou solicitar uma composição mais personalizada. Nossa equipe confirma a versão final quando houver mudanças antes de produzir.',
  },
  {
    id: 'inteligencia-artificial',
    question: 'As músicas são produzidas com inteligência artificial?',
    answer: 'Utilizamos ferramentas de inteligência artificial e um processo criativo de personalização e revisão para produzir as músicas.',
  },
  {
    id: 'qualquer-ocasiao',
    question: 'Posso presentear alguém em qualquer ocasião?',
    answer: 'Sim. As músicas podem ser personalizadas para diferentes pessoas, histórias, sentimentos e ocasiões.',
  },
];

// Form Step 1 options
export interface RecipientCardOption {
  id: string;
  label: string;
  shortLabel: string;
  defaultRelation: string;
  image?: string;
  icon: 'heart' | 'user' | 'users' | 'graduation' | 'tree' | 'sparkles';
}

export const RECIPIENT_OPTIONS: RecipientCardOption[] = [
  {
    id: 'minha-mae',
    label: 'Minha mãe',
    shortLabel: 'Mãe',
    defaultRelation: 'Mãe',
    image: '/assets/enredo/rec-mae.jpg',
    icon: 'user',
  },
  {
    id: 'meu-pai',
    label: 'Meu pai',
    shortLabel: 'Pai',
    defaultRelation: 'Pai',
    image: '/assets/enredo/rec-pai.jpg',
    icon: 'user',
  },
  {
    id: 'meu-filho',
    label: 'Meu filho ou filha',
    shortLabel: 'Filho(a)',
    defaultRelation: 'Filho(a)',
    image: '/assets/enredo/rec-filho.jpg',
    icon: 'user',
  },
  {
    id: 'meu-amor',
    label: 'Meu amor',
    shortLabel: 'Amor',
    defaultRelation: 'Esposo(a) / Namorado(a)',
    image: '/assets/enredo/rec-amor.jpg',
    icon: 'heart',
  },
  {
    id: 'minha-familia',
    label: 'Minha família',
    shortLabel: 'Família',
    defaultRelation: 'Família',
    image: '/assets/enredo/occ-familia.jpg',
    icon: 'users',
  },
  {
    id: 'meus-avos',
    label: 'Meus avós',
    shortLabel: 'Avós',
    defaultRelation: 'Avô / Avó',
    image: '/assets/enredo/occ-homenagens.jpg',
    icon: 'users',
  },
  {
    id: 'meu-amigo',
    label: 'Meu amigo ou amiga',
    shortLabel: 'Amigo(a)',
    defaultRelation: 'Amigo(a)',
    image: '/assets/enredo/occ-aniversarios.jpg',
    icon: 'users',
  },
  {
    id: 'para-mim',
    label: 'Para mim',
    shortLabel: 'Para mim',
    defaultRelation: 'Própria história',
    image: '/assets/enredo/cover-conquista.jpg',
    icon: 'sparkles',
  },
  {
    id: 'outra-pessoa',
    label: 'Outra pessoa',
    shortLabel: 'Outro',
    defaultRelation: '',
    icon: 'sparkles',
  },
];

export const OCCASION_FORM_OPTIONS: string[] = [
  'Declaração de amor',
  'Aniversário',
  'Casamento ou bodas',
  'Natal',
  'Formatura',
  'Homenagem especial',
  'Agradecimento',
  'Nascimento ou filhos',
  'Ano Novo',
  'Amizade',
  'Grande conquista',
  'Outra ocasião',
];

export interface StoryHelperPrompt {
  id: string;
  label: string;
  snippet: string;
  icon: 'heart' | 'star' | 'users' | 'music';
}

export const STORY_HELPER_PROMPTS: StoryHelperPrompt[] = [
  {
    id: 'como-conheceram',
    label: 'Como se conheceram',
    snippet: 'Nos conhecemos em [lugar/ano] e desde então...',
    icon: 'heart',
  },
  {
    id: 'momento-marcante',
    label: 'Um momento marcante',
    snippet: 'Um momento inesquecível que vivemos juntos foi quando...',
    icon: 'star',
  },
  {
    id: 'significado-pessoa',
    label: 'Qual o significado dessa pessoa',
    snippet: 'Essa pessoa significa para mim...',
    icon: 'users',
  },
  {
    id: 'sentimento-transmitir',
    label: 'O sentimento que querem transmitir',
    snippet: 'Quero que ao ouvir a música ela sinta...',
    icon: 'music',
  },
];

export const FORM_MUSIC_STYLES: string[] = [
  'Pop Romântico',
  'Sertanejo',
  'MPB Acústico',
  'Gospel',
  'Pagode',
  'Forró',
  'Acústico (Voz e Violão)',
  'Rock Suave',
  'Deixar a critério da Enredo',
];

export const FORM_VOICE_TYPES: string[] = [
  'Voz masculina',
  'Voz feminina',
  'Deixar a critério da Enredo',
];

export const FORM_EMOTIONS: string[] = [
  'Amor e gratidão',
  'Romântica e apaixonada',
  'Emocionante e profunda',
  'Alegre e solar',
  'Inspiradora e vibrante',
  'Nostálgica e acolhedora',
  'Deixar a critério da Enredo',
];

export const FORM_ENSAIO_STYLES: string[] = [
  'Luz dourada de pôr do sol (Editorial)',
  'Estúdio clássico e elegante',
  'Clima aconchegante em família',
  'Especial de Natal iluminado',
  'Deixar a critério da Enredo',
];
