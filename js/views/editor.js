// The page: a title, the writing, photos, voice notes and a writing timer. Saves as you go.
import { h, icon, sfIcon, screen, fmt, fmtTime, words, toast } from '../ui.js';
import { saveEntry, deleteEntry, entries } from '../store.js';
import { moods } from '../content/entries.js';
import { kindById, checkInAfter, entryPicture } from './write.js';

export function openEditor(entry, { isNew = false, isQuote = false, checkInAfter: askAfter = false } = {}) {
  const kind = kindById(entry.kind);
  let saved = !isNew;
  let saveTimer = null;
  let timer = null; let timerStart = 0; let timerTick = null;
  let recorder = null; let chunks = [];

  const save = async () => {
    clearTimeout(saveTimer);
    const empty = !entry.text.trim() && !entry.title.trim() && !entry.photos.length && !entry.voiceNotes.length;
    if (empty && !saved) return;
    await saveEntry(entry);
    saved = true;
    status.textContent = 'Saved';
  };
  const soon = () => { status.textContent = 'Editing…'; clearTimeout(saveTimer); saveTimer = setTimeout(save, 700); };

  const status = h('span', { class: 'small faint', 'aria-live': 'polite' }, saved ? 'Saved' : '');
  const count = h('div', { class: 'word-count' });
  const updateCount = () => { count.textContent = `${words(entry.text).toLocaleString()} words`; };

  const close = async (api) => {
    stopTimer(); stopRecording();
    await save();
    api.close();
    if (askAfter && saved && isNew) checkInAfter(entry);
  };

  const s = screen((api) => {
    const title = h('input', { class: 'title', type: 'text', placeholder: entry.heading || entry.prompt ? 'Title' : kind.editorTitle, value: entry.title, 'aria-label': 'Title' });
    const body = h('textarea', { placeholder: entry.heading ? kind.prompt : (entry.prompt ? 'Write about it…' : kind.prompt), 'aria-label': 'Entry' });
    body.value = entry.text;
    title.addEventListener('input', () => { entry.title = title.value; soon(); });
    body.addEventListener('input', () => { entry.text = body.value; updateCount(); soon(); grow(); });
    const grow = () => { body.style.height = 'auto'; body.style.height = Math.max(body.scrollHeight, window.innerHeight * 0.5) + 'px'; };
    requestAnimationFrame(() => { grow(); (entry.text ? body : (entry.title || entry.heading ? body : title)).focus(); });
    updateCount();

    const mood = moods.find((m) => m.value === entry.mood);
    const photosRow = h('div', { class: 'photos' }, entry.photos.map((p, i) => h('figure', {},
      h('img', { src: p, alt: 'Photo ' + (i + 1) }),
      h('button', { 'aria-label': 'Remove photo', onclick: () => { entry.photos.splice(i, 1); soon(); api.render(); } }, icon('close')))));
    const voice = h('div', { class: 'voice-notes' }, entry.voiceNotes.map((v) => h('audio', { controls: true, src: v instanceof Blob ? URL.createObjectURL(v) : v })));

    const fileInput = h('input', { type: 'file', accept: 'image/*', multiple: true, hidden: true });
    fileInput.addEventListener('change', async () => {
      for (const f of fileInput.files) entry.photos.push(await shrink(f));
      soon(); api.render();
    });

    const micBtn = h('button', { 'aria-label': recorder ? 'Stop recording' : 'Record a voice note', class: recorder ? 'on' : '', onclick: () => toggleRecording(api) }, icon(recorder ? 'stop' : 'mic'));
    const timerBtn = h('button', { 'aria-label': timer ? 'Stop the writing timer' : 'Start a writing timer', class: timer ? 'on' : '', onclick: () => { timer ? stopTimer() : startTimer(); api.render(); } },
      timer ? h('span', { class: 'small timer-badge' }, elapsed()) : icon('timer'));

    return h('div', { class: 'editor' },
      h('div', { class: 'topbar' },
        h('button', { class: 'circle-btn glass', 'aria-label': 'Done', onclick: () => close(api) }, icon('check')),
        h('div', { class: 'label' }, h('div', {}, fmt(entry.createdAt, { weekday: 'long', month: 'long', day: 'numeric' })), h('div', { class: 'small faint', style: { fontFamily: 'var(--sans)', fontWeight: 500 } }, fmtTime(entry.createdAt), ' · ', status)),
        h('button', { class: 'circle-btn glass', 'aria-label': 'Delete entry', onclick: async () => {
          if (!confirm('Delete this entry? This can’t be undone.')) return;
          stopTimer(); stopRecording(); clearTimeout(saveTimer);
          if (saved) await deleteEntry(entry.id);
          api.close(); toast('Entry deleted');
        } }, icon('trash')),
      ),
      h('div', { class: 'meta-row' },
        h('span', { class: 'chip glass' }, sfIcon(kind.symbol), kind.name),
        mood ? h('span', { class: 'chip glass' }, sfIcon(mood.symbol), mood.label) : null,
        entry.place ? h('span', { class: 'chip glass' }, icon('pin'), entry.place) : null,
        entry.topics.map((t) => h('span', { class: 'chip glass' }, t)),
      ),
      entry.prompt ? h('p', { class: 'prompt' + (isQuote || entry.prompt.startsWith('“') ? ' quote' : '') }, entry.prompt) : null,
      entry.heading && entry.title !== entry.heading ? h('p', { class: 'prompt' }, entry.heading) : null,
      title, body, photosRow, voice, count,
      h('div', { class: 'tools glass frost' },
        h('button', { 'aria-label': 'Add photos', onclick: () => fileInput.click() }, icon('photo')),
        micBtn, timerBtn,
        h('button', { 'aria-label': 'How you feel, where, values', onclick: async () => { await save(); checkInAfter(entry); } }, icon('sunHorizon')),
        fileInput),
    );
  });
  s.guard = () => { close(s); return false; };

  // ----- Timer: minutes spent writing, added to the entry -----
  function elapsed() { const sec = Math.floor((Date.now() - timerStart) / 1000); return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; }
  function startTimer() {
    timerStart = Date.now(); timer = true;
    timerTick = setInterval(() => { const b = s.el.querySelector('.timer-badge'); if (b) b.textContent = elapsed(); }, 1000);
  }
  function stopTimer() {
    if (!timer) return;
    clearInterval(timerTick); timer = null;
    entry.sessionMinutes = (entry.sessionMinutes || 0) + Math.max(1, Math.round((Date.now() - timerStart) / 60000));
    soon();
  }

  // ----- Voice notes, kept in this browser -----
  async function toggleRecording(api) {
    if (recorder) { stopRecording(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunks = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        entry.voiceNotes.push(new Blob(chunks, { type: recorder?.mimeType || 'audio/webm' }));
        recorder = null; soon(); api.render();
      };
      recorder.start();
      api.render();
    } catch {
      toast('Microphone not available');
    }
  }
  function stopRecording() { if (recorder && recorder.state !== 'inactive') recorder.stop(); }
}

/** Photos are kept small: 1600 px on the long side, as JPEG. */
function shrink(file) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 1600 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      resolve(c.toDataURL('image/jpeg', 0.82));
    };
    img.src = URL.createObjectURL(file);
  });
}
