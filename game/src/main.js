// BLENDSMITH boot: build the state, wire input, run the forge clock, and
// freeze a screenshot state when ?shot= is on the URL. Sound is a few
// WebAudio blips made in code — no audio files, no network.

import { newGame, tick } from './game.js';
import { render } from './render.js';
import { wireInput } from './input.js';
import { applyShot } from './shots.js';

const state = newGame((Date.now() % 100000) | 0);

// Tiny synth blips: a bright chime for a fused blend, a dull thud for a miss.
let audio = null;
function blip(kind) {
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.connect(gain);
    gain.connect(audio.destination);
    if (kind === 'good') {
      osc.frequency.setValueAtTime(523, audio.currentTime);
      osc.frequency.setValueAtTime(784, audio.currentTime + 0.09);
      gain.gain.setValueAtTime(0.12, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.25);
      osc.start();
      osc.stop(audio.currentTime + 0.26);
    } else if (kind === 'bad') {
      osc.frequency.setValueAtTime(160, audio.currentTime);
      gain.gain.setValueAtTime(0.1, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.18);
      osc.start();
      osc.stop(audio.currentTime + 0.19);
    }
  } catch {
    // Sound is garnish; a browser without audio still plays.
  }
}

let lastFeedback = '';
function onStateChange(next) {
  if (next.feedback !== lastFeedback) {
    if (next.feedbackKind === 'good') blip('good');
    if (next.feedbackKind === 'bad') blip('bad');
    lastFeedback = next.feedback;
  }
}

wireInput(state, onStateChange);

const isShot = applyShot(state);
render(state);
onStateChange(state);

// The forge clock: one second at a time, only while a round is live.
// Shot mode freezes the clock so the screenshot never changes mid-shot.
if (!isShot) {
  setInterval(() => {
    if (state.screen !== 'play' || state.over) return;
    tick(state);
    render(state);
    onStateChange(state);
  }, 1000);
}
