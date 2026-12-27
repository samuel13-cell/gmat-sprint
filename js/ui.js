// Small helpers and icons shared by every page.
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const plain = h => { const d = document.createElement('div'); d.innerHTML = String(h).replace(/<br>/g, ' '); return d.textContent; };
const sum = a => a.reduce((x, y) => x + y, 0);

// Dates are local calendar days written as YYYY-MM-DD.
const pad2 = n => String(n).padStart(2, '0');
const iso = d => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
const dayOf = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const plus = (s, n) => { const d = dayOf(s); d.setDate(d.getDate() + n); return iso(d); };
const daysTo = (a, b) => Math.round((dayOf(b) - dayOf(a)) / 864e5);
const nice = s => dayOf(s).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
const today = () => iso(new Date());
const mins = m => m >= 60 ? Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + m % 60 + ' min' : '') : m + ' min';
const mmss = s => (s < 0 ? '−' : '') + Math.floor(Math.abs(s) / 60) + ':' + pad2(Math.floor(Math.abs(s) % 60));
const hhmm = m => { m = ((m % 1440) + 1440) % 1440; const h = Math.floor(m / 60); return (h % 12 || 12) + ':' + pad2(m % 60) + (h < 12 ? ' am' : ' pm'); };

const ICONS = {
  today: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', plan: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  practice: '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>', log: '<path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v4h4"/>', mocks: '<path d="M4 20V4M4 20h16"/><path d="M8 15l4-4 3 2 5-6"/>',
  learn: '<path d="M12 6c-2-1.6-5-2-8-2v14c3 0 6 .4 8 2 2-1.6 5-2 8-2V4c-3 0-6 .4-8 2zM12 6v14"/>', quant: '<path d="M5 8h6M8 5v6M14 8h5M5 17h6M14 15h5M14 19h5"/>', data: '<path d="M4 20h16M7 20v-7M12 20V5M17 20v-10"/>',
  verbal: '<path d="M4 6h16M4 11h16M4 16h9"/>', sheet: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 10h7M9 14h7M9 18h4"/>', exam: '<path d="M5 21V4h13l-3 4 3 4H5"/>', isb: '<path d="M3 21h18M5 21V10M19 21V10M12 3l9 6H3zM10 21v-7h4v7"/>',
  club: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
  free: '<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C7 7 7 2.500 9.500 3S12 7 12 7s0-3.500 2.500-4S17 7 12 7"/>',
  colleges: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.500v5c2 2 10 2 12 0v-5M22 9v6"/>',
  links: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.700-5.700l-1 1"/><path d="M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  down: '<path d="M6 9l6 6 6-6"/>', up: '<path d="M6 15l6-6 6 6"/>',
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

const SEC = { Q: 'Quant', D: 'Data Insights', V: 'Verbal' };
const TOP = Object.fromEntries(TOPICS.map(t => [t.id, t]));
const QB = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));
const NOTES = TOPICS.filter(t => t.id !== 'sheet');
const WHY = ['Concept', 'Misread', 'Careless', 'Too slow', 'Fell for the trap'];
const DEADLINE = '2027-01-17';
// Section scores to total: 180 is 205, 270 is 805, rounded to a number ending in 5.
const total = s => Math.round((205 + (s - 180) * 20 / 3 - 5) / 10) * 10 + 5;

// Blue-ink sketches for the page headers, one per page. pathLength lets the CSS draw them in.
const ART = {
  plan: '<path class="t" d="M20 128h190"/><path d="M22 126c22 0 18-34 44-34s22 22 46 20 16-52 44-54 26-20 48-34"/><circle class="f" cx="22" cy="126" r="8"/><circle class="f" cx="68" cy="92" r="8"/><circle class="f" cx="112" cy="112" r="8"/><circle class="f" cx="156" cy="58" r="8"/><circle class="w" cx="204" cy="24" r="9"/>',
  practice: '<rect class="f" x="34" y="10" width="162" height="130" rx="14"/><path class="t" d="M96 38h76M96 62h52M96 86h66M96 110h44"/><path d="M58 85l5 6 12-14"/><circle cx="64" cy="38" r="8"/><circle cx="64" cy="62" r="8"/><circle cx="64" cy="110" r="8"/>',
  log: '<path class="t" d="M20 116h190"/><path d="M42 98C52 66 74 66 84 94M75 88l9 8 5-11"/><path d="M88 94C104 26 158 26 174 92M165 86l9 9 6-11"/><circle class="w" cx="40" cy="116" r="7"/><circle class="f" cx="85" cy="116" r="7"/><circle class="f" cx="175" cy="116" r="7"/>',
  learn: '<path class="f" d="M115 34C92 16 60 14 28 16v100c32-2 64 0 87 18 23-18 55-20 87-18V16c-32-2-64 0-87 18z"/><path d="M115 34v100"/><path class="t" d="M48 42c16 0 30 2 46 8M48 64c16 0 30 2 46 8M48 86c16 0 30 2 46 8M182 42c-16 0-30 2-46 8M182 64c-16 0-30 2-46 8"/>',
  quant: '<path class="t" d="M20 118h192M74 142V10"/><path d="M36 18c14 118 74 118 96 0"/><path d="M26 126L204 30"/><circle class="w" cx="51" cy="112" r="6"/><circle class="w" cx="121" cy="75" r="6"/>',
  'data-insights': '<path class="t" d="M24 10v122h188"/><rect class="f" x="42" y="86" width="26" height="46" rx="4"/><rect class="f" x="84" y="62" width="26" height="70" rx="4"/><rect class="f" x="126" y="74" width="26" height="58" rx="4"/><rect class="f" x="168" y="34" width="26" height="98" rx="4"/><path d="M40 60l57-26 42 14 60-32"/>',
  verbal: '<rect class="f" x="16" y="14" width="82" height="36" rx="10"/><rect class="f" x="16" y="98" width="82" height="36" rx="10"/><rect class="f" x="146" y="54" width="72" height="42" rx="10"/><path d="M98 32c26 0 22 34 44 38M98 116c26 0 22-34 44-38"/><path class="t" d="M30 32h54M30 116h54M160 75h44"/>',
  'topic-sheet': '<rect class="f" x="52" y="8" width="126" height="134" rx="12"/><path d="M72 40l10 10 16-22"/><path d="M112 44h44"/><path class="t" d="M72 74h84M72 96h84M72 118h52"/>',
  'exam-day': '<circle class="f" cx="115" cy="80" r="58"/><path d="M115 44v36l24 16"/><path d="M104 10h22M115 10v12"/><path class="t" d="M115 30v6M115 124v6M65 80h6M159 80h6"/>',
  isb: '<path class="f" d="M115 14L36 54h158z"/><path d="M28 134h174M40 118h150"/><path d="M56 58v56M92 58v56M138 58v56M174 58v56"/><circle class="w" cx="115" cy="40" r="5"/>',
  'gmat-club': '<rect class="f" x="14" y="12" width="118" height="70" rx="14"/><path d="M40 82v20l22-20"/><path class="t" d="M34 36h78M34 56h52"/><rect class="f" x="112" y="62" width="104" height="58" rx="14"/><path d="M192 120v18l-20-18"/><path d="M146 90l12 12 24-26"/>',
  free: '<rect class="f" x="16" y="30" width="120" height="82" rx="12"/><path d="M62 52v38l32-19z"/><path class="t" d="M44 132h64"/><rect class="f" x="152" y="16" width="62" height="112" rx="10"/><path d="M164 44l5 5 9-11M164 72l5 5 9-11"/><path class="t" d="M186 44h16M186 72h16M164 102h38"/>',
  colleges: '<circle class="f" cx="74" cy="80" r="52"/><path class="t" d="M22 80h104M74 28c-28 30-28 74 0 104M74 28c28 30 28 74 0 104"/><path class="f" d="M160 22l54 24-54 24-54-24z"/><path d="M130 60v28c14 14 46 14 60 0V60M214 46v34"/><circle class="w" cx="214" cy="86" r="6"/>',
  resources: '<path d="M96 92a26 26 0 0 0 38 2l24-24a27 27 0 0 0-38-38l-12 12"/><path d="M134 62a26 26 0 0 0-38-2L72 84a27 27 0 0 0 38 38l12-12"/>',
};
const art = k => ART[k] ? `<svg class="art" viewBox="0 0 230 150" aria-hidden="true">${ART[k].replaceAll('<path ', '<path pathLength="1" ')}</svg>` : '';
