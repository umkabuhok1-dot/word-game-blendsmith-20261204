// BLENDSMITH screenshots: ?shot=start | play | end (with &seed=N) freezes
// the game in a readable state so each screenshot shows the game as played:
// the how-to-play screen, a round in progress, and the end of a game.
// No timer runs in shot mode, so the picture never changes mid-shot.

import { newGame, startPlaying, submitGuess, skipRound, typeLetter, currentBlend } from './game.js';

export function applyShot(state) {
  const params = new URLSearchParams(location.search);
  const shot = params.get('shot');
  if (!shot) return false;
  const seed = Number(params.get('seed') || '1') || 1;

  if (shot === 'start') {
    Object.assign(state, newGame(seed));
    state.screen = 'start';
    return true;
  }

  if (shot === 'play') {
    // A mid-game round: round 3 of 8, score on the board, a streak going,
    // the player halfway through forging SMOG with a spark clue lit.
    Object.assign(state, newGame(seed));
    startPlaying(state);
    // Play the first two rounds for real so the score and streak are honest.
    for (let i = 0; i < 2; i++) {
      for (const ch of currentBlend(state).blend) typeLetter(state, ch);
      submitGuess(state);
    }
    // Round 3: force the famous blend so the shot always reads.
    state.rounds[state.roundIndex] = {
      parts: ['smoke', 'fog'],
      blend: 'smog',
      clue: 'hazy air pollution over a city',
      tier: 1,
    };
    state.timeLeft = 31;
    state.revealed = 1;
    state.feedback = 'Round 3 of 8 — forge the blend!';
    state.feedbackKind = 'info';
    for (const ch of 'smo') typeLetter(state, ch);
    return true;
  }

  if (shot === 'end') {
    // A finished game, played honestly: six blends forged, two skipped.
    Object.assign(state, newGame(seed));
    startPlaying(state);
    for (let i = 0; i < 6; i++) {
      for (const ch of currentBlend(state).blend) typeLetter(state, ch);
      submitGuess(state);
    }
    skipRound(state);
    skipRound(state);
    return true;
  }

  return false;
}
