// Saved progress: five maps, changed key by key. Kept in this browser, and in the
// reader's account as well when the page runs somewhere that offers one.
const KEY = 'gmat-sprint-1';
let S = { prefs: {}, done: {}, ans: {}, log: {}, mocks: {} }, waiting = {}, sess = null, timer = null, draft = {};
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o) { Object.assign(S, o.S); waiting = o.P || {}; sess = o.sess; timer = o.timer; draft = o.draft || {}; } } catch {}
const local = () => { try { localStorage.setItem(KEY, JSON.stringify({ S, P: waiting, sess, timer, draft })); return true; } catch { say('This browser is blocking storage, so progress will be lost when you close the page.'); return false; } };
// Same content in a different key order must not count as a change.
const same = o => JSON.stringify(o, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a < b ? -1 : 1)) : v);
const say = t => { $('#sync').textContent = t; };

let col = null, ready = false, busy = false, exists = {};
const put = (doc, patch) => { Object.assign(S[doc], patch); if (col || window.claude) waiting[doc] = Object.assign(waiting[doc] || {}, patch); local(); flush(); };
async function flush() {
  if (!col || !ready || busy) return;
  busy = true; let failed = false;
  for (const doc of Object.keys(waiting)) {
    const patch = waiting[doc]; delete waiting[doc];
    try { if (exists[doc]) await col.doc(doc).update(patch); else { await col.doc(doc).set(patch); exists[doc] = true; } say('Saved to your account.'); }
    catch { waiting[doc] = Object.assign({}, patch, waiting[doc] || {}); failed = true; say('Could not reach your saved data. Your changes are kept on this device and will be sent with your next change.'); break; }
  }
  local(); busy = false;
  if (!failed && Object.keys(waiting).length) flush();
}
async function connect(refresh) {
  say('Progress is saved in this browser on this device.');
  if (!window.claude?.use) return;
  try {
    const db = await window.claude.use('db'), user = await window.claude.use('user'), id = await user?.id();
    if (!db || !id) return;
    col = db.collection('data/users/' + id);
    const late = setTimeout(() => say("Your saved data is slow to load. This device's copy is shown."), 10000);
    col.onSnapshot(sn => {
      if (sn.metadata.fromCache) return;
      clearTimeout(late);
      const before = same(S);
      for (const d of sn.docs) if (S[d.id]) { exists[d.id] = true; S[d.id] = Object.assign({}, d.data(), waiting[d.id] || {}); }
      if (!ready) { ready = true; say('Saved to your account.'); flush(); }
      if (same(S) !== before) { local(); refresh(); }
    }, () => { clearTimeout(late); col = null; say('Progress is saved in this browser on this device.'); });
  } catch { say('Progress is saved in this browser on this device.'); }
}

// Progress as a short text code, to move between devices.
const exportCode = () => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(S))));
function importCode(code) {
  let o; try { o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.replace(/\s+/g, '')), c => c.charCodeAt(0)))); } catch { return false; }
  if (!o || typeof o !== 'object' || !Object.keys(S).every(k => o[k] && typeof o[k] === 'object' && !Array.isArray(o[k]))) return false;
  const obj = v => v && typeof v === 'object', day = v => /^\d{4}-\d\d-\d\d$/.test(v), n = v => v >= 60 && v <= 90;
  const keep = { prefs: ([k, v]) => ['exam', 'slot', 'travel'].includes(k) && typeof v !== 'object', done: ([, v]) => v === 0 || v === 1, ans: ([k, v]) => QB[k] && obj(v), log: ([, v]) => v === null || (obj(v) && day(v.due) && (v.q ? QB[v.q] : v.ref)), mocks: ([, v]) => v === null || (obj(v) && n(v.Q) && n(v.V) && n(v.D)) };
  for (const k of Object.keys(S)) put(k, Object.fromEntries(Object.entries(o[k]).filter(keep[k])));
  return true;
}
