// The welcome, then your name. Shown once.
import { h, icon, screen } from '../ui.js';
import { pref } from '../store.js';

const FEATURES = [
  ['pencilLine', 'Journaling, morning and evening'],
  ['medkit', 'Clinical journaling, guided by CBT and DBT'],
  ['wind', 'Breathing to settle the body'],
  ['sparkles', 'Guided meditation'],
  ['leaf', 'Skills, grounding and gentle insights'],
];

export function showWelcome() {
  let step = pref.get('welcomed', false) ? 1 : 0;
  const s = screen((api) => {
    if (step === 0) {
      return h('div', { class: 'welcome' },
        h('img', { class: 'mark', src: 'img/JournylMark.png', alt: '' }),
        h('h1', {}, 'Welcome to Journyl'),
        h('p', { class: 'sub' }, 'A simple yet elegant journaling app with a clinical focus.'),
        h('ul', { class: 'features glass card' }, FEATURES.map(([i, t]) => h('li', {}, icon(i), t))),
        h('p', { class: 'note' }, 'Not a substitute for professional care.'),
        h('button', { class: 'pill-btn glass', onclick: () => { pref.set('welcomed', true); step = 1; api.render(); } }, 'Begin'),
      );
    }
    const input = h('input', { type: 'text', placeholder: 'Your first name', autocomplete: 'given-name', value: pref.get('name', ''), 'aria-label': 'Your name' });
    const done = () => {
      pref.set('name', input.value.trim());
      pref.set('named', true);
      api.close();
    };
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') done(); });
    setTimeout(() => input.focus(), 50);
    return h('div', { class: 'welcome' },
      h('img', { class: 'mark', src: 'img/JournylMark.png', alt: '' }),
      h('h1', {}, 'What should we call you?'),
      h('p', { class: 'sub' }, 'Just for your greeting. Everything you write stays in this browser, on this device.'),
      input,
      h('p', { class: 'note' }, 'No account, no ads, no tracking.'),
      h('button', { class: 'pill-btn glass', onclick: done }, 'Continue'),
      h('button', { class: 'text-btn', style: { marginTop: '6px' }, onclick: () => { input.value = ''; done(); } }, 'Skip'),
    );
  }, { photo: 'img/bg/personal-brush-peak.jpg', cls: 'fixed-screen' });
  s.guard = () => false; // The welcome can't be dismissed with Escape.
}
