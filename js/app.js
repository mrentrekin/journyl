// Journyl for the web. Five tabs over a painted background, like the app.
import { h, clear, icon, dayOfYear } from './ui.js';
import { pref, onChange } from './store.js';
import { renderToday } from './views/today.js';
import { renderFocus } from './views/focus.js';
import { renderLearn } from './views/learn.js';
import { renderGrow } from './views/grow.js';
import { renderInsights } from './views/insights.js';
import { showWelcome } from './views/welcome.js';
import { renderMiniPlayer } from './audio.js';

// ---------- Backgrounds ----------

export const BACKGROUNDS = [
  { id: 'bg-chalk-cliffs', name: 'Chalk Cliffs' },
  { id: 'bg-still-dock', name: 'Still Dock' },
  { id: 'bg-misty-pines', name: 'Misty Pines' },
  { id: 'bg-sea-cliffs', name: 'Sea Cliffs' },
  { id: 'bg-driftwood', name: 'Driftwood' },
  { id: 'bg-black-shore', name: 'Black Shore' },
  { id: 'personal-brush-peak', name: 'Brush Peak' },
];
const ROTATION = BACKGROUNDS.slice(0, 6);

export function backgroundURL(choice = pref.get('background', 'daily')) {
  if (choice === 'photo') return pref.get('backgroundPhoto', null) || backgroundURL('daily');
  const bg = choice === 'daily' ? ROTATION[dayOfYear() % ROTATION.length] : BACKGROUNDS.find((b) => b.id === choice) || ROTATION[0];
  return `img/bg/${bg.id}.jpg`;
}

const toneCache = new Map();
/** Light or dark, measured from the picture itself, so text goes white over dark photos. */
function measureTone(url) {
  if (toneCache.has(url)) return Promise.resolve(toneCache.get(url));
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = 24; c.height = 40;
      const x = c.getContext('2d', { willReadFrequently: true });
      x.drawImage(img, 0, 0, 24, 40);
      // The top half is where the type sits.
      const d = x.getImageData(0, 0, 24, 20).data;
      let sum = 0;
      for (let i = 0; i < d.length; i += 4) sum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
      const tone = sum / (d.length / 4) < 118 ? 'dark' : 'light';
      toneCache.set(url, tone);
      resolve(tone);
    };
    img.onerror = () => resolve('light');
    img.src = url;
  });
}

export async function applyBackground() {
  const url = backgroundURL();
  document.querySelector('#backdrop .photo').style.backgroundImage = `url("${url}")`;
  const tone = await measureTone(url);
  document.documentElement.dataset.tone = tone;
  document.querySelector('meta[name=theme-color]').content = tone === 'dark' ? '#171412' : '#F5F0E8';
}

// ---------- Tabs ----------

const TABS = [
  { id: 'today', label: 'Today', icon: 'home', on: 'homeFill', render: renderToday },
  { id: 'focus', label: 'Focus', icon: 'focus', on: 'focusFill', render: renderFocus },
  { id: 'learn', label: 'Learn', icon: 'learn', on: 'learnFill', render: renderLearn },
  { id: 'grow', label: 'Grow', icon: 'leaf', on: 'leafFill', render: renderGrow },
  { id: 'insights', label: 'Insights', icon: 'insights', on: 'insightsFill', render: renderInsights },
];

function current() {
  const id = location.hash.replace('#', '').split('/')[0];
  return TABS.find((t) => t.id === id) || TABS[0];
}

export function go(id) {
  if (location.hash !== '#' + id) location.hash = id; else render();
}

function renderTabs(active) {
  const nav = clear(document.getElementById('tabs'));
  nav.className = 'glass';
  for (const t of TABS) {
    nav.append(h('button', {
      class: t === active ? 'on' : '', 'aria-current': t === active ? 'page' : null,
      onclick: () => go(t.id),
    }, icon(t === active ? t.on : t.icon), t.label));
  }
}

let renderToken = 0;
export async function render() {
  const tab = current();
  const token = ++renderToken;
  renderTabs(tab);
  const page = document.getElementById('page');
  const content = await tab.render();
  if (token !== renderToken) return;
  clear(page);
  page.className = 'fade-in';
  layoutFor(tab);
  page.append(content);
  page.scrollLeft = 0;
}

// Today is one fixed screen; on PCs the other tabs flow into columns that scroll sideways.
function layoutFor(tab) {
  document.body.classList.toggle('fixed', tab.id === 'today');
  document.body.classList.toggle('hscroll', tab.id !== 'today');
}
const pcLayout = matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)');
document.getElementById('page').addEventListener('wheel', (e) => {
  const page = e.currentTarget;
  if (!pcLayout.matches || !document.body.classList.contains('hscroll')) return;
  if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || e.ctrlKey) return;
  for (let n = e.target; n && n !== page; n = n.parentElement) {
    if (n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY)) return;
  }
  page.scrollLeft += e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
  e.preventDefault();
}, { passive: false });

/** Re-render the page in place, keeping the scroll position (after a save, say). */
export async function refresh() {
  const y = window.scrollY;
  const x = document.getElementById('page').scrollLeft;
  const tab = current();
  const token = ++renderToken;
  const content = await tab.render();
  if (token !== renderToken) return;
  const page = clear(document.getElementById('page'));
  page.className = '';
  layoutFor(tab);
  page.append(content);
  window.scrollTo(0, y);
  page.scrollLeft = x;
}

window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });

// ---------- Boot ----------

let refreshQueued = false;
onChange(() => {
  if (refreshQueued) return;
  refreshQueued = true;
  queueMicrotask(() => { refreshQueued = false; applyBackground(); refresh(); renderMiniPlayer(); });
});

// Day turns over while the page is open, too.
let lastDay = new Date().toDateString();
setInterval(() => {
  if (new Date().toDateString() !== lastDay) { lastDay = new Date().toDateString(); applyBackground(); refresh(); }
}, 60_000);

applyBackground();
render();
renderMiniPlayer();
if (!pref.get('welcomed', false) || !pref.get('named', false)) showWelcome();

// Fresh code on every visit (see sw.js).
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
