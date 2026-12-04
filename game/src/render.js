// BLENDSMITH rendering: plain DOM, no framework. Three screens — start
// (title + how-to-play), play (the forge) and end (score + rank) — shown and
// hidden by the state, so every screenshot reads at a glance.

import { currentBlend, rankFor, ROUNDS_PER_GAME, ROUND_SECONDS, START_SPARKS } from './game.js';

const $ = (id) => document.getElementById(id);

function tileRow(word) {
  return [...word].map((ch) => `<span class="tile">${ch}</span>`).join('');
}

function sparksRow(n) {
  let out = '';
  for (let i = 0; i < START_SPARKS; i++) {
    out += `<span class="spark ${i < n ? 'lit' : 'out'}" title="spark">●</span>`;
  }
  return out;
}

export function render(state) {
  $('screen-start').hidden = state.screen !== 'start';
  $('screen-play').hidden = state.screen !== 'play';
  $('screen-end').hidden = state.screen !== 'end';
  if (state.screen === 'play') renderPlay(state);
  if (state.screen === 'end') renderEnd(state);
  if (state.screen === 'start') renderStart(state);
}

function renderStart(state) {
  $('start-blend-count').textContent = `${state.rounds.length} blends per game · 72 real blends in the forge`;
}

function renderPlay(state) {
  const blend = currentBlend(state);
  $('hud-round').textContent = `Round ${state.roundIndex + 1} / ${ROUNDS_PER_GAME}`;
  $('hud-score').textContent = `Score ${state.score}`;
  $('hud-streak').textContent = state.streak > 1 ? `Streak ×${state.streak}` : 'Streak —';
  $('hud-sparks').innerHTML = `Sparks ${sparksRow(state.sparks)}`;

  // The two (or three) source words, as letter tiles you can click.
  $('source-words').innerHTML = blend.parts
    .map((word) => `<div class="word-card"><div class="word-tiles">${tileRow(word)}</div><div class="word-name">${word}</div></div>`)
    .join('<div class="forge-plus" aria-hidden="true">+</div>');

  // The clue for the blend you are forging.
  $('blend-clue').textContent = `It means: ${blend.clue}.`;

  // The crucible: what you have typed so far, as tiles.
  const answer = blend.blend;
  const shown = state.input.split('').map((ch) => `<span class="tile typed">${ch}</span>`).join('');
  const empties = Math.max(0, answer.length - state.input.length);
  const slots = Array.from({ length: empties }, () => '<span class="tile empty">·</span>').join('');
  $('crucible').innerHTML = shown + slots;
  $('crucible-hint').textContent = state.revealed > 0
    ? `Spark clue: starts with “${answer.slice(0, state.revealed)}…” (${answer.length} letters)`
    : `${answer.length} letters — forge them from the words above`;

  // Molten timer bar.
  const pct = Math.max(0, (state.timeLeft / ROUND_SECONDS) * 100);
  $('timer-bar').style.width = `${pct}%`;
  $('timer-bar').classList.toggle('low', state.timeLeft <= 10);
  $('timer-text').textContent = `${state.timeLeft}s`;

  const fb = $('feedback');
  fb.textContent = state.feedback;
  fb.className = `feedback ${state.feedbackKind}`;
  $('btn-hint').disabled = state.hintUsed;
}

function renderEnd(state) {
  $('end-score').textContent = state.score;
  $('end-rank').textContent = rankFor(state.score);
  const found = state.results.filter((r) => r.ok).length;
  $('end-found').textContent = `${found} of ${state.results.length} blends forged · best streak ×${state.bestStreak}`;
  $('end-list').innerHTML = state.results
    .map((r) => `<li class="${r.ok ? 'ok' : 'miss'}"><b>${r.blend.toUpperCase()}</b> — ${r.clue} <span>${r.ok ? `+${r.points}` : 'missed'}</span></li>`)
    .join('');
}
