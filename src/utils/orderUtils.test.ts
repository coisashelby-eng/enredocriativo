import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_ORDER_STATE,
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  calculatePlanPrice,
  filterMusicalExamples,
  formatDuration,
  getAvailableGenres,
  validateOrderStep,
} from './orderUtils';

test('calculatePlanPrice returns correct pricing for Musical and Memórias plans', () => {
  const musical = calculatePlanPrice('musical');
  assert.equal(musical.priceNumber, 29.9);
  assert.equal(musical.priceFormatted, 'R$ 29,90');

  const memorias = calculatePlanPrice('memorias');
  assert.equal(memorias.priceNumber, 44.9);
  assert.equal(memorias.priceFormatted, 'R$ 44,90');
});

test('getAvailableGenres and filterMusicalExamples only expose genres with tracks', () => {
  const genres = getAvailableGenres();
  assert.equal(genres[0], 'Todos');
  assert.ok(genres.includes('Pop'));
  assert.ok(genres.includes('Sertanejo'));
  assert.ok(genres.includes('Gospel'));

  const allTracks = filterMusicalExamples('Todos');
  assert.ok(allTracks.length >= 6);

  const sertanejoTracks = filterMusicalExamples('Sertanejo');
  assert.equal(sertanejoTracks.length, 1);
  assert.equal(sertanejoTracks[0].genre, 'Sertanejo');
});

test('validateOrderStep enforces required fields across all 5 steps', () => {
  const emptyNameState = { ...INITIAL_ORDER_STATE, recipientName: '' };
  assert.equal(validateOrderStep(1, emptyNameState).valid, false);

  const validStep1 = { ...INITIAL_ORDER_STATE, recipientName: 'Clara' };
  assert.equal(validateOrderStep(1, validStep1).valid, true);

  const shortStoryState = { ...validStep1, storyText: 'Curto' };
  assert.equal(validateOrderStep(3, shortStoryState).valid, false);

  const validStoryState = {
    ...validStep1,
    storyText: 'Nos conhecemos na faculdade em 2018 e construímos uma família linda.',
  };
  assert.equal(validateOrderStep(3, validStoryState).valid, true);

  // Step 5 requires confirmedTerms === true
  assert.equal(validateOrderStep(5, { ...validStoryState, confirmedTerms: false }).valid, false);
  assert.equal(validateOrderStep(5, { ...validStoryState, confirmedTerms: true }).valid, true);
});

test('buildWhatsAppOrderMessage and buildWhatsAppUrl format message per briefing specification', () => {
  const completedOrder = {
    ...INITIAL_ORDER_STATE,
    recipientCategory: 'Meu amor',
    recipientName: 'Mariana',
    relationship: 'Esposa',
    pronunciationNote: 'Ma-ri-a-na',
    occasion: 'Casamento ou bodas',
    storyText: 'Completamos 10 anos juntos desde nossa primeira viagem para Minas.',
    importantDetails: 'Citar o nosso cachorro Bento e a data 12 de outubro',
    musicalStyle: 'Pop Romântico',
    voiceType: 'Voz masculina',
    desiredEmotion: 'Amor e gratidão',
    selectedPlan: 'memorias' as const,
    miniensaioStyle: 'Luz dourada de pôr do sol (Editorial)',
    confirmedTerms: true,
  };

  const message = buildWhatsAppOrderMessage(completedOrder);
  assert.ok(message.includes('Olá, Enredo! Gostaria de solicitar uma música personalizada.'));
  assert.ok(message.includes('Destinatário: Mariana (Meu amor)'));
  assert.ok(message.includes('Relação: Esposa'));
  assert.ok(message.includes('Ocasião: Casamento ou bodas'));
  assert.ok(message.includes('Estilo musical: Pop Romântico'));
  assert.ok(message.includes('*Plano escolhido:* Enredo Memórias'));
  assert.ok(message.includes('*Valor total:* R$ 44,90'));
  assert.ok(message.includes('Entendo que poderei ouvir uma prévia antes de decidir pelo pagamento.'));

  const urlWithPhone = buildWhatsAppUrl(completedOrder, '5511999998888');
  assert.ok(urlWithPhone.startsWith('https://wa.me/5511999998888?text='));

  const formattedTime = formatDuration(74);
  assert.equal(formattedTime, '1:14');
});
