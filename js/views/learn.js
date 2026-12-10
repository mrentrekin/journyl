// Learn: short lessons on real therapy skills, grouped by approach.
import { h, icon, sfIcon, screen, PHOTOS, cardImage } from '../ui.js';
import { pref, logSession } from '../store.js';
import { skills, skillApproaches, skillDomains } from '../content/skills.js';
import { thinkingTraps } from '../content/misc.js';
import { writeAbout } from './write.js';

export function renderLearn() {
  const filter = pref.get('learnFilter', 'all');
  const saved = new Set(pref.get('savedLessons', []));
  const done = new Set(pref.get('doneLessons', []));
  const chips = [{ id: 'all', label: 'All' }, { id: 'saved', label: 'Saved' }, ...skillApproaches.map((a) => ({ id: a.id, label: a.full }))];

  const groups = filter === 'saved'
    ? [{ title: 'Saved', blurb: saved.size ? 'Lessons you bookmarked.' : 'Tap the bookmark on any lesson to keep it here.', list: skills.filter((s) => saved.has(s.id)) }]
    : skillApproaches.filter((a) => filter === 'all' || a.id === filter).map((a) => ({
      title: a.full, blurb: a.blurb, list: a.skillIDs.map((id) => skills.find((s) => s.id === id)).filter(Boolean),
    }));

  return h('div', {},
    h('div', { class: 'page-head' }, h('h1', {}, 'Learn'),
      h('span', { class: 'count-pill glass' }, `${done.size} of ${skills.length} done`)),
    h('div', { class: 'chips scroll' }, chips.map((c) => h('button', {
      class: 'chip glass' + (c.id === filter ? ' selected' : ''), style: c.id === filter ? { background: 'var(--ink)', color: 'var(--paper)' } : null,
      onclick: () => pref.set('learnFilter', c.id),
    }, c.label))),
    groups.map((g) => h('div', {},
      h('p', { class: 'eyebrow section-head on-photo', style: { color: 'var(--card-ink)' } }, g.title),
      h('p', { class: 'on-photo' }, g.blurb),
      g.list.map((s) => lessonCard(s, done.has(s.id))))),
  );
}

// Each lesson gets one of the practice photos, spread so neighbors differ.
const lessonPhoto = (s) => PHOTOS[(skills.indexOf(s) * 8) % PHOTOS.length];

function lessonCard(s, isDone) {
  return h('button', { class: 'pic-card glass', onclick: () => openLesson(s) },
    h('div', { class: 'pic-wrap' }, cardImage(lessonPhoto(s), s.id),
      h('span', { class: 'pic-badge' }, sfIcon(s.symbol, 'book'))),
    h('div', { class: 'pic-body' },
      h('div', { class: 'kicker' }, s.clinical),
      h('h3', {}, s.title),
      h('p', { class: 'clamp-3' }, s.summary),
      h('div', { class: 'meta' }, isDone ? '✓ Done · ' : '', `${s.readMinutes} min read`)));
}

const domainName = (id) => skillDomains.find((d) => d.id === id)?.raw || '';
const paras = (t) => (t || '').split(/\n\n+/).map((p) => h('p', {}, p));

export function openLesson(s) {
  let page = 0;
  const PAGES = 5;
  screen((api) => {
    const saved = new Set(pref.get('savedLessons', []));
    const isSaved = saved.has(s.id);
    const next = () => { page++; api.render(); api.top(); };
    const back = () => { page--; api.render(); api.top(); };
    queueMicrotask(() => fitPage(api));
    if (!api.el.dataset.fit) { api.el.dataset.fit = 1; api.el.addEventListener('refit', () => fitPage(api)); }

    let body;
    if (page === 0) {
      body = h('div', { class: 'lesson-card glass lesson-cover' },
          h('span', { class: 'lesson-icon' }, sfIcon(s.symbol, 'book')),
          h('p', { class: 'eyebrow', style: { color: 'inherit', marginTop: '14px' } }, domainName(s.domain)),
          h('h2', { class: 'head' }, s.title),
          h('p', { class: 'clin' }, s.clinical),
          h('p', { class: 'lead' }, s.summary),
          h('p', { class: 'meta' }, `5 parts · ${s.readMinutes} min read · ${s.experimentMinutes} min experiment`));
    } else if (page === 1) {
      body = part('Why it matters', s.title, paras(s.why), s.id === 'thinking-traps' ? traps() : null);
    } else if (page === 2) {
      body = part('What the research says', 'The evidence', paras(s.evidence),
        s.safety ? h('p', { class: 'crisis' }, s.safety) : null,
        s.sourceURL ? h('a', { href: s.sourceURL, target: '_blank', rel: 'noopener', class: 'small', style: { display: 'inline-flex', gap: '6px', alignItems: 'center', marginTop: '14px', fontWeight: 600 } }, s.sourceName, icon('external')) : h('p', { class: 'small muted', style: { marginTop: '14px' } }, s.sourceName));
    } else if (page === 3) {
      body = h('div', { class: 'experiment' },
        h('p', { class: 'eyebrow' }, `Try it · ${s.experimentMinutes} min`),
        h('h2', { class: 'title-m' }, 'A small experiment'),
        h('p', {}, s.experiment));
    } else {
      body = part('Journal prompt', 'Write it down', h('p', { class: 'serif', style: { fontSize: '22px', lineHeight: 1.35, fontStyle: 'italic' } }, s.prompt),
        h('p', { class: 'small muted', style: { marginTop: '14px' } }, 'Your answer is saved to your journal.'));
    }

    const finish = async () => {
      const doneSet = new Set(pref.get('doneLessons', []));
      if (!doneSet.has(s.id)) { doneSet.add(s.id); pref.set('doneLessons', [...doneSet]); await logSession('lesson', s.title, s.readMinutes); }
    };

    return h('div', { class: 'lesson-page' },
      h('div', { class: 'topbar' },
        h('button', { class: 'circle-btn glass', 'aria-label': 'Close', onclick: () => api.close() }, icon('chevLeft')),
        h('span'),
        h('button', { class: 'circle-btn glass', 'aria-label': isSaved ? 'Remove bookmark' : 'Bookmark this lesson', 'aria-pressed': isSaved ? 'true' : 'false', onclick: () => {
          isSaved ? saved.delete(s.id) : saved.add(s.id); pref.set('savedLessons', [...saved]); api.render();
        } }, icon(isSaved ? 'bookmarkFill' : 'bookmark'))),
      h('div', { class: 'progress on-photo' }, Array.from({ length: PAGES }, (_, i) => h('i', { class: i <= page ? 'on' : '' }))),
      h('div', { class: 'lesson-stage' }, body),
      h('div', { class: 'lesson-nav' },
        page > 0 ? h('button', { class: 'pill-btn glass', onclick: back }, icon('chevLeft'), 'Back') : null,
        page === 0 ? h('button', { class: 'pill-btn glass', onclick: next }, icon('arrowRight'), 'Begin')
          : page < PAGES - 1 ? h('button', { class: 'pill-btn prominent', onclick: next }, 'Next', icon('arrowRight'))
          : h('button', { class: 'pill-btn prominent', onclick: async () => { await finish(); api.close(); writeAbout({ prompt: s.prompt, title: s.title }); } }, icon('pencil'), 'Write')),
      page === PAGES - 1 ? h('button', { class: 'text-btn', style: { display: 'block', margin: '10px auto 0' }, onclick: async () => { await finish(); api.close(); } }, 'Finish without writing') : null,
    );
  }, { cls: 'lesson-screen', photo: document.querySelector('#backdrop .photo').style.backgroundImage.slice(5, -2) });
}

// Each lesson page fits the window: on wide screens long text goes into two
// columns first, then the type steps down until nothing scrolls.
function fitPage(api) {
  const sc = api.scroller; const inner = sc?.firstElementChild;
  if (!inner) return;
  const over = () => sc.scrollHeight > sc.clientHeight + 1;
  inner.classList.remove('two-col'); inner.style.setProperty('--ls', 1);
  if (!over()) return;
  if (innerWidth >= 900 && inner.querySelector('.lesson-body')) { inner.classList.add('two-col'); if (!over()) return; }
  for (let k = 0.96; k >= 0.7 && over(); k -= 0.04) inner.style.setProperty('--ls', k.toFixed(2));
}
let fitTimer;
addEventListener('resize', () => { clearTimeout(fitTimer); fitTimer = setTimeout(() => { const el = document.querySelector('.lesson-screen'); if (el) el.dispatchEvent(new Event('refit')); }, 120); });

function part(eyebrow, title, ...kids) {
  return h('div', { class: 'lesson-card glass' },
    h('p', { class: 'eyebrow', style: { color: 'inherit' } }, eyebrow),
    h('h2', { class: 'title-m', style: { marginTop: '10px' } }, title),
    h('div', { class: 'lesson-body', style: { marginTop: '14px' } }, kids));
}

function traps() {
  return h('div', { class: 'traps' }, thinkingTraps.map((t) => h('div', {},
    h('strong', {}, t.name), h('div', { class: 'small', style: { opacity: .85 } }, t.meaning), h('div', { class: 'small', style: { fontStyle: 'italic', opacity: .7 } }, `“${t.example}”`))));
}
