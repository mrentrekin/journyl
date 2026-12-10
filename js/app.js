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
  page.append(arrange(content, tab));
  placeGrid();
}

// Today is one fixed screen; on PCs the other tabs flow into columns that scroll sideways.
function layoutFor(tab) {
  document.body.classList.toggle('fixed', tab.id === 'today');
  document.body.classList.toggle('hscroll', tab.id !== 'today' && tab.id !== 'insights');
  document.body.classList.toggle('centered', tab.id === 'insights');
}
const pcLayout = matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)');
pcLayout.addEventListener('change', () => render());

/** On PCs: the title and filters go across the top. Below, section headings sit in a band and
 *  the cards fill a grid two or three deep, running left to right, every row lined up. */
function arrange(content, tab) {
  if (tab.id === 'today' || tab.id === 'insights' || !pcLayout.matches) return content;
  const head = h('div', { class: 'hs-head' });
  const grid = h('div', { class: 'hs-cols' });
  let top = true;
  const flat = [];
  const flatten = (el) => {
    for (const k of [...el.children]) {
      if ((k.tagName === 'DIV' && !k.className) || k.matches('.sound-grid')) flatten(k); else flat.push(k);
    }
  };
  for (const k of [...content.children]) {
    if (top && k.matches('.page-head, .chips, .segmented')) { head.append(k); continue; }
    if (top && k.firstElementChild?.matches('.chips')) head.append(k.firstElementChild);
    top = false;
    if ((k.tagName === 'DIV' && !k.className) || k.matches('.sound-grid')) flatten(k); else flat.push(k);
  }
  // Group into sections: a heading (with the line under it) and the cards that follow.
  const sections = [];
  for (const el of flat) {
    const isHead = el.matches('.eyebrow, .section-head, .cat-head');
    const last = sections[sections.length - 1];
    // A heading with no cards yet (like "Your mix") shares its band with the next one.
    if (isHead && last && !last.cards.length && last.label) last.label.append(el);
    else if (isHead) sections.push({ label: h('div', { class: 'hs-label' }, el), cards: [] });
    else if ((!last || !last.cards.length) && el.tagName === 'P' && !el.matches('.glass, .card')) {
      if (!last) sections.push({ label: h('div', { class: 'hs-label' }), cards: [] });
      sections[sections.length - 1].label.append(el);
    }
    else { if (!last) sections.push({ label: null, cards: [] }); sections[sections.length - 1].cards.push(el); }
  }
  for (const sec of sections) { if (sec.label) grid.append(sec.label); grid.append(...sec.cards); }
  grid._sections = sections;
  const body = h('div', { class: 'hs-body' }, grid);
  const step = (dir) => goToColumn(body, Math.round(body.scrollLeft / columnStep(body)) + dir);
  const prev = h('button', { class: 'circle-btn glass', 'aria-label': 'Previous', onclick: () => step(-1) }, icon('chevLeft'));
  const next = h('button', { class: 'circle-btn glass', 'aria-label': 'Next', onclick: () => step(1) }, icon('chevRight'));
  const nav = h('div', { class: 'hs-nav' }, prev, next);
  const update = () => {
    const max = body.scrollWidth - body.clientWidth;
    nav.hidden = max < 4;
    prev.disabled = body.scrollLeft < 4;
    next.disabled = body.scrollLeft > max - 4;
  };
  body.addEventListener('scroll', update, { passive: true });
  requestAnimationFrame(update);
  body._updateNav = update;
  // Replace everything: wrappers emptied by the moves above would otherwise stack
  // their margins on top of the header and push it down.
  content.classList.add('hs-root');
  content.replaceChildren(head, nav, body);
  return content;
}

/** Sounds: every tile on one even grid, running down then across with no empty slots.
 *  Each category's name sits in the gap just above its first tile. */
function packColumns(body, grid, secs, padY, gap) {
  // Collected once: on a resize the parts are already in place.
  if (!grid._pack) {
    const intro = h('div', { class: 'hs-label' });
    const tiles = [];
    let pending = null;
    for (const sec of secs) {
      if (sec.label) for (const el of [...sec.label.children]) {
        if (el.matches('.cat-head')) pending = el.textContent.trim(); else intro.append(el);
      }
      for (const c of sec.cards) {
        c.querySelector(':scope > .cat-tag')?.remove();
        if (pending) { c.prepend(h('span', { class: 'cat-tag' }, pending)); pending = null; }
        tiles.push(c);
      }
    }
    grid._pack = { intro, tiles };
  }
  const { intro, tiles } = grid._pack;
  const rowGap = 34; // room for a category name between rows
  grid.style.rowGap = rowGap + 'px';
  grid.replaceChildren(intro, ...tiles);
  intro.style.gridColumn = '1 / span 4'; intro.style.gridRow = '1';
  const tileH = Math.max(1, ...tiles.map((t) => t.offsetHeight));
  const introH = intro.offsetHeight;
  const rows = Math.max(1, Math.floor((body.clientHeight - padY - introH - rowGap + rowGap) / (tileH + rowGap)));
  const cols = Math.ceil(tiles.length / rows);
  intro.style.gridColumn = `1 / span ${Math.min(cols, 4)}`;
  tiles.forEach((t, i) => { t.style.gridColumn = String(1 + Math.floor(i / rows)); t.style.gridRow = String(2 + (i % rows)); });
  grid.style.gridTemplateRows = `auto repeat(${rows}, auto)`;
}

/** Fit whole columns to the window and place each card; runs after the page is in the DOM. */
function placeGrid() {
  const body = document.querySelector('#page .hs-body');
  const grid = body?.querySelector('.hs-cols');
  if (!grid?._sections) return;
  const sounds = !!grid.querySelector('.sound-tile');
  grid.style.columnGap = sounds ? '12px' : '';
  grid.style.rowGap = sounds ? '12px' : '';
  const cs = getComputedStyle(grid);
  const padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
  const padY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
  const gap = parseFloat(cs.columnGap) || 28;
  const rowGap = parseFloat(cs.rowGap) || 14;
  const avail = body.clientWidth - padX;
  // Sound tiles are small squares-ish; everything else uses wide cards.
  const target = sounds ? 190 : 380;
  const per = Math.max(1, Math.round((avail + gap) / (target + gap)));
  const colW = Math.floor((avail - (per - 1) * gap) / per);
  grid.style.gridAutoColumns = colW + 'px';
  grid.style.setProperty('--col', colW + 'px');
  // Measure at that width, then decide how many cards fit in a column.
  for (const el of grid.children) { el.style.gridColumn = '1'; el.style.gridRow = 'auto'; }
  const secs = grid._sections;
  if (sounds) { packColumns(body, grid, secs, padY, rowGap); body._updateNav?.(); return; }
  const labelH = Math.max(0, ...secs.filter((s) => s.label).map((s) => s.label.offsetHeight));
  const cardH = Math.max(1, ...secs.flatMap((s) => s.cards.map((c) => c.offsetHeight)));
  const podcasts = !!grid.querySelector('.show-card');
  const rows = podcasts ? 2 : Math.max(1, Math.min(8, Math.floor((body.clientHeight - padY - (labelH ? labelH + rowGap : 0) + rowGap) / (cardH + rowGap) + 0.12)));
  let col = 1;
  for (const sec of secs) {
    const span = Math.max(1, Math.ceil(sec.cards.length / rows));
    if (sec.label) { sec.label.style.gridColumn = `${col} / span ${span}`; sec.label.style.gridRow = '1'; }
    sec.cards.forEach((c, i) => {
      c.style.gridColumn = String(col + Math.floor(i / rows));
      c.style.gridRow = String(2 + (i % rows));
    });
    col += span;
  }
  grid.style.gridTemplateRows = `${labelH ? 'auto' : '0px'} repeat(${rows}, auto)`;
  grid.style.paddingRight = (body.clientWidth - avail - parseFloat(cs.paddingLeft)) + 'px';
  body._updateNav?.();
}
let placeTimer;
window.addEventListener('resize', () => { clearTimeout(placeTimer); placeTimer = setTimeout(placeGrid, 120); });

const scroller = () => document.querySelector('#page .hs-body');

// A mouse wheel moves one column at a time; a trackpad swipe scrolls freely, then settles on a column.
const columnStep = (body) => {
  const grid = body.querySelector('.hs-cols');
  return (parseFloat(grid.style.gridAutoColumns) || 380) + (parseFloat(getComputedStyle(grid).columnGap) || 28);
};
const goToColumn = (body, i) => {
  const max = body.scrollWidth - body.clientWidth;
  body.scrollTo({ left: Math.max(0, Math.min(max, i * columnStep(body))), behavior: 'smooth' });
};
let wheelAcc = 0, wheelLock = 0, settleTimer;
document.getElementById('page').addEventListener('wheel', (e) => {
  const body = scroller();
  if (!body || !body.contains(e.target)) return;
  if (e.ctrlKey) return;
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
    // Sideways trackpad swipe: let it scroll, then settle on the nearest column.
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => goToColumn(body, Math.round(body.scrollLeft / columnStep(body))), 160);
    return;
  }
  for (let n = e.target; n && n !== body; n = n.parentElement) {
    if (n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY)) return;
  }
  e.preventDefault();
  const now = performance.now();
  if (now < wheelLock) return;
  wheelAcc += e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
  if (Math.abs(wheelAcc) < 30) return;
  const at = Math.round(body.scrollLeft / columnStep(body));
  goToColumn(body, at + Math.sign(wheelAcc));
  wheelAcc = 0; wheelLock = now + 320;
}, { passive: false });
// Keyboard: arrow keys page by column too.
document.addEventListener('keydown', (e) => {
  const body = scroller();
  if (!body || document.querySelector('#layers > *') || /INPUT|TEXTAREA/.test(document.activeElement?.tagName)) return;
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  goToColumn(body, Math.round(body.scrollLeft / columnStep(body)) + (e.key === 'ArrowRight' ? 1 : -1));
  e.preventDefault();
});

/** Re-render the page in place, keeping the scroll position (after a save, say). */
export async function refresh() {
  const y = window.scrollY;
  const x = scroller()?.scrollLeft || 0;
  const tab = current();
  const token = ++renderToken;
  const content = await tab.render();
  if (token !== renderToken) return;
  const page = clear(document.getElementById('page'));
  page.className = '';
  layoutFor(tab);
  page.append(arrange(content, tab));
  placeGrid();
  window.scrollTo(0, y);
  if (scroller()) scroller().scrollLeft = x;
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
