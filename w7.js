/* ================= WEEK 7 — Analysing Financial Statements ================= */
addWeek(7, 'Financial Statement Analysis', 'Why and how to analyse statements; liquidity, solvency, efficiency, profitability and market-valuation ratios.');

/* ---------- 7.1 Why analyse ---------- */
addSection({
  id: 'w7-why', week: 7, title: 'Why analyse financial statements?', short: 'Why analyse statements',
  goals: ['Recap what each statement is for and the accrual basis', 'Walk the P&L from gross profit to PAT', 'Explain the three purposes of analysis: infer, compare, decide', 'Match each stakeholder to what they look for'],
  html: `
<p class="lead">Financial statements are <b>formal records</b>: prepared in a set format under regulatory guidelines, at the end of each accounting period (12 months, and every quarter for listed companies). Analysis turns them into decisions.</p>

<h2>Quick recap</h2>
${cards([
  { cls: 'r', h: 'P&L / income statement', b: 'Works out the <b>profit or loss</b> for the period.' },
  { cls: 'a', h: 'Balance sheet', b: 'On the last day of the period: <b>where the money came from</b> (liabilities + capital) and <b>where it went</b> (assets).' },
  { cls: 'l', h: 'Cash flow statement', b: 'Tracks the <b>actual movement of cash</b>: operating, investing, financing.' }
])}
${callout('exam', 'Accrual system of accounting', 'Income and expenses are recorded when <b>earned or incurred</b>, not when cash moves. A credit sale in <b>March</b> is March revenue even if the cash comes in April or May. March rent is a March expense even if it is paid later.')}

<h2>From sales to PAT</h2>
${steps([
  { t: 'Gross profit', d: 'Direct income − direct expenses (raw materials, manufacturing costs)' },
  { t: 'Net profit (PBT)', d: 'GP + indirect income (e.g. investment income) − indirect expenses (office salaries, insurance, bank charges, depreciation)' },
  { t: 'PAT', d: 'Net profit − taxes = profit after tax' }
])}

<h2>Why analyse? Three reasons</h2>
${cards([
  { cls: 'g', h: '1 · Draw inferences', b: 'Connect numbers from different statements. Sales of ₹100 on assets of ₹1,000 says something; profit ÷ sales gives the <b>margin</b> (10% this year vs 8% or 12% last year). This is <b>ratio analysis</b>.' },
  { cls: 'a', h: '2 · Compare', b: '<b>Intra-firm</b>: this year vs past years or quarters. <b>Inter-firm</b>: vs competitors and the industry. If the industry is doing well and your company isn’t, ask why, and the other way round.' },
  { cls: 'e', h: '3 · Decide', b: 'A <b>banker</b> sees weak liquidity and holds back further lending. An <b>investor</b> decides to buy, hold or sell.' }
])}

<h2>Different stakeholders, different lenses</h2>
${table(['Stakeholder', 'Relationship', 'Mainly asks', 'Ratio family'], [
  ['Investor / shareholder', 'Has invested money', 'What return am I getting, and will it grow?', 'Profitability, market valuation'],
  ['Creditor / supplier', 'Has supplied goods on credit', 'Can they pay me back <b>in the short term</b>?', 'Liquidity'],
  ['Banker / lender', 'Has lent long-term', 'Will they stay <b>solvent long-term</b> and pay interest?', 'Solvency'],
  ['Management', 'Runs the firm', 'How efficient are we vs peers?', 'Efficiency, profitability']
])}
${callout('note', 'Methods of analysis', 'This course focuses on <b>ratio analysis</b>. Other methods include <b>common-size statements</b> and <b>comparative statements</b>.')}
`
});

/* ---------- 7.2 Thinking in ratios ---------- */
addSection({
  id: 'w7-ratios', week: 7, title: 'Thinking in ratios', short: 'What ratios are',
  goals: ['Explain why ratios beat absolute numbers', 'Express ratios as percentages, multiples or days', 'Name the five ratio families'],
  html: `
<p class="lead">A <b>ratio</b> compares two numbers. We use ratios every day without noticing, because they <b>move us beyond absolute numbers</b> to something we can compare.</p>
${table(['Absolute (hard to judge)', 'As a ratio (meaningful)'], [
  ['Filled 10 L and drove 150 km', '<b>15 km/L</b>, which beats the other car’s 12 km/L'],
  ['Bought 5 kg of oranges for ₹400', '<b>₹80/kg</b>, vs ₹100/kg last year: cheaper'],
  ['The batsman scored 100 runs', '<b>Average 50</b> runs per dismissal (consistency); <b>strike rate</b> = runs per 100 balls (100 off 50 balls = 200, vs 100 off 200 balls = 50)'],
  ['The company earned ₹100 cr', '<b>20%</b> return, if it needed ₹500 cr of capital to earn it']
])}
${widget('w-sr', 'Absolute vs ratio: two batsmen', `
<div class="ctls">${slider('sr-r1', 'Batsman A runs', 0, 200, 1, 100, 'runs')}${slider('sr-b1', 'Batsman A balls', 1, 250, 1, 50, 'balls')}${slider('sr-r2', 'Batsman B runs', 0, 200, 1, 100, 'runs')}${slider('sr-b2', 'Batsman B balls', 1, 250, 1, 200, 'balls')}</div><div id="sr-out"></div>`)}

<h2>Financial ratios</h2>
<p>A <b>financial ratio</b> is the numerical relationship between two financial numbers taken from the P&L, balance sheet or cash flow statement. It can be a:</p>
${cards([
  { h: '% Percentage', b: 'Net margin = 10 ÷ 100 × 100 = <b>10%</b>' },
  { h: '× Multiple', b: 'P/E = price 50 ÷ EPS 10 = <b>5×</b>' },
  { h: '⏱ Days', b: 'Collection period = 365 ÷ debtors turnover' }
])}
<p>Ratios condense scattered, complex numbers into one figure that supports quick decisions, but only when compared with <b>peers</b> (company A vs B) or <b>history</b> (2024 vs 2025 vs 2026).</p>

<h2>The five ratio families</h2>
${table(['Family', 'Question it answers', 'Key ratios'], [
  ['<a href="#w7-liquidity">Liquidity</a>', 'Can it pay its short-term bills?', 'Current ratio, quick ratio'],
  ['<a href="#w7-solvency">Solvency</a>', 'Is it financially strong in the long run?', 'Debt-equity, interest coverage'],
  ['<a href="#w7-efficiency">Efficiency (turnover)</a>', 'How well does it use its resources?', 'Debtors, inventory and asset turnover'],
  ['<a href="#w7-profit">Profitability (return)</a>', 'How much does it earn?', 'Net margin, ROA, ROE, ROCE'],
  ['<a href="#w7-market">Market valuation</a>', 'Is the share cheap or expensive?', 'EPS, P/E, dividend yield']
])}
`,
  init(root) {
    const w = root.querySelector('#w-sr');
    live(w, () => {
      const s1 = V(w, 'sr-r1') / V(w, 'sr-b1') * 100, s2 = V(w, 'sr-r2') / V(w, 'sr-b2') * 100;
      barChart(w.querySelector('#sr-out'), { cats: ['Runs (absolute)', 'Strike rate (ratio)'], series: [{ name: 'Batsman A', color: PALETTE.teal, vals: [V(w, 'sr-r1'), s1] }, { name: 'Batsman B', color: PALETTE.amber, vals: [V(w, 'sr-r2'), s2] }], yFmt: v => num(v, 0) });
    });
  }
});

/* ---------- 7.3 Liquidity ---------- */
function liqVerdict(cr, qr) {
  return [cr >= 3 ? verdict('mid', 'Very high: idle stock/debtors?') : cr >= 1.33 ? verdict('ok', 'Healthy') : cr >= 1 ? verdict('mid', 'Tight') : verdict('bad', 'Weak'),
  qr >= 1 ? verdict('ok', 'Healthy') : qr >= 0.8 ? verdict('mid', 'Tight') : verdict('bad', 'Weak')];
}
addSection({
  id: 'w7-liquidity', week: 7, title: 'Liquidity ratios', short: 'Liquidity ratios',
  goals: ['Compute the current and quick ratios', 'Apply the benchmarks (1.33:1 and 1:1)', 'Explain why a very high current ratio isn’t always good'],
  html: `
<p class="lead"><b>Liquidity ratios</b> test whether the firm has enough <b>liquid, short-term resources (current assets)</b> to meet its <b>short-term obligations (current liabilities)</b> as they fall due.</p>
${formula('Current ratio', 'Current ratio = ' + frac('Current assets', 'Current liabilities'), 'Benchmark: <b>1.33 : 1</b> (the older rule was 2 : 1). Current assets = stock, debtors, cash, marketable securities. Current liabilities = payables, short-term loans, expenses due.')}
${formula('Quick (acid-test) ratio', 'Quick ratio = ' + frac('Current assets − Inventory', 'Current liabilities'), 'Stricter, because inventory takes time to turn into cash. Benchmark: <b>1 : 1</b>. Below that, liquidity is tight.')}
${callout('warn', 'Why not 3:1 or 4:1?', 'A very high current ratio often means money is <b>stuck</b> in unsold stock or uncollected debtors, so current assets aren’t being used productively. Around 1.33–2 is considered comfortable.')}
${widget('w-liq2', 'Liquidity calculator', `
<div class="split"><div><b style="color:var(--blue)">Current assets</b><div class="ctls" style="grid-template-columns:1fr">${slider('lq-cash', 'Cash & bank', 0, 500000, 5000, 60000)}${slider('lq-ms', 'Marketable securities', 0, 500000, 5000, 20000)}${slider('lq-dr', 'Debtors / receivables', 0, 500000, 5000, 90000)}${slider('lq-inv', 'Inventory', 0, 500000, 5000, 110000)}</div></div>
<div><b style="color:var(--amber)">Current liabilities</b><div class="ctls" style="grid-template-columns:1fr">${slider('lq-cr', 'Creditors / payables', 0, 500000, 5000, 120000)}${slider('lq-stl', 'Short-term loans', 0, 500000, 5000, 50000)}${slider('lq-oe', 'Outstanding expenses', 0, 200000, 5000, 20000)}</div></div></div>
<div id="lq2-out"></div>`)}
${callout('analyst', 'Use both together', 'A healthy current ratio with a weak quick ratio means liquidity depends on <b>selling inventory</b>. Short-term lenders, creditors and suppliers watch both.')}
`,
  init(root) {
    const w = root.querySelector('#w-liq2');
    live(w, () => {
      const ca = V(w, 'lq-cash') + V(w, 'lq-ms') + V(w, 'lq-dr') + V(w, 'lq-inv'), inv = V(w, 'lq-inv');
      const cl = V(w, 'lq-cr') + V(w, 'lq-stl') + V(w, 'lq-oe');
      const cr = cl ? ca / cl : Infinity, qr = cl ? (ca - inv) / cl : Infinity, [v1, v2] = liqVerdict(cr, qr);
      w.querySelector('#lq2-out').innerHTML = `<div class="out"><div class="stat a"><div class="k">Current assets</div><div class="v">${inr(ca)}</div></div><div class="stat l"><div class="k">Current liabilities</div><div class="v">${inr(cl)}</div></div></div>
        <p style="margin:6px 0 0"><b>Current ratio: ${isFinite(cr) ? num(cr, 2) + ' : 1' : '∞'}</b> ${v1}</p>${gauge(isFinite(cr) ? cr : 4, 4, 1.33, 'benchmark 1.33', cr >= 1.33)}
        <p style="margin:6px 0 0"><b>Quick ratio: ${isFinite(qr) ? num(qr, 2) + ' : 1' : '∞'}</b> ${v2}</p>${gauge(isFinite(qr) ? qr : 4, 4, 1, 'benchmark 1.0', qr >= 1)}`;
    });
  }
});

/* ---------- 7.4 Solvency ---------- */
addSection({
  id: 'w7-solvency', week: 7, title: 'Solvency ratios', short: 'Solvency ratios',
  goals: ['Compute the debt-equity ratio and judge it by industry', 'Compute the interest coverage ratio as taught in the course', 'Read the two together to spot high-risk firms'],
  html: `
<p class="lead"><b>Solvency ratios</b> measure <b>long-term financial strength and viability</b>: how much the firm relies on debt, and whether it can carry that debt.</p>
${formula('Debt-equity ratio', 'D/E = ' + frac('Long-term debt', 'Shareholders’ equity (capital + reserves)'), 'Class example: owner puts in ₹1 and borrows ₹2, so D/E = <b>2 : 1</b>. Broad benchmark is around <b>2 : 1 (up to 2.5)</b>; capital-heavy infrastructure or construction can run <b>3–4 : 1</b>; <b>4–6 : 1</b> signals exhausted borrowing capacity and high risk.')}
${formula('Interest coverage ratio (ICR), as taught in this course', 'ICR = ' + frac('PAT + Interest on long-term debt + Depreciation (non-cash)', 'Interest on long-term debt'), 'Example: (100 + 20 + 10) ÷ 20 = <b>6.5×</b>. Slide example: 300 ÷ 100 = <b>3×</b>. Healthy: about <b>2–3× or more</b>.')}
${callout('note', 'Other textbooks', 'Many books define ICR more simply as <b>EBIT ÷ Interest</b>. For this course’s exams, use the formula above.')}
${widget('w-solv', 'Solvency risk map', `
<div class="ctls">${slider('sv-d', 'Long-term debt (₹ lakh)', 0, 600, 10, 200, 'L')}${slider('sv-e', 'Equity (₹ lakh)', 10, 300, 10, 100, 'L')}${slider('sv-pat', 'PAT (₹ lakh)', -50, 150, 5, 40, 'L')}${slider('sv-dep', 'Depreciation (₹ lakh)', 0, 60, 1, 10, 'L')}${slider('sv-r', 'Interest rate on debt', 4, 18, 0.5, 10, '%')}</div>
<div id="sv-out"></div><div id="sv-map"></div>`)}
${callout('analyst', 'The alarm combination', 'D/E of <b>4–5 : 1</b> together with ICR <b>below 1</b> means the firm has borrowed heavily <i>and</i> can’t cover its interest. That is a high-risk situation. Lenders watch both ratios to judge whether their money is safe.')}
`,
  init(root) {
    const w = root.querySelector('#w-solv');
    live(w, () => {
      const D = V(w, 'sv-d'), E = V(w, 'sv-e'), pat = V(w, 'sv-pat'), dep = V(w, 'sv-dep'), r = V(w, 'sv-r');
      const I = D * r / 100, de = D / E, icr = I > 0 ? (pat + I + dep) / I : Infinity;
      const dv = de <= 2 ? verdict('ok', 'Comfortable') : de <= 4 ? verdict('mid', 'Elevated (OK for infra?)') : verdict('bad', 'High risk');
      const iv = icr >= 3 ? verdict('ok', 'Healthy') : icr >= 2 ? verdict('mid', 'Adequate') : icr >= 1 ? verdict('mid', 'Thin') : verdict('bad', 'Can’t cover interest');
      w.querySelector('#sv-out').innerHTML = `<div class="out"><div class="stat l"><div class="k">Debt-equity</div><div class="v">${num(de, 2)} : 1</div><div class="s">${dv}</div></div><div class="stat"><div class="k">Annual interest</div><div class="v">₹${num(I, 1)} L</div></div><div class="stat g"><div class="k">Interest coverage</div><div class="v">${isFinite(icr) ? num(icr, 2) + '×' : 'No debt'}</div><div class="s">${isFinite(icr) ? iv : ''}</div></div></div>`;
      // risk map
      const W = 560, H = 300, L = 50, B = 40, T = 12, R = 14, xm = 6, ym = 8;
      const X = x => L + Math.min(x, xm) / xm * (W - L - R), Y = y => T + (1 - Math.max(0, Math.min(y, ym)) / ym) * (H - T - B);
      let g = '';
      for (let x = 0; x < xm; x += 0.25) for (let y = 0; y < ym; y += 0.25) {
        const cx = x + 0.125, cy = y + 0.125; const col = (cx <= 2 && cy >= 3) ? '#d1fae5' : (cx >= 4 || cy < 1) ? '#fee2e2' : '#fef3c7';
        g += `<rect x="${X(x)}" y="${Y(y + 0.25)}" width="${X(x + 0.25) - X(x) + 0.5}" height="${Y(y) - Y(y + 0.25) + 0.5}" fill="${col}"/>`;
      }
      for (let x = 0; x <= xm; x++) g += `<text x="${X(x)}" y="${H - B + 16}" class="ax" text-anchor="middle">${x}</text>`;
      for (let y = 0; y <= ym; y += 2) g += `<text x="${L - 8}" y="${Y(y) + 4}" class="ax" text-anchor="end">${y}×</text>`;
      g += `<text x="${(L + W) / 2}" y="${H - 6}" class="axl" text-anchor="middle">Debt-equity ratio →</text><text transform="translate(14,${H / 2}) rotate(-90)" class="axl" text-anchor="middle">Interest coverage →</text>`;
      g += `<text x="${X(0.3)}" y="${Y(7.4)}" class="ann" fill="#15803d">SAFE</text><text x="${X(4.3)}" y="${Y(7.4)}" class="ann" fill="#b91c1c">HIGH RISK</text><text x="${X(2.3)}" y="${Y(4.5)}" class="ann" fill="#a16207">WATCH</text>`;
      const icrP = isFinite(icr) ? icr : ym;
      g += `<circle cx="${X(de)}" cy="${Y(icrP)}" r="9" fill="#16202f" stroke="#fff" stroke-width="3"/><text x="${X(de) + 13}" y="${Y(icrP) + 4}" class="ann" fill="#16202f">Your firm</text>`;
      w.querySelector('#sv-map').innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="chart">${g}</svg>`;
    });
  }
});

/* ---------- 7.5 Efficiency ---------- */
addSection({
  id: 'w7-efficiency', week: 7, title: 'Efficiency (turnover) ratios', short: 'Efficiency ratios',
  goals: ['Compute debtors turnover and the collection period', 'Compute inventory turnover', 'Compute total asset turnover', 'Interpret high vs low turnover'],
  html: `
<p class="lead"><b>Turnover ratios</b> show how efficiently a firm turns its resources into sales and cash: how fast it <b>collects from debtors</b>, <b>sells inventory</b> and <b>uses assets</b>. For all three, a <b>higher ratio is better</b>.</p>
${formula('Debtors turnover ratio', 'Debtors turnover = ' + frac('Credit sales', 'Average debtors') + '&nbsp;&nbsp;→&nbsp;&nbsp;Collection period (days) = ' + frac('365', 'Debtors turnover'), 'Use <b>credit</b> sales, because only credit sales create debtors. Class example: 100 ÷ 10 = 10×, so <b>36.5 days</b>. With debtors of 20 it is 5×, so <b>73 days</b>: collections take twice as long.')}
${formula('Inventory turnover ratio', 'Inventory turnover = ' + frac('Total sales', 'Average inventory'), 'This course uses <b>total</b> sales (some books use COGS). Class example: ₹4 L ÷ ₹80k = <b>5×</b>; with ₹40k inventory it is <b>10×</b>. Low turnover means overstocking, blocked funds, falling demand or obsolete items.')}
${formula('Total asset turnover', 'Asset turnover = ' + frac('Total sales', 'Total assets'), 'Class example: ₹20 L ÷ ₹10 L = <b>2×</b>; at 5× the same assets produce ₹50 L of sales. A low ratio may mean over-investment. That is acceptable in a scaling startup, but a concern in a mature firm.')}
${widget('w-eff', 'Turnover lab', `
<div class="ctls">${slider('ef-s', 'Total sales (₹)', 100000, 5000000, 50000, 2000000)}${slider('ef-cp', 'Share of sales on credit', 0, 100, 5, 60, '%')}${slider('ef-d', 'Average debtors (₹)', 10000, 1500000, 10000, 200000)}${slider('ef-i', 'Average inventory (₹)', 10000, 1500000, 10000, 250000)}${slider('ef-a', 'Total assets (₹)', 100000, 5000000, 50000, 1000000)}</div>
<div id="ef-out"></div><div id="ef-chart"></div>`)}
${callout('analyst', 'Questions to ask', 'Is the collection period <b>rising or falling</b> over the years? How does it compare with <b>peers</b>? What would bring it down: stricter credit terms, early-payment discounts, better follow-up?')}
`,
  init(root) {
    const w = root.querySelector('#w-eff');
    live(w, () => {
      const S = V(w, 'ef-s'), cs = S * V(w, 'ef-cp') / 100, D = V(w, 'ef-d'), I = V(w, 'ef-i'), A = V(w, 'ef-a');
      const dtr = cs / D, days = dtr ? 365 / dtr : Infinity, itr = S / I, idays = 365 / itr, atr = S / A;
      w.querySelector('#ef-out').innerHTML = `<div class="out">
        <div class="stat"><div class="k">Debtors turnover</div><div class="v">${num(dtr, 2)}×</div><div class="s">collect in <b>${isFinite(days) ? num(days, 1) : '∞'} days</b> ${days <= 60 ? verdict('ok', 'quick') : days <= 90 ? verdict('mid', 'slow-ish') : verdict('bad', 'slow')}</div></div>
        <div class="stat"><div class="k">Inventory turnover</div><div class="v">${num(itr, 2)}×</div><div class="s">stock lasts ≈ ${num(idays, 0)} days</div></div>
        <div class="stat"><div class="k">Asset turnover</div><div class="v">${num(atr, 2)}×</div><div class="s">${inr(atr, 2)} of sales per ₹1 of assets</div></div></div>`;
      const xs = [], ys = []; for (let d = 20000; d <= 1500000; d += 20000) { xs.push(d); ys.push(cs ? 365 / (cs / d) : 0); }
      lineChart(w.querySelector('#ef-chart'), { xs, xFmt: v => '₹' + shortNum(v), xLabel: 'Average debtors', yLabel: 'Collection period (days)', yFmt: v => num(v, 0), series: [{ name: 'Collection period for your credit sales', color: PALETTE.blue, ys }], points: isFinite(days) ? [{ x: Math.min(D, 1500000), y: days, label: num(days, 0) + ' days', color: PALETTE.red }] : [] });
    });
  }
});

/* ---------- 7.6 Profitability ---------- */
addSection({
  id: 'w7-profit', week: 7, title: 'Profitability (return) ratios', short: 'Profitability ratios',
  goals: ['Compute net margin, ROA, ROE and ROCE', 'Explain why ROCE uses EBIT', 'Compare ROE with an FD and ROCE with the cost of borrowing'],
  html: `
<p class="lead"><b>Profitability ratios</b> measure the firm’s ability to earn a return on sales, assets, equity and total capital. Everyone, inside and outside the company, looks at these.</p>
${formula('Net profit margin', 'Net margin = ' + frac('Net profit after tax (PAT)', 'Total sales') + ' × 100', 'Class example: ₹1.5 L ÷ ₹10 L = <b>15%</b> beats ₹2 L ÷ ₹20 L = <b>10%</b>, even though the second company earns more in rupees. A higher margin means better cost control and/or better pricing.')}
${formula('Return on assets (ROA)', 'ROA = ' + frac('PAT', 'Total assets (fixed + current)') + ' × 100', 'Class example: ₹2 L ÷ ₹20 L = <b>10%</b>. It shows how asset-intensive a business is: a trading firm is light, an L&amp;T-type construction firm is heavy. Rising ROA = more profit with less capital.')}
${formula('Return on equity (ROE)', 'ROE = ' + frac('PAT', 'Shareholders’ equity') + ' × 100', 'Class example: ₹1 L ÷ ₹5 L = <b>20%</b>, against about 7% from a fixed deposit. The shareholder’s risk is being rewarded. It is the key KPI for shareholders.')}
${formula('Return on capital employed (ROCE)', 'ROCE = ' + frac('EBIT (earnings before interest & tax)', 'Equity + Long-term debt') + ' × 100', 'Class example: ₹2 L ÷ ₹10 L = <b>20%</b>. EBIT is used because capital includes <b>debt</b>, and interest is the lenders’ return, so profit is measured <i>before</i> it is paid to them.')}
${widget('w-prof', 'Profitability dashboard', `
<div class="ctls">${slider('pf-s', 'Sales (₹ lakh)', 1, 100, 1, 20, 'L')}${slider('pf-pat', 'PAT (₹ lakh)', -5, 20, 0.5, 2, 'L')}${slider('pf-tax', 'Tax (₹ lakh)', 0, 10, 0.25, 0.7, 'L')}${slider('pf-int', 'Interest (₹ lakh)', 0, 10, 0.25, 0.8, 'L')}${slider('pf-ta', 'Total assets (₹ lakh)', 5, 100, 1, 20, 'L')}${slider('pf-e', 'Shareholders’ equity (₹ lakh)', 1, 60, 1, 8, 'L')}${slider('pf-d', 'Long-term debt (₹ lakh)', 0, 60, 1, 8, 'L')}${slider('pf-k', 'Cost of borrowing', 4, 18, 0.5, 10, '%')}</div>
<div id="pf-out"></div><div id="pf-chart"></div><div class="msg" id="pf-msg"></div>`)}
${callout('tip', 'Connect the dots (extension)', 'ROA = Net margin × Asset turnover, because (PAT ÷ Sales) × (Sales ÷ Assets) = PAT ÷ Assets. A firm can raise ROA by earning more per sale <i>or</i> by selling more per rupee of assets.')}
`,
  init(root) {
    const w = root.querySelector('#w-prof');
    live(w, () => {
      const S = V(w, 'pf-s'), pat = V(w, 'pf-pat'), tax = V(w, 'pf-tax'), int = V(w, 'pf-int'), TA = V(w, 'pf-ta'), E = V(w, 'pf-e'), D = V(w, 'pf-d'), k = V(w, 'pf-k');
      const ebit = pat + tax + int, nm = pat / S * 100, roa = pat / TA * 100, roe = pat / E * 100, roce = ebit / (E + D) * 100;
      w.querySelector('#pf-out').innerHTML = `<div class="out"><div class="stat g"><div class="k">Net margin</div><div class="v">${pct(nm)}</div></div><div class="stat g"><div class="k">ROA</div><div class="v">${pct(roa)}</div></div><div class="stat e"><div class="k">ROE</div><div class="v">${pct(roe)}</div><div class="s">vs FD ≈ 7% ${roe > 7 ? verdict('ok', 'beats FD') : verdict('bad', 'below FD')}</div></div><div class="stat a"><div class="k">ROCE</div><div class="v">${pct(roce)}</div><div class="s">EBIT ₹${num(ebit, 2)} L</div></div></div>`;
      barChart(w.querySelector('#pf-chart'), { cats: ['Net margin', 'ROA', 'ROE', 'ROCE', 'Cost of borrowing'], series: [{ name: '%', color: [PALETTE.green, PALETTE.green, PALETTE.violet, PALETTE.blue, PALETTE.slate], vals: [nm, roa, roe, roce, k] }], yFmt: v => num(v, 1) + '%' });
      const sp = roce - k;
      w.querySelector('#pf-msg').innerHTML = `ROCE ${pct(roce)} vs borrowing cost ${pct(k)}: spread <b class="${sp >= 0 ? 'pos' : 'neg'}">${sp >= 0 ? '+' : ''}${num(sp, 1)} pts</b>. ${sp >= 0 ? 'The firm earns more on its capital than the capital costs, so management is using funds well.' : 'It earns less than it pays for capital, which destroys value. (Class example: 12% cost vs 10% ROCE gives −2%.)'} Check: margin × asset turnover = ${num(nm, 1)}% × ${num(S / TA, 2)} = <b>${num(nm * S / TA, 1)}%</b> = ROA ✓`;
    });
  }
});

/* ---------- 7.7 Market valuation ---------- */
addSection({
  id: 'w7-market', week: 7, title: 'Market valuation ratios', short: 'Market valuation ratios',
  goals: ['Compute EPS', 'Compute and interpret the P/E multiple', 'Compute dividend yield and compare it with other returns'],
  html: `
<p class="lead"><b>Market valuation ratios</b> relate the <b>market price per share</b> to what the books say each share earns or pays. They help investors judge whether a share is <b>overvalued, undervalued or fairly priced</b>.</p>
${formula('Earnings per share (EPS)', 'EPS = ' + frac('Profit after tax (for equity shareholders)', 'Number of outstanding equity shares'), 'Class example: ₹200 ÷ 100 shares = <b>₹2</b>. Only meaningful compared with peers and the company’s own past EPS.')}
${formula('Price-to-earnings (P/E) multiple', 'P/E = ' + frac('Market price per share', 'EPS'), 'Class example: ₹50 ÷ ₹5 = <b>10×</b> vs a peer at ₹60 ÷ ₹10 = <b>6×</b>. It shows how much investors pay for each ₹1 of earnings. High P/E = high growth expected, <i>or</i> the share may be overvalued. It is the single most-watched ratio for buy / hold / sell decisions.')}
${formula('Dividend yield', 'Dividend yield = ' + frac('Annual dividend per share', 'Market price per share') + ' × 100', 'Class example: ₹2 ÷ ₹40 = <b>5%</b>. Key for investors who want steady cash income, compared with bonds or a savings account.')}
${widget('w-mkt', 'Share valuation calculator', `
<div class="ctls">${slider('mk-pat', 'Profit after tax (₹ crore)', 1, 500, 1, 50, 'cr')}${slider('mk-n', 'Outstanding shares (crore)', 1, 100, 1, 10, 'cr')}${slider('mk-p', 'Market price per share', 10, 2000, 5, 250)}${slider('mk-d', 'Dividend per share', 0, 50, 0.5, 2)}${slider('mk-pp', 'Peer company P/E', 1, 60, 1, 20, '×')}${slider('mk-fd', 'Savings / FD rate', 2, 9, 0.25, 7, '%')}</div>
<div id="mk-out"></div>`)}
`,
  init(root) {
    const w = root.querySelector('#w-mkt');
    live(w, () => {
      const pat = V(w, 'mk-pat'), n = V(w, 'mk-n'), p = V(w, 'mk-p'), d = V(w, 'mk-d'), pp = V(w, 'mk-pp'), fd = V(w, 'mk-fd');
      const eps = pat / n, pe = p / eps, dy = d / p * 100, payout = d / eps * 100;
      w.querySelector('#mk-out').innerHTML = `<div class="out"><div class="stat"><div class="k">EPS</div><div class="v">${inr(eps, 2)}</div></div><div class="stat a"><div class="k">P/E</div><div class="v">${num(pe, 1)}×</div><div class="s">peer ${num(pp, 0)}× ${pe > pp * 1.15 ? verdict('mid', 'priced richer than peer') : pe < pp * 0.85 ? verdict('ok', 'cheaper than peer') : verdict('ok', 'in line')}</div></div><div class="stat e"><div class="k">Dividend yield</div><div class="v">${pct(dy, 2)}</div><div class="s">vs FD ${pct(fd, 2)}</div></div><div class="stat"><div class="k">Payout (DPS ÷ EPS)</div><div class="v">${pct(payout, 0)}</div><div class="s">${payout > 100 ? '<span class="neg">paying more than it earns</span>' : 'share of profit paid out'}</div></div></div>
      <div class="msg">At a P/E of ${num(pe, 1)}×, investors pay <b>${inr(pe, 1)}</b> for every ₹1 of annual earnings. At the peer’s multiple the share would be worth about <b>${inr(eps * pp)}</b>. A gap can mean investors expect higher (or lower) growth, or that the share is mispriced.</div>`;
    });
  }
});

/* ---------- 7.8 Full ratio analyser ---------- */
const PRESETS = {
  steady: { name: 'Steady Co', cash: 40, ms: 20, dr: 60, inv: 70, fa: 310, cl: 120, ltd: 150, sales: 600, credit: 70, pat: 60, tax: 20, int: 14, dep: 20, sh: 10, price: 72, dps: 1.5 },
  stretched: { name: 'Stretched Ltd', cash: 5, ms: 0, dr: 160, inv: 150, fa: 385, cl: 300, ltd: 330, sales: 620, credit: 85, pat: 6, tax: 2, int: 40, dep: 25, sh: 10, price: 18, dps: 0 }
};
const AF = [['cash', 'Cash & bank'], ['ms', 'Marketable securities'], ['dr', 'Debtors'], ['inv', 'Inventory'], ['fa', 'Fixed assets'], ['cl', 'Current liabilities'], ['ltd', 'Long-term debt'], ['sales', 'Sales'], ['credit', 'Credit sales %'], ['pat', 'PAT'], ['tax', 'Tax'], ['int', 'Interest'], ['dep', 'Depreciation'], ['sh', 'Equity shares (crore)'], ['price', 'Share price ₹'], ['dps', 'Dividend / share ₹']];
addSection({
  id: 'w7-analyser', week: 7, title: 'Capstone: full ratio analyser', short: 'Ratio analyser (capstone)',
  goals: ['Run every Week 7 ratio on one company', 'Judge each against the course benchmarks', 'Write a short analyst verdict'],
  html: `
<p class="lead">Put it all together. Load a preset company or type in your own figures (₹ crore). Equity is the <b>balancing figure</b>, so the balance sheet always balances.</p>
${widget('w-an', 'Ratio analyser', `
<div class="seg" id="an-seg"><button data-p="steady" class="on">Steady Co</button><button data-p="stretched">Stretched Ltd</button></div>
<div class="ctls" id="an-in">${AF.map(([k, l]) => numIn('an-' + k, l, PRESETS.steady[k], k === 'dps' ? 0.5 : 1)).join('')}</div>
<div id="an-bs"></div><div id="an-out"></div><div id="an-sum"></div>`)}
${callout('exam', 'How to write an analysis answer', '<ol><li><b>Compute</b> the ratio and show the formula.</li><li><b>Compare</b> it with a benchmark, the company’s own history and its peers.</li><li><b>Interpret</b> what it means for the business.</li><li><b>Recommend</b> what a lender, investor or manager should do.</li></ol>')}
`,
  init(root) {
    const w = root.querySelector('#w-an');
    w.querySelectorAll('#an-seg button').forEach(b => b.onclick = () => {
      const p = PRESETS[b.dataset.p]; AF.forEach(([k]) => w.querySelector('#an-' + k).value = p[k]);
      w.querySelectorAll('#an-seg button').forEach(x => x.classList.toggle('on', x === b));
      w.dispatchEvent(new Event('input'));
    });
    live(w, () => {
      const g = k => V(w, 'an-' + k);
      const ca = g('cash') + g('ms') + g('dr') + g('inv'), ta = ca + g('fa'), eq = ta - g('cl') - g('ltd');
      const cs = g('sales') * g('credit') / 100, ebit = g('pat') + g('tax') + g('int'), eps = g('pat') / g('sh');
      w.querySelector('#an-bs').innerHTML = `<div class="out"><div class="stat a"><div class="k">Total assets</div><div class="v">₹${num(ta, 1)} cr</div></div><div class="stat l"><div class="k">Liabilities</div><div class="v">₹${num(g('cl') + g('ltd'), 1)} cr</div></div><div class="stat e"><div class="k">Equity (balancing)</div><div class="v">₹${num(eq, 1)} cr</div></div></div>` + (eq <= 0 ? '<div class="msg"><span class="neg">Equity is zero or negative: liabilities exceed assets. Technically insolvent.</span></div>' : '');
      const R = [];
      const add = (fam, name, val, fmt, v) => R.push([fam, name, fmt(val), v || '<span style="color:var(--muted)">compare with peers</span>']);
      const cr = ca / g('cl'), qr = (ca - g('inv')) / g('cl'), [v1, v2] = liqVerdict(cr, qr);
      add('Liquidity', 'Current ratio (benchmark 1.33)', cr, x => num(x, 2) + ' : 1', v1);
      add('Liquidity', 'Quick ratio (benchmark 1.0)', qr, x => num(x, 2) + ' : 1', v2);
      const de = g('ltd') / eq, icr = (g('pat') + g('int') + g('dep')) / g('int');
      add('Solvency', 'Debt-equity (≈2 : 1)', de, x => eq > 0 ? num(x, 2) + ' : 1' : 'n/a', eq <= 0 ? verdict('bad', 'Negative equity') : de <= 2 ? verdict('ok', 'Comfortable') : de <= 4 ? verdict('mid', 'Elevated') : verdict('bad', 'High risk'));
      add('Solvency', 'Interest coverage (2–3×+)', icr, x => isFinite(x) ? num(x, 2) + '×' : 'no interest', !isFinite(icr) ? verdict('ok', 'No debt cost') : icr >= 3 ? verdict('ok', 'Healthy') : icr >= 2 ? verdict('mid', 'Adequate') : icr >= 1 ? verdict('mid', 'Thin') : verdict('bad', 'Can’t cover'));
      const dtr = cs / g('dr'), days = 365 / dtr;
      add('Efficiency', 'Debtors turnover → collection days', dtr, x => `${num(x, 2)}× · ${num(days, 0)} days`, days <= 60 ? verdict('ok', 'Quick') : days <= 90 ? verdict('mid', 'Slow-ish') : verdict('bad', 'Slow'));
      add('Efficiency', 'Inventory turnover', g('sales') / g('inv'), x => num(x, 2) + '×');
      add('Efficiency', 'Asset turnover', g('sales') / ta, x => num(x, 2) + '×');
      const nm = g('pat') / g('sales') * 100, roe = g('pat') / eq * 100, roce = ebit / (eq + g('ltd')) * 100, kd = g('ltd') ? g('int') / g('ltd') * 100 : 0;
      add('Profitability', 'Net margin', nm, x => pct(x), nm >= 10 ? verdict('ok', 'Strong') : nm >= 4 ? verdict('mid', 'Moderate') : verdict('bad', 'Weak'));
      add('Profitability', 'ROA', g('pat') / ta * 100, x => pct(x));
      add('Profitability', 'ROE (vs FD ≈7%)', roe, x => eq > 0 ? pct(x) : 'n/a', eq <= 0 ? verdict('bad', 'n/a') : roe > 7 ? verdict('ok', 'Beats FD') : verdict('bad', 'Below FD'));
      add('Profitability', `ROCE (vs cost of debt ${pct(kd)})`, roce, x => pct(x), roce > kd ? verdict('ok', 'Above cost') : verdict('bad', 'Below cost'));
      add('Market', 'EPS', eps, x => inr(x, 2));
      add('Market', 'P/E', g('price') / eps, x => eps > 0 ? num(x, 1) + '×' : 'n/a (loss)');
      add('Market', 'Dividend yield', g('dps') / g('price') * 100, x => pct(x, 2));
      w.querySelector('#an-out').innerHTML = table(['Family', 'Ratio', 'Value', 'Verdict'], R);
      const bad = R.filter(r => r[3].includes('verdict bad')).map(r => r[1].split(' (')[0]);
      const good = R.filter(r => r[3].includes('verdict ok')).length;
      w.querySelector('#an-sum').innerHTML = `<div class="callout analyst"><div class="c-title">🔍 Auto-summary</div><div class="c-body">${good} ratio${good === 1 ? '' : 's'} look${good === 1 ? 's' : ''} healthy${bad.length ? `; <b>red flags</b>: ${bad.join(', ')}.` : ', with no red flags.'} ${bad.length >= 3 ? 'Several stress signals together suggest a fragile business. A lender would be cautious and an investor would want a clear turnaround plan.' : bad.length ? 'Investigate the red flags before deciding.' : 'Confirm against peers and the company’s history before concluding.'}</div></div>`;
    });
  }
});

/* ---------- Week 7 quiz ---------- */
addSection({
  id: 'w7-quiz', week: 7, title: 'Week 7 quiz', short: '✅ Week 7 quiz',
  html: `<p class="lead">12 questions on ratio analysis.</p>` + quiz('w7', [
    { q: 'Under the accrual system, a credit sale made in March with cash received in May is recorded as revenue in…', o: ['May', 'March', 'April', 'Split between March and May'], a: 1, e: 'Accrual accounting records income when it is earned, not when the cash is received.' },
    { q: 'Current assets ₹1,33,000 and current liabilities ₹1,00,000. The current ratio is…', o: ['0.75 : 1', '1.33 : 1', '2 : 1', '1 : 1.33'], a: 1, e: '133,000 ÷ 100,000 = 1.33 : 1, which is exactly the course benchmark.' },
    { q: 'Why is inventory excluded from the quick ratio?', o: ['It is a liability', 'It takes time to convert into cash', 'It is always overvalued', 'It is a fixed asset'], a: 1, e: 'Inventory must first be sold, so the stricter quick ratio leaves it out. Benchmark: 1 : 1.' },
    { q: 'A firm with a current ratio of 4 : 1 is…', o: ['Always excellent', 'Possibly holding idle stock or slow debtors', 'Insolvent', 'Over-borrowed'], a: 1, e: 'A very high current ratio can mean funds are stuck in inventory or uncollected debtors. Around 1.33–2 is considered appropriate.' },
    { q: 'The owner invests ₹1 and borrows ₹2 long-term. The debt-equity ratio is…', o: ['0.5 : 1', '1 : 1', '2 : 1', '3 : 1'], a: 2, e: 'D/E = long-term debt ÷ equity = 2 ÷ 1.' },
    { q: 'Using the course formula, PAT 100, interest 20, depreciation 10. ICR is…', o: ['5×', '6×', '6.5×', '1.3×'], a: 2, e: '(100 + 20 + 10) ÷ 20 = 6.5×.' },
    { q: 'Which combination should alarm a lender most?', o: ['D/E 1 : 1, ICR 6×', 'D/E 2 : 1, ICR 3×', 'D/E 5 : 1, ICR 0.8×', 'D/E 0.5 : 1, ICR 10×'], a: 2, e: 'Heavy borrowing together with an inability to cover interest (ICR < 1) is high risk.' },
    { q: 'Credit sales ₹100, average debtors ₹20. The collection period is about…', o: ['20 days', '36.5 days', '73 days', '5 days'], a: 2, e: 'Turnover = 100 ÷ 20 = 5×, and 365 ÷ 5 = 73 days.' },
    { q: 'Company X: sales ₹10 L, PAT ₹1.5 L. Company Y: sales ₹20 L, PAT ₹2 L. Better net margin?', o: ['Y, because it has higher profit', 'X: 15% vs 10%', 'Equal', 'Cannot tell'], a: 1, e: 'Margins: 1.5 ÷ 10 = 15% vs 2 ÷ 20 = 10%. Ratios beat absolute numbers.' },
    { q: 'Why does ROCE use EBIT rather than PAT?', o: ['EBIT is always larger', 'Capital employed includes debt, and interest is the lenders’ return', 'Tax is irrelevant', 'PAT isn’t in the P&L'], a: 1, e: 'ROCE measures the return to all capital providers (equity + long-term debt), so profit is taken before interest and tax.' },
    { q: 'Share price ₹50, EPS ₹5. P/E is…', o: ['0.1×', '5×', '10×', '250×'], a: 2, e: 'P/E = 50 ÷ 5 = 10×. Investors pay ₹10 for every ₹1 of earnings.' },
    { q: 'Annual dividend ₹2 per share, price ₹40. Dividend yield is…', o: ['2%', '5%', '20%', '8%'], a: 1, e: '2 ÷ 40 = 5%.' }
  ])
});


addBank(7);
