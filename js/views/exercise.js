// A guided clinical exercise, one question at a time. Saved as a Clinical entry.
import { h, icon, screen, toast } from '../ui.js';
import { newEntry, saveEntry } from '../store.js';
import { feelingFamilies, ratingScales, intensityScale, careNote, flowStrings, valuesList } from '../content/clinical.js';

export function openExercise({ exercise, framework = null, date = null, fields = {} }) {
  const steps = exercise.steps;
  const answers = steps.map(() => '');
  const st = { i: 0, emotions: new Set(), intensity: -1, ratings: { Mood: -1, Anxiety: -1, Energy: -1 }, sleep: -1, scales: {}, choices: {}, values: new Set() };

  const hasAnything = () => answers.some((a) => a.trim()) || st.emotions.size || st.values.size || Object.values(st.ratings).some((v) => v >= 0);

  const finish = async (api) => {
    const blocks = steps.map((s, i) => {
      let a = answers[i].trim();
      if (s.type === 'feelings' && st.emotions.size) a = [...st.emotions].join(', ') + (st.intensity >= 0 ? ` (${st.intensity} of 10)` : '');
      if (s.type === 'scale' && st.scales[i] != null) a = `${st.scales[i]} of 10`;
      if (s.type === 'choices' && st.choices[i]) a = st.choices[i] + (a ? `. ${a}` : '');
      if (s.type === 'values' && st.values.size) a = [...st.values].join(', ') + (a ? `. ${a}` : '');
      if (s.type === 'ratings') a = Object.entries(st.ratings).filter(([, v]) => v >= 0).map(([k, v]) => `${k} ${v}/10`).join(', ');
      return a ? `${s.question}\n${a}` : '';
    }).filter(Boolean);
    const keyed = {};
    steps.forEach((s, i) => {
      if (s.key === 'values') keyed.values = [...st.values];
      else if (s.key && s.type === 'scale' && st.scales[i] != null) keyed[s.key] = st.scales[i];
    });
    const d = date ? new Date(date) : new Date();
    if (date) { const n = new Date(); d.setHours(n.getHours(), n.getMinutes()); }
    await saveEntry(newEntry({
      kind: 'Clinical', createdAt: d.getTime(), title: exercise.name, heading: exercise.name, framework,
      text: blocks.join('\n\n'), emotions: [...st.emotions], intensity: st.intensity,
      moodScore: st.ratings.Mood, anxiety: st.ratings.Anxiety, energy: st.ratings.Energy, sleepHours: st.sleep,
      ...keyed, ...fields,
    }));
    api.close();
    toast('Saved to your journal');
  };

  const leave = (api) => {
    if (!hasAnything()) return api.close();
    if (confirm(`${flowStrings.leaveTitle}\n\nOK to save what you have, Cancel to keep going.`)) finish(api);
  };

  const s = screen((api) => {
    const step = steps[st.i];
    const last = st.i === steps.length - 1;
    return h('div', {},
      h('div', { class: 'topbar' },
        h('button', { class: 'circle-btn glass', 'aria-label': flowStrings.close, onclick: () => leave(api) }, icon('close')),
        h('div', { class: 'label' }, exercise.name),
        h('span', { class: 'small faint', style: { width: '44px', textAlign: 'right' } }, `${st.i + 1} of ${steps.length}`)),
      h('div', { class: 'progress' }, steps.map((_, i) => h('i', { class: i <= st.i ? 'on' : '' }))),
      st.i === 0 && exercise.summary ? h('p', { class: 'muted', style: { marginTop: '18px', fontSize: '15px' } }, exercise.summary) : null,
      h('div', { class: 'step-card card glass' }, stepBody(step, st.i, api)),
      h('div', { class: 'lesson-nav' },
        st.i > 0 ? h('button', { class: 'pill-btn glass', onclick: () => { st.i--; api.render(); } }, icon('chevLeft'), flowStrings.back) : null,
        h('button', { class: 'pill-btn prominent', onclick: () => { if (last) finish(api); else { st.i++; api.render(); } } },
          last ? flowStrings.finish : flowStrings.next, last ? icon('check') : icon('arrowRight'))),
      h('p', { class: 'crisis' }, careNote),
    );
  }, { photo: document.querySelector('#backdrop .photo').style.backgroundImage.slice(5, -2) });
  s.guard = () => { leave(s); return false; };

  function stepBody(step, i, api) {
    const q = h('p', { class: 'q' }, step.question);
    const hint = step.hint ? h('p', { class: 'help' }, step.hint) : null;
    const note = (placeholder = 'Write here…') => {
      const t = h('textarea', { placeholder, 'aria-label': step.question });
      t.value = answers[i];
      t.addEventListener('input', () => { answers[i] = t.value; });
      setTimeout(() => t.focus(), 30);
      return t;
    };
    if (step.type === 'text') return [q, hint, note()];
    if (step.type === 'feelings') {
      return [q, hint,
        feelingFamilies.map((f) => h('div', { style: { marginTop: '14px' } },
          h('p', { class: 'eyebrow', style: { color: 'inherit', marginBottom: '8px' } }, f.raw),
          h('div', { class: 'chips' }, f.words.map((w) => h('button', {
            class: 'chip glass' + (st.emotions.has(w) ? ' selected' : ''),
            onclick: () => { st.emotions.has(w) ? st.emotions.delete(w) : st.emotions.add(w); api.render(); },
          }, w))))),
        st.emotions.size ? scale(intensityScale.label, intensityScale.low, intensityScale.high, st.intensity, (v) => { st.intensity = v; }) : null,
      ];
    }
    if (step.type === 'ratings') {
      return [q, hint,
        ratingScales.map((r) => scale(r.label, r.low, r.high, st.ratings[r.label], (v) => { st.ratings[r.label] = v; })),
        h('div', { style: { marginTop: '18px' } },
          h('div', { class: 'row between' }, h('strong', {}, flowStrings.sleepLabel), h('span', { class: 'small muted', 'data-sleep': '' }, st.sleep >= 0 ? `${st.sleep} hours` : flowStrings.sleepNotLogged)),
          (() => {
            const r = h('input', { type: 'range', class: 'slider', min: 0, max: 14, step: 0.5, value: st.sleep >= 0 ? st.sleep : 7, 'aria-label': flowStrings.sleepHoursStepper });
            r.addEventListener('input', () => { st.sleep = Number(r.value); r.parentElement.querySelector('[data-sleep]').textContent = `${st.sleep} hours`; });
            return r;
          })()),
      ];
    }
    if (step.type === 'scale') return [q, hint, scale('', step.low, step.high, st.scales[i] ?? -1, (v) => { st.scales[i] = v; }), note('Anything to add? (optional)')];
    if (step.type === 'values') {
      return [q, hint,
        h('div', { class: 'chips', style: { marginTop: '16px' } }, valuesList.map((v) => h('button', {
          class: 'chip glass' + (st.values.has(v) ? ' selected' : ''),
          onclick: () => { st.values.has(v) ? st.values.delete(v) : st.values.add(v); api.render(); },
        }, v))),
        note('Another value, or why these matter (optional)')];
    }
    if (step.type === 'choices') {
      return [q, hint,
        h('div', { class: 'chips', style: { marginTop: '16px' } }, step.options.map((o) => h('button', {
          class: 'chip glass' + (st.choices[i] === o ? ' selected' : ''), onclick: () => { st.choices[i] = o; api.render(); },
        }, o))),
        note('Why? (optional)')];
    }
    return [q, hint, note()];
  }
}

/** A 0–10 scale with its two ends named. */
function scale(label, low, high, value, set) {
  const out = h('span', { class: 'small muted' }, value >= 0 ? `${value} of 10` : flowStrings.scaleEmpty);
  const r = h('input', { type: 'range', class: 'slider', min: 0, max: 10, step: 1, value: value >= 0 ? value : 5, 'aria-label': label || 'Rating' });
  r.addEventListener('input', () => { set(Number(r.value)); out.textContent = `${r.value} of 10`; });
  r.addEventListener('pointerdown', () => { if (value < 0) { set(Number(r.value)); out.textContent = `${r.value} of 10`; } });
  return h('div', { style: { marginTop: '18px' } },
    h('div', { class: 'row between' }, h('strong', {}, label), out),
    r,
    h('div', { class: 'scale-row' }, h('span', {}, low), h('span', {}, high)));
}
