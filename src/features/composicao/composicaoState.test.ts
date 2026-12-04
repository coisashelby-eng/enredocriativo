import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_COMPOSITION_STATE,
  applyQuizUpdate,
  buildMotorOrderAndWhatsApp,
  generateProposalsFromState,
  mapLandingPresetToState,
  validateCompositionStep,
} from './composicaoState.ts';

test('applyQuizUpdate clears dependent answers and invalidates lyrics and confirmation', () => {
  let s = { ...INITIAL_COMPOSITION_STATE };
  s = applyQuizUpdate(s, 'relation', 'casal');
  s = applyQuizUpdate(s, 'name', 'Rafael');
  s = applyQuizUpdate(s, 'occasion', 'namoro');
  s = applyQuizUpdate(s, 'trait', 'companheirismo');
  s = applyQuizUpdate(s, 'memory', 'encontro');
  s = applyQuizUpdate(s, 'feeling', 'amor');
  s = applyQuizUpdate(s, 'years', '12');

  const lyrics = generateProposalsFromState(s);
  s = { ...s, lyrics, choice: 'A', plan: 'memorias', confirmed: true };

  // Changing genre does NOT invalidate lyrics or choice, but DOES invalidate confirmed
  const afterGenre = applyQuizUpdate(s, 'genre', 'Rock');
  assert.ok(afterGenre.lyrics !== null);
  assert.equal(afterGenre.choice, 'A');
  assert.equal(afterGenre.confirmed, false);

  // Changing occasion to memoria clears incompatible feeling ('esperanca' or 'desculpas')
  let memState = applyQuizUpdate(s, 'feeling', 'esperanca');
  memState = applyQuizUpdate(memState, 'occasion', 'memoria');
  assert.equal(memState.feeling, '');
  assert.equal(memState.lyrics, null);
  assert.equal(memState.choice, null);
  assert.equal(memState.confirmed, false);

  // Changing relation clears dependent fields
  const afterRelation = applyQuizUpdate(s, 'relation', 'mae');
  assert.equal(afterRelation.occasion, '');
  assert.equal(afterRelation.trait, '');
  assert.equal(afterRelation.memory, '');
  assert.equal(afterRelation.feeling, '');
  assert.equal(afterRelation.years, '');
  assert.equal(afterRelation.lyrics, null);
  assert.equal(afterRelation.choice, null);
  assert.equal(afterRelation.confirmed, false);
});

test('validateCompositionStep enforces rules across all 7 steps including no-name and custom choice', () => {
  // Step 1 requires name when useName is true, allows blank when useName is false
  assert.equal(validateCompositionStep(1, INITIAL_COMPOSITION_STATE).valid, false);
  const noName = applyQuizUpdate(INITIAL_COMPOSITION_STATE, 'useName', false);
  assert.equal(validateCompositionStep(1, noName).valid, true);

  let s = applyQuizUpdate(INITIAL_COMPOSITION_STATE, 'name', 'Rafael & Sofia');
  s = applyQuizUpdate(s, 'occasion', 'namoro');
  s = applyQuizUpdate(s, 'trait', 'companheirismo');
  s = applyQuizUpdate(s, 'memory', 'encontro');
  s = applyQuizUpdate(s, 'feeling', 'amor');
  s = applyQuizUpdate(s, 'years', '12');

  // Invalid years rejected
  assert.equal(validateCompositionStep(3, { ...s, years: '0' }).valid, false);
  assert.equal(validateCompositionStep(3, { ...s, years: '121' }).valid, false);
  assert.equal(validateCompositionStep(3, s).valid, true);
  assert.equal(validateCompositionStep(4, s).valid, true);

  // Step 5 requires choice and instruction when custom or add
  assert.equal(validateCompositionStep(5, s).valid, false);
  const customWithoutNotes = applyQuizUpdate(s, 'choice', 'custom');
  assert.equal(validateCompositionStep(5, customWithoutNotes).valid, false);
  const customWithNotes = applyQuizUpdate(customWithoutNotes, 'notes', 'Quero citar nossa viagem');
  assert.equal(validateCompositionStep(5, customWithNotes).valid, true);

  // Step 6 requires plan, Step 7 requires confirmed === true
  assert.equal(validateCompositionStep(6, customWithNotes).valid, false);
  const withPlan = applyQuizUpdate(customWithNotes, 'plan', 'musical');
  assert.equal(validateCompositionStep(6, withPlan).valid, true);
  assert.equal(validateCompositionStep(7, withPlan).valid, false);

  const ready = { ...withPlan, confirmed: true };
  assert.equal(validateCompositionStep(7, ready).valid, true);

  const { message, url } = buildMotorOrderAndWhatsApp(ready);
  const lyrics = generateProposalsFromState(ready);
  assert.ok(message.includes(lyrics[0].text));
  assert.ok(message.includes(lyrics[1].text));
  assert.ok(message.includes('Nenhuma aprovada'));
  assert.match(message, /R\$\s*29,90/);
  assert.ok(url.startsWith('https://wa.me/5588999065051?text='));
});

test('mapLandingPresetToState maps landing presets to valid motor ids', () => {
  const natalPreset = mapLandingPresetToState({
    recipient: 'Minha família',
    occasion: 'Natal',
    musicalStyle: 'Acústico',
    plan: 'memorias',
  });
  assert.equal(natalPreset.relation, 'familia');
  assert.equal(natalPreset.occasion, 'natal');
  assert.equal(natalPreset.genre, 'Acústico');
  assert.equal(natalPreset.plan, 'memorias');
});

