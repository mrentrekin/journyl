// Where everything lives: IndexedDB in this browser, nowhere else. No account, no server.

const DB = 'journyl';
const VERSION = 1;
let dbp;

function db() {
  dbp ??= new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, VERSION);
    req.onupgradeneeded = () => {
      const d = req.result;
      if (!d.objectStoreNames.contains('entries')) {
        const s = d.createObjectStore('entries', { keyPath: 'id' });
        s.createIndex('createdAt', 'createdAt');
      }
      if (!d.objectStoreNames.contains('sessions')) d.createObjectStore('sessions', { keyPath: 'id' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbp;
}

async function tx(store, mode, fn) {
  const d = await db();
  return new Promise((resolve, reject) => {
    const t = d.transaction(store, mode);
    const s = t.objectStore(store);
    let out;
    Promise.resolve(fn(s)).then((r) => { out = r; });
    t.oncomplete = () => resolve(out);
    t.onerror = () => reject(t.error);
  });
}
const all = (store) => tx(store, 'readonly', (s) => new Promise((res) => { const r = s.getAll(); r.onsuccess = () => res(r.result); }));

// ---------- Entries ----------

let cache = null;
const listeners = new Set();
export const onChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
const emit = () => listeners.forEach((fn) => fn());

export async function entries() {
  cache ??= (await all('entries')).sort((a, b) => b.createdAt - a.createdAt);
  return cache;
}

export function newEntry(fields = {}) {
  return {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    createdAt: Date.now(),
    title: '', text: '', kind: 'Note', topics: [], mood: 0, place: '',
    vistaSeed: Math.floor(Math.random() * 10000),
    photos: [], voiceNotes: [], sessionMinutes: 0, cover: null,
    framework: null, emotions: [], intensity: -1,
    moodScore: -1, anxiety: -1, energy: -1, sleepHours: -1,
    heading: '', prompt: '',
    ...fields,
  };
}

export async function saveEntry(e) {
  e.updatedAt = Date.now();
  await tx('entries', 'readwrite', (s) => s.put(e));
  cache = null; emit();
  return e;
}

export async function deleteEntry(id) {
  await tx('entries', 'readwrite', (s) => s.delete(id));
  cache = null; emit();
}

// ---------- Practice log (breathing, meditation, lessons) ----------

export async function logSession(kind, name, minutes) {
  const s = { id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), kind, name, minutes, at: Date.now() };
  await tx('sessions', 'readwrite', (st) => st.put(s));
  emit();
}
export const sessions = () => all('sessions');

// ---------- Preferences ----------

const PREFIX = 'journyl.';
export const pref = {
  get(key, fallback) {
    try { const v = localStorage.getItem(PREFIX + key); return v == null ? fallback : JSON.parse(v); } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch { /* private mode: fine */ }
    emit();
  },
};

// ---------- Export and import ----------

const blobToData = (b) => new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(b); });
const dataToBlob = async (u) => (await fetch(u)).blob();

export async function exportAll() {
  const list = await entries();
  const out = [];
  for (const e of list) {
    out.push({
      ...e,
      voiceNotes: await Promise.all((e.voiceNotes || []).map((v) => (v instanceof Blob ? blobToData(v) : v))),
    });
  }
  const prefs = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k.startsWith(PREFIX)) prefs[k.slice(PREFIX.length)] = localStorage.getItem(k);
  }
  return { app: 'Journyl', version: 1, exportedAt: new Date().toISOString(), entries: out, sessions: await sessions(), prefs };
}

export async function importAll(data) {
  if (!data || !Array.isArray(data.entries)) throw new Error('This file is not a Journyl export.');
  for (const e of data.entries) {
    e.voiceNotes = await Promise.all((e.voiceNotes || []).map((v) => (typeof v === 'string' && v.startsWith('data:') ? dataToBlob(v) : v)));
    await tx('entries', 'readwrite', (s) => s.put(e));
  }
  for (const s of data.sessions || []) await tx('sessions', 'readwrite', (st) => st.put(s));
  for (const [k, v] of Object.entries(data.prefs || {})) { try { localStorage.setItem(PREFIX + k, v); } catch {} }
  cache = null; emit();
  return data.entries.length;
}

export function plainText(list) {
  return list.map((e) => {
    const d = new Date(e.createdAt).toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'short' });
    const head = [e.title || e.heading || 'Untitled', d, e.place].filter(Boolean).join('\n');
    return `${head}\n\n${e.text}`.trim();
  }).join('\n\n— — —\n\n');
}
