// You, the background, and your data.
import { h, icon, sheet, toast } from '../ui.js';
import { pref, exportAll, importAll, entries, plainText } from '../store.js';
import { BACKGROUNDS, backgroundURL } from '../app.js';

export function openSettings() {
  sheet((api) => {
    const name = h('input', { type: 'text', value: pref.get('name', ''), placeholder: 'Your first name', 'aria-label': 'Your name', style: { border: 0, outline: 'none', background: 'none', textAlign: 'right', fontSize: '16px', width: '60%' } });
    name.addEventListener('change', () => pref.set('name', name.value.trim()));
    const choice = pref.get('background', 'daily');

    const own = h('input', { type: 'file', accept: 'image/*', hidden: true });
    own.addEventListener('change', async () => {
      const f = own.files[0]; if (!f) return;
      const url = await shrink(f);
      try { pref.set('backgroundPhoto', url); pref.set('background', 'photo'); api.render(); }
      catch { toast('That photo is too large to keep'); }
    });

    const tile = (id, label, url) => h('button', {
      class: choice === id ? 'on' : '', style: { backgroundImage: `url("${url}")` }, 'aria-pressed': choice === id ? 'true' : 'false',
      onclick: () => { pref.set('background', id); api.render(); },
    }, h('span', {}, label));

    const memory = h('input', { type: 'checkbox', class: 'toggle', checked: pref.get('memory', true), 'aria-label': 'On this day' });
    memory.addEventListener('change', () => pref.set('memory', memory.checked));

    return h('div', {},
      h('h2', {}, 'Settings'),
      h('p', { class: 'eyebrow' }, 'You'),
      h('div', { class: 'card glass', style: { padding: '4px 18px' } },
        h('label', { class: 'setting-row' }, h('span', {}, 'Name'), name),
        h('label', { class: 'setting-row' }, h('span', {}, 'On this day', h('div', { class: 'small muted' }, 'Show an entry from a month or a year ago.')), memory)),

      h('p', { class: 'eyebrow' }, 'Background'),
      h('div', { class: 'bg-grid' },
        tile('daily', 'Changes daily', backgroundURL('daily')),
        BACKGROUNDS.map((b) => tile(b.id, b.name, `img/bg/${b.id}.jpg`)),
        pref.get('backgroundPhoto', null) ? tile('photo', 'Your photo', pref.get('backgroundPhoto')) : null,
        h('button', { style: { border: '1px dashed var(--faint)', display: 'grid', placeItems: 'center' }, onclick: () => own.click() },
          h('div', { style: { textAlign: 'center', fontSize: '13px', fontWeight: 600 } }, icon('photo'), h('div', {}, 'Your own photo'))), own),

      h('p', { class: 'eyebrow' }, 'Your journal'),
      h('div', { class: 'card glass', style: { padding: '4px 18px' } },
        row('Export everything', 'A file you can keep, or bring back here later.', 'download', async () => {
          download(`journyl-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(await exportAll()), 'application/json');
        }),
        row('Export as text', 'Every entry as plain text.', 'book', async () => {
          download(`journyl-${new Date().toISOString().slice(0, 10)}.txt`, plainText(await entries()), 'text/plain');
        }),
        row('Import', 'From a Journyl export file.', 'upload', () => {
          const i = h('input', { type: 'file', accept: 'application/json,.json' });
          i.addEventListener('change', async () => {
            try { const n = await importAll(JSON.parse(await i.files[0].text())); toast(`${n} entries imported`); api.close(); }
            catch (e) { toast(e.message || 'Could not read that file'); }
          });
          i.click();
        })),
      h('p', { class: 'small muted', style: { marginTop: '16px', lineHeight: 1.5 } },
        'Your journal stays in this browser on this device. Journyl has no account, no ads and no tracking. Clearing your browser’s site data erases it, so export now and then. ',
        h('a', { href: 'https://mrentrekin.github.io/journyl/privacy-policy.html', target: '_blank', rel: 'noopener' }, 'Privacy policy')),
      h('p', { class: 'small muted', style: { marginTop: '10px', lineHeight: 1.5 } },
        'Journyl shares education, not treatment. In crisis? In the US call or text 988; elsewhere, your local emergency number.'),
      h('div', { class: 'footer' }, h('button', { class: 'pill-btn prominent', onclick: () => api.close() }, 'Done')),
    );
  });
}

function row(title, sub, ic, action) {
  return h('button', { class: 'setting-row', style: { width: '100%', textAlign: 'left' }, onclick: action },
    h('span', {}, h('div', { style: { fontWeight: 500 } }, title), h('div', { class: 'small muted' }, sub)), icon(ic));
}

function download(name, text, type) {
  const a = h('a', { href: URL.createObjectURL(new Blob([text], { type })), download: name });
  document.body.append(a); a.click(); a.remove();
}

function shrink(file) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 1400 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      resolve(c.toDataURL('image/jpeg', 0.78));
    };
    img.src = URL.createObjectURL(file);
  });
}
