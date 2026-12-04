// BLENDSMITH input: keyboard and mouse both feed the same crucible.
// Type letters to forge, Enter to fuse, Backspace to erase, H for a hint,
// S to skip the round. Clicking a letter tile types that letter.

import { typeLetter, eraseLetter, submitGuess, useHint, skipRound, startPlaying, newGame } from './game.js';
import { render } from './render.js';

export function wireInput(state, onStateChange) {
  const refresh = () => {
    render(state);
    onStateChange(state);
  };

  document.getElementById('btn-start').addEventListener('click', () => {
    startPlaying(state);
    refresh();
  });
  document.getElementById('btn-again').addEventListener('click', () => {
    const fresh = newGame((Math.random() * 1e9) | 0);
    Object.assign(state, fresh);
    startPlaying(state);
    refresh();
  });
  document.getElementById('btn-fuse').addEventListener('click', () => {
    submitGuess(state);
    refresh();
  });
  document.getElementById('btn-hint').addEventListener('click', () => {
    useHint(state);
    refresh();
  });
  document.getElementById('btn-skip').addEventListener('click', () => {
    skipRound(state);
    refresh();
  });
  document.getElementById('btn-erase').addEventListener('click', () => {
    eraseLetter(state);
    refresh();
  });

  // Click a letter tile in either source word to add it to the crucible.
  document.getElementById('source-words').addEventListener('click', (event) => {
    const tile = event.target.closest('.tile');
    if (!tile) return;
    typeLetter(state, tile.textContent);
    refresh();
  });

  document.addEventListener('keydown', (event) => {
    if (state.screen === 'start' && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      startPlaying(state);
      refresh();
      return;
    }
    if (state.screen === 'end' && event.key === 'Enter') {
      document.getElementById('btn-again').click();
      return;
    }
    if (state.screen !== 'play') return;
    if (/^[a-zA-Z]$/.test(event.key)) {
      typeLetter(state, event.key);
      refresh();
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      eraseLetter(state);
      refresh();
    } else if (event.key === 'Enter') {
      submitGuess(state);
      refresh();
    } else if (event.key === 'h' || event.key === 'H') {
      useHint(state);
      refresh();
    } else if (event.key === 's' || event.key === 'S') {
      skipRound(state);
      refresh();
    }
  });
}
