// Starting an entry: what kind, which prompt, how you're arriving. Then the editor.
import { h, icon, sfIcon, sheet } from '../ui.js';
import { pref, newEntry, saveEntry } from '../store.js';
import { entryKinds, moods, topics } from '../content/entries.js';
import { lifeTopics } from '../content/lifeTopics.js';
import { frameworks, guidedExercises } from '../content/clinical.js';
import { backdrops } from '../content/misc.js';
import { openEditor } from './editor.js';
import { openExercise } from './exercise.js';

export const kindById = (raw) => entryKinds.find((k) => k.raw === raw) || entryKinds[0];

// "Faith" is left out of the values offered on the web.
const VALUES = topics.map((t) => t.name).filter((n) => n !== 'Faith');
export const values = () => [...VALUES, ...pref.get('customValues', [])];

export function displayTitle(e) {
  if ((e.title || '').trim()) return e.title;
  if (e.heading) return e.heading;
  const first = (e.text || '').split('\n')[0];
  return first ? first.slice(0, 48) : 'Untitled';
}

export function excerpt(e) {
  if (e.kind === 'Clinical') {
    const answers = (e.text || '').split('\n\n').map((b) => b.split('\n').filter(Boolean)).filter((l) => l.length > 1).map((l) => l.slice(1).join(' '));
    if (answers.length) return answers.join(' · ');
    if (e.emotions?.length) return 'Feeling ' + e.emotions.join(', ').toLowerCase();
  }
  const flat = (e.text || '').trim().replace(/\n+/g, ' ');
  return !flat && e.voiceNotes?.length ? 'Voice message' : flat;
}

/** Your own photo first; otherwise one of the painted practice pictures, picked by the entry's seed. */
export function entryPicture(e) {
  if (e.photos?.length) return e.photos[0];
  const b = backdrops[(e.vistaSeed || 0) % backdrops.length];
  return `img/practice/${b.file}`;
}

/** The pen: kind, prompt, arrival, then write. */
export function newEntryFlow({ date = null } = {}) {
  const state = { page: 0, kind: null, heading: null, framework: pref.get('framework', 'CBT'), life: pref.get('lifeTopic', lifeTopics[0].name), mood: 0, place: '', topics: new Set() };
  const s = sheet((api) => {
    if (state.page === 0) return typePage(api, state);
    if (state.page === 1) return promptPage(api, state);
    return arrivalPage(api, state, {
      label: state.heading || state.kind.name,
      back: () => { state.page = 1; api.render(); },
      done: (keep) => {
        api.close();
        const fields = keep ? { mood: state.mood, place: state.place, topics: [...state.topics] } : {};
        if (state.kind.raw === 'Clinical') {
          const ex = guidedExercises.find((x) => x.name === state.heading)
            || frameworks.flatMap((f) => f.exercises).find((x) => x.name === state.heading);
          if (ex) return openExercise({ exercise: ex, framework: state.framework, date, fields });
        }
        const isPrompt = state.heading && !(state.kind.raw === 'Clinical');
        openEditor(newEntry({
          kind: state.kind.raw, createdAt: dated(date), heading: isPrompt ? state.heading : '',
          framework: state.kind.raw === 'Clinical' ? state.framework : null, ...fields,
        }), { isNew: true });
      },
    });
  });
  return s;
}

/** Write first, check in after: from the quote, a reflection, a lesson or a prompt. */
export function writeAbout({ date = null, quote, reflection, prompt, kind = 'Note', title = '' }) {
  const p = quote ? `“${quote.text}” — ${quote.author}` : reflection ? reflection.carry : prompt || '';
  openEditor(newEntry({ kind, createdAt: dated(date), prompt: p, title }), { isNew: true, isQuote: !!quote, checkInAfter: true });
}

const dated = (date) => {
  if (!date) return Date.now();
  const d = new Date(date); const now = new Date();
  d.setHours(now.getHours(), now.getMinutes(), now.getSeconds());
  return d.getTime();
};

// ---------- Page one: the kind ----------

function typePage(api, state) {
  return h('div', {},
    h('h2', {}, 'what are you writing?'),
    h('p', { class: 'eyebrow' }, 'Type'),
    h('div', { class: 'tiles' }, entryKinds.map((k) => h('button', {
      class: 'tile glass' + (state.kind === k ? ' selected' : ''),
      onclick: () => { state.kind = k; state.heading = null; state.page = 1; api.render(); },
    }, sfIcon(k.symbol), k.name))),
    h('p', { class: 'small muted', style: { marginTop: '18px', lineHeight: 1.45 } },
      'Clinical entries are guided, one question at a time. Everything else opens a blank page with a prompt above it.'),
  );
}

// ---------- Page two: a prompt ----------

function promptPage(api, state) {
  const k = state.kind;
  let cards = [];
  let row = null;
  if (k.raw === 'Clinical') {
    const fw = frameworks.find((f) => f.id === state.framework) || frameworks[0];
    row = h('div', { class: 'chips scroll', style: { marginTop: '16px' } }, frameworks.map((f) => h('button', {
      class: 'chip glass' + (f === fw ? ' selected' : ''),
      onclick: () => { state.framework = f.id; pref.set('framework', f.id); api.render(); },
    }, f.short)));
    const blurb = h('p', { class: 'small muted', style: { marginTop: '10px', lineHeight: 1.45 } }, `${fw.full}. ${fw.blurb}`);
    row = h('div', {}, row, blurb);
    cards = fw.exercises.map((x) => ({ text: x.name, sub: x.summary, steps: x.steps?.length }));
  } else if (k.raw === 'Life') {
    const t = lifeTopics.find((x) => x.name === state.life) || lifeTopics[0];
    row = h('div', { class: 'chips scroll', style: { marginTop: '16px' } }, lifeTopics.map((x) => h('button', {
      class: 'chip glass' + (x === t ? ' selected' : ''),
      onclick: () => { state.life = x.name; pref.set('lifeTopic', x.name); api.render(); },
    }, x.name)));
    cards = t.prompts.map((p) => ({ text: p }));
  } else {
    cards = shuffleDaily(k.headings).slice(0, 8).map((p) => ({ text: p }));
  }
  const choose = (heading) => { state.heading = heading; state.page = 2; api.render(); };
  return h('div', {},
    backPill(k, k.name, () => { state.page = 0; api.render(); }),
    h('h2', {}, k.raw === 'Clinical' ? 'pick an exercise' : 'pick a prompt'),
    row,
    h('div', { style: { marginTop: '16px' } },
      k.raw !== 'Clinical' ? h('button', { class: 'prompt-card glass blank', onclick: () => choose('') }, 'Just you and the page') : null,
      cards.map((c) => h('button', { class: 'prompt-card glass', onclick: () => choose(c.text) },
        c.text,
        c.sub ? h('div', { class: 'meta', style: { fontWeight: 500, opacity: .75 } }, c.sub) : null,
        c.steps ? h('div', { class: 'meta' }, icon('listNumber'), `Guided · ${c.steps} steps`) : null)),
      k.raw !== 'Clinical' && k.raw !== 'Life' ? h('button', { class: 'text-btn', style: { marginTop: '6px' }, onclick: () => api.render() }, icon('shuffle'), ' More prompts') : null,
    ),
  );
}

// Today's handful of prompts, the same all day, different tomorrow; "More" deals again.
function shuffleDaily(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export function backPill(kind, label, action) {
  return h('button', { class: 'chip glass', style: { marginTop: '14px', fontWeight: 600 }, onclick: action, 'aria-label': 'Back to ' + label },
    icon('chevLeft'), kind ? sfIcon(kind.symbol) : null, h('span', { class: 'clamp-2', style: { whiteSpace: 'normal', maxWidth: '260px' } }, label || 'Back'));
}

// ---------- Page three: mood, place, values ----------

export function arrivalPage(api, state, { label, back, done, after = false }) {
  const place = h('input', { type: 'text', placeholder: 'Home, a café, the train…', value: state.place, 'aria-label': 'Where are you?' });
  place.addEventListener('input', () => { state.place = place.value; });
  return h('div', {},
    !after ? backPill(state.kind, label, back) : null,
    h('h2', {}, after ? 'how are you feeling now?' : 'how are you arriving?'),
    h('p', { class: 'eyebrow' }, 'Mood'),
    h('div', { class: 'moods' }, moods.map((m) => h('button', {
      class: 'tile glass' + (state.mood === m.value ? ' selected' : ''), 'aria-pressed': state.mood === m.value ? 'true' : 'false',
      onclick: () => { state.mood = state.mood === m.value ? 0 : m.value; api.render(); },
    }, sfIcon(m.symbol), m.label))),
    h('p', { class: 'eyebrow' }, 'Where'),
    h('label', { class: 'field glass' }, icon('pin'), place),
    h('p', { class: 'eyebrow' }, 'Values'),
    h('div', { class: 'chips' },
      values().map((v) => h('button', {
        class: 'chip glass' + (state.topics.has(v) ? ' selected' : ''),
        onclick: () => { state.topics.has(v) ? state.topics.delete(v) : state.topics.add(v); api.render(); },
      }, v)),
      h('button', { class: 'chip dashed', onclick: () => {
        const v = (prompt('Add a value. It’ll be here for every entry from now on.') || '').trim();
        if (!v) return;
        const custom = pref.get('customValues', []);
        if (!values().includes(v)) pref.set('customValues', [...custom, v]);
        state.topics.add(v); api.render();
      } }, icon('plus'), 'Add'),
    ),
    h('div', { class: 'footer' },
      h('button', { class: 'text-btn', onclick: () => done(false) }, 'Skip'),
      h('button', { class: 'pill-btn prominent', style: { flex: 1 }, onclick: () => done(true) },
        after ? 'Save' : state.kind?.raw === 'Clinical' ? 'Begin' : 'Begin writing'),
    ),
  );
}

/** After writing from a quote or reflection: how you feel, where, what it was about. */
export function checkInAfter(entry) {
  const state = { mood: entry.mood || 0, place: entry.place || '', topics: new Set(entry.topics || []), kind: kindById(entry.kind) };
  sheet((api) => arrivalPage(api, state, {
    after: true,
    done: async (keep) => {
      api.close();
      if (!keep) return;
      Object.assign(entry, { mood: state.mood, place: state.place, topics: [...state.topics] });
      await saveEntry(entry);
    },
  }));
}

export function openEntry(e) { openEditor(e, { isNew: false }); }
