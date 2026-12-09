// Grow: hand-picked articles and podcasts about mental health.
import { h, icon, sheet, fmt, toast } from '../ui.js';
import { pref } from '../store.js';
import { articleTopics, podcastShows, offTopicPattern } from '../content/misc.js';

const blocked = new RegExp(offTopicPattern, 'i');
let articles = null;
const shows = new Map(); // id → { episodes, image } once loaded

async function loadArticles() {
  if (articles) return articles;
  try { articles = (await (await fetch('data/articles.json', { cache: 'no-cache' })).json()).articles; }
  catch { articles = []; }
  return articles;
}

export async function renderGrow() {
  const mode = pref.get('growMode', 'read');
  const seg = h('div', { class: 'segmented glass', style: { maxWidth: '320px' } },
    [['read', 'Read', 'book'], ['listen', 'Listen', 'headphones']].map(([id, label, ic]) => h('button', {
      class: id === mode ? 'on' : '', onclick: () => pref.set('growMode', id),
    }, icon(ic), label)));
  return h('div', {},
    h('div', { class: 'page-head' }, h('h1', {}, 'Grow')),
    seg,
    mode === 'read' ? await read() : listen());
}

async function read() {
  const list = await loadArticles();
  const topic = pref.get('growTopic', 'all');
  const shown = topic === 'all' ? list : list.filter((a) => a.topics.includes(topic));
  return h('div', {},
    h('div', { class: 'chips scroll', style: { marginTop: '16px' } },
      [{ id: 'all', name: 'All' }, ...articleTopics].map((t) => h('button', {
        class: 'chip glass' + (t.id === topic ? ' selected' : ''), onclick: () => pref.set('growTopic', t.id),
      }, t.name))),
    h('div', { style: { marginTop: '12px' } },
      shown.length ? shown.slice(0, 60).map((a) => h('a', { class: 'article glass', href: a.link, target: '_blank', rel: 'noopener' },
        h('div', { class: 'src' }, `${a.source} · ${fmt(a.date, { month: 'short', day: 'numeric' })}`),
        h('h3', {}, a.title),
        a.summary ? h('p', { class: 'clamp-3' }, a.summary) : null))
        : h('div', { class: 'card glass empty' }, h('p', { class: 'title-s' }, 'Nothing here yet'), h('p', {}, 'Articles are gathered when the site is published.'))),
  );
}

function listen() {
  return h('div', { style: { marginTop: '16px' } },
    h('p', { class: 'on-photo', style: { margin: '0 0 12px' } }, 'Shows about the mind, chosen for being kind and well-sourced.'),
    podcastShows.map((s) => h('button', { class: 'list-card glass', onclick: () => openShow(s) },
      h('div', { class: 'icon' }, icon('headphones')),
      h('div', { class: 'grow' }, h('h3', {}, s.name), h('div', { class: 'sub' }, s.by)),
      icon('chevRight', 'chev'))));
}

async function loadShow(s) {
  if (shows.has(s.id)) return shows.get(s.id);
  const xml = await (await fetch(s.feed)).text();
  const doc = new DOMParser().parseFromString(xml, 'text/xml');
  const image = doc.querySelector('channel > image > url')?.textContent || doc.querySelector('channel > *|image')?.getAttribute('href');
  const episodes = [...doc.querySelectorAll('item')].slice(0, 40).map((it) => ({
    title: it.querySelector('title')?.textContent?.trim() || '',
    date: it.querySelector('pubDate')?.textContent,
    audio: it.querySelector('enclosure')?.getAttribute('url'),
    summary: (it.querySelector('description')?.textContent || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 220),
  })).filter((e) => e.audio && !blocked.test(e.title + ' ' + e.summary)).slice(0, 20);
  const out = { episodes, image };
  shows.set(s.id, out);
  return out;
}

function openShow(s) {
  let data = null, error = false;
  const sh = sheet((api) => h('div', {},
    h('h2', {}, s.name),
    h('p', { class: 'muted', style: { marginTop: '4px' } }, s.by),
    error ? h('p', { style: { marginTop: '20px' } }, 'This show’s feed can’t be read from a web page. ',
      h('a', { href: s.feed, target: '_blank', rel: 'noopener' }, 'Open it in your podcast app'), '.')
      : !data ? h('p', { class: 'muted', style: { marginTop: '20px' } }, 'Loading episodes…')
      : h('div', { style: { marginTop: '16px' } }, data.episodes.map((e) => h('div', { class: 'card glass', style: { padding: '14px 16px', marginTop: '8px' } },
        h('div', { class: 'small muted' }, e.date ? fmt(e.date, { month: 'short', day: 'numeric', year: 'numeric' }) : ''),
        h('div', { style: { fontWeight: 600, marginTop: '2px' } }, e.title),
        e.summary ? h('p', { class: 'small clamp-2', style: { marginTop: '4px', opacity: .8 } }, e.summary) : null,
        h('audio', { controls: true, preload: 'none', src: e.audio, style: { width: '100%', marginTop: '10px' } })))),
  ));
  loadShow(s).then((d) => { data = d; sh.render(); }).catch(() => { error = true; sh.render(); });
}
