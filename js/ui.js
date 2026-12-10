// Small DOM helpers, the icon set, and the sheet / full-screen layers.

export function h(tag, props = {}, ...kids) {
  const el = tag === 'svg' || props?.svg ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false || k === 'svg') continue;
    if (k === 'class') el.setAttribute('class', v);
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'value') el.value = v;
    else if (k === 'checked') el.checked = !!v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  append(el, kids);
  return el;
}

function append(el, kids) {
  for (const k of kids.flat(Infinity)) {
    if (k == null || k === false) continue;
    el.append(k instanceof Node ? k : document.createTextNode(String(k)));
  }
}

export const clear = (el) => { while (el.firstChild) el.firstChild.remove(); return el; };

// Line icons drawn for the web, standing in for the app's SF Symbols.
const P = {
  home: '<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
  homeFill: '<path fill="currentColor" stroke="none" d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
  focus: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.2"/>',
  focusFill: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.2" fill="currentColor"/>',
  learn: '<path d="M6 3.5h12v17l-6-4-6 4z"/>',
  learnFill: '<path fill="currentColor" d="M6 3.5h12v17l-6-4-6 4z"/>',
  leaf: '<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19 13 11"/>',
  leafFill: '<path fill="currentColor" d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path stroke="var(--paper)" d="M6 18 13 11"/>',
  insights: '<path d="M5 20v-6M12 20V9M19 20V4"/>',
  insightsFill: '<path stroke-width="3.2" d="M5 20v-6M12 20V9M19 20V4"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>',
  pencil: '<path d="M15.5 4.5 19.5 8.5 9 19H5v-4z"/><path d="M13.5 6.5 17.5 10.5"/>',
  pencilLine: '<path d="M14.5 5.5 18.5 9.5 9 19H5v-4z"/><path d="M13 21h8"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  map: '<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6z"/><path d="M9 4v14M15 6v14"/>',
  moon: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>',
  moonStars: '<path d="M17.5 14.5A7 7 0 0 1 9.5 5.5a7 7 0 1 0 8 9z"/><path d="M17 3.5v3M15.5 5h3M20 9v2M19 10h2"/>',
  tree: '<path d="M12 21v-5"/><path d="M12 3 6 11h3l-3.5 5h13L15 11h3z"/>',
  brain: '<path d="M9 4.5a3 3 0 0 0-3 3 3 3 0 0 0-1.5 5.3A3 3 0 0 0 7 17.5 2.5 2.5 0 0 0 12 18V5.5a2.5 2.5 0 0 0-3-1z"/><path d="M15 4.5a3 3 0 0 1 3 3 3 3 0 0 1 1.5 5.3 3 3 0 0 1-2.5 4.7A2.5 2.5 0 0 1 12 18"/>',
  checklist: '<path d="M4 6.5 5.5 8 8 5.5M4 13.5 5.5 15 8 12.5"/><path d="M11 7h9M11 14h9M11 19h9"/>',
  scope: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>',
  chevLeft: '<path d="M15 5 8 12l7 7"/>',
  chevRight: '<path d="M9 5l7 7-7 7"/>',
  chevDown: '<path d="M5 9l7 7 7-7"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M5 12.5 10 17.5 19 7"/>',
  play: '<path fill="currentColor" stroke="none" d="M8 5.5v13a.8.8 0 0 0 1.2.7l10.3-6.5a.8.8 0 0 0 0-1.4L9.2 4.8A.8.8 0 0 0 8 5.5z"/>',
  pause: '<rect x="6.5" y="5" width="3.8" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.7" y="5" width="3.8" height="14" rx="1" fill="currentColor" stroke="none"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>',
  arrowRight: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  bookmark: '<path d="M6.5 3.5h11v17l-5.5-4-5.5 4z"/>',
  bookmarkFill: '<path fill="currentColor" d="M6.5 3.5h11v17l-5.5-4-5.5 4z"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  filter: '<path d="M4 7h16M7 12h10M10 17h4"/>',
  trash: '<path d="M4.5 7h15M10 11v6M14 11v6M6.5 7l1 12.5a1.5 1.5 0 0 0 1.5 1.5h6a1.5 1.5 0 0 0 1.5-1.5l1-12.5M9 7V4.5h6V7"/>',
  photo: '<rect x="3.5" y="5" width="17" height="14" rx="3"/><circle cx="9" cy="10" r="1.7"/><path d="M20.5 16 15 11l-8 8"/>',
  mic: '<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
  timer: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M10 3h4"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  wind: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',
  wave: '<path d="M4 10v4M8 6v12M12 9v6M16 4v16M20 10v4"/>',
  sparkles: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  zzz: '<path d="M12.5 14.5A6.5 6.5 0 0 1 6 8a6.5 6.5 0 1 0 9 9" /><path d="M14 4h4l-4 4h4M19 10h3l-3 3h3"/>',
  hand: '<path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V12M11 11V5a1.5 1.5 0 0 1 3 0v6M14 11V6.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7 6 6 0 0 1-5-3l-2-3.5a1.5 1.5 0 0 1 2.5-1.5L8 15"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  sunHorizon: '<path d="M7 16a5 5 0 0 1 10 0"/><path d="M3 16h18M3 20h18M12 6v2.5M5.6 9.6l1.6 1.6M18.4 9.6l-1.6 1.6"/>',
  cloudSun: '<path d="M8 19h9a3.5 3.5 0 0 0 .5-7 5 5 0 0 0-9.6 1A3 3 0 0 0 8 19z"/><path d="M14 4.5v1.5M18.5 6.5l-1 1M20.5 11h-1.5"/>',
  cloud: '<path d="M7.5 19h10a4 4 0 0 0 .6-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7.5 19z"/>',
  cloudRain: '<path d="M7.5 15h10a4 4 0 0 0 .6-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7.5 15z"/><path d="M9 18l-1 2.5M13 18l-1 2.5M17 18l-1 2.5"/>',
  quote: '<path d="M7 7h4v4a5 5 0 0 1-4 5M14 7h4v4a5 5 0 0 1-4 5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  upload: '<path d="M12 16V5M7 10l5-5 5 5M5 20h14"/>',
  shuffle: '<path d="M4 7h3.5a5 5 0 0 1 4 2l2 3a5 5 0 0 0 4 2H20M4 17h3.5a5 5 0 0 0 4-2M16.5 4.5 20 7l-3.5 2.5M16.5 11.5 20 14l-3.5 2.5"/>',
  listNumber: '<path d="M10 6h10M10 12h10M10 18h10M4 5l1.5-1v5M4 15.5a1.5 1.5 0 1 1 2.5 1L4 19h3"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/>',
  headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4" height="6.5" rx="1.5"/><rect x="16.5" y="14" width="4" height="6.5" rx="1.5"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  speaker: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  speakerOff: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  person: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  medkit: '<rect x="3.5" y="7" width="17" height="13" rx="3"/><path d="M9 7V5h6v2M12 10.5v6M9 13.5h6"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  dot: '<circle cx="12" cy="12" r="3" fill="currentColor"/>',
};

export function icon(name, cls = '') {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24');
  // A default size, so an icon with no CSS size never stretches to fill its box.
  s.setAttribute('width', '20'); s.setAttribute('height', '20');
  s.setAttribute('fill', 'none');
  s.setAttribute('stroke', 'currentColor');
  s.setAttribute('stroke-width', '1.7');
  s.setAttribute('stroke-linecap', 'round');
  s.setAttribute('stroke-linejoin', 'round');
  s.setAttribute('aria-hidden', 'true');
  if (cls) s.setAttribute('class', cls);
  s.innerHTML = P[name] || P.dot;
  return s;
}

// Maps the app's SF Symbol names to the closest icon here.
const SF = {
  'pencil.line': 'pencilLine', heart: 'heart', map: 'map', 'moon.stars': 'moonStars', tree: 'tree',
  'brain.head.profile': 'brain', 'cloud.rain': 'cloudRain', cloud: 'cloud', 'cloud.sun': 'cloudSun',
  'sun.horizon': 'sunHorizon', 'sun.max': 'sun', wind: 'wind', moon: 'moon', clock: 'timer',
  'checklist': 'checklist', 'scope': 'scope', 'leaf': 'leaf', 'sparkles': 'sparkles', 'hand.raised': 'hand',
};
export function sfIcon(symbol, fallback = 'dot') {
  if (!symbol) return icon(fallback);
  if (SF[symbol]) return icon(SF[symbol]);
  const s = symbol.toLowerCase();
  const guess =
    s.includes('heart') ? 'heart' : s.includes('moon') || s.includes('bed') ? 'moon' : s.includes('sun') ? 'sun' :
    s.includes('cloud') ? 'cloud' : s.includes('wind') || s.includes('lungs') ? 'wind' : s.includes('leaf') ? 'leaf' :
    s.includes('brain') ? 'brain' : s.includes('list') || s.includes('check') ? 'checklist' : s.includes('clock') || s.includes('timer') || s.includes('hourglass') ? 'timer' :
    s.includes('person') || s.includes('figure') ? 'person' : s.includes('hand') ? 'hand' : s.includes('sparkle') || s.includes('star') ? 'sparkles' :
    s.includes('book') || s.includes('text') ? 'book' : s.includes('map') || s.includes('signpost') ? 'map' : s.includes('target') || s.includes('scope') ? 'scope' :
    s.includes('pencil') || s.includes('square.and') ? 'pencil' : s.includes('eye') ? 'eye' : s.includes('wave') || s.includes('waveform') ? 'wave' :
    s.includes('exclamation') || s.includes('bubble') ? 'quote' : s.includes('grid') || s.includes('square') ? 'sliders' : fallback;
  return icon(guess);
}

// ---------- Layers ----------

const layers = () => document.getElementById('layers');
let stack = [];

/** A sheet that rises from the bottom (centered on wide screens). Returns { el, close }. */
export function sheet(build, { onClose, frost = true } = {}) {
  const scrim = h('div', { class: 'scrim' });
  const panel = h('div', { class: 'sheet glass' + (frost ? ' frost' : ''), role: 'dialog', 'aria-modal': 'true' });
  const layer = h('div', {}, scrim, panel);
  const api = {
    el: panel,
    close(result) {
      if (!layer.isConnected) return;
      layer.remove();
      stack = stack.filter((s) => s !== api);
      onClose?.(result);
    },
    render() { clear(panel); panel.append(h('div', { class: 'grabber' })); append(panel, [build(api)]); panel.scrollTop = 0; },
  };
  scrim.addEventListener('click', () => api.close());
  layers().append(layer);
  stack.push(api);
  api.render();
  requestAnimationFrame(() => panel.querySelector('[autofocus]')?.focus());
  return api;
}

/** A full screen over everything, like the app's full-screen covers. */
export function screen(build, { onClose, photo, cls = '' } = {}) {
  const el = h('div', { class: 'screen ' + cls + (photo ? ' on-photo-bg' : ''), role: 'dialog', 'aria-modal': 'true' });
  const api = {
    el,
    close(result) {
      if (!el.isConnected) return;
      el.remove();
      stack = stack.filter((s) => s !== api);
      if (!stack.some((s) => s.immersive)) document.body.classList.remove('immersive');
      api.onClose?.(result);
      onClose?.(result);
    },
    render() {
      const y = api.scroller?.scrollTop || 0;
      clear(el);
      if (photo) el.append(h('div', { class: 'bg', style: { backgroundImage: `url("${photo}")` } }));
      api.scroller = h('div', { class: 'scroller' }, h('div', { class: 'inner' }, build(api)));
      el.append(api.scroller);
      api.scroller.scrollTop = y;
    },
    top() { if (api.scroller) api.scroller.scrollTop = 0; },
    immersive: true,
  };
  document.body.classList.add('immersive');
  layers().append(el);
  stack.push(api);
  api.render();
  return api;
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && stack.length) {
    const top = stack[stack.length - 1];
    if (top.guard && !top.guard()) return;
    top.close();
  }
});

export function toast(text) {
  const t = h('div', { class: 'toast glass frost', role: 'status' }, text);
  document.body.append(t);
  setTimeout(() => t.remove(), 2200);
}

// ---------- Dates ----------

export const startOfDay = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
export const sameDay = (a, b) => startOfDay(a).getTime() === startOfDay(b).getTime();
export const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
export const dayKey = (d) => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
export const fmt = (d, opts) => new Date(d).toLocaleDateString('en-US', opts);
export const fmtTime = (d) => new Date(d).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
export const dayOfYear = (d = new Date()) => Math.floor((startOfDay(d) - new Date(new Date(d).getFullYear(), 0, 0)) / 864e5);

export function relativeDay(d) {
  const today = startOfDay(new Date());
  const diff = Math.round((today - startOfDay(d)) / 864e5);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  if (diff < 7) return fmt(d, { weekday: 'long' });
  return fmt(d, { month: 'long', day: 'numeric', year: new Date(d).getFullYear() === today.getFullYear() ? undefined : 'numeric' });
}

export const words = (s) => (s || '').trim().split(/\s+/).filter(Boolean).length;
export const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));
export const pick = (arr, seed) => arr[((seed % arr.length) + arr.length) % arr.length];

/** The app's practice photos, used where a card has no picture of its own. */
export const PHOTOS = ['be-present','better-sleep','body-scan','box-breathing','built-to-grow','calmer-mind','deep-breathing','evening-unwind','extended-exhale','five-five','focus-clarity','four-seven-eight','hard-conversation','letting-go','midday-reset','morning-intention','reduce-anxiety','safe-place','self-compassion','sigh','wim-hof'].map((n) => `img/practice/practice-${n}.jpg`);
export const photoFor = (key) => { let n = 0; for (const c of String(key)) n = (n * 31 + c.charCodeAt(0)) >>> 0; return PHOTOS[n % PHOTOS.length]; };

/** A picture for a card: lazy, no referrer, and a practice photo if the image won't load. */
export function cardImage(src, fallbackKey, cls = 'pic') {
  const img = h('img', { class: cls, src: src || photoFor(fallbackKey), alt: '', loading: 'lazy', decoding: 'async', referrerpolicy: 'no-referrer' });
  img.addEventListener('error', () => { const f = photoFor(fallbackKey); if (!img.src.endsWith(f)) img.src = f; }, { once: true });
  return img;
}
