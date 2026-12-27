// Practice sessions: build a set, show a question, check it, show results.
const right = (q, v) => v == null ? false : q.k === 'mc' ? v === q.a : q.k === 'tpa' ? v[0] === q.a[0] && v[1] === q.a[1] : q.parts.every((p, i) => v[i] === (q.k === 'yn' ? p[1] : p[2]));
const full = (q, v) => v != null && (q.k === 'mc' || (q.k === 'tpa' ? [0, 1] : q.parts.map((_, i) => i)).every(i => v[i] != null));
const mix = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const fresh = a => mix(a).sort((x, y) => (S.ans[x.id] ? 1 : 0) - (S.ans[y.id] ? 1 : 0));
function begin(ids, limit, name) { if (!ids.length) return; sess = { ids, i: 0, v: {}, t: {}, shown: {}, limit, name, at: Date.now(), start: Date.now() }; local(); location.hash === '#practice' ? render() : location.hash = 'practice'; scrollTo(0, 0); }
const tick0 = () => { const id = sess.ids[sess.i]; if (!sess.shown[id]) sess.t[id] = (sess.t[id] || 0) + (Date.now() - sess.at) / 1000; sess.at = Date.now(); };
function record(q) {
  const v = sess.v[q.id], ok = right(q, v), old = S.ans[q.id], lid = 'q-' + q.id, e = S.log[lid];
  put('ans', { [q.id]: { r: ok ? 1 : 0, n: (old?.n || 0) + 1, s: Math.round(sess.t[q.id] || 0), d: today() } });
  if (!ok) put('log', { [lid]: { q: q.id, t: q.t, why: e?.why || '', note: e?.note || '', due: plus(today(), 1), st: 0, fin: 0 } });
  else if (e && !e.fin && e.due <= today()) put('log', { [lid]: step(e) });
}
const step = e => ({ ...e, st: (e.st || 0) + 1, fin: (e.st || 0) >= 1 ? 1 : 0, due: plus(today(), 3) });
const table = (T, id) => { const dec = T.cols.map((_, i) => Math.max(...T.rows.map(r => (String(r[i]).split('.')[1] || '').length))); const s = (sess.sort || {})[id] || [0, 1], rows = [...T.rows].sort((a, b) => (a[s[0]] < b[s[0]] ? -1 : a[s[0]] > b[s[0]] ? 1 : 0) * s[1]); return `<div class="scroll"><table><thead><tr>${T.cols.map((c, i) => `<th><button data-act="sort" data-id="${id}" data-c="${i}">${c}${s[0] === i ? ic(s[1] > 0 ? 'up' : 'down') : ''}</button></th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${typeof c === 'number' ? c.toFixed(dec[i]) : c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; };
function fig(f) {
  let g = '';
  if (f.type === 'bars') {
    const y = v => 190 - v / f.max * 150;
    for (let v = 0; v <= f.max; v += f.step) g += `<line x1="34" x2="352" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="28" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
    f.x.forEach((q, i) => { const x = 48 + i * 77; g += `<rect x="${x}" y="${y(f.a[1][i])}" width="26" height="${190 - y(f.a[1][i])}" fill="var(--ink)"/><rect x="${x + 28}" y="${y(f.b[1][i])}" width="26" height="${190 - y(f.b[1][i])}" fill="var(--acc)"/><text x="${x + 13}" y="${y(f.a[1][i]) - 5}" text-anchor="middle">${f.a[1][i]}</text><text x="${x + 41}" y="${y(f.b[1][i]) - 5}" text-anchor="middle">${f.b[1][i]}</text><text x="${x + 27}" y="207" text-anchor="middle">${q}</text>`; });
    g += `<rect x="34" y="6" width="12" height="12" fill="var(--ink)"/><text x="51" y="17">${f.a[0]}</text><rect x="110" y="6" width="12" height="12" fill="var(--acc)"/><text x="127" y="17">${f.b[0]}</text>`;
    return `<div class="fig"><h3>${f.title}</h3><svg viewBox="0 0 360 214" role="img" aria-label="${f.title}. ${f.x.map((q, i) => `${q}: ${f.a[0]} ${f.a[1][i]}, ${f.b[0]} ${f.b[1][i]}`).join('; ')}">${g}</svg></div>`;
  }
  if (f.type === 'dots') {
    const X = v => 42 + v * 30, Y = v => 200 - v * 3;
    for (let v = 0; v <= 60; v += 10) g += `<line x1="42" x2="350" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="35" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
    for (let v = 0; v <= 10; v++) g += `<line x1="${X(v)}" x2="${X(v)}" y1="20" y2="200" stroke="var(--line)"/><text x="${X(v)}" y="216" text-anchor="middle">${v}</text>`;
    f.p.forEach(([a, b]) => g += `<circle cx="${X(a)}" cy="${Y(b)}" r="6" fill="var(--acc)"/>`);
    g += `<text x="196" y="235" text-anchor="middle">${f.xl}</text><text x="6" y="12">${f.yl}</text>`;
    return `<div class="fig"><h3>${f.title}</h3><svg viewBox="0 0 360 242" role="img" aria-label="${f.title}. Points: ${f.p.map(p => p.join(', ')).join('; ')}">${g}</svg></div>`;
  }
  let a0 = -Math.PI / 2; const cols = ['var(--ink)', 'var(--acc)', 'var(--mute)', 'var(--line)'];
  f.p.forEach(([n, v], i) => { const a1 = a0 + v / 100 * 2 * Math.PI, m = (a0 + a1) / 2, c = (a, r) => (180 + r * Math.cos(a)).toFixed(1) + ' ' + (118 + r * Math.sin(a)).toFixed(1), [lx, ly] = c(m, 100).split(' '); g += `<path d="M180 118L${c(a0, 84)}A84 84 0 ${v > 50 ? 1 : 0} 1 ${c(a1, 84)}Z" fill="${cols[i]}" stroke="var(--bg)" stroke-width="2"/><text x="${lx}" y="${+ly + 4}" text-anchor="${Math.cos(m) > .2 ? 'start' : Math.cos(m) < -.2 ? 'end' : 'middle'}">${n} ${v}%</text>`; a0 = a1; });
  return `<div class="fig"><h3>${f.title}</h3><svg viewBox="0 0 360 236" role="img" aria-label="${f.title}. ${f.p.map(p => p.join(' ') + '%').join(', ')}">${g}</svg></div>`;
}
function body(q, open) {
  const v = sess.v[q.id], L = 'ABCDE';
  let h = q.q ? `<div class="q">${q.q}</div>` : '';
  if (q.st) h += q.st.map((s, i) => `<p class="st">(${i + 1}) ${s}</p>`).join('');
  if (q.fig) h += fig(q.fig);
  if (q.table) h += table(q.table, q.id);
  if (q.k === 'mc') h += `<div class="opts">${q.o.map((o, i) => `<button class="opt${open ? (i === q.a ? ' ok' : i === v ? ' no' : '') : ''}" data-act="pick" data-p="-1" data-i="${i}" aria-pressed="${v === i}"${open ? ' disabled' : ''}><b>${L[i]}</b><span>${o}</span></button>`).join('')}</div>`;
  if (q.k === 'tpa') h += `<table style="margin-top:14px"><thead><tr><th></th>${q.heads.map(x => `<th class="c">${x}</th>`).join('')}</tr></thead><tbody>${q.o.map((o, i) => `<tr><td>${o}</td>${[0, 1].map(p => `<td class="c"><button data-act="pick" data-p="${p}" data-i="${i}" aria-label="${q.heads[p]}: ${o}" aria-pressed="${v?.[p] === i}" class="${open ? (q.a[p] === i ? 'ok' : v?.[p] === i ? 'no' : '') : ''}"${open ? ' disabled' : ''}></button></td>`).join('')}</tr>`).join('')}</tbody></table>`;
  if (q.k === 'yn') h += `<div style="margin-top:14px">${q.parts.map((p, i) => `<div class="yn"><span>${p[0]}</span><span class="row">${[1, 0].map(b => `<button data-act="pick" data-p="${i}" data-i="${b}" aria-pressed="${v?.[i] === b}" class="${open ? (p[1] === b ? 'ok' : v?.[i] === b ? 'no' : '') : ''}"${open ? ' disabled' : ''}>${b ? q.yes : q.no}</button>`).join('')}</span></div>`).join('')}</div>`;
  if (q.k === 'blanks') h += q.parts.map((p, i) => `<p class="q" style="margin:16px 0 8px">${p[0]} ${/\?$/.test(p[0]) ? '' : '…'}</p><div class="chips">${p[1].map((o, j) => `<button data-act="pick" data-p="${i}" data-i="${j}" aria-pressed="${v?.[i] === j}"${open ? ` disabled class="${p[2] === j ? 'ok' : v?.[i] === j ? 'no' : ''}"` : ''}>${o}</button>`).join('')}</div>`).join('');
  return h;
}
const source = q => q.p ? `<div class="src box"><h3>${PASSAGES[q.p][0]}</h3>${PASSAGES[q.p][1]}</div>` : q.tabs ? `<div class="src box"><div class="tabs">${MSR_TABS.map((t, i) => `<button data-act="tab" data-i="${i}" aria-pressed="${(sess.tab || 0) === i}">${t[0]}</button>`).join('')}</div>${typeof MSR_TABS[sess.tab || 0][1] === 'string' ? MSR_TABS[sess.tab || 0][1] : table(MSR_TABS[sess.tab || 0][1].table, 'msr')}</div>` : '';
const chips = q => { const e = S.log['q-' + q.id]; return e ? `<p style="margin:14px 0 0"><b>Why did you miss it?</b></p><div class="chips">${WHY.map(w => `<button data-act="why" data-id="q-${q.id}" data-w="${w}" aria-pressed="${e.why === w}">${w}</button>`).join('')}</div>` : ''; };
function question() {
  const q = QB[sess.ids[sess.i]], open = sess.shown[q.id], v = sess.v[q.id], ok = right(q, v), src = source(q), last = sess.i === sess.ids.length - 1;
  const main = `<div>${body(q, open)}${open ? `<div class="why" id="why" tabindex="-1"><h2>${ok ? 'Right' : 'Not this time'}, ${mmss(sess.t[q.id] || 0)}</h2><p>${q.x}</p>${ok ? '' : chips(q)}<p class="small"><a href="#topic-${q.t}">Read the note: ${TOP[q.t].t}</a></p></div>` : ''}
  <div class="row" style="margin-top:22px">${sess.limit ? `${sess.i ? '<button data-act="prev">Back</button>' : ''}<button class="go" data-act="${last ? 'finish' : 'nextq'}"${full(q, v) ? '' : ' disabled'}>${last ? 'Finish the set' : 'Next question'}</button>` : open ? `<button class="go" data-act="${last ? 'finish' : 'nextq'}">${last ? 'See results' : 'Next question'}</button>` : `<button class="go" data-act="check"${full(q, v) ? '' : ' disabled'}>Check answer</button>`}</div></div>`;
  return `<div class="pad sess"><div class="in"><h1 tabindex="-1">${sess.name}: ${sess.i + 1} of ${sess.ids.length}</h1><div class="row"><b id="qt"></b><button data-act="quit">Leave</button></div></div><div class="prog"><i style="width:${(sess.i + (open ? 1 : 0)) / sess.ids.length * 100}%"></i></div></div><div class="sec"><div class="in"><div class="${src ? 'two' : 'panel'}">${src}${main}</div></div></div>`;
}
function result() {
  const qs = sess.ids.map(i => QB[i]), ok = qs.filter(q => right(q, sess.v[q.id])), sec = sum(qs.map(q => sess.t[q.id] || 0));
  return head(`${ok.length} of ${qs.length} right`, `${mmss(sec)} in all, ${mmss(sec / qs.length)} a question. ${ok.length < qs.length ? 'Give each miss a reason. They come back tomorrow.' : 'Clean set. Move on.'}`, `<button class="go" data-act="quit">Choose the next drill</button><a class="btn" href="#today" data-act="quit">Back to today</a>`) +
  `<div class="sec"><div class="in"><div class="panel">${qs.map((q, i) => { const r = right(q, sess.v[q.id]); return `<details class="rev" id="rev-${i}"${r ? '' : ' open'}><summary><b class="${r ? '' : 'bad'}">${r ? 'Right' : 'Missed'}</b><span>${i + 1}. ${TOP[q.t].t}</span><span>${mmss(sess.t[q.id] || 0)}</span></summary><div>${body(q, true)}<div class="why"><p>${q.x}</p>${r ? '' : chips(q)}</div></div></details>`; }).join('')}</div></div></div>`;
}
