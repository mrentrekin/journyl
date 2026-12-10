// Narration and ambient sound. The narration is the app's own recorded voice, keyed by text.
import { h, icon, clear } from './ui.js';
import { soundLayers } from './content/misc.js';

/** FNV-1a 64 over the UTF-8 text, the same key the app's render script uses. */
export function voiceKey(text) {
  let hash = 0xcbf29ce484222325n;
  for (const b of new TextEncoder().encode(text)) {
    hash ^= BigInt(b);
    hash = (hash * 0x100000001b3n) & 0xffffffffffffffffn;
  }
  return hash.toString(16).padStart(16, '0');
}
export const voiceURL = (text) => `sounds/voice/v_${voiceKey(text)}.m4a`;

/** Plays a recorded line if there is one, or reads it aloud with the browser's voice. */
export function playLine(text, { onend } = {}) {
  const a = new Audio(voiceURL(text));
  let fellBack = false, stopped = false;
  const fallback = (e) => {
    // Stopping clears the clip, which the browser reports as an error or an aborted play():
    // that is not a missing recording, so never fall back to the browser's voice then.
    if (fellBack || stopped || e?.name === 'AbortError') return; fellBack = true;
    if (!('speechSynthesis' in window)) { onend?.(); return; }
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.9; u.pitch = 1;
    const v = speechSynthesis.getVoices().find((x) => /en-US/.test(x.lang) && /Samantha|Ava|Allison|Natural|Google US/.test(x.name));
    if (v) u.voice = v;
    u.onend = () => { if (!stopped) onend?.(); };
    speechSynthesis.speak(u);
    handle.synth = true;
  };
  const handle = {
    stop() {
      stopped = true;
      a.removeEventListener('error', fallback);
      a.pause(); a.removeAttribute('src'); a.load();
      if (this.synth) speechSynthesis.cancel();
    },
    synth: false,
  };
  a.addEventListener('error', fallback);
  a.addEventListener('ended', () => { if (!stopped) onend?.(); });
  a.play().catch(fallback);
  return handle;
}

let speaking = null;

/** While a passage plays, its button shows pause instead of play. */
function setPlaying(btn, on) {
  if (!btn) return;
  btn.classList.toggle('on', on);
  btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  const svg = btn.querySelector('svg');
  if (svg) svg.replaceWith(icon(on ? 'pause' : 'play'));
}

/** The Listen button: read a passage aloud, tap again to stop. */
export function speak(text, btn, { whole = false } = {}) {
  if (speaking) { speaking.h.stop(); setPlaying(speaking.btn, false); const same = speaking.btn === btn; speaking = null; if (same) return; }
  // Whole: the passage was recorded as one clip (the daily reflections).
  const parts = whole ? [text] : text.split(/(?<=[.!?])\s+/).filter(Boolean);
  let i = 0;
  setPlaying(btn, true);
  const run = { btn, h: { stop() {} } };
  const next = () => {
    if (speaking !== run) return;
    if (i >= parts.length) { setPlaying(btn, false); speaking = null; return; }
    run.h = playLine(parts[i++], { onend: next });
  };
  speaking = run;
  next();
}

// ---------- Ambient sound ----------

const playing = new Map(); // id → { audio, layer }
const listeners = new Set();
export const onSound = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
const emit = () => { listeners.forEach((f) => f()); renderMiniPlayer(); };

export const layerFile = (layer) => 'sounds/' + layer.file.split('/').pop();
export const listedLayers = () => soundLayers.filter((l) => l.listed);
export const isPlaying = (id) => playing.has(id);
export const volumeOf = (id) => playing.get(id)?.audio.volume ?? 0.6;

export function toggleLayer(id, volume = 0.6) {
  if (playing.has(id)) { stopLayer(id); return false; }
  const layer = soundLayers.find((l) => l.id === id);
  if (!layer) return false;
  const audio = new Audio(layerFile(layer));
  audio.loop = true; audio.volume = volume;
  audio.play().catch(() => {});
  playing.set(id, { audio, layer });
  emit();
  return true;
}
export function setVolume(id, v) { const p = playing.get(id); if (p) p.audio.volume = v; }
export function stopLayer(id) { const p = playing.get(id); if (!p) return; p.audio.pause(); playing.delete(id); emit(); }
export function stopAll() { for (const id of [...playing.keys()]) stopLayer(id); }
export function playMix(mix) {
  stopAll();
  for (const [id, level] of Object.entries(mix.levels || {})) toggleLayer(id, Math.min(1, level));
}

let paused = false;
export function pauseAll() {
  paused = !paused;
  for (const p of playing.values()) paused ? p.audio.pause() : p.audio.play().catch(() => {});
  renderMiniPlayer();
}

/** A small bar above the tabs while sounds play, wherever you are. */
export function renderMiniPlayer() {
  const el = clear(document.getElementById('mini-player'));
  if (!playing.size) { paused = false; return; }
  const names = [...playing.values()].map((p) => p.layer.title);
  el.append(h('div', { class: 'bar glass frost' },
    icon('wave'),
    h('span', { class: 'grow clamp-2' }, names.length > 2 ? `${names[0]} + ${names.length - 1} more` : names.join(' + ')),
    h('button', { 'aria-label': paused ? 'Resume sounds' : 'Pause sounds', onclick: pauseAll }, icon(paused ? 'play' : 'pause')),
    h('button', { 'aria-label': 'Stop sounds', onclick: stopAll }, icon('close')),
  ));
  document.getElementById('page').style.paddingBottom = '';
}

/** A soft bell, synthesized, to open and close a session. */
export function bell() {
  try {
    const ctx = (bell.ctx ??= new (window.AudioContext || window.webkitAudioContext)());
    const now = ctx.currentTime;
    for (const [f, g] of [[528, 0.18], [1056, 0.05], [1584, 0.025]]) {
      const o = ctx.createOscillator(); const v = ctx.createGain();
      o.frequency.value = f; o.type = 'sine';
      v.gain.setValueAtTime(0, now); v.gain.linearRampToValueAtTime(g, now + 0.02); v.gain.exponentialRampToValueAtTime(0.0001, now + 4);
      o.connect(v).connect(ctx.destination); o.start(now); o.stop(now + 4.2);
    }
  } catch { /* no audio: fine */ }
}
