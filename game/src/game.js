// BLENDSMITH game state: one small state machine, no framework.
// A game is 8 rounds. Each round shows the source words of a real
// portmanteau and the player forges the blend by typing it (or clicking
// letter tiles). Correct forge: points for speed plus a streak bonus.
// Wrong forge: -15 seconds and the next letter of the answer is revealed
// as a spark clue. Timeout or skip: lose a spark and the answer is shown.
// The game ends after 8 rounds or when the sparks run out.

import { pickGame, isCorrectGuess, normalise } from './words.js';

export const ROUNDS_PER_GAME = 8;
export const ROUND_SECONDS = 45;
export const START_SPARKS = 3;
export const WRONG_TIME_PENALTY = 15;
export const HINT_COST = 25;

export const RANKS = [
  { min: 700, title: 'Grand Master of the Forge' },
  { min: 500, title: 'Blendsmith' },
  { min: 300, title: 'Journeyman Forger' },
  { min: 0, title: 'Apprentice' },
];

export function rankFor(score) {
  return RANKS.find((r) => score >= r.min).title;
}

export function newGame(seed) {
  return {
    screen: 'start', // 'start' | 'play' | 'end'
    seed,
    rounds: pickGame(seed),
    roundIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    sparks: START_SPARKS,
    timeLeft: ROUND_SECONDS,
    input: '',
    hintUsed: false,
    revealed: 0, // letters of the answer revealed as spark clues
    feedback: '', // message shown under the crucible
    feedbackKind: '', // '' | 'good' | 'bad' | 'info'
    results: [], // one row per finished round: { blend, clue, ok, points, answer }
    over: false,
  };
}

export function currentBlend(state) {
  return state.rounds[state.roundIndex];
}

export function startPlaying(state) {
  state.screen = 'play';
  state.roundIndex = 0;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.sparks = START_SPARKS;
  state.timeLeft = ROUND_SECONDS;
  state.input = '';
  state.hintUsed = false;
  state.revealed = 0;
  state.feedback = 'Forge the blend! Type the word, then press FUSE.';
  state.feedbackKind = 'info';
  state.results = [];
  state.over = false;
}

function resetRound(state) {
  state.timeLeft = ROUND_SECONDS;
  state.input = '';
  state.hintUsed = false;
  state.revealed = 0;
}

function finishRound(state, result) {
  state.results.push(result);
  state.roundIndex += 1;
  if (state.roundIndex >= ROUNDS_PER_GAME || state.sparks <= 0) {
    state.screen = 'end';
    state.over = true;
    return;
  }
  resetRound(state);
  state.feedback = `Round ${state.roundIndex + 1} of ${ROUNDS_PER_GAME} — forge the blend!`;
  state.feedbackKind = 'info';
}

// The player submits the word in the crucible.
export function submitGuess(state) {
  if (state.screen !== 'play' || state.over) return 'ignored';
  const guess = normalise(state.input);
  const blend = currentBlend(state);
  if (guess.length === 0) return 'empty';
  if (isCorrectGuess(blend.blend, guess)) {
    const timeBonus = Math.round((50 * state.timeLeft) / ROUND_SECONDS);
    const streakBonus = 10 * state.streak;
    const points = Math.max(10, 100 + timeBonus + streakBonus - (state.hintUsed ? HINT_COST : 0));
    state.score += points;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.feedback = `FUSED! ${blend.blend.toUpperCase()} — ${blend.clue}. +${points} points.`;
    state.feedbackKind = 'good';
    finishRound(state, { blend: blend.blend, clue: blend.clue, ok: true, points, answer: state.input });
    return 'correct';
  }
  // Wrong forge: the metal cools, a spark clue lights up.
  state.streak = 0;
  state.timeLeft = Math.max(0, state.timeLeft - WRONG_TIME_PENALTY);
  state.revealed = Math.min(blend.blend.length - 1, state.revealed + 1);
  state.input = '';
  state.feedback = `Not a real blend — the forge cools (−${WRONG_TIME_PENALTY}s). A spark clue lights up below.`;
  state.feedbackKind = 'bad';
  if (state.timeLeft <= 0) {
    state.feedback = `Time ran out! The blend was ${blend.blend.toUpperCase()} — ${blend.clue}.`;
    loseSpark(state, { blend: blend.blend, clue: blend.clue, ok: false, points: 0, answer: '' });
  }
  return 'wrong';
}

function loseSpark(state, result) {
  state.sparks -= 1;
  state.streak = 0;
  finishRound(state, result);
}

// Reveal the first letter of the blend. Costs points off this round's forge.
export function useHint(state) {
  if (state.screen !== 'play' || state.over || state.hintUsed) return false;
  state.hintUsed = true;
  const blend = currentBlend(state);
  state.revealed = Math.max(state.revealed, 1);
  state.feedback = `Hint (−${HINT_COST} pts): it starts with “${blend.blend[0].toUpperCase()}” and has ${blend.blend.length} letters.`;
  state.feedbackKind = 'info';
  return true;
}

// Give up on this round: the answer is shown, a spark goes out.
export function skipRound(state) {
  if (state.screen !== 'play' || state.over) return false;
  const blend = currentBlend(state);
  state.feedback = `Skipped! The blend was ${blend.blend.toUpperCase()} — ${blend.clue}.`;
  state.feedbackKind = 'bad';
  loseSpark(state, { blend: blend.blend, clue: blend.clue, ok: false, points: 0, answer: '' });
  return true;
}

// One second of forge time. Returns 'timeout' when the round runs out.
export function tick(state) {
  if (state.screen !== 'play' || state.over) return '';
  state.timeLeft -= 1;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    const blend = currentBlend(state);
    state.feedback = `Time ran out! The blend was ${blend.blend.toUpperCase()} — ${blend.clue}.`;
    state.feedbackKind = 'bad';
    loseSpark(state, { blend: blend.blend, clue: blend.clue, ok: false, points: 0, answer: '' });
    return 'timeout';
  }
  return '';
}

// Letter tiles and keyboard feed the crucible, one letter at a time.
export function typeLetter(state, letter) {
  if (state.screen !== 'play' || state.over) return;
  const blend = currentBlend(state);
  if (state.input.length >= blend.blend.length + 4) return;
  state.input += letter.toLowerCase();
}

export function eraseLetter(state) {
  if (state.screen !== 'play' || state.over) return;
  state.input = state.input.slice(0, -1);
}
