/* ===========================================================
   Finance & Accounts Learning Hub — core engine
   Registers weeks/sections, routes on #hash, mounts quizzes,
   sorting games and a small dependency-free SVG chart kit.
   To add a week: create js/wN.js that calls addWeek() and
   addSection(), then add a <script> tag in index.html.
   =========================================================== */
const Course = { weeks: {}, sections: [], quizzes: {}, games: {} };
function addWeek(n, title, blurb, status) { Course.weeks[n] = { n, title, blurb, status: status || 'ready' }; }
function addSection(s) { Course.sections.push(s); }

/* ---------- formatting & small html helpers ---------- */
const $ = (sel, r = document) => r.querySelector(sel);
const $$ = (sel, r = document) => Array.from(r.querySelectorAll(sel));
function inr(n, d = 0) {
  if (!isFinite(n)) return '—';
  const s = Math.abs(n).toLocaleString('en-IN', { maximumFractionDigits: d, minimumFractionDigits: d });
  return (n < 0 ? '−' : '') + '₹' + s;
}
function num(n, d = 2) { return isFinite(n) ? Number(n).toLocaleString('en-IN', { maximumFractionDigits: d }) : '—'; }
function pct(n, d = 1) { return isFinite(n) ? num(n, d) + '%' : '—'; }
const frac = (a, b) => `<span class="frac"><span class="num">${a}</span><span class="den">${b}</span></span>`;
function formula(name, body, note) {
  return `<div class="formula"><div class="f-name">${name}</div><div class="f-body">${body}</div>${note ? `<div class="f-note">${note}</div>` : ''}</div>`;
}
const ICONS = { tip: '💡', warn: '⚠️', exam: '🎯', example: '🧮', analyst: '🔍', note: '📝' };
function callout(kind, title, body) {
  return `<div class="callout ${kind}"><div class="c-title"><span>${ICONS[kind] || ''}</span>${title}</div><div class="c-body">${body}</div></div>`;
}
function steps(list) {
  return `<div class="process">${list.map((s, i) => `<div class="p-step"><div class="p-num">${i + 1}</div><div class="p-t">${s.t}</div><div class="p-d">${s.d}</div></div>`).join('<div class="p-arrow">→</div>')}</div>`;
}
function cards(list, cls = '') {
  return `<div class="cards ${cls}">${list.map(c => `<div class="card ${c.cls || ''}"><div class="card-h">${c.h}</div><div class="card-b">${c.b}</div></div>`).join('')}</div>`;
}
function table(head, rows, cls = '') {
  return `<div class="tbl-wrap"><table class="tbl ${cls}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function widget(id, title, body) {
  return `<div class="widget" id="${id}"><div class="w-title"><span class="w-badge">Try it</span>${title}</div>${body}</div>`;
}
function slider(id, label, min, max, step, v, unit = '₹') {
  return `<label class="ctl"><span class="ctl-l">${label}<output data-for="${id}" data-unit="${unit}"></output></span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
}
function numIn(id, label, v, step = 1) {
  return `<label class="ctl"><span class="ctl-l">${label}</span><input type="number" id="${id}" value="${v}" step="${step}" min="0"></label>`;
}
function selectIn(id, label, opts, v) {
  return `<label class="ctl"><span class="ctl-l">${label}</span><select id="${id}">${opts.map(o => {
    const [val, txt] = Array.isArray(o) ? o : [o, o];
    return `<option value="${val}" ${String(val) === String(v) ? 'selected' : ''}>${txt}</option>`;
  }).join('')}</select></label>`;
}
/* read a numeric control inside a widget */
function V(root, id) { const el = root.querySelector('#' + id); return el ? (parseFloat(el.value) || 0) : 0; }
/* wire all controls inside a widget container to an update function */
function live(container, fn) {
  if (!container) return;
  const upd = () => {
    container.querySelectorAll('output[data-for]').forEach(o => {
      const i = container.querySelector('#' + o.dataset.for); if (!i) return;
      const u = o.dataset.unit, v = +i.value;
      o.textContent = u === '₹' ? inr(v) : u === '%' ? num(v, 1) + '%' : num(v) + (u ? ' ' + u : '');
    });
    fn();
  };
  container.addEventListener('input', upd);
  container.addEventListener('change', upd);
  upd();
}
function verdict(kind, text) { return `<span class="verdict ${kind}">${text}</span>`; }

/* ---------- tiny SVG chart kit ---------- */
const PALETTE = { teal: '#0f766e', amber: '#c2410c', blue: '#1d4ed8', violet: '#7c3aed', green: '#15803d', red: '#b91c1c', slate: '#64748b', gold: '#a16207' };
function niceMax(v) { if (v <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))); const m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
function niceRange(lo, hi) {
  if (hi <= lo) hi = lo + 1;
  if (lo >= 0) { const m = niceMax(hi); return { ymin: 0, ymax: m, nT: 4 }; }
  const step = niceMax((hi - lo) / 4);
  const a = Math.floor(lo / step) * step, b = Math.ceil(hi / step) * step;
  return { ymin: a, ymax: b, nT: Math.round((b - a) / step) };
}
function shortNum(v) {
  const a = Math.abs(v);
  if (a >= 1e7) return num(v / 1e7, 1) + ' cr';
  if (a >= 1e5) return num(v / 1e5, 1) + ' L';
  if (a >= 1e3) return num(v / 1e3, 2) + 'k';
  return num(v, 1);
}
/* lineChart(el,{xs:[], series:[{name,color,ys,dash}], xLabel, yLabel, yFmt, vlines:[{x,label,color}], points:[{x,y,label,color}]}) */
function lineChart(el, o) {
  const W = 640, H = 300, L = 62, R = 18, T = 18, B = 46;
  const xs = o.xs, xmin = Math.min(...xs), xmax = Math.max(...xs);
  let ymax = 0, ymin = 0;
  o.series.forEach(s => s.ys.forEach(y => { if (isFinite(y)) { ymax = Math.max(ymax, y); ymin = Math.min(ymin, y); } }));
  (o.points || []).forEach(p => { ymax = Math.max(ymax, p.y); });
  let nT; ({ ymin, ymax, nT } = niceRange(ymin, ymax * 1.05));
  const X = x => L + (xmax === xmin ? 0 : (x - xmin) / (xmax - xmin)) * (W - L - R);
  const Y = y => T + (1 - (y - ymin) / (ymax - ymin)) * (H - T - B);
  const fmt = o.yFmt || shortNum;
  let g = '';
  for (let i = 0; i <= nT; i++) { const v = ymin + (ymax - ymin) * i / nT; g += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" class="grid"/><text x="${L - 8}" y="${Y(v) + 4}" class="ax" text-anchor="end">${fmt(v)}</text>`; }
  const step = Math.max(1, Math.ceil(xs.length / 10));
  xs.forEach((x, i) => { if (i % step === 0 || i === xs.length - 1) g += `<text x="${X(x)}" y="${H - B + 18}" class="ax" text-anchor="middle">${o.xFmt ? o.xFmt(x) : x}</text>`; });
  if (ymin < 0) g += `<line x1="${L}" x2="${W - R}" y1="${Y(0)}" y2="${Y(0)}" class="zero"/>`;
  (o.vlines || []).forEach(v => { if (v.x >= xmin && v.x <= xmax) g += `<line x1="${X(v.x)}" x2="${X(v.x)}" y1="${T}" y2="${H - B}" stroke="${v.color || '#334155'}" stroke-dasharray="4 4" stroke-width="1.5"/><text x="${X(v.x) + 5}" y="${T + 12}" class="ann" fill="${v.color || '#334155'}">${v.label}</text>`; });
  o.series.forEach(s => {
    const d = s.ys.map((y, i) => (i ? 'L' : 'M') + X(xs[i]).toFixed(1) + ',' + Y(y).toFixed(1)).join('');
    g += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.6" ${s.dash ? 'stroke-dasharray="6 5"' : ''} stroke-linejoin="round"/>`;
    if (s.dots) s.ys.forEach((y, i) => { g += `<circle cx="${X(xs[i])}" cy="${Y(y)}" r="3.5" fill="${s.color}"><title>${s.name}: ${fmt(y)}</title></circle>`; });
  });
  (o.points || []).forEach(p => { g += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="6" fill="${p.color || '#111'}" stroke="#fff" stroke-width="2"/><text x="${X(p.x) + 9}" y="${Y(p.y) - 9}" class="ann" fill="${p.color || '#111'}">${p.label || ''}</text>`; });
  g += `<text x="${(L + W - R) / 2}" y="${H - 6}" class="axl" text-anchor="middle">${o.xLabel || ''}</text>`;
  g += `<text transform="translate(14,${(T + H - B) / 2}) rotate(-90)" class="axl" text-anchor="middle">${o.yLabel || ''}</text>`;
  const legend = `<div class="legend">${o.series.map(s => `<span><i style="background:${s.color}"></i>${s.name}</span>`).join('')}</div>`;
  el.innerHTML = legend + `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img">${g}</svg>`;
}
/* barChart(el,{cats:[], series:[{name,color,vals}], yFmt}) grouped bars */
function barChart(el, o) {
  const W = 640, H = 280, L = 62, R = 12, T = 22, B = 40;
  let ymax = 0, ymin = 0;
  o.series.forEach(s => s.vals.forEach(v => { ymax = Math.max(ymax, v); ymin = Math.min(ymin, v); }));
  let nT; ({ ymin, ymax, nT } = niceRange(ymin, ymax * 1.08));
  const Y = y => T + (1 - (y - ymin) / (ymax - ymin)) * (H - T - B);
  const fmt = o.yFmt || shortNum;
  const gw = (W - L - R) / o.cats.length, bw = Math.min(54, gw * 0.75 / o.series.length);
  let g = '';
  for (let i = 0; i <= nT; i++) { const v = ymin + (ymax - ymin) * i / nT; g += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" class="grid"/><text x="${L - 8}" y="${Y(v) + 4}" class="ax" text-anchor="end">${fmt(v)}</text>`; }
  o.cats.forEach((c, ci) => {
    const x0 = L + gw * ci + (gw - bw * o.series.length) / 2;
    o.series.forEach((s, si) => {
      const v = s.vals[ci], y1 = Y(Math.max(0, v)), y2 = Y(Math.min(0, v));
      const col = Array.isArray(s.color) ? s.color[ci] : s.color;
      g += `<rect x="${x0 + si * bw + 2}" y="${y1}" width="${bw - 4}" height="${Math.max(1, y2 - y1)}" rx="3" fill="${col}"><title>${s.name}: ${fmt(v)}</title></rect>`;
      g += `<text x="${x0 + si * bw + bw / 2}" y="${v >= 0 ? y1 - 5 : y2 + 13}" class="bv" text-anchor="middle">${fmt(v)}</text>`;
    });
    g += `<text x="${L + gw * ci + gw / 2}" y="${H - B + 18}" class="ax" text-anchor="middle">${c}</text>`;
  });
  if (ymin < 0) g += `<line x1="${L}" x2="${W - R}" y1="${Y(0)}" y2="${Y(0)}" class="zero"/>`;
  const legend = o.series.length > 1 ? `<div class="legend">${o.series.map(s => `<span><i style="background:${Array.isArray(s.color) ? s.color[0] : s.color}"></i>${s.name}</span>`).join('')}</div>` : '';
  el.innerHTML = legend + `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img">${g}</svg>`;
}
/* horizontal stacked bar: parts [{label,value,color}] */
function stackBar(parts, total) {
  const t = total || parts.reduce((a, p) => a + Math.max(0, p.value), 0) || 1;
  return `<div class="stack">${parts.map(p => `<div class="stack-seg" style="width:${Math.max(0, p.value) / t * 100}%;background:${p.color}" title="${p.label}: ${inr(p.value)}"><span>${p.value / t > 0.12 ? p.label : ''}</span></div>`).join('')}</div>`;
}
/* gauge bar with benchmark marker */
function gauge(value, max, bench, label, good) {
  const w = Math.min(100, Math.max(0, value / max * 100)), b = bench / max * 100;
  return `<div class="gauge"><div class="g-track"><div class="g-fill ${good ? 'ok' : 'bad'}" style="width:${w}%"></div><div class="g-bench" style="left:${b}%"><span>${label}</span></div></div></div>`;
}

/* ---------- quizzes ---------- */
function quiz(id, qs) { Course.quizzes[id] = qs; return `<div class="quiz" data-quiz="${id}"></div>`; }
function mountQuiz(el) {
  const id = el.dataset.quiz, qs = Course.quizzes[id]; let answered = 0, correct = 0;
  el.innerHTML = `<div class="quiz-bar"><span>Score <b class="qs">0</b> / ${qs.length}</span><span class="q-best"></span></div>` +
    qs.map((q, i) => `<div class="q" data-i="${i}"><div class="q-prompt"><span class="q-num">Q${i + 1}</span><span>${q.q}</span></div><div class="q-opts">${q.o.map((o, j) => `<button class="q-opt" data-j="${j}">${o}</button>`).join('')}</div><div class="q-exp" hidden></div></div>`).join('') +
    `<div class="quiz-end" hidden></div><button class="btn ghost q-reset">↺ Reset quiz</button>`;
  const best = Store.get('quiz:' + id);
  if (best != null) el.querySelector('.q-best').textContent = `Best so far: ${best}/${qs.length}`;
  el.querySelectorAll('.q').forEach(qEl => {
    const q = qs[+qEl.dataset.i];
    qEl.querySelectorAll('.q-opt').forEach(b => b.onclick = () => {
      if (qEl.dataset.done) return; qEl.dataset.done = '1';
      const j = +b.dataset.j, ok = j === q.a;
      qEl.querySelectorAll('.q-opt').forEach(x => { x.disabled = true; if (+x.dataset.j === q.a) x.classList.add('correct'); });
      if (!ok) b.classList.add('wrong');
      answered++; if (ok) correct++;
      const ex = qEl.querySelector('.q-exp'); ex.hidden = false;
      ex.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${q.e}`;
      el.querySelector('.qs').textContent = correct;
      if (answered === qs.length) {
        const prev = Store.get('quiz:' + id); if (prev == null || correct > prev) Store.set('quiz:' + id, correct);
        const end = el.querySelector('.quiz-end'); end.hidden = false;
        const r = correct / qs.length;
        end.innerHTML = r === 1 ? '🏆 Perfect score — you own this week.' : r >= 0.7 ? `👏 ${correct}/${qs.length}. Solid! Re-read the explanations for the ones you missed.` : `📚 ${correct}/${qs.length}. Review this week’s sections and try again.`;
        buildNav();
      }
    });
  });
  el.querySelector('.q-reset').onclick = () => mountQuiz(el);
}

/* ---------- sorting games ---------- */
function sortGame(id, buckets, items) { Course.games[id] = { buckets, items }; return `<div class="sortgame" data-game="${id}"></div>`; }
function mountSort(el) {
  const { buckets, items } = Course.games[el.dataset.game]; let done = 0, right = 0;
  el.innerHTML = `<div class="sg-score">Correct: <b>0</b> / ${items.length}</div>` + items.map((it, i) => `<div class="sg-row" data-i="${i}"><div class="sg-item">${it.t}</div><div class="sg-btns">${buckets.map((b, j) => `<button data-j="${j}">${b}</button>`).join('')}</div><div class="sg-why" hidden></div></div>`).join('') + `<button class="btn ghost sg-reset">↺ Shuffle & retry</button>`;
  el.querySelectorAll('.sg-row').forEach(row => {
    const it = items[+row.dataset.i];
    row.querySelectorAll('button').forEach(b => b.onclick = () => {
      if (row.dataset.done) return; row.dataset.done = '1';
      const ok = +b.dataset.j === it.a; done++; if (ok) right++;
      row.querySelectorAll('button').forEach(x => { x.disabled = true; if (+x.dataset.j === it.a) x.classList.add('correct'); });
      if (!ok) b.classList.add('wrong');
      row.classList.add(ok ? 'is-ok' : 'is-bad');
      const w = row.querySelector('.sg-why'); w.hidden = false; w.innerHTML = (ok ? '✓ ' : '✗ ') + it.why;
      el.querySelector('.sg-score b').textContent = right;
    });
  });
  el.querySelector('.sg-reset').onclick = () => { items.sort(() => Math.random() - 0.5); mountSort(el); };
}

/* ---------- storage (best-effort, per browser) ---------- */
const Store = {
  get(k) { try { const v = localStorage.getItem('fa-hub:' + k); return v == null ? null : JSON.parse(v); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem('fa-hub:' + k, JSON.stringify(v)); } catch (e) { } }
};

/* ---------- navigation / routing ---------- */
function buildNav() {
  const nav = $('#nav'); if (!nav) return;
  const visited = Store.get('visited') || {};
  const cur = (location.hash || '#home').slice(1);
  let h = '';
  const loose = Course.sections.filter(s => !s.week);
  const linkFor = s => `<a href="#${s.id}" class="${s.id === cur ? 'active' : ''} ${visited[s.id] ? 'seen' : ''}"><span class="dot"></span>${s.short || s.title}</a>`;
  h += loose.filter(s => !s.end).map(linkFor).join('');
  Object.values(Course.weeks).sort((a, b) => a.n - b.n).forEach(w => {
    const secs = Course.sections.filter(s => s.week === w.n);
    const seen = secs.filter(s => visited[s.id]).length;
    const open = secs.some(s => s.id === cur) || Store.get('open:' + w.n);
    h += `<details class="wk" data-w="${w.n}" ${open ? 'open' : ''}><summary><span class="wk-n">W${w.n}</span><span class="wk-t">${w.title}</span>${w.status === 'soon' ? '<span class="soon">soon</span>' : `<span class="wk-p">${seen}/${secs.length}</span>`}</summary>` +
      (w.status === 'soon' ? `<div class="nav-soon">${w.blurb}</div>` : secs.map(linkFor).join('')) + `</details>`;
  });
  h += loose.filter(s => s.end).map(linkFor).join('');
  nav.innerHTML = h;
  nav.querySelectorAll('details.wk > summary').forEach(sm => sm.addEventListener('click', () => { const d = sm.parentElement; Store.set('open:' + d.dataset.w, !d.open); }));
}
function route() {
  const id = (location.hash || '#home').slice(1);
  const s = Course.sections.find(x => x.id === id) || Course.sections[0];
  render(s);
}
function render(s) {
  const main = $('#main');
  const list = Course.sections;
  const i = list.indexOf(s), prev = list[i - 1], next = list[i + 1];
  const w = s.week ? Course.weeks[s.week] : null;
  const head = s.hideHead ? '' : `<header class="sec-head">${w ? `<div class="crumb">Week ${w.n} · ${w.title}</div>` : ''}<h1>${s.title}</h1>${s.goals ? `<div class="goals"><div class="goals-h">By the end of this section you can</div><ul>${s.goals.map(g => `<li>${g}</li>`).join('')}</ul></div>` : ''}</header>`;
  const pager = `<nav class="pager">${prev ? `<a href="#${prev.id}" class="pg prev"><small>← Previous</small><span>${prev.title}</span></a>` : '<span></span>'}${next ? `<a href="#${next.id}" class="pg next"><small>Next →</small><span>${next.title}</span></a>` : '<span></span>'}</nav>`;
  main.innerHTML = `<article class="sec">${head}${s.html}</article>${pager}`;
  $$('.quiz', main).forEach(mountQuiz);
  $$('.sortgame', main).forEach(mountSort);
  try { s.init && s.init(main); } catch (e) { console.error('init failed for', s.id, e); }
  const visited = Store.get('visited') || {}; visited[s.id] = 1; Store.set('visited', visited);
  buildNav();
  document.body.classList.remove('nav-open');
  window.scrollTo(0, 0); main.focus({ preventScroll: true });
  document.title = (s.id === 'home' ? '' : s.title + ' · ') + 'BDM Learning Hub';
}
function boot() {
  buildNav();
  window.addEventListener('hashchange', route);
  $('#menu-btn').onclick = () => document.body.classList.toggle('nav-open');
  $('#scrim').onclick = () => document.body.classList.remove('nav-open');
  route();
}

/* ---------- practice bank (questions parsed from the BDM question bank) ---------- */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function addBank(w) {
  const qs = (typeof BANK !== 'undefined' && BANK[w]) || [];
  if (!qs.length) return;
  const levels = [...new Set(qs.map(q => q.lv))];
  addSection({
    id: `w${w}-bank`, week: w, title: `Week ${w} practice bank`, short: `📚 Practice bank (${qs.length})`,
    html: `<p class="lead">${qs.length} exam-style questions from your BDM question bank, each with a worked explanation. Answers are saved in this browser, so you can come back and continue.</p>
<div class="widget" id="bk"><div class="w-title"><span class="w-badge">Practice</span>Week ${w} question bank</div>
<div class="ctls">${levels.length > 1 ? selectIn('bk-lv', 'Filter by level', [['all', 'All levels'], ...levels.map(l => [l, l])], 'all') : ''}${selectIn('bk-show', 'Show', [['all', 'All questions'], ['todo', 'Unanswered only'], ['wrong', 'Ones I got wrong']], 'all')}</div>
<div class="btns"><button class="btn ghost" id="bk-shuf">🔀 Shuffle order</button><button class="btn ghost" id="bk-reset">↺ Clear my answers</button></div>
<div class="quiz-bar"><span>Answered <b id="bk-n">0</b>/${qs.length} · Correct <b id="bk-c">0</b></span><span id="bk-pct"></span></div>
<div id="bk-list"></div><div class="btns" id="bk-pg" style="justify-content:center"></div></div>`,
    init(root) {
      const W = root.querySelector('#bk'), key = 'bank:' + w;
      let ans = Store.get(key) || {}, order = qs.map((_, i) => i), page = 0;
      const per = 10;
      const filtered = () => {
        const lv = W.querySelector('#bk-lv') ? W.querySelector('#bk-lv').value : 'all', sh = W.querySelector('#bk-show').value;
        return order.filter(i => (lv === 'all' || qs[i].lv === lv) && (sh === 'all' || (sh === 'todo' ? ans[i] == null : ans[i] != null && ans[i] !== qs[i].a)));
      };
      const stats = () => {
        const n = Object.keys(ans).length, c = Object.keys(ans).filter(i => ans[i] === qs[i].a).length;
        W.querySelector('#bk-n').textContent = n; W.querySelector('#bk-c').textContent = c;
        W.querySelector('#bk-pct').textContent = n ? `${Math.round(c / n * 100)}% accuracy` : '';
      };
      const card = i => {
        const q = qs[i], a = ans[i], done = a != null;
        return `<div class="q" data-i="${i}"><div class="q-prompt"><span class="q-num">Q${i + 1}</span><span>${q.t ? `<small style="color:var(--teal);display:block;font-weight:700">${esc(q.t)}</small>` : ''}${esc(q.q)}</span></div>
<div class="q-opts">${q.o.map((o, j) => `<button class="q-opt ${done && j === q.a ? 'correct' : ''} ${done && j === a && a !== q.a ? 'wrong' : ''}" data-j="${j}" ${done ? 'disabled' : ''}><b>${'ABCDEF'[j]}.</b> ${esc(o)}</button>`).join('')}</div>
<div class="q-exp" ${done ? '' : 'hidden'}><b>${a === q.a ? 'Correct.' : 'Answer: ' + 'ABCDEF'[q.a] + '.'}</b> ${q.e.length ? q.e.map(esc).join('<br>') : ''}</div>
<div style="font-size:12px;color:var(--muted);margin-top:6px">${esc(q.lv)}</div></div>`;
      };
      const draw = () => {
        const list = filtered(), pages = Math.max(1, Math.ceil(list.length / per));
        page = Math.min(page, pages - 1);
        const slice = list.slice(page * per, page * per + per);
        W.querySelector('#bk-list').innerHTML = slice.length ? slice.map(card).join('') : '<div class="msg">Nothing to show for this filter. 🎉</div>';
        W.querySelector('#bk-pg').innerHTML = pages > 1 ? Array.from({ length: pages }, (_, p) => `<button class="btn ${p === page ? '' : 'ghost'}" data-p="${p}" style="min-width:44px">${p + 1}</button>`).join('') : '';
        W.querySelectorAll('#bk-pg button').forEach(b => b.onclick = () => { page = +b.dataset.p; draw(); W.scrollIntoView({ behavior: 'smooth' }); });
        W.querySelectorAll('#bk-list .q').forEach(el => el.querySelectorAll('.q-opt').forEach(b => b.onclick = () => {
          const i = +el.dataset.i; if (ans[i] != null) return;
          ans[i] = +b.dataset.j; Store.set(key, ans);
          el.outerHTML = card(i); stats(); draw();
        }));
        stats();
      };
      W.querySelector('#bk-shuf').onclick = () => { order.sort(() => Math.random() - 0.5); page = 0; draw(); };
      W.querySelector('#bk-reset').onclick = () => { ans = {}; Store.set(key, ans); page = 0; draw(); };
      W.querySelectorAll('select').forEach(s => s.onchange = () => { page = 0; draw(); });
      draw();
    }
  });
}
