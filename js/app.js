// Menus, routes and everything that happens on a click, a change or a key.
const A = {
  sprint(b) { timer = { end: Date.now() + b.dataset.m * 60000 }; local(); clock(); },
  clock() { timer = null; local(); clock(); },
  tick(b) { put('done', { [b.dataset.id]: 1 }); render(); },
  drill(b) { const t = b.dataset.t; begin(QUESTIONS.filter(q => q.t === t).map(q => q.id), 0, TOP[t].t); },
  timed(b) {
    const s = b.dataset.s, of = t => fresh(QUESTIONS.filter(q => q.t === t)), all = fresh(QUESTIONS.filter(q => TOP[q.t].s === s));
    let ids;
    if (s === 'Q') { const seen = {}; ids = all.filter(q => (seen[q.t] = (seen[q.t] || 0) + 1) <= 1).slice(0, 10); }
    else if (s === 'V') { const p = mix(Object.keys(PASSAGES)).sort((a, b) => QUESTIONS.filter(q => q.p === a && S.ans[q.id]).length - QUESTIONS.filter(q => q.p === b && S.ans[q.id]).length)[0]; ids = [...all.filter(q => q.t !== 'rc').slice(0, 3), ...QUESTIONS.filter(q => q.p === p), ...all.filter(q => q.t !== 'rc').slice(3, 6)]; }
    else ids = mix([...of('ds').slice(0, 4), ...of('tpa').slice(0, 2), of('gi')[0], of('ta')[0]]);
    begin(ids.map(q => q.id), { Q: 21, V: 20, D: 18 }[s] * 60, SEC[s] + ' timed set');
  },
  misses() { begin(QUESTIONS.filter(q => S.ans[q.id] && !S.ans[q.id].r).map(q => q.id), 0, 'Retry misses'); },
  redo(b) { begin([S.log[b.dataset.id].q], 0, 'Redo'); },
  pick(b) { const q = QB[sess.ids[sess.i]], p = +b.dataset.p, i = +b.dataset.i; if (p < 0) sess.v[q.id] = i; else { const v = [...(sess.v[q.id] || [])]; v[p] = i; sess.v[q.id] = v; } local(); const y = scrollY, f = `[data-act=pick][data-p="${p}"][data-i="${i}"]`; render(); scrollTo(0, y); $(f)?.focus({ preventScroll: true }); },
  check() { const q = QB[sess.ids[sess.i]]; tick0(); sess.shown[q.id] = 1; record(q); local(); render(); $('#why').scrollIntoView({ block: 'nearest' }); $('#why').focus({ preventScroll: true }); },
  nextq() { tick0(); sess.i++; local(); render(); scrollTo(0, 0); },
  prev() { tick0(); sess.i--; local(); render(); scrollTo(0, 0); },
  finish() { tick0(); if (sess.limit) sess.ids.forEach(i => record(QB[i])); sess.over = 1; local(); render(); scrollTo(0, 0); },
  quit(b) { sess = null; local(); if (b.tagName === 'A') location.hash = 'today'; else render(); scrollTo(0, 0); },
  skip() { $('#view').focus(); },
  menu() { $('#menu').showModal(); },
  shut() { $('#menu').close(); },
  jump(b) { document.getElementById(b.dataset.to).scrollIntoView(); },
  async copy(b) { const f = $('#' + b.dataset.from), ok = $('#' + b.dataset.from + '-ok'); try { await navigator.clipboard.writeText(f.value); ok.textContent = 'Copied.'; } catch { f.focus(); f.select(); ok.textContent = 'Selected. Press Ctrl or Cmd and C to copy.'; } },
  load() { const v = $('#paste').value.trim(), ok = importCode(v); if (ok) { render(); $('#paste-ok').textContent = 'Loaded. Your progress is here now.'; } else $('#paste-ok').textContent = v ? 'That code is incomplete. Copy the whole code again and paste it here.' : 'Paste a code first.'; },
  tab(b) { sess.tab = +b.dataset.i; local(); const y = scrollY; render(); scrollTo(0, y); },
  sort(b) { const c = +b.dataset.c, o = (sess.sort ||= {})[b.dataset.id] || [0, 1]; sess.sort[b.dataset.id] = [c, o[0] === c ? -o[1] : 1]; local(); const y = scrollY; render(); scrollTo(0, y); },
  why(b) { const e = S.log[b.dataset.id]; put('log', { [b.dataset.id]: { ...e, why: b.dataset.w } }); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); },
  logok(b) { put('log', { [b.dataset.id]: step(S.log[b.dataset.id]) }); render(); },
  logno(b) { put('log', { [b.dataset.id]: { ...S.log[b.dataset.id], st: 0, due: plus(today(), 1) } }); render(); },
  logdel(b) { put('log', { [b.dataset.id]: null }); render(); },
  mdel(b) { put('mocks', { [b.dataset.id]: null }); render(); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; if (b.tagName === 'A') e.preventDefault(); A[b.dataset.act](b); });
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.task) { put('done', { [t.dataset.task]: t.checked ? 1 : 0 }); redraw(); }
  if (t.dataset.pref && t.value) { put('prefs', { [t.dataset.pref]: t.value }); INDEX = null; redraw(); }
});
document.addEventListener('input', e => { if (e.target.id === 'find') { finding = e.target.value; showHits(); } if (/^[lm]-/.test(e.target.id)) { draft[e.target.id] = e.target.value; local(); } });
document.addEventListener('submit', e => {
  e.preventDefault(); const v = i => $('#' + i).value.trim(), id = Date.now().toString(36);
  if (e.target.id === 'flog' && v('l-ref')) { put('log', { [id]: { ref: v('l-ref'), t: v('l-t'), why: v('l-why'), note: v('l-note'), due: plus(today(), 1), st: 0, fin: 0 } }); draft = {}; local(); render(); }
  if (e.target.id === 'fmock') { const s = ['Q', 'V', 'D'].map(k => +v('m-' + k)); if (s.every(x => x >= 60 && x <= 90)) { put('mocks', { [id]: { name: v('m-name'), n: Date.now(), Q: s[0], V: s[1], D: s[2] } }); draft = {}; local(); render(); } }
});
const TITLE = { today: 'Today', plan: 'Plan', practice: 'Practice', 'gmat-club': 'GMAT Club', free: 'Free resources', log: 'Error log', mocks: 'Mock scores', learn: 'All topics', quant: 'Quant', 'data-insights': 'Data Insights', verbal: 'Verbal', 'topic-sheet': 'Formula sheet', 'exam-day': 'Exam day', isb: 'ISB application', colleges: 'Colleges', resources: 'Links and glossary', backup: 'Move your progress', search: 'Search' };
const MENU = [['Every day', [['today', 'today'], ['plan', 'plan'], ['practice', 'practice'], ['free', 'free'], ['gmat-club', 'club'], ['log', 'log'], ['mocks', 'mocks']]], ['Study notes', [['learn', 'learn'], ['quant', 'quant'], ['data-insights', 'data'], ['verbal', 'verbal'], ['topic-sheet', 'sheet']]], ['Exam and application', [['exam-day', 'exam'], ['isb', 'isb'], ['colleges', 'colleges'], ['resources', 'links']]]];
const OLD = { drill: 'practice', exam: 'exam-day' }, BYID = Object.fromEntries(Object.entries(GUIDES).map(([s, g]) => [g.id, s]));
// Turns the part of the address after # into a page, its argument and the menu item to highlight.
function route() {
  let h = location.hash.slice(1); h = OLD[h] || h;
  if (h === 'topic-sheet') return { page: 'topic', arg: 'sheet', nav: h, title: TITLE[h] };
  if (/^topic-/.test(h) && TOP[h.slice(6)]) { const t = TOP[h.slice(6)]; return { page: 'topic', arg: t.id, nav: GUIDES[t.s].id, title: t.t, topic: t.id }; }
  if (/^day-\d+$/.test(h)) return { page: 'plan', arg: +h.slice(4), nav: 'plan', title: TITLE.plan, day: h };
  if (BYID[h]) return { page: 'guide', arg: BYID[h], nav: h, title: TITLE[h] };
  if (!TITLE[h]) h = 'today';
  return { page: { 'exam-day': 'examday', 'gmat-club': 'club' }[h] || h, nav: h, title: TITLE[h] };
}
const menuHtml = r => { const due = dueList().length; return MENU.map(([g, l]) => `<h2>${g}</h2><div>${l.map(([id, i]) => `<a href="#${id}"${id === r.nav && !r.topic ? ' aria-current="page"' : ''}>${ic(i)}${TITLE[id]}${id === 'log' && due ? `<b aria-label="${due} due">${due}</b>` : ''}</a>${BYID[id] && r.nav === id ? `<div class="deep">${NOTES.filter(t => t.s === BYID[id]).map(t => `<a href="#topic-${t.id}"${r.topic === t.id ? ' aria-current="page"' : ''}>${t.t}</a>`).join('')}</div>` : ''}`).join('')}</div>`).join(''); };
function clock() {
  const c = $('#clock'), base = route().title + ' | GMAT sprint', s = timer ? Math.ceil((timer.end - Date.now()) / 1000) : 0;
  c.hidden = !timer;
  if (timer) c.innerHTML = s > 0 ? `${mmss(s)}<small>Stop</small>` : 'Break time<small>Done</small>';
  document.title = timer ? (s > 0 ? mmss(s) : 'Break time') + ' | ' + route().title : base;
  const q = $('#qt');
  if (q && sess && !sess.over) { const live = id => (sess.t[id] || 0) + (id === sess.ids[sess.i] && !sess.shown[id] ? (Date.now() - sess.at) / 1000 : 0); if (sess.limit) { const l = sess.limit - sum(sess.ids.map(live)); q.textContent = mmss(l) + (l < 0 ? ' over' : ' left'); } else q.textContent = mmss(live(sess.ids[sess.i])); }
}
function render(fresh) {
  const r = route(), side = $('#side'), y = side.scrollTop, study = ['learn', 'quant', 'data-insights', 'verbal', 'topic-sheet'].includes(r.nav);
  $('#view').innerHTML = PAGE[r.page](r.arg);
  $('#nav').innerHTML = $('#menu').innerHTML = `<div class="menu">${menuHtml(r)}</div>`;
  $('#menu').insertAdjacentHTML('beforeend', '<button data-act="shut" style="width:100%;justify-content:center;margin-top:14px">Close</button>');
  $('#view').classList.toggle('draw', !!fresh); side.scrollTop = y;
  const a = daysTo(today(), exam()), b = daysTo(today(), DEADLINE), d = n => n === 1 ? '1 day' : n + ' days';
  $('#left').innerHTML = [a > 0 && `<b>${d(a)}</b> to the GMAT`, b > 0 && `<b>${d(b)}</b> to the ISB deadline`].filter(Boolean).join('<br>');
  $('#dock').innerHTML = [['today', 'today', 'Today'], ['plan', 'plan', 'Plan'], ['practice', 'practice', 'Practice'], ['learn', 'learn', 'Notes']].map(([id, i, t]) => `<a href="#${id}"${id === r.nav || (id === 'learn' && study) ? ' aria-current="page"' : ''}>${ic(i)}${t}</a>`).join('') + `<button data-act="menu">${ic('menu')}Menu</button>`;
  if (r.page === 'search') showHits();
  clock();
}
// Draw again without moving the reader: same scroll, same open sections, same focus.
function redraw() {
  const y = scrollY, id = document.activeElement?.id, open = [...document.querySelectorAll('#view details')].map(d => [d.id, d.open]);
  render();
  open.forEach(([i, o]) => { const d = document.getElementById(i); if (d) d.open = o; });
  scrollTo(0, y); if (id) document.getElementById(id)?.focus({ preventScroll: true });
}
const syncDraw = () => { const f = document.activeElement; if (/^([lmp]-|find|ask|paste)/.test(f?.id || '') || f?.tagName === 'SELECT' || (route().page === 'practice' && sess)) return; redraw(); };
addEventListener('hashchange', () => {
  $('#menu').open && $('#menu').close();
  render(true); const r = route(), d = r.day && document.getElementById(r.day);
  if (d) d.scrollIntoView(); else scrollTo(0, 0);
  if (r.page === 'search') $('#find').focus(); else $('#view h1')?.focus({ preventScroll: true });
  $('#side [aria-current]')?.scrollIntoView({ block: 'nearest' });
});
addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) { e.preventDefault(); location.hash = 'search'; } });
$('#menu').addEventListener('click', e => { if (e.target === $('#menu') || e.target.closest('a')) $('#menu').close(); });
document.querySelectorAll('[data-ic]').forEach(e => e.insertAdjacentHTML('afterbegin', ic(e.dataset.ic)));
// Time away from the page does not count against an untimed question.
document.addEventListener('visibilitychange', () => { if (!sess || sess.over || sess.limit) return; if (document.hidden) { tick0(); local(); } else sess.at = Date.now(); });
window.claude?.hot?.snapshot?.(() => ({ sess, timer, draft }));
const start = d => { if (d?.sess) sess = d.sess; if (d?.timer) timer = d.timer; if (d?.draft) draft = d.draft; if (sess && !sess.limit) sess.at = Date.now(); render(true); setInterval(clock, 1000); connect(syncDraw); };
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
