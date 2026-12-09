// Today: greeting, your week, the quote of the day, a reflection, and the pen.
import { h, icon, sfIcon, startOfDay, sameDay, addDays, fmt, dayOfYear, relativeDay, fmtTime, words } from '../ui.js';
import { entries, pref } from '../store.js';
import { quotes, reflections as baseReflections, reflectionRoots as baseRoots } from '../content/misc.js';
import { moreReflections, moreRoots } from '../content/reflections-more.js';

const reflections = [...baseReflections, ...moreReflections];
const reflectionRoots = { ...baseRoots, ...moreRoots };
import { moods } from '../content/entries.js';
import { newEntryFlow, openEntry, writeAbout, entryPicture, displayTitle, excerpt } from './write.js';
import { openCalendar } from './calendar.js';
import { openSettings } from './settings.js';
import { speak } from '../audio.js';

let selected = startOfDay(new Date());
let weekOffset = 0;

const greeting = () => {
  const hr = new Date().getHours();
  return hr >= 5 && hr < 12 ? 'Good morning' : hr >= 12 && hr < 17 ? 'Good afternoon' : 'Good evening';
};

export const quoteFor = (d = new Date()) => quotes[dayOfYear(d) % quotes.length];
export const reflectionFor = (d = new Date()) => reflections[(dayOfYear(d) + new Date(d).getFullYear()) % reflections.length];

export async function renderToday() {
  const list = await entries();
  const today = startOfDay(new Date());
  if (selected > today) selected = today;
  const isToday = sameDay(selected, today);
  const name = (pref.get('name', '') || '').split(' ')[0];

  const ofDay = list.filter((e) => sameDay(e.createdAt, selected));

  // ----- Header -----
  const header = h('div', {},
    h('div', { class: 'greeting' },
      h('div', { class: 'grow on-photo' },
        name ? [h('div', { class: 'hello' }, greeting() + ','), h('div', { class: 'name' }, name + '.')]
             : h('div', { class: 'name', style: { fontSize: '36px' } }, greeting() + '.'),
      ),
      h('button', { class: 'circle-btn glass', 'aria-label': 'Calendar and all entries', onclick: () => openCalendar() }, icon('calendar')),
      h('button', { class: 'circle-btn glass serif', style: { fontSize: '19px', fontWeight: 600 }, 'aria-label': 'Settings', onclick: () => openSettings() },
        name ? name[0].toUpperCase() : icon('person')),
    ),
    h('div', { class: 'dateline on-photo' }, fmt(selected, { weekday: 'long', month: 'long', day: 'numeric' }),
      ofDay.length ? h('button', { class: 'day-count', onclick: () => openCalendar() }, ` · ${ofDay.length} ${ofDay.length === 1 ? 'entry' : 'entries'} ›`) : null),
  );

  // ----- The week: a pill on the chosen day, a dot on days you wrote -----
  const written = new Set(list.map((e) => startOfDay(e.createdAt).getTime()));
  const weekStart = addDays(today, -today.getDay() + weekOffset * 7);
  const week = h('div', { class: 'week on-photo', role: 'group', 'aria-label': 'This week' });
  for (let i = 0; i < 7; i++) {
    const d = addDays(weekStart, i);
    const future = d > today;
    week.append(h('button', {
      class: [sameDay(d, selected) && 'sel', written.has(d.getTime()) && 'has'].filter(Boolean).join(' '),
      disabled: future,
      'aria-label': fmt(d, { weekday: 'long', month: 'long', day: 'numeric' }) + (written.has(d.getTime()) ? ', has entries' : ''),
      'aria-pressed': sameDay(d, selected) ? 'true' : 'false',
      onclick: () => { selected = d; window.dispatchEvent(new Event('hashchange')); },
    }, h('span', { class: 'dow' }, fmt(d, { weekday: 'narrow' })), h('span', { class: 'num' }, d.getDate()), h('span', { class: 'dot' })));
  }
  const weekNav = h('div', { class: 'week-nav' },
    h('button', { onclick: () => { weekOffset--; window.dispatchEvent(new Event('hashchange')); } }, '‹ Earlier'),
    weekOffset < 0 ? h('button', { onclick: () => { weekOffset = 0; selected = today; window.dispatchEvent(new Event('hashchange')); } }, 'This week ›') : h('span'),
  );

  // ----- The quote of the day -----
  const q = quoteFor(selected);
  const carousel = h('div', {
    class: 'carousel glass quote-card', role: 'button', tabindex: 0, 'aria-label': 'Write about this quote',
    onclick: () => writeAbout({ date: isToday ? null : selected, quote: q }),
  }, h('div', { class: 'slide' },
    h('p', { class: 'quote-text' }, `“${q.text}”`),
    h('div', { class: 'quote-by' }, `— ${q.author}`)));

  // ----- Today's reflection -----
  const r = reflectionFor(selected);
  const root = reflectionRoots[r.title];
  const [lead, ...rest] = r.story.split(/(?<=\.)\s+/);
  const reflection = h('div', { class: 'card glass reflection' },
    h('p', { class: 'eyebrow', style: { color: 'inherit', opacity: .8 } }, isToday ? "Today's reflection" : 'Reflection'),
    h('h2', { class: 'title-m' }, cap(r.title)),
    h('p', { class: 'lead' }, [lead, rest[0]].filter(Boolean).join(' ')),
    h('p', { class: 'ask' }, r.carry),
    h('div', { class: 'actions' },
      h('button', { onclick: (e) => speak(spokenReflection(r), e.currentTarget, { whole: true }) }, h('span', { class: 'play-ring' }, icon('play')), 'Listen · 1 min'),
      h('button', { onclick: () => openReflection(r, root, isToday ? null : selected) }, 'Read', icon('chevRight', 'chev')),
    ),
  );

  // ----- The pen -----
  const pen = h('button', {
    class: 'pill-btn glass pen',
    'aria-label': isToday ? 'Start a new entry' : `Write about ${fmt(selected, { weekday: 'long', month: 'long', day: 'numeric' })}`,
    onclick: () => newEntryFlow({ date: isToday ? null : selected }),
  }, icon('pencil'), h('span', { style: { letterSpacing: '.08em' } }, 'Journyl'));

  return h('div', { class: 'today' },
    h('div', { class: 'col left' }, header, week, weekNav, pen),
    h('div', { class: 'col right' }, carousel, reflection),
  );
}

// The same text the app keys its recorded reflections by (Reflection.spoken).
const spokenReflection = (r) => `${r.title}\n\n${r.story}\n\n${r.carry}`;

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export function entryRow(e) {
  const mood = moods.find((m) => m.value === e.mood);
  return h('button', { class: 'entry-row glass', onclick: () => openEntry(e) },
    h('div', { class: 'pic', style: { backgroundImage: `url(${entryPicture(e)})` } }),
    h('div', { class: 'grow' },
      h('div', { class: 'row between' },
        h('span', { class: 'when' }, `${fmtTime(e.createdAt)} · ${e.kind === 'Note' ? 'Write' : e.kind}`),
        mood ? h('span', { class: 'mood-dot' }, sfIcon(mood.symbol), mood.label) : null),
      h('h3', { class: 'clamp-2' }, displayTitle(e)),
      excerpt(e) && excerpt(e) !== displayTitle(e) ? h('p', { class: 'ex clamp-2' }, excerpt(e)) : null),
  );
}

import { screen } from '../ui.js';
function openReflection(r, root, date) {
  screen((api) => h('div', {},
    h('div', { class: 'topbar' },
      h('button', { class: 'circle-btn glass', 'aria-label': 'Close', onclick: () => api.close() }, icon('close')), h('span')),
    h('div', { class: 'card glass', style: { marginTop: '18px', padding: '26px 24px' } },
      h('p', { class: 'eyebrow', style: { color: 'inherit' } }, 'Reflection'),
      h('h2', { class: 'title-l', style: { marginTop: '10px' } }, cap(r.title)),
      h('div', { class: 'lesson-body', style: { marginTop: '14px' } }, h('p', {}, r.story)),
      h('p', { class: 'serif', style: { fontStyle: 'italic', fontSize: '20px', marginTop: '16px' } }, r.carry),
      root ? h('div', { style: { marginTop: '20px', paddingTop: '16px', borderTop: '1px solid rgba(0,0,0,.1)' } },
        h('p', { class: 'eyebrow', style: { color: 'inherit' } }, root.source),
        h('p', { class: 'body', style: { marginTop: '8px', opacity: .85 } }, root.note)) : null,
    ),
    h('div', { class: 'lesson-nav' },
      h('button', { class: 'pill-btn glass', onclick: (e) => speak(spokenReflection(r), e.currentTarget, { whole: true }) }, icon('play'), 'Listen'),
      h('button', { class: 'pill-btn prominent', onclick: () => { api.close(); writeAbout({ date, reflection: r }); } }, icon('pencil'), 'Write about it')),
  ), { photo: document.querySelector('#backdrop .photo').style.backgroundImage.slice(5, -2) });
}
