// Today: greeting, your week, the quote of the day, a reflection, and the pen.
import { h, icon, sfIcon, startOfDay, sameDay, addDays, fmt, dayOfYear, relativeDay, fmtTime, words } from '../ui.js';
import { entries, pref } from '../store.js';
import { quotes, reflections, reflectionRoots } from '../content/misc.js';
import { affirmations } from '../content/practices.js';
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
    h('div', { class: 'dateline on-photo' }, fmt(selected, { weekday: 'long', month: 'long', day: 'numeric' })),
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

  // ----- On this day -----
  const memory = (() => {
    if (!pref.get('memory', true)) return null;
    for (let y = 1; y <= 10; y++) {
      const d = new Date(selected); d.setFullYear(d.getFullYear() - y);
      const e = list.find((x) => sameDay(x.createdAt, d));
      if (e) return { e, label: y === 1 ? 'A year ago' : `${y} years ago` };
    }
    for (let m = 1; m <= 11; m++) {
      const d = new Date(selected); d.setMonth(d.getMonth() - m);
      const e = list.find((x) => sameDay(x.createdAt, d));
      if (e) return { e, label: m === 1 ? 'A month ago' : `${m} months ago` };
    }
    return null;
  })();

  // ----- The day's entries -----
  const ofDay = list.filter((e) => sameDay(e.createdAt, selected));

  // ----- Carousel: the quote, the day's entries, a memory, your week, a line to carry -----
  const q = quoteFor(selected);
  const thisWeek = list.filter((e) => e.createdAt >= addDays(today, -6).getTime());
  const streak = (() => { let n = 0; for (let d = today; written.has(d.getTime()); d = addDays(d, -1)) n++; return n; })();
  const slides = [
    h('div', { class: 'slide', role: 'button', tabindex: 0, 'aria-label': 'Write about this quote', onclick: () => writeAbout({ date: isToday ? null : selected, quote: q }) },
      h('p', { class: 'quote-text' }, `“${q.text}”`),
      h('div', { class: 'quote-by' }, `— ${q.author}`)),
    ofDay.length ? h('div', { class: 'slide entries-slide' },
      h('div', { class: 'row between' },
        h('p', { class: 'eyebrow', style: { color: 'inherit', opacity: .75 } }, isToday ? 'Written today' : relativeDay(selected)),
        h('button', { class: 'small', style: { fontWeight: 600, opacity: .75 }, onclick: () => openCalendar() }, ofDay.length > 2 ? `All ${ofDay.length}` : 'All entries')),
      ofDay.slice(0, 2).map((e) => h('button', { class: 'mini-entry', onclick: () => openEntry(e) },
        h('span', { class: 'pic', style: { backgroundImage: `url(${entryPicture(e)})` } }),
        h('span', { class: 'grow' }, h('span', { class: 'when' }, `${fmtTime(e.createdAt)} · ${e.kind === 'Note' ? 'Write' : e.kind}`), h('span', { class: 't clamp-1' }, displayTitle(e)))))) : null,
    memory ? h('div', { class: 'slide', role: 'button', tabindex: 0, onclick: () => openEntry(memory.e) },
      h('p', { class: 'eyebrow', style: { color: 'inherit', opacity: .75 } }, 'On this day · ' + memory.label),
      h('div', { class: 'row', style: { gap: '14px', marginTop: '12px', alignItems: 'center' } },
        h('div', { class: 'thumb', style: { width: '64px', height: '64px', borderRadius: '16px', flex: 'none', backgroundSize: 'cover', backgroundPosition: 'center', backgroundImage: `url(${entryPicture(memory.e)})` } }),
        h('p', { class: 'title-s clamp-2' }, displayTitle(memory.e)))) : null,
    h('div', { class: 'slide' },
      h('p', { class: 'eyebrow', style: { color: 'inherit', opacity: .75 } }, 'Your week'),
      h('p', { class: 'stat-line', style: { marginTop: '10px' } },
        thisWeek.length === 0 ? 'A fresh page. Your week starts with one line.'
          : `${thisWeek.length} ${thisWeek.length === 1 ? 'entry' : 'entries'} and ${thisWeek.reduce((n, e) => n + words(e.text), 0).toLocaleString()} words this week.`),
      h('p', { class: 'muted', style: { marginTop: '8px', color: 'inherit', opacity: .75 } },
        streak > 1 ? `${streak} days in a row. Keep the thread going.` : streak === 1 ? 'You wrote today.' : 'Even a sentence counts.')),
    h('div', { class: 'slide' },
      h('p', { class: 'eyebrow', style: { color: 'inherit', opacity: .75 } }, 'Carry with you'),
      h('p', { class: 'quote-text', style: { marginTop: '10px', fontSize: '24px' } }, affirmations[dayOfYear(selected) % affirmations.length])),
  ].filter(Boolean);
  const dots = h('div', { class: 'dots' }, slides.map((_, i) => h('i', { class: i === 0 ? 'on' : '' })));
  const track = h('div', { class: 'track' }, slides);
  track.addEventListener('scroll', () => {
    const i = Math.round(track.scrollLeft / track.clientWidth);
    [...dots.children].forEach((d, j) => d.classList.toggle('on', i === j));
  }, { passive: true });
  const carousel = h('div', { class: 'carousel glass' }, track, dots);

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
      h('button', { onclick: (e) => speak(r.story + ' ' + r.carry, e.currentTarget) }, h('span', { class: 'play-ring' }, icon('play')), 'Listen · 1 min'),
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
      h('button', { class: 'pill-btn glass', onclick: (e) => speak(r.story + ' ' + r.carry, e.currentTarget) }, icon('play'), 'Listen'),
      h('button', { class: 'pill-btn prominent', onclick: () => { api.close(); writeAbout({ date, reflection: r }); } }, icon('pencil'), 'Write about it')),
  ), { photo: document.querySelector('#backdrop .photo').style.backgroundImage.slice(5, -2) });
}
