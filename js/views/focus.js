// Focus: breathe, relax with sound, rest, meditate, ground.
import { h, icon, sfIcon, screen } from '../ui.js';
import { pref, logSession } from '../store.js';
import { breathing, meditations, breathPatterns, practiceKinds } from '../content/practices.js';
import { groundingTechniques, groundingKinds } from '../content/grounding.js';
import { soundCategories, soundMixes, backdrops } from '../content/misc.js';
import { listedLayers, toggleLayer, isPlaying, setVolume, volumeOf, playMix, playLine, bell, stopAll } from '../audio.js';
import { writeAbout } from './write.js';

const MODES = [
  { id: 'breathe', label: 'Breathe', icon: 'wind' },
  { id: 'relax', label: 'Relax', icon: 'wave' },
  { id: 'rest', label: 'Rest', icon: 'zzz' },
  { id: 'meditate', label: 'Meditate', icon: 'sparkles' },
  { id: 'ground', label: 'Ground', icon: 'hand' },
];

export const practicePhoto = (id) => {
  const b = backdrops.find((x) => x.practiceID === id);
  return b ? `img/practice/${b.file}` : null;
};

export function renderFocus() {
  const mode = pref.get('focusMode', 'breathe');
  const seg = h('div', { class: 'segmented glass', role: 'tablist' }, MODES.map((m) => h('button', {
    class: m.id === mode ? 'on' : '', role: 'tab', 'aria-selected': m.id === mode ? 'true' : 'false',
    onclick: () => pref.set('focusMode', m.id),
  }, icon(m.icon), m.label)));

  let body;
  if (mode === 'breathe') body = [section('Patterns'), breathing.map(breathCard)];
  else if (mode === 'relax') body = relax();
  else if (mode === 'rest') body = rest();
  else if (mode === 'meditate') body = [section('Guided'), meditations.map(meditationCard)];
  else body = ground();

  return h('div', {},
    h('div', { class: 'page-head' }, h('h1', {}, 'Focus')),
    seg, body);
}

const section = (t, sub) => [h('p', { class: 'eyebrow section-head on-photo', style: { color: 'var(--card-ink)' } }, t), sub ? h('p', { class: 'on-photo' }, sub) : null];

// ---------- Breathe ----------

function breathTrace(pattern) {
  // One cycle drawn as a line: up on the in-breath, flat on a hold, down on the out-breath.
  const phases = pattern.phases.slice(0, 8);
  const total = phases.reduce((n, p) => n + p.seconds, 0) || 1;
  let x = 6, y = 82, d = `M${x},${y}`, last = 0;
  for (const p of phases) {
    const w = (p.seconds / total) * 84;
    const ny = 82 - p.target * 66;
    d += ` C${x + w * 0.45},${y} ${x + w * 0.55},${ny} ${x + w},${ny}`;
    x += w; y = ny; last = p.target;
  }
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 96 96');
  s.innerHTML = `<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".6"/><circle cx="${x}" cy="${y}" r="4" fill="currentColor"/>`;
  return s;
}

function breathCard(p) {
  const pattern = breathPatterns[p.breath];
  return h('button', { class: 'practice-card glass', onclick: () => openBreathing(p) },
    h('div', { class: 'art' }, breathTrace(pattern)),
    h('div', { class: 'grow' },
      p.useFor ? h('span', { class: 'tag' }, p.useFor) : null,
      h('h3', {}, p.title),
      h('p', { class: 'desc' }, p.summary),
      h('div', { class: 'meta' }, icon('wind'), pattern.name, ' · ', `${p.minutes} min`)),
  );
}

export function openBreathing(p) {
  const pattern = breathPatterns[p.breath];
  let minutes = p.minutes;
  let running = false, raf = 0, startAt = 0, pausedAt = 0, offset = 0;
  const photo = practicePhoto(p.id);

  const s = screen((api) => {
    const orb = h('div', { class: 'breath-orb' });
    const word = h('div', { class: 'breath-word' }, 'Ready when you are');
    const count = h('div', { class: 'breath-count' }, '');
    const bar = h('i');
    const playBtn = h('button', { class: 'big glass', 'aria-label': 'Start', onclick: () => toggle() }, icon('play'));
    const cycle = pattern.phases.reduce((n, ph) => n + ph.seconds, 0);
    const total = minutes * 60;

    function frame() {
      const t = (performance.now() - startAt) / 1000 + offset;
      if (t >= total) { done(); return; }
      bar.style.width = `${(t / total) * 100}%`;
      let c = t % cycle, prev = pattern.phases[pattern.phases.length - 1].target;
      for (const ph of pattern.phases) {
        if (c < ph.seconds) {
          const k = ph.seconds ? c / ph.seconds : 1;
          const ease = 0.5 - Math.cos(Math.PI * k) / 2;
          const v = prev + (ph.target - prev) * ease;
          orb.style.transform = `scale(${0.55 + v * 0.45})`;
          if (word.textContent !== ph.label) word.textContent = ph.label;
          count.textContent = Math.ceil(ph.seconds - c);
          break;
        }
        c -= ph.seconds; prev = ph.target;
      }
      raf = requestAnimationFrame(frame);
    }
    function toggle() {
      if (running) { running = false; cancelAnimationFrame(raf); offset += (performance.now() - startAt) / 1000; clear(); playBtn.append(icon('play')); return; }
      if (!offset) bell();
      running = true; startAt = performance.now(); clear(); playBtn.append(icon('pause')); frame();
    }
    const clear = () => { playBtn.textContent = ''; };
    async function done() {
      cancelAnimationFrame(raf); running = false; bell();
      await logSession('breathing', p.title, minutes);
      word.textContent = 'Well done.'; count.textContent = ''; orb.style.transform = 'scale(.7)';
      offset = 0; clear(); playBtn.append(icon('play'));
    }
    api.onClose = () => { cancelAnimationFrame(raf); if (offset + (running ? (performance.now() - startAt) / 1000 : 0) > 30) logSession('breathing', p.title, Math.round((offset + (running ? (performance.now() - startAt) / 1000 : 0)) / 60) || 1); };

    return h('div', {},
      h('div', { class: 'topbar' },
        h('button', { class: 'circle-btn glass', 'aria-label': 'Close', onclick: () => api.close() }, icon('close')),
        h('div', { class: 'label on-photo' }, p.title), h('span', { style: { width: '44px' } })),
      h('div', { class: 'breath-stage' }, orb, word, count),
      h('div', { class: 'session-bar' }, bar),
      h('div', { class: 'controls' },
        h('button', { class: 'chip glass', onclick: () => { if (minutes > 1) { minutes--; offset = 0; api.render(); } }, 'aria-label': 'Shorter' }, '−'),
        playBtn,
        h('button', { class: 'chip glass', onclick: () => { minutes++; offset = 0; api.render(); }, 'aria-label': 'Longer' }, '+')),
      h('p', { class: 'small on-photo', style: { textAlign: 'center', marginTop: '12px', fontWeight: 600 } }, `${minutes} min · ${pattern.name}`),
      pattern.caution ? h('p', { class: 'crisis', style: { textAlign: 'center' } }, pattern.caution) : null,
    );
  }, { photo });
}

// ---------- Relax: sounds ----------

function relax() {
  const layers = listedLayers();
  return [
    section('Your mix', 'Tap to layer sounds. They keep playing while you write.'),
    soundCategories.map((cat) => {
      const ls = layers.filter((l) => l.category === cat);
      if (!ls.length) return null;
      return h('div', { style: { marginTop: '16px' } },
        h('p', { class: 'small on-photo cat-head', style: { fontWeight: 700, margin: '0 0 8px 4px' } }, cat),
        h('div', { class: 'sound-grid' }, ls.map(soundTile)));
    }),
  ];
}

function soundTile(l) {
  const on = isPlaying(l.id);
  const vol = h('input', { type: 'range', min: 0, max: 1, step: 0.01, value: volumeOf(l.id), 'aria-label': `${l.title} volume`, hidden: !on });
  vol.addEventListener('input', () => setVolume(l.id, Number(vol.value)));
  vol.addEventListener('click', (e) => e.stopPropagation());
  const tile = h('div', { class: 'sound-tile glass' + (on ? ' on' : ''), role: 'button', tabindex: 0, 'aria-pressed': on ? 'true' : 'false',
    onclick: () => { toggleLayer(l.id); } },
    h('div', { class: 'row between' }, sfIcon(l.symbol, 'wave'), on ? icon('pause') : icon('play')),
    h('div', { class: 'name' }, l.title), vol);
  tile.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleLayer(l.id); } });
  return tile;
}

// ---------- Rest ----------

function rest() {
  const sleepy = meditations.filter((m) => /sleep|evening|drift|muscle|body/i.test(m.id));
  const wind = breathing.filter((b) => b.breath === 'fourSevenEight' || b.breath === 'extendedExhale');
  return [
    section('Sleep sounds', 'One long, steady sound. It plays until you stop it.'),
    soundMixes.map((m) => h('button', { class: 'list-card glass', onclick: () => playMix(m) },
      h('div', { class: 'icon' }, icon('moon')),
      h('div', { class: 'grow' }, h('h3', {}, m.name), h('div', { class: 'sub' }, m.detail)),
      icon('play', 'chev'))),
    section('Wind down'), wind.map(breathCard), sleepy.map(meditationCard),
  ];
}

// ---------- Meditate ----------

function meditationCard(m) {
  const photo = practicePhoto(m.id);
  return h('button', { class: 'practice-card glass', onclick: () => openMeditation(m) },
    photo ? h('div', { class: 'thumb', style: { backgroundImage: `url(${photo})` } }) : null,
    h('div', { class: 'grow' },
      h('h3', {}, m.title),
      h('p', { class: 'desc clamp-3' }, m.summary),
      h('div', { class: 'meta' }, icon('headphones'), `${m.minutes} min`, m.recording ? ' · Recorded' : ' · Guided')),
  );
}

export function openMeditation(m) {
  const photo = practicePhoto(m.id);
  let running = false, idx = -1, line = null, waitTimer = null, audio = null, startedAt = 0, elapsedBefore = 0, tick = null;
  const total = m.minutes * 60;
  // Pauses stretch to fill the session: each cue's hold is its share of the quiet.
  const speakEstimate = m.script.reduce((n, c) => n + c.text.split(' ').length / 2.3 + 0.5, 0);
  const holdSum = m.script.reduce((n, c) => n + (c.hold ?? 1), 0) || 1;
  const quiet = Math.max(m.script.length * 1.5, total - speakEstimate - 9);

  const s = screen((api) => {
    const cue = h('div', { class: 'session-cue' }, m.summary);
    const bar = h('i');
    const btn = h('button', { class: 'big glass', 'aria-label': 'Begin', onclick: () => toggle() }, icon('play'));
    const elapsed = () => elapsedBefore + (running ? (Date.now() - startedAt) / 1000 : 0);
    const progress = () => { bar.style.width = `${Math.min(100, (elapsed() / (audio?.duration || total)) * 100)}%`; };

    function nextCue() {
      if (!running) return;
      idx++;
      if (idx >= m.script.length) { setTimeout(finish, 6000); cue.textContent = 'Rest here as long as you like.'; return; }
      const c = m.script[idx];
      cue.textContent = c.text;
      line = playLine(c.text, { onend: () => { waitTimer = setTimeout(nextCue, Math.max(1500, (quiet * (c.hold ?? 1)) / holdSum * 1000)); } });
    }
    function toggle() {
      if (running) {
        running = false; elapsedBefore = elapsed();
        line?.stop(); clearTimeout(waitTimer); audio?.pause(); clearInterval(tick);
        btn.textContent = ''; btn.append(icon('play'));
        if (!m.recording) idx--; // say the interrupted line again
        return;
      }
      running = true; startedAt = Date.now();
      btn.textContent = ''; btn.append(icon('pause'));
      tick = setInterval(progress, 500);
      if (m.recording) {
        if (!audio) {
          audio = new Audio(`sounds/recordings/${m.recording}.${m.recording === 'bodyscan' || m.recording === 'midday_reset' ? 'mp3' : 'm4a'}`);
          audio.addEventListener('ended', finish);
          cue.textContent = 'Listen, and let the voice guide you.';
          bell();
        }
        audio.play().catch(() => {});
      } else {
        if (idx < 0) { bell(); setTimeout(nextCue, 1200); } else nextCue();
      }
    }
    async function finish() {
      if (!running && idx < 0 && !audio) return;
      running = false; clearInterval(tick); bell();
      bar.style.width = '100%';
      await logSession('meditation', m.title, m.minutes);
      cue.textContent = '';
      cue.append(h('div', {},
        h('p', {}, 'Well done.'),
        h('button', { class: 'pill-btn glass', style: { marginTop: '18px', fontSize: '17px' }, onclick: () => { api.close(); writeAbout({ prompt: 'What do you notice in yourself now, compared with before you sat down?' }); } }, icon('pencil'), 'Write about it')));
      btn.textContent = ''; btn.append(icon('play'));
      idx = -1; elapsedBefore = 0;
    }
    api.onClose = () => { running = false; line?.stop(); clearTimeout(waitTimer); clearInterval(tick); audio?.pause(); };

    return h('div', {},
      h('div', { class: 'topbar' },
        h('button', { class: 'circle-btn glass', 'aria-label': 'Close', onclick: () => api.close() }, icon('close')),
        h('div', { class: 'label on-photo' }, m.title), h('span', { style: { width: '44px' } })),
      h('div', { style: { minHeight: '56dvh', display: 'grid', placeItems: 'center' } }, h('div', { class: 'card glass', style: { width: '100%' } }, cue)),
      h('div', { class: 'session-bar' }, bar),
      h('div', { class: 'controls' }, btn),
      h('p', { class: 'small on-photo', style: { textAlign: 'center', marginTop: '12px', fontWeight: 600 } }, `${m.minutes} min · Headphones help`),
    );
  }, { photo });
}

// ---------- Ground ----------

function ground() {
  return groundingKinds.map((k) => {
    const ts = groundingTechniques.filter((t) => t.kind === k.id);
    if (!ts.length) return null;
    return [section(k.everyday, k.blurb), ts.map((t) => h('button', { class: 'list-card glass', onclick: () => openGrounding(t) },
      h('div', { class: 'icon' }, sfIcon(t.symbol, 'hand')),
      h('div', { class: 'grow' }, h('h3', {}, t.title), h('p', { class: 'desc' }, t.summary), h('div', { class: 'meta' }, `${t.minutes} min · ${t.when}`)),
      icon('chevRight', 'chev')))];
  });
}

function openGrounding(t) {
  const steps = t.steps.length ? t.steps : [t.summary];
  let i = 0;
  screen((api) => h('div', {},
    h('div', { class: 'topbar' },
      h('button', { class: 'circle-btn glass', 'aria-label': 'Close', onclick: () => api.close() }, icon('close')),
      h('div', { class: 'label on-photo' }, t.title),
      h('span', { class: 'small on-photo', style: { width: '44px', textAlign: 'right', fontWeight: 600 } }, `${i + 1} of ${steps.length}`)),
    h('div', { class: 'progress on-photo' }, steps.map((_, j) => h('i', { class: j <= i ? 'on' : '' }))),
    h('div', { style: { minHeight: '52dvh', display: 'grid', placeItems: 'center' } },
      h('div', { class: 'card glass', style: { width: '100%', padding: '28px 24px' } },
        h('p', { class: 'eyebrow', style: { color: 'inherit' } }, i === 0 ? t.when : 'Next'),
        h('p', { class: 'serif', style: { fontSize: '24px', lineHeight: 1.35, marginTop: '10px' } }, steps[i]))),
    h('div', { class: 'lesson-nav' },
      i > 0 ? h('button', { class: 'pill-btn glass', onclick: () => { i--; api.render(); } }, icon('chevLeft'), 'Back') : null,
      i < steps.length - 1
        ? h('button', { class: 'pill-btn prominent', onclick: () => { i++; api.render(); } }, 'Next', icon('arrowRight'))
        : h('button', { class: 'pill-btn prominent', onclick: async () => { await logSession('grounding', t.title, t.minutes); api.close(); writeAbout({ prompt: t.prompt }); } }, icon('pencil'), 'Write about it')),
  ), { photo: document.querySelector('#backdrop .photo').style.backgroundImage.slice(5, -2) });
}
