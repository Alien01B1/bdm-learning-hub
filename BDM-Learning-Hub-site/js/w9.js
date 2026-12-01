/* ================= WEEK 9 — Management Accounting & Costing ================= */
addWeek(9, 'Management Accounting & Costing', 'Management vs financial accounting, responsibility centres, variance, cost classifications, marginal costing & contribution, and the full cost sheet.');

/* ---------- 9.1 Management accounting ---------- */
addSection({
  id: 'w9-ma', week: 9, title: 'What is management accounting?', short: 'Management accounting',
  goals: ['Contrast management and financial accounting', 'List the five purposes of management accounting', 'Explain cost, profit and investment centres', 'Compute and read a variance'],
  html: `
${formula('The one-line difference', 'Financial accounting = <b>What happened?</b> · Management accounting = <b>What should we do next?</b>', 'Management accounting “begins where financial accounting ends”.')}
${table(['Feature', 'Financial accounting', 'Management accounting'], [['Focus', 'Historical performance', 'Future decisions'], ['Data', 'Financial', '<b>Financial + non-financial</b> (e.g. 5% defects, 10,000 units sold)'], ['Format', 'Standardised, regulated', 'Flexible, not standardised'], ['Users', 'External stakeholders', 'Internal management'], ['Availability', 'Often public', 'Mostly confidential']])}
<h2>Five purposes</h2>
${cards([
  { h: '1 · Planning', b: 'Forecasting and budgeting sales, costs, cash, production and resources.' },
  { h: '2 · Cost control', b: 'Through <b>responsibility centres</b> (below): control wastage, labour efficiency, power, admin spend.' },
  { h: '3 · Decisions', b: 'Pricing, make-or-buy, market entry, capital budgeting (should we buy the machine?).' },
  { h: '4 · Performance', b: 'Compare budget with actual using <b>variance analysis</b>.' },
  { h: '5 · Cash management', b: 'Forecast a shortage and arrange borrowing early, or a surplus and invest it.' }
])}
${table(['Centre', 'Responsible for', 'Think'], [['Cost centre', 'Costs', 'Controls cost'], ['Profit centre', 'Revenue + costs', 'Controls profit'], ['Investment centre', 'Investment + revenue + costs', 'Controls return on investment']])}
${formula('Variance', 'Variance = Actual − Budget', 'Budget ₹10 L, actual ₹12 L: ₹2 L over budget. Management then asks <b>why</b>. A variance isn’t automatically bad: it can be favourable or adverse depending on what is measured.')}
${widget('w-var', 'Variance report', `
<div class="seg" id="vr-seg"><button data-k="cost" class="on">Measuring a cost</button><button data-k="rev">Measuring revenue</button></div>
<div class="ctls">${slider('vr-b', 'Budget (₹ lakh)', 1, 50, 0.5, 10, 'L')}${slider('vr-a', 'Actual (₹ lakh)', 1, 50, 0.5, 12, 'L')}</div><div id="vr-out"></div>`)}
<p><b>Management accounting reports:</b> cost sheets (what it costs to make something) · budgets (sales, production, purchase, inventory, expense, cash) · variance/performance reports (budget vs actual).</p>
`,
  init(root) {
    const w = root.querySelector('#w-var'); let k = 'cost';
    const upd = () => {
      const b = V(w, 'vr-b'), a = V(w, 'vr-a'), v = a - b;
      const fav = k === 'cost' ? v <= 0 : v >= 0;
      w.querySelector('#vr-out').innerHTML = `<div class="out"><div class="stat ${fav ? 'g' : 'r'}"><div class="k">Variance (actual − budget)</div><div class="v">${v >= 0 ? '+' : '−'}₹${num(Math.abs(v), 1)} L</div><div class="s">${v === 0 ? 'on budget' : fav ? verdict('ok', 'Favourable') : verdict('bad', 'Adverse')}</div></div></div><div class="msg">${k === 'cost' ? (v > 0 ? 'Spending exceeded budget. Investigate why: material price? wastage? overtime?' : 'Spending under budget. Check quality wasn’t cut.') : (v >= 0 ? 'Revenue beat budget.' : 'Revenue fell short. Was it volume, price or mix?')}</div>`;
    };
    w.querySelectorAll('#vr-seg button').forEach(b => b.onclick = () => { k = b.dataset.k; w.querySelectorAll('#vr-seg button').forEach(x => x.classList.toggle('on', x === b)); upd(); });
    live(w, upd);
  }
});

/* ---------- 9.2 Cost classifications ---------- */
addSection({
  id: 'w9-costs', week: 9, title: 'Cost classifications', short: 'Cost classifications',
  goals: ['Classify direct vs indirect costs', 'Separate manufacturing from non-manufacturing costs', 'Classify fixed, variable and semi-variable costs', 'Apply opportunity vs sunk cost to business decisions'],
  html: `
${cards([{ cls: 'a', h: 'Direct cost', b: 'Directly traceable to a product: steel for a car (direct material), a machine operator’s wages (direct labour).' }, { cls: 'l', h: 'Indirect cost (overheads)', b: 'Not traceable to one product: factory supervisor salary, security, general consumables.' }])}
${callout('warn', 'Trap', 'Direct vs indirect depends on <b>traceability</b>, not on whether the cost is big or small.')}
${cards([{ cls: 'g', h: 'Manufacturing cost', b: 'Making the product: direct materials, direct labour, direct expenses, factory overheads.' }, { cls: 'x', h: 'Non-manufacturing cost', b: '<b>Administrative</b> (head office) · <b>Selling</b> (commissions, ads) · <b>Distribution</b> (carriage outward, delivery).' }])}
<h2>Fixed, variable &amp; semi-variable</h2>
${widget('w-cb', 'Cost behaviour: watch total vs per-unit cost', `
<div class="ctls">${slider('cb-q', 'Units produced', 0, 5000, 100, 1000, 'units')}${slider('cb-f', 'Factory rent (fixed)', 0, 200000, 5000, 100000)}${slider('cb-v', 'Raw material per unit (variable)', 0, 200, 5, 50)}${slider('cb-e', 'Electricity: fixed charge', 0, 30000, 1000, 10000)}</div>
<div id="cb-chart"></div><div id="cb-out"></div>`)}
${table(['Type', 'Total cost as volume rises', 'Per-unit cost', 'Example'], [['Fixed', 'Broadly constant (within the relevant range)', 'Falls', 'Rent, manager salary, insurance'], ['Variable', 'Rises in proportion', 'Constant', 'Raw material at ₹50/unit'], ['Semi-variable', 'Fixed part + variable part', 'Falls', 'Electricity: ₹10,000 + ₹5 × units']])}
${callout('tip', '“Fixed” doesn’t mean “never changes”', 'Rent can rise next year. Fixed means it doesn’t change with <b>production volume</b> within the relevant range.')}
${sortGame('w9-cls', ['Direct material', 'Direct labour', 'Factory overhead', 'Admin / selling / distribution'], [
  { t: 'Steel used in each car body', a: 0, why: 'Traceable material.' },
  { t: 'Wages of the operator running the press', a: 1, why: 'Traceable labour.' },
  { t: 'Factory supervisor’s salary', a: 2, why: 'Supports the whole factory: an indirect manufacturing cost.' },
  { t: 'Carriage outward to customers', a: 3, why: 'A distribution cost: non-manufacturing.' },
  { t: 'Salesperson commission', a: 3, why: 'A selling cost.' },
  { t: 'Factory security guards', a: 2, why: 'A factory overhead.' }
])}
<h2>Opportunity vs sunk cost in business</h2>
${widget('w-oc9', 'What does the investment really cost?', `
<div class="ctls">${slider('oc-a', 'Money invested in the business (₹ lakh)', 1, 100, 1, 10, 'L')}${slider('oc-r', 'FD rate you give up', 1, 12, 0.25, 8, '%')}${slider('oc-s', 'Machine already bought (sunk, ₹ lakh)', 0, 50, 1, 20, 'L')}</div><div id="oc-out"></div>`)}
`,
  init(root) {
    const w = root.querySelector('#w-cb');
    live(w, () => {
      const Q = V(w, 'cb-q'), F = V(w, 'cb-f'), v = V(w, 'cb-v'), E = V(w, 'cb-e');
      const xs = []; for (let q = 0; q <= 5000; q += 250) xs.push(q);
      lineChart(w.querySelector('#cb-chart'), { xs, xFmt: shortNum, xLabel: 'Units', yLabel: 'Total cost ₹', yFmt: x => '₹' + shortNum(x), series: [{ name: 'Fixed (rent)', color: PALETTE.amber, ys: xs.map(() => F) }, { name: 'Variable (material)', color: PALETTE.blue, ys: xs.map(q => v * q) }, { name: 'Semi-variable (electricity)', color: PALETTE.violet, ys: xs.map(q => E + 5 * q) }], vlines: [{ x: Q, label: 'now', color: PALETTE.slate }] });
      w.querySelector('#cb-out').innerHTML = Q ? table(['At ' + num(Q, 0) + ' units', 'Total', 'Per unit'], [['Rent (fixed)', inr(F), inr(F / Q, 2)], ['Material (variable)', inr(v * Q), inr(v, 2)], ['Electricity (semi-variable)', inr(E + 5 * Q), inr((E + 5 * Q) / Q, 2)]], 'num') : '<div class="msg">At zero output, fixed cost still exists. Per-unit figures are undefined.</div>';
    });
    const o = root.querySelector('#w-oc9');
    live(o, () => {
      const a = V(o, 'oc-a'), r = V(o, 'oc-r'), s = V(o, 'oc-s');
      o.querySelector('#oc-out').innerHTML = `<div class="out"><div class="stat e"><div class="k">Opportunity cost (per year)</div><div class="v">₹${num(a * 1e5 * r / 100 / 1000, 1)}k</div><div class="s">${a} L × ${r}% FD return given up</div></div><div class="stat"><div class="k">Sunk cost</div><div class="v">₹${s} L</div><div class="s">ignore it when deciding what to do next</div></div></div><div class="msg">🚨 The opportunity cost is the <b>return foregone</b> (₹${num(a * r * 1000, 0)}), <b>not</b> the ₹${a} lakh principal. Class example: ₹10 L at 8% = <b>₹80,000</b>.</div>`;
    });
  }
});

/* ---------- 9.3 Marginal costing ---------- */
addSection({
  id: 'w9-marginal', week: 9, title: 'Marginal costing, contribution & crisis pricing', short: 'Marginal costing',
  goals: ['Compute contribution per unit', 'Explain why a firm might price below total cost in the short run', 'Adjust costs correctly when revenue drops'],
  html: `
${formula('Contribution', 'Contribution = Sales − Variable cost &nbsp;→&nbsp; Contribution − Fixed cost = Profit', 'Contribution first covers fixed costs; whatever is left is profit.')}
${widget('w-crisis', 'Price war: should you match the competitor?', `
<div class="ctls">${slider('cr-t', 'Total cost per unit', 50, 400, 5, 200)}${slider('cr-v', 'Variable cost per unit', 10, 400, 5, 170)}${slider('cr-p', 'Competitor’s price (your option)', 10, 400, 5, 175)}${slider('cr-q', 'Units you’d sell this month', 0, 20000, 500, 10000, 'units')}</div>
<div id="cr-out"></div>`)}
${callout('warn', 'Not a universal rule', 'Selling below <b>total</b> cost makes sense only as a <b>short-term survival</b> move when fixed costs are already committed and the price at least covers <b>variable</b> cost. Shutting down would lose the contribution and risk losing staff and idle machines.')}
<h2>Revenue drops 15%: what happens to costs?</h2>
${widget('w-drop', 'Fixed costs don’t shrink with revenue', `
<div class="ctls">${slider('dr-v', 'Variable part of COGS (₹ lakh)', 0, 100, 1, 60, 'L')}${slider('dr-f', 'Fixed part of COGS (₹ lakh)', 0, 100, 1, 40, 'L')}${slider('dr-d', 'Revenue / activity drop', 0, 50, 1, 15, '%')}</div><div id="dr-out"></div>`)}
`,
  init(root) {
    const w = root.querySelector('#w-crisis');
    live(w, () => {
      const T = V(w, 'cr-t'), v = Math.min(V(w, 'cr-v'), T), P = V(w, 'cr-p'), Q = V(w, 'cr-q');
      const fixedPU = T - v, c = P - v, prof = P - T;
      const totalFixed = fixedPU * Q;
      const dec = P >= T ? ['ok', 'Profitable: go ahead'] : P >= v ? ['mid', 'Accept short-term: covers variable cost'] : ['bad', 'Reject: doesn’t even cover variable cost'];
      w.querySelector('#cr-out').innerHTML = `<div class="out"><div class="stat ${c >= 0 ? 'g' : 'r'}"><div class="k">Contribution / unit</div><div class="v">${inr(c)}</div><div class="s">${inr(P)} − ${inr(v)}</div></div><div class="stat ${prof >= 0 ? 'g' : 'r'}"><div class="k">Profit / unit (full cost)</div><div class="v">${inr(prof)}</div><div class="s">${inr(P)} − ${inr(T)}</div></div><div class="stat"><div class="k">Decision</div><div class="v" style="font-size:15px">${verdict(dec[0], dec[1])}</div></div></div>` +
        stackBar([{ label: 'Variable cost', value: v, color: PALETTE.blue }, { label: 'Fixed cost recovered', value: Math.max(0, Math.min(P - v, fixedPU)), color: PALETTE.amber }, { label: 'Fixed cost NOT recovered', value: Math.max(0, fixedPU - Math.max(0, P - v)), color: '#fca5a5' }], T) +
        `<div class="msg">Selling ${num(Q, 0)} units: total contribution <b>${inr(c * Q)}</b> towards fixed costs of <b>${inr(totalFixed)}</b>. If you shut down instead, fixed costs are still incurred and the loss is the full ${inr(totalFixed)}. Class numbers: TC ₹200, VC ₹170, price ₹175 gives contribution <b>₹5</b> but a loss of <b>₹25</b> per unit.</div>`;
    });
    const d = root.querySelector('#w-drop');
    live(d, () => {
      const vv = V(d, 'dr-v'), f = V(d, 'dr-f'), p = V(d, 'dr-d') / 100;
      const right = vv * (1 - p) + f, wrong = (vv + f) * (1 - p);
      d.querySelector('#dr-out').innerHTML = `<div class="out"><div class="stat g"><div class="k">✅ Correct new COGS</div><div class="v">₹${num(right, 1)} L</div><div class="s">${vv} × ${num(1 - p, 2)} + ${f}</div></div><div class="stat r"><div class="k">❌ Common mistake</div><div class="v">₹${num(wrong, 1)} L</div><div class="s">(${vv} + ${f}) × ${num(1 - p, 2)}</div></div></div><div class="msg">Only the <b>variable</b> part falls with activity. Fixed costs stay. The mistake understates costs by ₹${num(right - wrong, 1)} L. Class example: 60 × 85% + 40 = <b>₹91 L</b>, not ₹85 L.</div>`;
    });
  }
});

/* ---------- 9.4 Cost sheet ---------- */
addSection({
  id: 'w9-costsheet', week: 9, title: 'The cost sheet: from raw material to net profit', short: 'Cost sheet pipeline',
  goals: ['Compute RM consumed, prime cost, factory cost, COGS, gross and net profit', 'Put each inventory adjustment at the right stage', 'Explain how a high gross profit can coexist with a net loss'],
  html: `
${steps([{ t: 'RM consumed', d: 'Opening RM + Purchases − Closing RM' }, { t: 'Prime cost', d: '+ Direct labour + Direct expenses' }, { t: 'Factory cost', d: '+ Factory overheads' }, { t: 'COGS', d: '+ Opening FG − Closing FG' }, { t: 'Gross profit', d: 'Sales − COGS' }, { t: 'Net profit', d: '− Admin − Selling − Finance' }])}
${widget('w-cs', 'Cost-sheet builder', `
<div class="ctls">${numIn('cs-orm', 'Opening raw material', 10000, 1000)}${numIn('cs-pur', 'RM purchases', 50000, 1000)}${numIn('cs-crm', 'Closing raw material', 15000, 1000)}${numIn('cs-dl', 'Direct labour', 20000, 1000)}${numIn('cs-de', 'Direct expenses', 5000, 1000)}${numIn('cs-fo', 'Factory overheads', 30000, 1000)}${numIn('cs-ofg', 'Opening finished goods', 10000, 1000)}${numIn('cs-cfg', 'Closing finished goods', 8000, 1000)}${numIn('cs-s', 'Sales', 150000, 1000)}${numIn('cs-ad', 'Administrative exp.', 10000, 1000)}${numIn('cs-se', 'Selling & distribution', 5000, 1000)}${numIn('cs-fi', 'Finance cost', 3000, 1000)}</div>
<div id="cs-table"></div><div id="cs-chart"></div>`)}
${callout('exam', 'The big inventory trap', 'There are <b>two separate</b> adjustments. <b>Raw-material</b> stock is adjusted at <i>RM consumed</i>; <b>finished-goods</b> stock is adjusted at <i>COGS</i>. Never put RM purchases straight into prime cost when opening and closing RM are given, and never adjust RM stock again at COGS.')}
${callout('analyst', 'High gross profit, net loss?', 'Quite possible: ₹100 cr gross profit minus ₹120 cr of admin, selling and finance costs is a <b>₹20 cr net loss</b>. Huge finance costs suggest <b>high leverage</b>, which links back to Week 7’s debt-equity ratio. Likewise, if revenue grows but debtors grow faster, ask whether the cash is actually being collected (Week 7’s debtors turnover).')}
`,
  init(root) {
    const w = root.querySelector('#w-cs');
    live(w, () => {
      const g = k => V(w, 'cs-' + k);
      const rm = g('orm') + g('pur') - g('crm'), prime = rm + g('dl') + g('de'), fac = prime + g('fo'), cogs = fac + g('ofg') - g('cfg'), gp = g('s') - cogs, ind = g('ad') + g('se') + g('fi'), np = gp - ind;
      w.querySelector('#cs-table').innerHTML = table(['Step', 'Working', '₹'], [
        ['1 · RM consumed', `${num(g('orm'), 0)} + ${num(g('pur'), 0)} − ${num(g('crm'), 0)}`, inr(rm)],
        ['2 · Prime cost', `RM + ${num(g('dl'), 0)} + ${num(g('de'), 0)}`, inr(prime)],
        ['3 · Factory (works) cost', `Prime + ${num(g('fo'), 0)}`, inr(fac)],
        ['4 · Cost of production', 'Factory cost (simplified pipeline)', inr(fac)],
        ['5 · COGS', `CoP + ${num(g('ofg'), 0)} − ${num(g('cfg'), 0)}`, `<b>${inr(cogs)}</b>`],
        ['6 · Gross profit', `${num(g('s'), 0)} − COGS`, `<b class="${gp >= 0 ? 'pos' : 'neg'}">${inr(gp)}</b>`],
        ['7 · Net profit', `GP − (${num(g('ad'), 0)} + ${num(g('se'), 0)} + ${num(g('fi'), 0)})`, `<b class="${np >= 0 ? 'pos' : 'neg'}">${inr(np)}</b>`]
      ], 'num');
      barChart(w.querySelector('#cs-chart'), { cats: ['RM consumed', 'Prime', 'Factory', 'COGS', 'Sales', 'Gross profit', 'Net profit'], series: [{ name: '₹', color: [PALETTE.blue, PALETTE.blue, PALETTE.blue, PALETTE.red, PALETTE.teal, PALETTE.green, np >= 0 ? PALETTE.green : PALETTE.red], vals: [rm, prime, fac, cogs, g('s'), gp, np] }], yFmt: v => '₹' + shortNum(v) });
    });
  }
});

/* ---------- Week 9 quiz ---------- */
addSection({
  id: 'w9-quiz', week: 9, title: 'Week 9 quiz', short: '✅ Week 9 quiz',
  html: quiz('w9', [
    { q: 'Which statement about management accounting is correct?', o: ['It is mainly for external users', 'It uses only financial data', 'It is internal, forward-looking and uses financial and non-financial data', 'It is standardised by law'], a: 2, e: 'Internal + future + financial and non-financial + flexible.' },
    { q: 'A division responsible for revenue and costs (but not investment) is a…', o: ['Cost centre', 'Profit centre', 'Investment centre', 'Service centre'], a: 1, e: 'Profit centre = revenue + costs.' },
    { q: 'Budgeted cost ₹10 L, actual ₹12 L. The variance is…', o: ['₹2 L favourable', '₹2 L adverse (over budget)', '₹22 L', 'Zero'], a: 1, e: 'Actual − budget = +2 L on a cost, which is adverse. Then investigate why.' },
    { q: 'A factory supervisor’s salary is…', o: ['Direct labour', 'An indirect manufacturing cost (factory overhead)', 'A selling cost', 'A sunk cost'], a: 1, e: 'It supports the whole factory and can’t be traced to one product.' },
    { q: 'An electricity bill of ₹10,000 + ₹5 per unit is a…', o: ['Fixed cost', 'Variable cost', 'Semi-variable cost', 'Sunk cost'], a: 2, e: 'A fixed component plus a variable component.' },
    { q: 'You invest ₹10 L in your business instead of an 8% FD. The opportunity cost is…', o: ['₹10 L', '₹80,000', '₹8 L', '₹0'], a: 1, e: 'The return foregone, not the principal.' },
    { q: 'TC/unit ₹200, VC/unit ₹170, competitor price ₹175. Matching it short-term gives…', o: ['₹25 profit per unit', '₹5 contribution per unit, but a ₹25 loss on full cost', 'Full cost recovery', 'Zero fixed costs'], a: 1, e: 'Contribution 175 − 170 = 5 towards fixed costs; 175 − 200 = −25 on full cost.' },
    { q: 'Opening RM 10,000 + purchases 50,000 − closing RM 15,000 gives RM consumed of…', o: ['₹50,000', '₹45,000', '₹75,000', '₹35,000'], a: 1, e: '10 + 50 − 15 = ₹45,000.' },
    { q: 'Prime cost includes…', o: ['RM consumed + direct labour + direct expenses', 'Prime + factory overheads', 'Factory overheads only', 'Admin + selling'], a: 0, e: 'Direct costs only; overheads come at the factory-cost stage.' },
    { q: 'Cost of production ₹1,00,000, opening FG ₹10,000, closing FG ₹8,000. COGS =', o: ['₹1,02,000', '₹98,000', '₹1,18,000', '₹1,00,000'], a: 0, e: '100,000 + 10,000 − 8,000 = 1,02,000.' },
    { q: 'Variable COGS ₹60 L, fixed ₹40 L. Revenue falls 15%. New COGS =', o: ['₹85 L', '₹91 L', '₹100 L', '₹51 L'], a: 1, e: 'Only the variable part falls: 60 × 0.85 + 40 = 91.' },
    { q: 'Large gross profit but a net loss most likely signals…', o: ['Low COGS', 'Excessive indirect costs, e.g. huge interest or admin', 'High sales', 'Low inventory'], a: 1, e: 'Net profit = GP − admin − selling − finance costs.' }
  ])
});
addBank(9);
