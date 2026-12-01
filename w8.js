/* ================= WEEK 8 — Case Study: Ashok Leyland FY2025 ================= */
addWeek(8, 'Case Study: Ashok Leyland', 'A real annual report, end to end: navigate it, simplify the statements, compute every ratio, benchmark against industry and history, and tell the story.');

/* Case data (₹ crore, FY ended 31 March 2025, as used in the lecture) */
const AL = {
  rev: 38753, opex: 33822, ebitda: 4931, dep: 719, int: 217, oth: 353, pbt: 4348, tax: 1045, pat: 3303,
  ta: 25525, eq: 11518, ltd: 1435, ocl: 12572, ppe: 4460, cwip: 276, inv: 2957, dr: 2887, cash: 14945,
  avgDr: 3228, eps: 11.25, price: 180, dps: 6.25
};
/* Ratio table: FY24, FY25, industry (null = not given in the lecture) */
const ALR = [
  { k: 'npm', n: 'Net profit margin', f: 'PAT ÷ Revenue', w: '3,303 ÷ 38,753', u: '%', fy24: 6.82, fy25: 8.52, ind: 6.5, up: true },
  { k: 'roa', n: 'Return on assets', f: 'PAT ÷ Total assets', w: '3,303 ÷ 25,525', u: '%', fy24: 11, fy25: 12.94, ind: null, up: true },
  { k: 'roe', n: 'Return on equity', f: 'PAT ÷ Shareholders’ equity', w: '3,303 ÷ 11,518', u: '%', fy24: 29.7, fy25: 28.68, ind: 18, up: true },
  { k: 'dtr', n: 'Debtors turnover', f: 'Revenue ÷ Average debtors', w: '38,753 ÷ 3,228', u: '×', fy24: 10, fy25: 12, ind: null, up: true },
  { k: 'atr', n: 'Asset turnover', f: 'Revenue ÷ Total assets', w: '38,753 ÷ 25,525', u: '×', fy24: null, fy25: 1.52, ind: null, up: true, note: 'steady vs FY24' },
  { k: 'itr', n: 'Inventory turnover', f: 'Cost of materials (COGS) ÷ Average inventory', w: 'as computed in class', u: '×', fy24: null, fy25: 8.99, ind: null, up: true, note: 'steady ≈ 9× vs FY24; above industry' },
  { k: 'pe', n: 'P/E multiple', f: 'Market price ÷ EPS', w: '180 ÷ 11.25', u: '×', fy24: 14, fy25: 16, ind: null, up: null, note: 'industry P/E is higher' },
  { k: 'dy', n: 'Dividend yield', f: 'DPS ÷ Market price', w: '6.25 ÷ 180', u: '%', fy24: null, fy25: 3.47, ind: null, up: true, note: 'about 3.5–4% in both years' },
  { k: 'de', n: 'Debt-equity', f: 'Long-term debt ÷ Equity', w: '1,435 ÷ 11,518', u: '', fy24: 0.26, fy25: 0.12, ind: 0.5, up: false },
  { k: 'icr', n: 'Interest coverage', f: 'EBITDA ÷ Finance cost', w: '4,931 ÷ 217', u: '×', fy24: 18.5, fy25: 22.73, ind: null, up: true },
  { k: 'cr', n: 'Current ratio', f: 'Current assets ÷ Current liabilities', w: '20,789 ÷ 12,572', u: '', fy24: 1.1, fy25: 1.65, ind: null, up: true },
  { k: 'qr', n: 'Quick ratio', f: '(Current assets − Inventory) ÷ Current liabilities', w: '17,832 ÷ 12,572', u: '', fy24: 0.85, fy25: 1.42, ind: null, up: true }
];
const fmtR = (v, u) => v == null ? '—' : u === '%' ? num(v, 2) + '%' : num(v, 2) + (u || '');

/* waterfall chart for the simplified P&L */
function waterfall(el, steps) {
  const W = 680, H = 320, L = 66, R = 10, T = 22, B = 58;
  let run = 0, max = 0; const bars = steps.map(s => {
    let y0, y1; if (s.total) { y0 = 0; y1 = s.v; run = s.v; } else { y0 = run; y1 = run + s.v; run = y1; }
    max = Math.max(max, y0, y1); return { ...s, y0, y1 };
  });
  max = niceMax(max * 1.08);
  const Y = v => T + (1 - v / max) * (H - T - B), bw = (W - L - R) / bars.length;
  let g = '';
  for (let i = 0; i <= 4; i++) { const v = max * i / 4; g += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" class="grid"/><text x="${L - 8}" y="${Y(v) + 4}" class="ax" text-anchor="end">${num(v, 0)}</text>`; }
  bars.forEach((b, i) => {
    const x = L + i * bw + bw * 0.14, w = bw * 0.72, top = Y(Math.max(b.y0, b.y1)), h = Math.max(2, Math.abs(Y(b.y0) - Y(b.y1)));
    const col = b.total ? (b.c || '#16202f') : b.v >= 0 ? PALETTE.green : PALETTE.red;
    g += `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="3" fill="${col}"><title>${b.l}: ${num(b.v, 0)}</title></rect>`;
    g += `<text x="${x + w / 2}" y="${top - 5}" class="bv" text-anchor="middle">${b.total ? '' : b.v > 0 ? '+' : '−'}${num(Math.abs(b.v), 0)}</text>`;
    if (i < bars.length - 1 && !bars[i + 1].total) g += `<line x1="${x + w}" x2="${x + bw}" y1="${Y(b.y1)}" y2="${Y(b.y1)}" stroke="#94a3b8" stroke-dasharray="3 3"/>`;
    const words = b.l.split(' '); const mid = Math.ceil(words.length / 2);
    g += `<text x="${x + w / 2}" y="${H - B + 16}" class="ax" text-anchor="middle">${words.slice(0, mid).join(' ')}</text><text x="${x + w / 2}" y="${H - B + 30}" class="ax" text-anchor="middle">${words.slice(mid).join(' ')}</text>`;
  });
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Profit waterfall">${g}</svg>`;
}

/* ---------- 8.1 Navigating an annual report ---------- */
addSection({
  id: 'w8-report', week: 8, title: 'Navigating an annual report', short: 'Reading an annual report',
  goals: ['Name the key parts of an annual report and which ones are must-reads', 'Explain consolidated vs standalone statements', 'Know what to watch for in the notes and the auditor’s report'],
  html: `
<p class="lead">Week 8 is one long case study: a real company, <b>Ashok Leyland Ltd</b>, the Indian commercial-vehicle maker, analysed step by step using its annual report for the year ended <b>31 March 2025</b>. Everything from Weeks 5–7 comes together here.</p>
${callout('tip', 'Don’t panic at 300 pages', 'An annual report is often a 200–300 page book. <b>You don’t need to read every page</b> to judge a company’s financial health. You need to know where to look.')}

<h2>Who has to publish one?</h2>
${cards([
  { cls: 'a', h: 'Public (listed) companies', b: 'Listed on a stock exchange, so <b>SEBI</b> rules apply. They report <b>every quarter</b>, plus a half-year report and the annual report.' },
  { cls: 'l', h: 'Private companies', b: 'Must still file annual reports (their financial statements) with the <b>Registrar of Companies</b>. Anyone can get them for a nominal fee.' }
])}

<h2>What’s inside, and what to read</h2>
${table(['Part of the report', 'What it tells you', 'Priority'], [
  ['<b>Financial statements</b>: P&L, balance sheet, cash flow', 'The numbers. The cash flow statement splits into operating, investing and financing activities.', verdict('ok', 'Must read')],
  ['<b>MD&A</b> (management discussion &amp; analysis)', 'Management’s summary of results, challenges and strategy, with lots of forward-looking statements. A direct input to your analysis.', verdict('ok', 'Must read')],
  ['<b>Directors’ / chairperson’s report</b>', 'A one or two page letter on what happened, why, and the outlook for the company and the industry.', verdict('ok', 'Must read')],
  ['<b>Notes to accounts</b>', 'Detail behind each number. Scan for anything unusual, especially contingent liabilities.', verdict('mid', 'Scan')],
  ['<b>Auditor’s report</b>', 'Is the auditor <b>qualifying</b> (questioning) the accounts? Are the qualifications material or negative?', verdict('mid', 'Scan')],
  ['<b>Corporate governance report</b>', 'Audit and governance committees, and how they work.', verdict('mid', 'Good to read')]
])}

<h2>Consolidated vs standalone</h2>
${cards([
  { cls: 'g', h: 'Consolidated: start here', b: 'The parent company <b>combined with all its subsidiaries</b> (5, 10 or more). This gives the big-picture view of the whole group.' },
  { cls: 'x', h: 'Standalone: later, if needed', b: 'The parent company on its own. Look at it only after the consolidated picture is clear.' }
])}
${callout('note', 'A detail in the case figures', 'Your professor’s advice is to start with consolidated statements. The figures used in the lecture (revenue ₹38,753 cr, PAT ₹3,303 cr) match Ashok Leyland’s <b>standalone</b> FY25 results; the consolidated group, which includes its subsidiaries, is larger. The method is exactly the same either way. This hub uses the lecture’s numbers so they match your class.')}

<h2>Red flags to scan for</h2>
${cards([
  { cls: 'x', h: 'Contingent liabilities', b: 'Liabilities <b>not yet incurred</b> that might become real, e.g. court cases worth hundreds of crores filed against the company. They appear in the notes to accounts.' },
  { cls: 'x', h: 'Auditor qualifications', b: 'The auditor raising doubts about the accounts. Check how serious the qualifications are.' },
  { cls: 'x', h: 'Exceptional items', b: 'One-off, out-of-the-ordinary gains or losses in the P&L. Compare with the last two years to see whether they are in line.' }
])}

<h3>Sort it: where in the annual report would you look?</h3>
${sortGame('w8-where', ['Financial statements', 'MD&A / Directors’ report', 'Notes & auditor’s report'], [
  { t: 'This year’s revenue from operations', a: 0, why: 'A line item in the statement of profit and loss.' },
  { t: 'Why margins improved: softer steel prices', a: 1, why: 'Management explains the reasons behind the numbers in the MD&A.' },
  { t: 'Court cases worth ₹500 cr filed against the company', a: 2, why: 'Contingent liabilities are disclosed in the notes to accounts.' },
  { t: 'The chairperson’s outlook for the CV industry', a: 1, why: 'The directors’ / chairperson’s report gives the high-level outlook.' },
  { t: 'Whether the accounts give a true and fair view', a: 2, why: 'That is the auditor’s opinion, in the auditor’s report.' },
  { t: 'Cash spent buying plant & machinery', a: 0, why: 'Cash flow from investing activities, in the cash flow statement.' },
  { t: 'The company’s strategy for export markets', a: 1, why: 'Strategy and forward-looking statements sit in the MD&A.' }
])}
`
});

/* ---------- 8.2 Simplify the statements ---------- */
addSection({
  id: 'w8-simplify', week: 8, title: 'Step 1: simplify the statements', short: 'Step 1 · Simplify statements',
  goals: ['Reduce a detailed P&L to about seven lines', 'Compute EBITDA and explain why other income is excluded', 'Reduce the balance sheet to its key blocks, including CWIP'],
  html: `
<p class="lead">The published statements have dozens of lines. An analyst first <b>simplifies</b> them, picking only the items that matter for analysis. Each simplified statement fits in 6–8 rows.</p>
${steps([
  { t: 'Simplify', d: 'P&L and balance sheet' },
  { t: 'Read', d: 'MD&A and directors’ report' },
  { t: 'Compute', d: 'All the ratios' },
  { t: 'Compare', d: '4A: vs industry · 4B: vs history' },
  { t: 'Conclude', d: 'Link the numbers to the business story' }
])}

<h2>The simplified income statement (FY25, ₹ crore)</h2>
<div class="widget" id="w8-wf"><div class="w-title"><span class="w-badge">Chart</span>From revenue to profit after tax</div><div id="wf-chart"></div></div>
${table(['Line', '₹ crore', 'Where it comes from'], [
  ['Revenue from operations', '38,753', 'Top line. Other income is <b>excluded</b>.'],
  ['− Operating expenses', '33,822', 'Materials + purchases + change in inventory + employee costs + other operating expenses'],
  ['<b>= EBITDA</b>', '<b>4,931</b>', 'Earnings before interest, tax, depreciation &amp; amortisation (12.7% of revenue)'],
  ['− Depreciation', '719', 'From the P&L'],
  ['− Finance cost (interest)', '217', '₹216.91 cr, rounded'],
  ['+ Other income &amp; exceptional items (net)', '≈ 353', 'Balancing figure, see note below'],
  ['<b>= Profit before tax</b>', '<b>≈ 4,348</b>', ''],
  ['− Tax (net of deferred tax credit)', '≈ 1,045', 'Gross tax minus deferred tax credit'],
  ['<b>= Profit after tax (PAT)</b>', '<b>3,303</b>', 'The bottom line']
], 'num')}
${formula('EBITDA', 'EBITDA = Revenue from operations − Operating expenses', 'Operating expenses <b>exclude</b> depreciation, interest and tax. Your professor calls EBITDA the company’s <b>gross profit</b> (its operating profit), and PAT its <b>net profit</b>.')}
${callout('warn', 'Why leave out other income?', 'Other income (e.g. interest on investments) doesn’t come from <b>operations</b>. If it is a big share of revenue (10–15% is already significant), it can make a weak core business look healthy. That’s why EBITDA starts from revenue <i>from operations</i> only.')}
${callout('note', 'Making the numbers tie', 'In the lecture, depreciation and interest are deducted from EBITDA and then tax, but the other-income line isn’t shown. To get from 4,931 − 719 − 217 = 3,995 to the reported PAT of 3,303 with tax of about 1,045, roughly <b>₹353 cr of other income and exceptional items</b> must be added back. That is shown above as a balancing figure.')}

<h2>The simplified balance sheet (31 March 2025, ₹ crore)</h2>
<div class="split">
${table(['Liabilities & equity', '₹ cr'], [['Shareholders’ equity (net worth)', '11,518'], ['Long-term debt (borrowings + lease + contract liabilities)', '1,435'], ['Other (current) liabilities', '12,572'], ['<b>Total</b>', '<b>25,525</b>']], 'num')}
${table(['Assets', '₹ cr'], [['Fixed assets: PPE 4,460 + CWIP 276', '4,736'], ['Inventory', '2,957'], ['Debtors (trade receivables)', '2,887'], ['Cash &amp; other assets (balancing)', '14,945'], ['<b>Total</b>', '<b>25,525</b>']], 'num')}
</div>
<div class="widget" id="w8-bs"><div class="w-title"><span class="w-badge">Chart</span>Where the money comes from vs where it goes</div><div id="bs-bars"></div></div>
${cards([
  { cls: 'a', h: 'CWIP: capital work in progress', b: 'Equipment and machinery <b>being installed</b> but not yet in use. Once complete it moves into property, plant &amp; equipment. Ashok Leyland’s ₹276 cr of CWIP shows it is <b>expanding</b>.' },
  { cls: 'e', h: 'Goodwill', b: 'An <b>intangible asset</b> (like a brand) that shows up on the balance sheet. Intangibles matter a lot when companies are bought or sold.' }
])}
${callout('exam', 'Always two years', 'Every annual report shows the current year <b>and</b> the previous year side by side (FY25 and FY24). That is what makes Step 4B, the history check, possible.')}
`,
  init(root) {
    waterfall(root.querySelector('#wf-chart'), [
      { l: 'Revenue', v: AL.rev, total: true, c: PALETTE.teal }, { l: 'Operating expenses', v: -AL.opex }, { l: 'EBITDA', v: AL.ebitda, total: true, c: PALETTE.blue },
      { l: 'Depreciation', v: -AL.dep }, { l: 'Interest', v: -AL.int }, { l: 'Other income (net)', v: AL.oth }, { l: 'PBT', v: AL.pbt, total: true, c: PALETTE.violet },
      { l: 'Tax', v: -AL.tax }, { l: 'PAT', v: AL.pat, total: true, c: '#16202f' }
    ]);
    root.querySelector('#bs-bars').innerHTML = '<p style="margin:4px 0 0;font-weight:600;font-size:14px">Sources of funds</p>' +
      stackBar([{ label: 'Equity 11,518', value: AL.eq, color: PALETTE.violet }, { label: 'LT debt', value: AL.ltd, color: PALETTE.amber }, { label: 'Other liabilities 12,572', value: AL.ocl, color: '#f59e0b' }], AL.ta) +
      '<p style="margin:10px 0 0;font-weight:600;font-size:14px">Application of funds</p>' +
      stackBar([{ label: 'Fixed 4,736', value: AL.ppe + AL.cwip, color: PALETTE.blue }, { label: 'Inventory', value: AL.inv, color: '#60a5fa' }, { label: 'Debtors', value: AL.dr, color: '#93c5fd' }, { label: 'Cash & other 14,945', value: AL.cash, color: PALETTE.teal }], AL.ta) +
      '<div class="msg">Long-term debt is a <b>thin sliver</b> (₹1,435 cr of ₹25,525 cr). The business is funded mostly by equity and operating liabilities, which is the first hint of the low debt-equity ratio coming in Step 3.</div>';
  }
});

/* ---------- 8.3 Compute the ratios ---------- */
addSection({
  id: 'w8-ratios', week: 8, title: 'Steps 2 & 3: read the reports, compute the ratios', short: 'Steps 2–3 · Compute ratios',
  goals: ['Know what to note from the MD&A and directors’ report', 'Compute all 12 ratios for Ashok Leyland FY25', 'Spot where the case uses a different formula variant from Week 7'],
  html: `
<h2>Step 2: read the MD&A and directors’ report</h2>
<p>Before touching ratios, <b>read the narrative and make notes</b>. What happened in the industry? What challenges did the company face (a war disrupting raw-material supply, an oil-price shock, inflation hurting demand)? What strategy did management follow? Underline the key points. Later you will <b>connect what you read with what you compute</b>, which is the analyst’s real job.</p>

<h2>Step 3: compute the ratios</h2>
<p class="lead">Click any ratio card to see the formula, the numbers plugged in and what it means.</p>
<div class="widget" id="w8-rc"><div class="w-title"><span class="w-badge">Try it</span>Ashok Leyland FY25 ratio cards</div>
<div class="seg" id="rc-seg"><button data-g="all" class="on">All</button><button data-g="prof">Profitability</button><button data-g="eff">Efficiency</button><button data-g="mkt">Market</button><button data-g="solv">Solvency</button><button data-g="liq">Liquidity</button></div>
<div class="cards" id="rc-cards"></div><div id="rc-detail"></div></div>

${callout('warn', 'Formula variants in this case: know both', `<ul>
<li><b>Interest coverage</b>: the case uses <b>EBITDA ÷ finance cost</b> = 4,931 ÷ 217 = <b>22.7×</b>. The Week 7 formula, (PAT + interest + depreciation) ÷ interest, gives (3,303 + 217 + 719) ÷ 217 ≈ <b>19.5×</b>. Both say “very safe.”</li>
<li><b>Debtors turnover</b>: the case uses <b>total revenue ÷ average debtors</b>, where average = (opening + closing) ÷ 2 ≈ ₹3,228 cr. (Week 7 used credit sales; closing debtors works too.)</li>
<li><b>Inventory turnover</b>: the case uses <b>cost of materials (COGS) ÷ average inventory</b>, because inventory is held at cost. (Week 7 used total sales.)</li></ul>`)}
${formula('Average of a balance-sheet item', 'Average = ' + frac('Opening balance + Closing balance', '2'), 'Use averages when comparing a P&L flow (a whole year) with a balance-sheet stock (one date).')}

<h2>First impressions, before any comparison</h2>
${cards([
  { cls: 'r', h: 'Profitable', b: 'Margin ≈ 9%, ROA ≈ 13%, ROE ≈ 29%. ROE is <b>very healthy</b>.' },
  { cls: 'a', h: 'Efficient', b: 'Collects debtors 12× a year (about 30 days) and turns inventory about 9×.' },
  { cls: 'e', h: 'Barely borrowed', b: 'D/E of just <b>0.12</b>, far below 1:1 or 2:1. It is expanding (CWIP) <b>using its own funds</b>.' },
  { cls: 'g', h: 'Liquid', b: 'Current ratio 1.65 (above 1.33); quick ratio 1.42 (above 1).' }
])}
`,
  init(root) {
    const G = { npm: 'prof', roa: 'prof', roe: 'prof', dtr: 'eff', atr: 'eff', itr: 'eff', pe: 'mkt', dy: 'mkt', de: 'solv', icr: 'solv', cr: 'liq', qr: 'liq' };
    const MEAN = {
      npm: 'About ₹8.5 of every ₹100 of sales is left as profit after all costs and tax.',
      roa: 'Every ₹100 of assets earns about ₹13 of profit.',
      roe: 'Shareholders earn about 29% on their money, far above an FD at around 7%.',
      dtr: 'Debtors are collected 12 times a year: 365 ÷ 12 ≈ <b>30 days</b> to collect. The higher, the better.',
      atr: 'Each ₹1 of assets generates about ₹1.5 of sales.',
      itr: 'Inventory is sold and replaced about 9 times a year (roughly every 40 days). Faster turnover means less cash tied up in stock.',
      pe: 'Investors pay ₹16 for every ₹1 of annual earnings. EPS = PAT ÷ number of shares = ₹11.25.',
      dy: 'A shareholder earns about 3.5% a year in dividends without selling any shares. Your professor calls this quite healthy.',
      de: 'Only ₹0.12 of long-term debt for each ₹1 of equity: very lowly geared.',
      icr: 'Earnings cover the interest bill about 23 times: very little risk of failing to pay interest.',
      cr: 'Above the 1.33 benchmark: comfortable short-term liquidity.',
      qr: 'Even after excluding inventory (the hardest current asset to turn into cash), it’s above 1. Strong.'
    };
    const w = root.querySelector('#w8-rc'); let grp = 'all';
    const draw = () => {
      w.querySelector('#rc-cards').innerHTML = ALR.filter(r => grp === 'all' || G[r.k] === grp).map(r =>
        `<button class="card" data-k="${r.k}" style="text-align:left;cursor:pointer;font:inherit"><div class="card-h">${r.n}</div><div class="card-b"><span style="font-family:var(--serif);font-size:24px;font-weight:700;color:var(--ink)">${fmtR(r.fy25, r.u)}</span><br><small>${r.f}</small></div></button>`).join('');
      w.querySelectorAll('#rc-cards .card').forEach(c => c.onclick = () => {
        const r = ALR.find(x => x.k === c.dataset.k);
        w.querySelector('#rc-detail').innerHTML = formula(r.n, `${r.f} = ${r.w} = <b>${fmtR(r.fy25, r.u)}</b>`, MEAN[r.k]);
      });
    };
    w.querySelectorAll('#rc-seg button').forEach(b => b.onclick = () => { grp = b.dataset.g; w.querySelectorAll('#rc-seg button').forEach(x => x.classList.toggle('on', x === b)); w.querySelector('#rc-detail').innerHTML = ''; draw(); });
    draw();
  }
});

/* ---------- 8.4 Compare: industry & history ---------- */
addSection({
  id: 'w8-compare', week: 8, title: 'Step 4: compare with industry & history', short: 'Step 4 · Industry & history',
  goals: ['Benchmark Ashok Leyland against the industry average (4A)', 'Track its ratios from FY24 to FY25 (4B)', 'Read a lower P/E than peers correctly'],
  html: `
<p class="lead">A ratio on its own is only half the story. In Step 4 you compare it <b>across companies</b> (4A) and <b>across time</b> (4B).</p>

<h2>4A: Ashok Leyland vs the industry</h2>
<p>The “industry” is the average of the key commercial-vehicle competitors, such as Tata Motors, Eicher and Force Motors. The average <b>includes</b> Ashok Leyland itself.</p>
<div class="widget" id="w8-ind"><div class="w-title"><span class="w-badge">Chart</span>Ashok Leyland vs industry average</div><div class="split"><div id="ind-a"></div><div id="ind-b"></div></div></div>
${table(['Ratio', 'Ashok Leyland', 'Industry', 'Reading'], [
  ['Net profit margin', '8.5%', '6.5%', verdict('ok', 'Better') + ' Better pricing and cost control'],
  ['Debt-equity', '0.12', '0.5', verdict('ok', 'Better') + ' Far less debt than peers; plays it safe'],
  ['Return on equity', '29%', '18%', verdict('ok', 'Better') + ' Exceptional value for shareholders'],
  ['Inventory turnover', '≈ 9×', 'lower', verdict('ok', 'Better') + ' Moves its stock faster than the industry'],
  ['P/E multiple', '16×', 'higher', verdict('mid', 'Lower') + ' The market prices it more cheaply than peers']
])}
${callout('analyst', 'The P/E puzzle', 'Every fundamental ratio beats the industry, yet the P/E is <i>lower</i> than peers’. Your professor’s point: this is a signal to <b>look at the stock closely</b>, because fundamentally it looks cheaper than the industry average. (He stresses this isn’t investment advice; the course isn’t an investment course.)')}

<h2>4B: FY24 → FY25 (two years at least; three or four is better)</h2>
<div class="widget" id="w8-hist"><div class="w-title"><span class="w-badge">Try it</span>How the ratios moved</div>
<div class="seg" id="h-seg"><button data-g="pct" class="on">Returns (%)</button><button data-g="x">Turnover & multiples (×)</button><button data-g="safe">Solvency & liquidity</button></div>
<div id="h-chart"></div></div>
<div id="h-table"></div>
${callout('exam', 'Don’t over-read small moves', 'ROE moved from 29.7% to 28.7%. That isn’t a decline worth worrying about; it means returns are <b>stable and consistent</b>. Look for big moves and clear trends.')}
`,
  init(root) {
    barChart(root.querySelector('#ind-a'), { cats: ['Net margin %', 'ROE %'], series: [{ name: 'Ashok Leyland', color: PALETTE.teal, vals: [8.52, 28.68] }, { name: 'Industry', color: PALETTE.slate, vals: [6.5, 18] }], yFmt: v => num(v, 1) });
    barChart(root.querySelector('#ind-b'), { cats: ['Debt-equity (lower = safer)'], series: [{ name: 'Ashok Leyland', color: PALETTE.teal, vals: [0.12] }, { name: 'Industry', color: PALETTE.slate, vals: [0.5] }], yFmt: v => num(v, 2) });
    const groups = { pct: ['npm', 'roa', 'roe'], x: ['dtr', 'pe', 'icr'], safe: ['de', 'cr', 'qr'] };
    const w = root.querySelector('#w8-hist');
    const draw = g => {
      const rs = groups[g].map(k => ALR.find(r => r.k === k));
      barChart(w.querySelector('#h-chart'), { cats: rs.map(r => r.n), series: [{ name: 'FY2024', color: '#94a3b8', vals: rs.map(r => r.fy24) }, { name: 'FY2025', color: PALETTE.teal, vals: rs.map(r => r.fy25) }], yFmt: v => num(v, 2) });
    };
    w.querySelectorAll('#h-seg button').forEach(b => b.onclick = () => { w.querySelectorAll('#h-seg button').forEach(x => x.classList.toggle('on', x === b)); draw(b.dataset.g); });
    draw('pct');
    root.querySelector('#h-table').innerHTML = table(['Ratio', 'FY2024', 'FY2025', 'Trend'], ALR.map(r => {
      let t;
      if (r.fy24 == null) t = `<span style="color:var(--muted)">${r.note}</span>`;
      else if (r.k === 'roe') t = verdict('ok', 'Stable');
      else if (r.k === 'pe') t = verdict('ok', '↑ More demand for the stock');
      else { const better = r.up ? r.fy25 > r.fy24 : r.fy25 < r.fy24; t = better ? verdict('ok', '↑ Improved') : verdict('bad', '↓ Worse'); }
      return [r.n, fmtR(r.fy24, r.u), `<b>${fmtR(r.fy25, r.u)}</b>`, t];
    }), 'num');
  }
});

/* ---------- 8.5 Conclude: the story ---------- */
addSection({
  id: 'w8-story', week: 8, title: 'Step 5: the story behind the numbers', short: 'Step 5 · Conclusions',
  goals: ['Link each ratio movement to a business cause from the MD&A', 'State the three key takeaways', 'Apply the five-step method to any company'],
  html: `
<p class="lead">The final step consolidates your thinking: <b>why</b> did the ratios move? This is where the notes from the MD&A and directors’ report pay off.</p>
<div class="diagram">
<svg viewBox="0 0 900 400" role="img" aria-label="Causes and effects">
<defs><marker id="ah8" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#64748b"/></marker></defs>
<g font-family="Inter, sans-serif" font-size="13">
<text x="140" y="22" text-anchor="middle" font-weight="700" fill="#64748b" font-size="12" letter-spacing="1">BUSINESS CAUSE (from MD&amp;A)</text>
<text x="740" y="22" text-anchor="middle" font-weight="700" fill="#64748b" font-size="12" letter-spacing="1">RATIO EFFECT</text>
${[['Softer steel prices + better negotiation', 50], ['Internal value engineering', 110], ['Better revenue mix, pricing, exports', 170], ['Debt repaid from strong cash flows', 250], ['Faster collections by the accounts team', 315], ['Inventory cut by ₹233 cr', 365]].map(([t, y]) => `<rect x="10" y="${y - 20}" width="270" height="40" rx="10" fill="#e6f4f2" stroke="#0f766e"/><text x="145" y="${y + 5}" text-anchor="middle" fill="#0f2a2c">${t}</text>`).join('')}
${[['Net margin 6.82% → 8.52% (≈ +25%)', 110, '#e8f5ec', '#15803d'], ['D/E 0.26 → 0.12; ICR 18.5× → 22.7×', 250, '#f2ecfd', '#7c3aed'], ['Debtors turnover 10× → 12×', 315, '#eaf0fd', '#1d4ed8'], ['Lower working-capital need', 365, '#eaf0fd', '#1d4ed8']].map(([t, y, f, s]) => `<rect x="600" y="${y - 20}" width="290" height="40" rx="10" fill="${f}" stroke="${s}"/><text x="745" y="${y + 5}" text-anchor="middle" font-weight="600" fill="${s}">${t}</text>`).join('')}
<g stroke="#64748b" stroke-width="1.8" fill="none" marker-end="url(#ah8)">
<path d="M280 50C450 50 450 105 596 108"/><path d="M280 110H596"/><path d="M280 170C450 170 450 115 596 112"/>
<path d="M280 250H596"/><path d="M280 315H596"/><path d="M280 365H596"/>
</g>
<text x="440" y="236" text-anchor="middle" fill="#7c3aed" font-size="11.5">less debt → lower finance cost → higher profit</text>
</g></svg></div>

<h2>The three takeaways</h2>
${cards([
  { cls: 'r', h: '1 · Better profitability', b: 'Driven by more than higher sales: <b>cost control</b> (raw-material negotiation, value engineering) plus <b>premium products</b> and <b>exports</b>. Since steel prices fell for everyone, Ashok Leyland’s <i>outperformance</i> points to better negotiation.' },
  { cls: 'a', h: '2 · Better efficiency', b: '<b>Faster collections</b> (debtors turnover 10× → 12×) and <b>lower inventory</b> (down ₹233 cr) improved the working-capital position.' },
  { cls: 'e', h: '3 · Stronger finances', b: '<b>Strong cash flows</b> paid down debt, which cut finance costs, which lifted profit and interest coverage. The result is a much sounder balance sheet.' }
])}
${callout('analyst', 'The final lesson', 'Financial analysis isn’t hard if you (1) <b>compute the numbers accurately</b>, (2) <b>read the annual report diligently</b> and (3) <b>connect scattered numbers in a meaningful way</b>. Ratios only become meaningful when you link the numbers to the business.')}

<h2>Your five-step checklist for any company</h2>
${table(['Step', 'Do this', 'Output'], [
  ['1 · Simplify', 'Condense the consolidated P&L and balance sheet into 6–8 lines each', 'Revenue, EBITDA, PAT; equity, debt, fixed and current assets'],
  ['2 · Read', 'MD&A + directors’ report; scan the notes and auditor’s report', 'A list of drivers, challenges and red flags'],
  ['3 · Compute', 'All five ratio families for the latest year', 'A first-principles view of health'],
  ['4A · Benchmark', 'Compare with the industry average of key competitors', 'Where it leads or lags'],
  ['4B · Trend', 'Compare with 2–4 previous years', 'Improving, stable or deteriorating'],
  ['5 · Conclude', 'Link each movement to a business cause', 'A clear story and a recommendation']
])}
`
});

/* ---------- 8.6 Practice ---------- */
const KM = { rev: 12000, opex: 10560, dep: 300, int: 120, oth: 60, tax: 270, ta: 9000, eq: 4500, ltd: 1800, ocl: 2700, fa: 3600, inv: 1500, dr: 1200, cash: 2700, sh: 300, price: 54 };
const KQ = [
  { k: 'ebitda', q: 'EBITDA (₹ cr)', a: 1440, tip: 'Revenue − operating expenses = 12,000 − 10,560' },
  { k: 'pat', q: 'PAT (₹ cr)', a: 810, tip: 'EBITDA − dep − interest + other income − tax = 1,440 − 300 − 120 + 60 − 270' },
  { k: 'npm', q: 'Net profit margin (%)', a: 6.75, tip: 'PAT ÷ revenue × 100 = 810 ÷ 12,000' },
  { k: 'roe', q: 'Return on equity (%)', a: 18, tip: 'PAT ÷ equity × 100 = 810 ÷ 4,500' },
  { k: 'roa', q: 'Return on assets (%)', a: 9, tip: 'PAT ÷ total assets × 100 = 810 ÷ 9,000' },
  { k: 'de', q: 'Debt-equity (x : 1)', a: 0.4, tip: 'LT debt ÷ equity = 1,800 ÷ 4,500' },
  { k: 'icr', q: 'Interest coverage, case method (×)', a: 12, tip: 'EBITDA ÷ interest = 1,440 ÷ 120' },
  { k: 'cr', q: 'Current ratio (x : 1)', a: 2, tip: '(inventory + debtors + cash & other) ÷ current liabilities = 5,400 ÷ 2,700' },
  { k: 'qr', q: 'Quick ratio (x : 1)', a: 1.44, tip: '(5,400 − 1,500) ÷ 2,700' },
  { k: 'pe', q: 'P/E (×)', a: 20, tip: 'EPS = 810 ÷ 300 = ₹2.70; P/E = 54 ÷ 2.70' }
];
addSection({
  id: 'w8-practice', week: 8, title: 'Practice: be the analyst', short: 'Practice case',
  goals: ['Apply the full method to a fresh (fictional) company', 'Compute ten ratios yourself and check them instantly'],
  html: `
<p class="lead">Now you try. <b>Kaveri Motors Ltd</b> is a <i>fictional</i> commercial-vehicle maker. Here are its simplified statements (₹ crore). Compute each ratio and press <b>Check</b>. Answers within ±2% count as correct.</p>
<div class="split">
${table(['Simplified P&L', '₹ cr'], [['Revenue from operations', '12,000'], ['Operating expenses', '10,560'], ['Depreciation', '300'], ['Finance cost', '120'], ['Other income', '60'], ['Tax', '270'], ['Shares outstanding (crore)', '300'], ['Share price (₹)', '54']], 'num')}
${table(['Simplified balance sheet', '₹ cr'], [['Equity', '4,500'], ['Long-term debt', '1,800'], ['Other (current) liabilities', '2,700'], ['Fixed assets', '3,600'], ['Inventory', '1,500'], ['Debtors', '1,200'], ['Cash & other current assets', '2,700'], ['<b>Total assets</b>', '<b>9,000</b>']], 'num')}
</div>
<div class="widget" id="w8-pr"><div class="w-title"><span class="w-badge">Try it</span>Compute Kaveri Motors’ ratios</div>
<div id="pr-rows"></div><div class="btns"><button class="btn" id="pr-check">Check all</button><button class="btn ghost" id="pr-show">Show answers</button></div><div id="pr-score"></div></div>
<div id="pr-verdict"></div>
`,
  init(root) {
    const w = root.querySelector('#w8-pr');
    w.querySelector('#pr-rows').innerHTML = `<div class="ctls">${KQ.map(q => `<label class="ctl"><span class="ctl-l">${q.q}<span id="pf-${q.k}"></span></span><input type="number" step="any" id="pi-${q.k}" placeholder="your answer"></label>`).join('')}</div>`;
    const check = reveal => {
      let ok = 0;
      KQ.forEach(q => {
        const inp = w.querySelector('#pi-' + q.k), fb = w.querySelector('#pf-' + q.k);
        if (reveal) inp.value = q.a;
        const v = parseFloat(inp.value);
        if (inp.value === '') { fb.innerHTML = ''; return; }
        const good = Math.abs(v - q.a) <= Math.abs(q.a) * 0.02 + 1e-9; if (good) ok++;
        fb.innerHTML = good ? verdict('ok', '✓') : verdict('bad', '✗');
        inp.title = q.tip;
      });
      w.querySelector('#pr-score').innerHTML = `<div class="msg">${reveal ? 'Answers filled in. Hover over a box to see the working.' : `<b>${ok}/${KQ.length}</b> correct. ${ok < KQ.length ? 'Hover over a box (or press Show answers) for hints.' : '🏆 Perfect!'}`}</div>`;
      if (reveal || ok === KQ.length) root.querySelector('#pr-verdict').innerHTML = callout('analyst', 'Sample verdict: Kaveri Motors vs Ashok Leyland', `Kaveri is <b>healthy but less impressive</b>. Its margin (6.75%) is close to the industry’s 6.5% but below Ashok Leyland’s 8.5%. ROE of 18% equals the industry average, against Ashok Leyland’s 29%. Its debt is moderate (D/E 0.4 vs 0.12) and interest coverage is comfortable at 12×. Liquidity is strong (current ratio 2.0, quick ratio 1.44). The market already pays a higher P/E (20×) than for Ashok Leyland (16×). Next step: read Kaveri’s MD&A to find out why its margins lag.`);
    };
    w.querySelector('#pr-check').onclick = () => check(false);
    w.querySelector('#pr-show').onclick = () => check(true);
  }
});

/* ---------- Week 8 quiz ---------- */
addSection({
  id: 'w8-quiz', week: 8, title: 'Week 8 quiz', short: '✅ Week 8 quiz',
  html: `<p class="lead">12 questions on the Ashok Leyland case and the analysis method.</p>` + quiz('w8', [
    { q: 'When analysing a group with many subsidiaries, which statements should you start with?', o: ['Standalone', 'Consolidated', 'Quarterly only', 'The auditor’s report'], a: 1, e: 'Consolidated statements combine the parent and all subsidiaries, giving the big-picture view. Standalone can come later.' },
    { q: 'Which part of the annual report explains WHY results changed and gives forward-looking strategy?', o: ['Notes to accounts', 'Corporate governance report', 'MD&A', 'Cash flow statement'], a: 2, e: 'Management discussion & analysis summarises results, challenges and strategy. It is a direct input to your analysis.' },
    { q: 'A large number of court cases filed against a company would show up as…', o: ['Exceptional income', 'Contingent liabilities in the notes to accounts', 'Goodwill', 'CWIP'], a: 1, e: 'Contingent liabilities are not yet incurred but may arise. They are disclosed in the notes to accounts.' },
    { q: 'EBITDA is calculated as…', o: ['PAT + tax', 'Revenue from operations − operating expenses', 'Total income − all expenses', 'Revenue − depreciation'], a: 1, e: 'Operating expenses exclude depreciation, interest and tax, so revenue from operations minus them gives EBITDA (4,931 for Ashok Leyland).' },
    { q: 'Why is "other income" excluded when computing EBITDA?', o: ['It is always negative', 'It doesn’t come from operations and can flatter a weak core business', 'It is taxed separately', 'It is a liability'], a: 1, e: 'EBITDA measures operating performance, so only revenue from operations is used.' },
    { q: 'Capital work in progress (CWIP) is…', o: ['Unsold finished goods', 'Machinery being installed, not yet in use', 'Partly built cars on the line', 'Unpaid wages'], a: 1, e: 'CWIP is capital equipment being installed; it moves into PPE when complete. Don’t confuse it with work-in-progress inventory.' },
    { q: 'Ashok Leyland FY25: PAT ₹3,303 cr, revenue ₹38,753 cr. Net profit margin ≈', o: ['6.82%', '8.52%', '12.7%', '28.7%'], a: 1, e: '3,303 ÷ 38,753 = 8.52%. (12.7% is the EBITDA margin; 6.82% was FY24’s net margin.)' },
    { q: 'PAT ₹3,303 cr, equity ₹11,518 cr. ROE ≈', o: ['12.9%', '18%', '28.7%', '35%'], a: 2, e: '3,303 ÷ 11,518 ≈ 28.7%, against an industry average of about 18%.' },
    { q: 'Ashok Leyland’s debt-equity fell from 0.26 to 0.12. The main reason given was…', o: ['A new share issue', 'Aggressive debt repayment from strong cash flows', 'A revaluation of assets', 'Higher inventory'], a: 1, e: 'Strong cash flows funded debt repayment, which also cut finance costs and lifted interest coverage.' },
    { q: 'In the case, interest coverage = 4,931 ÷ 217 ≈ 22.7×. Which numerator was used?', o: ['PAT', 'EBITDA', 'Revenue', 'PBT'], a: 1, e: 'The case uses EBITDA ÷ finance cost. (Week 7’s version is (PAT + interest + depreciation) ÷ interest.)' },
    { q: 'Ashok Leyland beats the industry on margin, ROE and debt, but its P/E is lower than peers’. This suggests…', o: ['The company is in trouble', 'The stock looks fundamentally cheaper than the industry, worth a closer look', 'The ratios are wrong', 'It should borrow more'], a: 1, e: 'Strong fundamentals with a lower multiple suggest the stock may be cheaper than peers. The course flags this without giving investment advice.' },
    { q: 'Debtors turnover rose from 10× to 12×. The collection period changed from about…', o: ['30 → 36 days', '36.5 → 30.4 days', '12 → 10 days', '73 → 36 days'], a: 1, e: '365 ÷ 10 = 36.5 days; 365 ÷ 12 ≈ 30.4 days. Customers are paying faster.' }
  ])
});

addBank(8);
