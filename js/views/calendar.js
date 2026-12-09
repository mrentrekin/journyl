// The calendar and every entry: a month at a time, a day's entries, and search.
import { h, icon, screen, startOfDay, sameDay, fmt, clear } from '../ui.js';
import { entries, onChange } from '../store.js';
import { entryRow } from './today.js';
import { displayTitle, excerpt } from './write.js';

export function openCalendar() {
  let month = new Date(); month.setDate(1); month = startOfDay(month);
  let selected = startOfDay(new Date());
  let query = '';
  let list = [];

  const s = screen((api) => {
    const today = startOfDay(new Date());
    const byDay = new Map();
    for (const e of list) {
      const k = startOfDay(e.createdAt).getTime();
      byDay.set(k, (byDay.get(k) || 0) + 1);
    }

    // ----- Month -----
    const first = new Date(month);
    const grid = h('div', { class: 'month-grid' }, ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d) => h('span', { class: 'dow' }, d)));
    for (let i = 0; i < first.getDay(); i++) grid.append(h('span'));
    const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    for (let d = 1; d <= days; d++) {
      const day = new Date(month.getFullYear(), month.getMonth(), d);
      const n = byDay.get(day.getTime()) || 0;
      grid.append(h('button', {
        class: [n && 'has', sameDay(day, selected) && 'sel', sameDay(day, today) && 'today'].filter(Boolean).join(' '),
        disabled: day > today,
        'aria-label': `${fmt(day, { weekday: 'long', month: 'long', day: 'numeric' })}, ${n ? n + ' entries' : 'nothing written'}`,
        onclick: () => { selected = day; query = ''; api.render(); },
      }, d));
    }
    const shift = (n) => { month = new Date(month.getFullYear(), month.getMonth() + n, 1); api.render(); };
    const monthCard = h('div', { class: 'card glass month' },
      h('div', { class: 'row between' },
        h('button', { class: 'circle-btn', 'aria-label': 'Previous month', onclick: () => shift(-1) }, icon('chevLeft')),
        h('div', { class: 'title-s' }, fmt(month, { month: 'long', year: 'numeric' })),
        h('button', { class: 'circle-btn', 'aria-label': 'Next month', onclick: () => shift(1), disabled: month >= new Date(today.getFullYear(), today.getMonth(), 1) }, icon('chevRight'))),
      grid);

    // ----- Search -----
    const results = h('div', {});
    const input = h('input', { type: 'search', placeholder: 'Search your journal', value: query, 'aria-label': 'Search your journal' });
    const showResults = () => {
      clear(results);
      const q = query.trim().toLowerCase();
      if (!q) { results.append(dayList()); return; }
      const hits = list.filter((e) => [displayTitle(e), e.text, e.place, ...(e.topics || []), ...(e.emotions || [])].join(' ').toLowerCase().includes(q));
      results.append(
        h('p', { class: 'eyebrow', style: { margin: '22px 0 10px' } }, `${hits.length} ${hits.length === 1 ? 'entry' : 'entries'}`),
        hits.length ? groupByMonth(hits) : h('p', { class: 'muted' }, 'Nothing matches that yet.'));
    };
    input.addEventListener('input', () => { query = input.value; showResults(); });

    const dayList = () => {
      const ofDay = list.filter((e) => sameDay(e.createdAt, selected));
      return h('div', {},
        h('p', { class: 'eyebrow', style: { margin: '22px 0 10px' } }, fmt(selected, { weekday: 'long', month: 'long', day: 'numeric' })),
        ofDay.length ? ofDay.map(entryRow) : h('p', { class: 'muted' }, 'Nothing written this day.'),
        list.length ? h('div', {}, h('p', { class: 'eyebrow', style: { margin: '30px 0 10px' } }, 'All entries'), groupByMonth(list)) : null,
      );
    };
    showResults();

    return h('div', {},
      h('div', { class: 'topbar' },
        h('span', { class: 'title-l' }, 'Journal'),
        h('button', { class: 'circle-btn glass', 'aria-label': 'Close', onclick: () => api.close() }, icon('close'))),
      h('p', { class: 'muted', style: { marginTop: '4px' } }, `${list.length} ${list.length === 1 ? 'entry' : 'entries'}, kept in this browser.`),
      h('label', { class: 'search glass', style: { marginTop: '16px' } }, icon('search'), input),
      h('div', { style: { marginTop: '14px' } }, monthCard),
      results,
    );
  });

  const load = async () => { list = await entries(); s.render(); };
  const off = onChange(load);
  s.onClose = off;
  load();
}

function groupByMonth(list) {
  const groups = new Map();
  for (const e of list) {
    const k = fmt(e.createdAt, { month: 'long', year: 'numeric' });
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(e);
  }
  return [...groups].map(([k, es]) => h('div', { style: { marginTop: '16px' } },
    h('p', { class: 'small muted', style: { fontWeight: 600, margin: '0 0 8px 4px' } }, k),
    es.map(entryRow)));
}
