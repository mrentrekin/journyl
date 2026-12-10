// Insights: what your journal shows, from what you've written here.
import { h, icon, startOfDay, addDays, fmt, words } from '../ui.js';
import { entries, sessions, pref } from '../store.js';
import { moods } from '../content/entries.js';
import { openCalendar } from './calendar.js';
import { entryRow } from './today.js';

const VIEWS = ['Overview', 'Entries', 'Mood', 'Themes', 'Clinical', 'Practice'];
let query = '', kindFilter = 'All';

export async function renderInsights() {
  const list = await entries();
  const log = await sessions();
  const view = pref.get('insightsView', 'Overview');
  const now = new Date();
  const thisMonth = list.filter((e) => new Date(e.createdAt).getMonth() === now.getMonth() && new Date(e.createdAt).getFullYear() === now.getFullYear());
  const totalWords = list.reduce((n, e) => n + words(e.text), 0);

  const head = h('div', { class: 'page-head' }, h('h1', {}, 'Insights'),
    h('button', { class: 'circle-btn glass', 'aria-label': 'Calendar', onclick: () => openCalendar() }, icon('calendar')));
  const chips = h('div', { class: 'chips scroll' }, VIEWS.map((v) => h('button', {
    class: 'chip glass' + (v === view ? ' selected' : ''), onclick: () => pref.set('insightsView', v),
  }, v)));
  const stats = h('div', { class: 'stats', style: { marginTop: '14px' } },
    stat(list.length, 'entries'), stat(thisMonth.length, 'this month'), stat(totalWords.toLocaleString(), 'words'));

  if (!list.length && !log.length) {
    return h('div', {}, head, stats, h('div', { class: 'card glass empty', style: { marginTop: '14px' } },
      icon('insights'), h('p', { class: 'title-s' }, 'Your patterns show up here'),
      h('p', {}, 'Write a few entries and check in with your mood. Journyl will show how your days felt, what you return to, and what helps.')));
  }

  let body;
  if (view === 'Overview') body = [overview(list, thisMonth), moodChart(list)];
  else if (view === 'Mood') body = [moodChart(list), moodSplit(list)];
  else if (view === 'Entries') body = [journal(list)];
  else if (view === 'Themes') body = [themes(list)];
  else if (view === 'Clinical') body = [clinical(list)];
  else body = [practice(log)];

  return h('div', { class: 'insights' }, head, chips, stats, h('div', { class: 'insights-body' + (view === 'Entries' ? ' single' : '') }, body));
}

const stat = (n, l) => h('div', { class: 'stat glass smoke' }, h('div', { class: 'n' }, n), h('div', { class: 'l' }, l));

function card(title, ...kids) {
  return h('div', { class: 'card glass', style: { marginTop: '14px' } }, title ? h('h2', { class: 'title-s', style: { fontWeight: 500, fontSize: '22px' } }, title) : null, kids);
}

function overview(list, thisMonth) {
  const now = new Date();
  const last = list.filter((e) => { const d = new Date(e.createdAt); const m = new Date(now.getFullYear(), now.getMonth() - 1, 1); return d.getMonth() === m.getMonth() && d.getFullYear() === m.getFullYear(); });
  const lines = [];
  lines.push(`You wrote ${thisMonth.length} ${thisMonth.length === 1 ? 'entry' : 'entries'} this month${last.length ? `, and ${last.length} last month` : ''}.`);
  const topicCount = count(thisMonth.flatMap((e) => e.topics || []));
  if (topicCount[0]) lines.push(`${topicCount[0][0]} came up in ${topicCount[0][1]} ${topicCount[0][1] === 1 ? 'entry' : 'entries'} this month.`);
  const yearTopics = count(list.filter((e) => new Date(e.createdAt).getFullYear() === now.getFullYear()).flatMap((e) => e.topics || []));
  if (yearTopics[0] && yearTopics[0][1] > 1) lines.push(`You've returned to ${yearTopics[0][0].toLowerCase()} ${yearTopics[0][1]} times this year.`);
  const kinds = count(thisMonth.map((e) => e.kind));
  for (const [k, n] of kinds) if (k !== 'Note') { lines.push(`You wrote ${n} ${k.toLowerCase()} ${n === 1 ? 'entry' : 'entries'} this month.`); break; }
  const rated = list.filter((e) => e.mood > 0);
  const longest = streak(list);
  if (longest > 1) lines.push(`Your longest run is ${longest} days in a row.`);
  if (rated.length >= 3) {
    const byDow = Array.from({ length: 7 }, () => []);
    rated.forEach((e) => byDow[new Date(e.createdAt).getDay()].push(e.mood));
    const avg = byDow.map((a, i) => [i, a.length ? a.reduce((x, y) => x + y) / a.length : null]).filter(([, v]) => v != null).sort((a, b) => b[1] - a[1]);
    if (avg.length > 2) lines.push(`${fmt(addDays(new Date(2024, 0, 7), avg[0][0]), { weekday: 'long' })}s tend to feel brightest.`);
  }
  return card('What your journyl shows', h('ul', { class: 'bullets' }, lines.map((l) => h('li', {}, l))));
}

function streak(list) {
  const days = [...new Set(list.map((e) => startOfDay(e.createdAt).getTime()))].sort((a, b) => a - b);
  let best = 0, run = 0, prev = null;
  for (const d of days) { run = prev && d - prev <= 90000000 ? run + 1 : 1; best = Math.max(best, run); prev = d; }
  return best;
}

const count = (arr) => Object.entries(arr.reduce((m, x) => ((m[x] = (m[x] || 0) + 1), m), {})).sort((a, b) => b[1] - a[1]);

/** How your days felt, month by month, from the mood you checked in with. */
function moodChart(list) {
  const now = new Date();
  const months = Array.from({ length: 6 }, (_, i) => new Date(now.getFullYear(), now.getMonth() - 5 + i, 1));
  const pts = months.map((m) => {
    const r = list.filter((e) => e.mood > 0 && new Date(e.createdAt).getMonth() === m.getMonth() && new Date(e.createdAt).getFullYear() === m.getFullYear());
    return r.length ? r.reduce((n, e) => n + e.mood, 0) / r.length : null;
  });
  if (!pts.some((p) => p != null)) return card(null, h('p', { class: 'eyebrow', style: { color: 'inherit' } }, 'How your days felt, by month'), h('p', { class: 'muted', style: { marginTop: '10px' } }, 'Check in with a mood when you write, and your months will draw a line here.'));
  return card(null, h('p', { class: 'eyebrow', style: { color: 'inherit' } }, 'How your days felt, by month'), lineChart(months.map((m) => fmt(m, { month: 'short' })), [{ values: pts, color: 'var(--sage)' }], 1, 5, ['Sunny', 'Mixed', 'Stormy']));
}

function lineChart(labels, series, min, max, yLabels) {
  const W = 320, H = 150, L = 8, R = 52, T = 10, B = 24;
  const x = (i) => L + (i * (W - L - R)) / Math.max(1, labels.length - 1);
  const y = (v) => T + (1 - (v - min) / (max - min)) * (H - T - B);
  let svg = '';
  yLabels.forEach((t, i) => { const v = max - (i * (max - min)) / (yLabels.length - 1); svg += `<line x1="${L}" x2="${W - R + 6}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" stroke-opacity=".12"/><text x="${W - R + 10}" y="${y(v) + 4}">${t}</text>`; });
  labels.forEach((t, i) => { svg += `<text x="${x(i)}" y="${H - 6}" text-anchor="middle">${t}</text>`; });
  for (const s of series) {
    const pts = s.values.map((v, i) => (v == null ? null : [x(i), y(v)])).filter(Boolean);
    if (pts.length > 1) {
      let d = `M${pts[0][0]},${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) { const [px, py] = pts[i - 1], [cx, cy] = pts[i]; const mx = (px + cx) / 2; d += ` C${mx},${py} ${mx},${cy} ${cx},${cy}`; }
      svg += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.2"/>`;
    }
    pts.forEach(([px, py]) => { svg += `<circle cx="${px}" cy="${py}" r="3.6" fill="${s.color}"/>`; });
  }
  return h('div', { class: 'chart', style: { marginTop: '12px' }, html: `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart">${svg}</svg>` });
}

function bars(rows) {
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return h('div', { class: 'bars' }, rows.map(([label, n, color]) => h('div', { class: 'bar-row' },
    h('span', { class: 'clamp-2' }, label),
    h('div', { class: 'track' }, h('div', { class: 'fill', style: { width: `${(n / max) * 100}%`, background: color || 'var(--sage)' } })),
    h('span', { class: 'small', style: { textAlign: 'right' } }, n))));
}

function moodSplit(list) {
  const rows = moods.slice().reverse().map((m) => [m.label, list.filter((e) => e.mood === m.value).length]);
  const recent = list.filter((e) => e.mood > 0).slice(0, 30);
  return [
    card('Your check-ins', bars(rows)),
    recent.length ? card('Last 30 days', (() => {
      const today = startOfDay(new Date());
      const days = Array.from({ length: 30 }, (_, i) => addDays(today, i - 29));
      const vals = days.map((d) => { const r = list.filter((e) => e.mood > 0 && startOfDay(e.createdAt).getTime() === d.getTime()); return r.length ? r.reduce((n, e) => n + e.mood, 0) / r.length : null; });
      return lineChart(days.map((d, i) => (i % 7 === 0 ? fmt(d, { month: 'numeric', day: 'numeric' }) : '')), [{ values: vals, color: 'var(--sage)' }], 1, 5, ['Sunny', 'Mixed', 'Stormy']);
    })()) : null,
  ];
}

function themes(list) {
  const topics = count(list.flatMap((e) => e.topics || [])).slice(0, 10);
  const kinds = count(list.map((e) => (e.kind === 'Note' ? 'Write' : e.kind)));
  const places = count(list.map((e) => e.place).filter(Boolean)).slice(0, 6);
  return [
    card('What you write about', topics.length ? bars(topics) : h('p', { class: 'muted', style: { marginTop: '10px' } }, 'Pick values when you check in, and your themes show here.')),
    card('Kinds of entries', bars(kinds)),
    places.length ? card('Where you write', bars(places)) : null,
  ];
}

function clinical(list) {
  const c = list.filter((e) => e.kind === 'Clinical');
  if (!c.length) return card('Clinical journaling', h('p', { class: 'muted', style: { marginTop: '10px' } }, 'Guided exercises you finish show up here: the feelings you named and how your ratings move.'));
  const feelings = count(c.flatMap((e) => e.emotions || [])).slice(0, 10);
  const rated = c.filter((e) => e.moodScore >= 0 || e.anxiety >= 0 || e.energy >= 0).slice(0, 14).reverse();
  const exercises = count(c.map((e) => e.title || e.heading)).slice(0, 8);
  const ba = c.filter((e) => (e.title || e.heading) === 'Behavioral activation');
  const valued = count(c.flatMap((e) => e.values || [])).slice(0, 10);
  const avg = (k) => { const v = ba.map((e) => e[k]).filter((x) => x >= 0); return v.length ? (v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) : null; };
  return [
    card('Values you\'re activating', valued.length
      ? [h('p', { class: 'muted', style: { marginTop: '6px' } }, 'From behavioral activation and values work: how often you acted for each value.'), bars(valued)]
      : h('p', { class: 'muted', style: { marginTop: '10px' } }, 'Do a Behavioral activation or Values in action exercise and pick your values. The ones you act on show up here.')),
    ba.length ? card('Behavioral activation', h('p', { class: 'muted', style: { marginTop: '6px' } },
      `${ba.length} ${ba.length === 1 ? 'day' : 'days'} logged.` + (avg('mastery') ? ` Accomplishment averages ${avg('mastery')} of 10` : '') + (avg('pleasure') ? `, enjoyment ${avg('pleasure')} of 10.` : '.')),
      ba.slice(0, 4).map((e) => h('div', { class: 'ba-row' },
        h('span', { class: 'small muted' }, fmt(e.createdAt, { month: 'short', day: 'numeric' })),
        h('span', {}, (e.values || []).join(', ') || '—')))) : null,
    rated.length > 1 ? card('Mood, anxiety and energy', lineChart(rated.map((e) => fmt(e.createdAt, { month: 'numeric', day: 'numeric' })), [
      { values: rated.map((e) => (e.moodScore >= 0 ? e.moodScore : null)), color: 'var(--sage)' },
      { values: rated.map((e) => (e.anxiety >= 0 ? e.anxiety : null)), color: '#C9826B' },
      { values: rated.map((e) => (e.energy >= 0 ? e.energy : null)), color: '#C9A65E' },
    ], 0, 10, ['10', '5', '0']), h('div', { class: 'row small', style: { marginTop: '8px', gap: '14px' } },
      legend('Mood', 'var(--sage)'), legend('Anxiety', '#C9826B'), legend('Energy', '#C9A65E'))) : null,
    feelings.length ? card('Feelings you named', bars(feelings)) : null,
    card('Exercises', bars(exercises)),
    h('p', { class: 'crisis on-photo' }, 'Self-help exercises, not a diagnosis or treatment. In crisis? In the US call or text 988; elsewhere, your local emergency number.'),
  ];
}
const legend = (t, c) => h('span', { class: 'row', style: { gap: '6px' } }, h('i', { style: { width: '10px', height: '10px', borderRadius: '50%', background: c, display: 'inline-block' } }), t);

function practice(log) {
  if (!log.length) return card('Practice', h('p', { class: 'muted', style: { marginTop: '10px' } }, 'Breathing, meditation, grounding and lessons you finish are counted here.'));
  const minutes = log.reduce((n, s) => n + (s.minutes || 0), 0);
  const kinds = count(log.map((s) => s.kind[0].toUpperCase() + s.kind.slice(1)));
  const favorites = count(log.map((s) => s.name)).slice(0, 6);
  return [
    card(`${minutes} mindful minutes`, h('p', { class: 'muted', style: { marginTop: '6px' } }, `${log.length} sessions in all.`), bars(kinds)),
    card('Most practiced', bars(favorites)),
  ];
}

/** Every entry, newest first, with search and a filter by kind. */
function journal(list) {
  const kinds = ['All', ...new Set(list.map((e) => (e.kind === 'Note' ? 'Write' : e.kind)))];
  const results = h('div', { class: 'journal-list' });
  const draw = () => {
    const q = query.trim().toLowerCase();
    const shown = list.filter((e) => (kindFilter === 'All' || (e.kind === 'Note' ? 'Write' : e.kind) === kindFilter)
      && (!q || `${e.title} ${e.heading} ${e.text} ${(e.topics || []).join(' ')} ${(e.values || []).join(' ')}`.toLowerCase().includes(q)));
    results.replaceChildren(
      h('p', { class: 'eyebrow', style: { color: 'inherit', margin: '4px 0 10px' } }, `${shown.length} ${shown.length === 1 ? 'entry' : 'entries'}`),
      ...(shown.length ? groupByMonth(shown) : [h('p', { class: 'muted' }, 'No entries match.')]));
  };
  const search = h('input', { type: 'search', class: 'search glass', placeholder: 'Search your entries', value: query, 'aria-label': 'Search entries' });
  search.addEventListener('input', () => { query = search.value; draw(); });
  const filters = h('div', { class: 'chips', style: { marginTop: '12px' } }, kinds.map((k) => h('button', {
    class: 'chip glass' + (k === kindFilter ? ' selected' : ''),
    onclick: (ev) => { kindFilter = k; filters.querySelectorAll('.chip').forEach((c) => c.classList.toggle('selected', c === ev.currentTarget)); draw(); },
  }, k)));
  draw();
  return h('div', { class: 'card glass journal' }, h('h2', { class: 'title-s', style: { fontWeight: 500, fontSize: '22px' } }, 'Your journal'), search, filters, results);
}

function groupByMonth(list) {
  const out = []; let key = '';
  for (const e of list) {
    const sameYear = new Date(e.createdAt).getFullYear() === new Date().getFullYear();
    const k = fmt(e.createdAt, sameYear ? { weekday: 'long', month: 'long', day: 'numeric' } : { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' });
    if (k !== key) { key = k; out.push(h('p', { class: 'day-label' }, k)); }
    out.push(entryRow(e));
  }
  return out;
}
