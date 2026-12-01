/* ================= WEEK 2 — Demand, Supply, Elasticity, Production & Cost ================= */
addWeek(2, 'Demand, Supply & Costs', 'Market structures, demand & supply, movement vs shift, equilibrium, elasticity & revenue, production, cost curves, economic profit and the IPL case.');

/* ---------- 2.1 Markets & demand/supply ---------- */
addSection({
  id: 'w2-demand', week: 2, title: 'Markets, demand & supply', short: 'Markets, demand & supply',
  goals: ['Classify market structures', 'State the laws of demand and supply (ceteris paribus)', 'Separate demand from quantity demanded', 'Tell a movement along the curve from a shift of the curve'],
  html: `
<p class="lead">Demand and supply drive almost every business decision: how much to produce, what to charge, how much inventory to hold, whether to launch or enter a market, and how to forecast sales.</p>
<h2>Market structures</h2>
<p>A <b>market</b> is a place or system where buyers and sellers interact. It can be physical (mandi, mall, kirana) or virtual (e-commerce, delivery apps), and organised or unorganised.</p>
${table(['Market', 'Number of sellers', 'Pricing power', 'Example'], [
  ['Perfect competition', 'Many (homogeneous products)', 'Very low', 'Wheat farmers'],
  ['Oligopoly (<i>oligo</i> = few)', 'Few dominate', 'Relatively high', 'Telecom providers'],
  ['Monopoly (<i>mono</i> = one)', 'One', 'High', 'A sole utility provider']
])}

<h2>Demand and the law of demand</h2>
<p><b>Demand</b> is the quantity consumers are <b>willing and able</b> to buy at different prices over a period.</p>
${formula('Law of demand (ceteris paribus)', 'P ↑ ⇒ Q<sub>d</sub> ↓ &nbsp;&nbsp;·&nbsp;&nbsp; P ↓ ⇒ Q<sub>d</sub> ↑', '<i>Ceteris paribus</i> = other things (income, tastes, prices of substitutes and complements) held constant. Demand curves slope <b>downward</b>, with price on the Y-axis and quantity on the X-axis.')}
${formula('Law of supply', 'P ↑ ⇒ Q<sub>s</sub> ↑ &nbsp;&nbsp;·&nbsp;&nbsp; P ↓ ⇒ Q<sub>s</sub> ↓', 'Higher prices make production more profitable, so supply curves slope <b>upward</b>. Supply needs <b>capacity</b> too: a factory that can make 10,000 units can’t supply 1,00,000 just because the price rose.')}
<div class="split">
${table(['Price ₹', 'Q demanded', 'Q supplied'], [['100', '20', '50'], ['80', '30', '40'], ['60', '40', '30'], ['40', '50', '20'], ['20', '60', '10']], 'num')}
${cards([{ h: 'Market demand', b: 'The sum of individual demands at each price. At ₹20, A wants 3, B wants 5 and C wants 2, so market demand = <b>10</b>.' }, { h: 'Demand vs quantity demanded', b: '<b>Demand</b> = the whole curve (the relationship). <b>Quantity demanded</b> = one point on it, at one price.' }])}
</div>

<h2>Movement vs shift: the golden rule</h2>
${formula('Golden rule', 'Own price changes → <b>movement</b> along the curve · Anything else changes → <b>shift</b> of the curve')}
${cards([
  { cls: 'a', h: 'Demand shifters', b: '<ul><li><b>Income</b>: normal goods rise with income; inferior goods (e.g. bus travel) fall as income rises</li><li><b>Substitutes</b>: Coke gets cheaper, so demand for Pepsi falls</li><li><b>Complements</b>: cheaper fuel means more car demand; 5G handset + 5G data</li><li><b>Tastes</b>: a fitness trend raises demand for protein shakes</li><li><b>Expectations</b>: petrol expected to rise, so people buy more today</li><li><b>Number of buyers</b></li></ul>' },
  { cls: 'l', h: 'Supply shifters', b: '<ul><li><b>Input prices</b> ↑, so supply ↓</li><li><b>Technology</b> ↑, so supply ↑</li><li><b>Expectations</b>: onion prices expected to rise, so sellers hold stock and today’s supply ↓</li><li><b>Number of sellers</b></li></ul>' }
])}
${sortGame('w2-ms', ['Movement along demand', 'Demand shifts right', 'Demand shifts left'], [
  { t: 'A phone’s price falls from ₹30,000 to ₹25,000', a: 0, why: 'Its own price changed, so you move along the same curve.' },
  { t: 'Remote work raises the need for 5G data', a: 1, why: 'A non-price factor (work pattern) raised demand.' },
  { t: 'Coke’s price falls: what happens to Pepsi demand?', a: 2, why: 'A substitute got cheaper, so Pepsi’s whole curve shifts left.' },
  { t: 'Incomes rise: demand for premium restaurants', a: 1, why: 'A normal good: income ↑ means demand ↑.' },
  { t: 'Incomes rise: demand for bus travel', a: 2, why: 'An inferior good in the course example: people switch to cars.' },
  { t: 'Fuel becomes cheaper: demand for cars', a: 1, why: 'Complement got cheaper, so car demand shifts right.' }
])}
`
});

/* ---------- 2.2 Equilibrium ---------- */
addSection({
  id: 'w2-equilibrium', week: 2, title: 'Equilibrium, shortage & surplus (IPL case)', short: 'Equilibrium & IPL case',
  goals: ['Find equilibrium where Qd = Qs', 'Compute shortage and surplus at a given price', 'Predict how price and quantity move when demand and/or supply shift', 'Solve the IPL ticket case'],
  html: `
${formula('Equilibrium', 'Q<sub>d</sub> = Q<sub>s</sub>', '<b>Shortage</b> = Q<sub>d</sub> − Q<sub>s</sub> (when Qd > Qs, price too low, upward pressure). <b>Surplus</b> = Q<sub>s</sub> − Q<sub>d</sub> (when Qs > Qd, price too high, downward pressure).')}
${widget('w-eq', 'Supply & demand lab', `
<p style="margin-top:0;font-size:15px">Demand: Q<sub>d</sub> = 120 − P + shift · Supply: Q<sub>s</sub> = P − 20 + shift</p>
<div class="ctls">${slider('eq-d', 'Demand shift', -40, 40, 5, 0, 'units')}${slider('eq-s', 'Supply shift', -40, 40, 5, 0, 'units')}${slider('eq-p', 'Price you set', 10, 110, 1, 55)}</div>
<div id="eq-chart"></div><div id="eq-out"></div>`)}
${table(['Change', 'Eq. price', 'Eq. quantity'], [
  ['Demand ↑ (supply same)', '↑', '↑'], ['Demand ↓', '↓', '↓'], ['Supply ↑ (demand same)', '↓', '↑'], ['Supply ↓', '↑', '↓'],
  ['Demand ↑ + Supply ↓', '↑', '<b>Uncertain</b>'], ['Demand ↓ + Supply ↑', '↓', '<b>Uncertain</b>'], ['Demand ↑ + Supply ↑', '<b>Uncertain</b>', '↑'], ['Demand ↓ + Supply ↓', '<b>Uncertain</b>', '↓']
])}
${callout('exam', 'Solving combined-shift MCQs', '① Did demand change? ② Did supply change? ③ In which direction? ④ Shift each curve and read off price and quantity. When both move, one answer is clear and the other depends on which shift is bigger, so it’s <b>uncertain</b>.')}

<h2>The integrated IPL ticket case</h2>
<p>Stadium capacity is fixed: <b>Q<sub>s</sub> = 5,000</b> (a vertical, perfectly inelastic short-run supply). Demand: <b>Q<sub>d</sub> = 15,000 − 1.25P</b>.</p>
${formula('Equilibrium', '5,000 = 15,000 − 1.25P ⇒ 1.25P = 10,000 ⇒ P = ₹8,000', 'The source flags that the transcript once says 1.5P, but the calculations support <b>1.25P</b>. Use 1.25P.')}
${widget('w-ipl', 'Set the ticket price', `
<div class="ctls">${slider('ip-p', 'Ticket price', 1000, 12000, 250, 4000)}${slider('ip-c', 'Stadium capacity', 2000, 10000, 500, 5000, 'seats')}</div>
<div id="ip-chart"></div><div id="ip-out"></div>`)}
${cards([
  { cls: 'e', h: 'Inelastic (die-hard) fans', b: 'Keep buying despite price rises. Attending matters too much and alternatives don’t appeal.' },
  { cls: 'a', h: 'Elastic buyers', b: 'Price-sensitive: they watch on TV, pick other entertainment or buy cheaper seats when prices rise.' }
])}
`,
  init(root) {
    const w = root.querySelector('#w-eq');
    live(w, () => {
      const ds = V(w, 'eq-d'), ss = V(w, 'eq-s'), P = V(w, 'eq-p');
      const Qd = p => Math.max(0, 120 - p + ds), Qs = p => Math.max(0, p - 20 + ss);
      const Pe = (140 + ds - ss) / 2, Qe = Qd(Pe);
      const qd = Qd(P), qs = Qs(P);
      const ps = []; for (let p = 0; p <= 140; p += 5) ps.push(p);
      // chart with quantity on x requires inversion; plot P (y) vs Q (x) by sampling quantity
      const qs_ = []; for (let q = 0; q <= 160; q += 5) qs_.push(q);
      lineChart(w.querySelector('#eq-chart'), { xs: qs_, xLabel: 'Quantity', yLabel: 'Price (₹)', yFmt: v => '₹' + num(v, 0),
        series: [{ name: 'Demand', color: PALETTE.blue, ys: qs_.map(q => Math.max(0, 120 + ds - q)) }, { name: 'Supply', color: PALETTE.amber, ys: qs_.map(q => Math.max(0, q + 20 - ss)) }, { name: 'Your price', color: PALETTE.slate, ys: qs_.map(() => P), dash: true }],
        points: [{ x: Qe, y: Pe, label: `E (₹${num(Pe, 1)}, ${num(Qe, 1)})`, color: PALETTE.green }] });
      const gap = qd - qs;
      w.querySelector('#eq-out').innerHTML = `<div class="out"><div class="stat a"><div class="k">Q demanded at ₹${P}</div><div class="v">${num(qd, 0)}</div></div><div class="stat l"><div class="k">Q supplied at ₹${P}</div><div class="v">${num(qs, 0)}</div></div><div class="stat ${Math.abs(gap) < 1 ? 'g' : gap > 0 ? 'r' : 'e'}"><div class="k">${Math.abs(gap) < 1 ? 'Equilibrium' : gap > 0 ? 'Shortage' : 'Surplus'}</div><div class="v">${Math.abs(gap) < 1 ? '✓' : num(Math.abs(gap), 0) + ' units'}</div><div class="s">${Math.abs(gap) < 1 ? 'Qd = Qs' : gap > 0 ? 'price will be pushed up' : 'price will be pushed down'}</div></div></div>`;
    });
    const i = root.querySelector('#w-ipl');
    live(i, () => {
      const P = V(i, 'ip-p'), C = V(i, 'ip-c'), qd = Math.max(0, 15000 - 1.25 * P), Pe = (15000 - C) / 1.25;
      const xs = []; for (let p = 0; p <= 12000; p += 500) xs.push(p);
      lineChart(i.querySelector('#ip-chart'), { xs, xFmt: v => '₹' + shortNum(v), xLabel: 'Ticket price', yLabel: 'Tickets', yFmt: v => shortNum(v),
        series: [{ name: 'Qd = 15,000 − 1.25P', color: PALETTE.blue, ys: xs.map(p => Math.max(0, 15000 - 1.25 * p)) }, { name: 'Qs = capacity', color: PALETTE.amber, ys: xs.map(() => C) }],
        vlines: [{ x: P, label: 'your price', color: PALETTE.slate }], points: Pe >= 0 && Pe <= 12000 ? [{ x: Pe, y: C, label: 'equilibrium ₹' + num(Pe, 0), color: PALETTE.green }] : [] });
      const gap = qd - C;
      i.querySelector('#ip-out').innerHTML = `<div class="msg">At <b>${inr(P)}</b>: Qd = 15,000 − 1.25 × ${num(P, 0)} = <b>${num(qd, 0)}</b> vs Qs = <b>${num(C, 0)}</b>, which gives ${Math.abs(gap) < 1 ? '<b class="pos">equilibrium</b>' : gap > 0 ? `a <b class="neg">shortage of ${num(gap, 0)}</b> tickets (fans turned away; price under pressure to rise)` : `a <b style="color:var(--violet)">surplus of ${num(-gap, 0)}</b> empty seats (price under pressure to fall)`}. Equilibrium price for this capacity: <b>${inr(Pe)}</b>. Class answers: ₹4,000 gives a 5,000 shortage, ₹8,000 equilibrium, ₹10,000 a 2,500 surplus.</div>`;
    });
  }
});

/* ---------- 2.3 Elasticity ---------- */
addSection({
  id: 'w2-elasticity', week: 2, title: 'Price elasticity of demand & total revenue', short: 'Elasticity & revenue',
  goals: ['Compute price elasticity of demand', 'Classify elastic, inelastic and unit-elastic demand', 'Predict what a price change does to total revenue', 'Explain what makes demand elastic'],
  html: `
<p class="lead">Elasticity asks not just <i>whether</i> quantity demanded changes when price changes, but <b>how strongly</b>.</p>
${formula('Price elasticity of demand', 'E<sub>D</sub> = ' + frac('% ΔQ<sub>d</sub>', '% ΔP') + ' = ' + frac('ΔQ / Q', 'ΔP / P') + ' = ' + frac('ΔQ', 'ΔP') + ' × ' + frac('P', 'Q'), 'The course classifies by <b>magnitude</b>, so ignore the negative sign.')}
${table(['E<sub>D</sub>', 'Type', 'Meaning'], [['0', 'Perfectly inelastic', 'Quantity doesn’t respond (vertical curve)'], ['0 – 1', 'Inelastic', 'Quantity changes less than price (necessities, prescribed medicines)'], ['= 1', 'Unit elastic', 'Same % change'], ['> 1', 'Elastic', 'Quantity changes more than price (many substitutes)'], ['∞', 'Perfectly elastic', 'A tiny price change causes a huge quantity change']])}
${widget('w-el', 'Elasticity & revenue calculator', `
<div class="ctls">${numIn('el-p1', 'Old price ₹', 5, 0.5)}${numIn('el-p2', 'New price ₹', 7, 0.5)}${numIn('el-q1', 'Old quantity', 15, 1)}${numIn('el-q2', 'New quantity', 12, 1)}</div>
<div id="el-out"></div><div id="el-chart"></div>`)}
${callout('example', 'Class example: bananas', 'Price ₹5 → ₹7 is +40%. Quantity 15 → 12 is −20%. E<sub>D</sub> = 20 ÷ 40 = <b>0.5: inelastic</b>.')}
<h2>Elasticity and total revenue (TR = P × Q)</h2>
${table(['Demand', 'Price ↓', 'Price ↑'], [['Elastic (E > 1)', 'TR ↑', 'TR ↓'], ['Inelastic (E < 1)', 'TR ↓', 'TR ↑'], ['Unit elastic (E = 1)', 'TR unchanged', 'TR unchanged']])}
${callout('warn', 'Huge exam trap', 'Never assume “cutting price always raises revenue”. It does so only if demand is <b>elastic</b>.')}
${cards([{ cls: 'a', h: 'Many substitutes → elastic', b: 'Your ₹100 biscuit pack has 20 rival brands. Raise it to ₹150 and customers switch.' }, { cls: 'e', h: 'Necessity → inelastic', b: 'People keep buying essentials and prescribed medicines even when prices rise.' }])}
<h2>Linear equations</h2>
<p>Demand: <b>P = A − BQ</b> (minus sign, because the relationship is inverse). Supply: <b>P = C + DQ</b> (plus sign, because it’s direct).</p>
`,
  init(root) {
    const w = root.querySelector('#w-el');
    live(w, () => {
      const p1 = V(w, 'el-p1'), p2 = V(w, 'el-p2'), q1 = V(w, 'el-q1'), q2 = V(w, 'el-q2');
      if (!p1 || !q1) { w.querySelector('#el-out').innerHTML = '<div class="msg">Enter non-zero old price and quantity.</div>'; return; }
      const dp = (p2 - p1) / p1 * 100, dq = (q2 - q1) / q1 * 100, e = dp ? Math.abs(dq / dp) : Infinity;
      const cls = !isFinite(e) ? ['Perfectly elastic / undefined', 'mid'] : e === 0 ? ['Perfectly inelastic', 'mid'] : Math.abs(e - 1) < 0.005 ? ['Unit elastic', 'ok'] : e > 1 ? ['Elastic', 'ok'] : ['Inelastic', 'ok'];
      const tr1 = p1 * q1, tr2 = p2 * q2;
      w.querySelector('#el-out').innerHTML = `<div class="out"><div class="stat"><div class="k">% change in price</div><div class="v">${num(dp, 1)}%</div></div><div class="stat"><div class="k">% change in quantity</div><div class="v">${num(dq, 1)}%</div></div><div class="stat a"><div class="k">E<sub>D</sub></div><div class="v">${isFinite(e) ? num(e, 2) : '∞'}</div><div class="s">${verdict(cls[1], cls[0])}</div></div><div class="stat ${tr2 >= tr1 ? 'g' : 'r'}"><div class="k">Total revenue</div><div class="v">${inr(tr1, 0)} → ${inr(tr2, 0)}</div><div class="s">${tr2 > tr1 ? 'rose' : tr2 < tr1 ? 'fell' : 'unchanged'}</div></div></div>`;
      barChart(w.querySelector('#el-chart'), { cats: ['Before', 'After'], series: [{ name: 'Total revenue', color: [PALETTE.slate, tr2 >= tr1 ? PALETTE.green : PALETTE.red], vals: [tr1, tr2] }], yFmt: v => '₹' + num(v, 0) });
    });
  }
});

/* ---------- 2.4 Production ---------- */
addSection({
  id: 'w2-production', week: 2, title: 'Production: short run, long run & marginal product', short: 'Production & MP',
  goals: ['Write a production function', 'Define short run vs long run correctly', 'Compute marginal product', 'Explain diminishing marginal production'],
  html: `
${formula('Production function', 'Q = f(inputs) &nbsp;&nbsp;·&nbsp;&nbsp; Cobb-Douglas style: Q = X<sub>1</sub><sup>α</sup> X<sub>2</sub><sup>β</sup>', 'A bakery turns flour, sugar, workers, an oven and electricity (inputs) into bread (output).')}
${cards([{ cls: 'x', h: 'Short run', b: '<b>At least one input is fixed.</b> A cloud kitchen can hire cooks and buy ingredients but can’t instantly enlarge the kitchen. It is <b>not</b> defined as “less than a year”.' }, { cls: 'g', h: 'Long run', b: '<b>All inputs can change</b>: premises, machines, land, capacity.' }])}
${formula('Marginal product', 'MP = ' + frac('ΔOutput', 'ΔInput'))}
${widget('w-mp', 'Add workers to one small kitchen', `
<div class="ctls">${slider('mp-n', 'Workers hired', 1, 6, 1, 3, 'workers')}</div><div id="mp-chart"></div><div class="msg" id="mp-msg"></div>`)}
${callout('exam', 'Favourite trap', '<b>Diminishing marginal product doesn’t mean total output falls.</b> Output goes 50 → 90 → 120 → 140 → 150 → 155: still rising, but by 50, 40, 30, 20, 10, 5. Extra workers crowd around the same fixed oven (the law of variable proportions).')}
`,
  init(root) {
    const TP = [0, 50, 90, 120, 140, 150, 155];
    const w = root.querySelector('#w-mp');
    live(w, () => {
      const n = V(w, 'mp-n'), MP = TP.slice(1).map((t, i) => t - TP[i]);
      barChart(w.querySelector('#mp-chart'), { cats: [1, 2, 3, 4, 5, 6].map(i => 'Worker ' + i), series: [{ name: 'Total product', color: MP.map((_, i) => i < n ? PALETTE.violet : '#e7e5df'), vals: TP.slice(1) }, { name: 'Marginal product', color: MP.map((_, i) => i < n ? PALETTE.teal : '#d6d3cb'), vals: MP }], yFmt: v => num(v, 0) });
      w.querySelector('#mp-msg').innerHTML = `With ${n} worker${n > 1 ? 's' : ''}, total output is <b>${TP[n]}</b>. Worker ${n} added MP = ${TP[n]} − ${TP[n - 1]} = <b>${MP[n - 1]}</b>.`;
    });
  }
});

/* ---------- 2.5 Costs ---------- */
addSection({
  id: 'w2-costs', week: 2, title: 'Costs, revenue & economic profit', short: 'Cost curves & profit',
  goals: ['Compute TFC, TVC, TC, AFC, AVC, ATC and MC', 'Explain why AFC keeps falling', 'Tell explicit from implicit costs', 'Compute accounting vs economic profit'],
  html: `
${table(['Concept', 'Formula', 'Meaning'], [['TFC', '—', 'Fixed cost; exists even at Q = 0 (rent, basic subscriptions)'], ['TVC', '—', 'Variable cost; zero at Q = 0 in the course setup (materials, direct labour, power)'], ['TC', 'TFC + TVC', 'Total cost'], ['AFC', 'TFC ÷ Q', 'Fixed cost per unit'], ['AVC', 'TVC ÷ Q', 'Variable cost per unit'], ['ATC', 'TC ÷ Q = AFC + AVC', 'Total cost per unit'], ['MC', 'ΔTC ÷ ΔQ', 'Extra cost of one more unit'], ['TR', 'P × Q', 'Total revenue'], ['Profit', 'TR − TC', '']])}
${widget('w-cost', 'Cost-curve lab', `
<div class="ctls">${slider('co-f', 'Total fixed cost (rent)', 0, 60000, 1000, 15000)}${slider('co-v', 'Variable cost per unit', 1, 100, 1, 20)}${slider('co-q', 'Output Q', 100, 10000, 100, 500, 'units')}${slider('co-p', 'Selling price', 5, 200, 1, 60)}</div>
<div id="co-out"></div><div id="co-chart"></div>`)}
${callout('tip', 'AFC never reaches zero', 'Rent of ₹15,000 is ₹30 per unit at 500 units but only ₹1.50 at 10,000. Fixed cost is spread thinner and thinner. It approaches zero but never gets there. And at Q = 0, <b>don’t</b> calculate AFC, AVC or ATC, because you’d be dividing by zero.')}
${callout('example', 'Marginal cost: subscriptions', 'A 1-user plan costs ₹199 and a 2-user plan ₹299, so MC = (299 − 199) ÷ (2 − 1) = <b>₹100</b>.')}

<h2>Explicit vs implicit cost · accounting vs economic profit</h2>
${cards([{ cls: 'l', h: 'Explicit cost', b: 'Actual recorded payments: rent, salary, raw material, electricity, tax, delivery. A “hidden” fee is still explicit if money is paid.' }, { cls: 'e', h: 'Implicit cost', b: 'The value of your own resources given up, e.g. the ₹50,000/month salary you quit to run your business.' }])}
${formula('Accounting vs economic profit', 'Accounting profit = TR − Explicit cost &nbsp;·&nbsp; Economic profit = TR − Explicit − Implicit cost')}
${widget('w-ep', 'Is the business really worth it?', `
<div class="ctls">${slider('ep-r', 'Revenue', 0, 200000, 5000, 50000)}${slider('ep-x', 'Explicit costs', 0, 200000, 5000, 20000)}${slider('ep-i', 'Implicit cost (salary given up)', 0, 200000, 5000, 50000)}</div><div id="ep-out"></div>`)}
${callout('tip', 'PPF & MRT again', 'Week 2 revisits the PPF and MRT from Week 1 (AI models vs dashboards). Use the <a href="#w1-ppf">PPF explorer</a> to revise.')}
`,
  init(root) {
    const w = root.querySelector('#w-cost');
    live(w, () => {
      const F = V(w, 'co-f'), v = V(w, 'co-v'), Q = V(w, 'co-q'), P = V(w, 'co-p');
      const TC = F + v * Q, TR = P * Q;
      w.querySelector('#co-out').innerHTML = `<div class="out"><div class="stat"><div class="k">TC = TFC + TVC</div><div class="v">${inr(TC)}</div><div class="s">${inr(F)} + ${inr(v * Q)}</div></div><div class="stat"><div class="k">AFC</div><div class="v">${inr(F / Q, 2)}</div></div><div class="stat"><div class="k">AVC</div><div class="v">${inr(v, 2)}</div></div><div class="stat a"><div class="k">ATC = AFC + AVC</div><div class="v">${inr(TC / Q, 2)}</div></div><div class="stat ${TR - TC >= 0 ? 'g' : 'r'}"><div class="k">Profit = TR − TC</div><div class="v">${inr(TR - TC)}</div><div class="s">TR ${inr(TR)}</div></div></div>`;
      const xs = []; for (let q = 100; q <= 10000; q += 100) xs.push(q);
      lineChart(w.querySelector('#co-chart'), { xs, xFmt: v2 => shortNum(v2), xLabel: 'Output Q', yLabel: '₹ per unit', yFmt: v2 => '₹' + num(v2, 0), series: [{ name: 'AFC', color: PALETTE.amber, ys: xs.map(q => F / q) }, { name: 'AVC', color: PALETTE.blue, ys: xs.map(() => v) }, { name: 'ATC', color: PALETTE.violet, ys: xs.map(q => F / q + v) }, { name: 'Price', color: PALETTE.green, ys: xs.map(() => P), dash: true }], points: [{ x: Q, y: F / Q + v, label: 'ATC ₹' + num(F / Q + v, 1), color: PALETTE.violet }] });
    });
    const e = root.querySelector('#w-ep');
    live(e, () => {
      const r = V(e, 'ep-r'), x = V(e, 'ep-x'), i = V(e, 'ep-i'), ap = r - x, ec = r - x - i;
      e.querySelector('#ep-out').innerHTML = `<div class="out"><div class="stat ${ap >= 0 ? 'g' : 'r'}"><div class="k">Accounting profit</div><div class="v">${inr(ap)}</div></div><div class="stat ${ec >= 0 ? 'g' : 'r'}"><div class="k">Economic profit</div><div class="v">${inr(ec)}</div></div></div><div class="msg">${ec < 0 && ap > 0 ? 'It <b>looks</b> profitable on paper, but you’d be better off in your next-best alternative. (Class example: 50,000 − 20,000 = ₹30,000 accounting profit, but −₹20,000 economic profit.)' : ec >= 0 ? 'The business beats your next-best alternative.' : 'Loss-making even before counting opportunity cost.'}</div>`;
    });
  }
});

/* ---------- Week 2 quiz ---------- */
addSection({
  id: 'w2-quiz', week: 2, title: 'Week 2 quiz', short: '✅ Week 2 quiz',
  html: `<p class="lead">12 questions on demand, supply, elasticity, production and cost.</p>` + quiz('w2', [
    { q: 'A few major firms dominate the telecom market. This is…', o: ['Perfect competition', 'Monopoly', 'Oligopoly', 'Unorganised market'], a: 2, e: 'Oligo = few. Few dominant sellers with relatively high pricing power.' },
    { q: 'A phone’s own price falls. On the demand graph this causes…', o: ['A rightward shift', 'A leftward shift', 'A movement along the curve', 'No change'], a: 2, e: 'Own-price change means movement; non-price factors cause shifts.' },
    { q: 'Coke becomes cheaper. Demand for Pepsi…', o: ['Shifts right', 'Shifts left', 'Moves along the curve', 'Is unaffected'], a: 1, e: 'Substitutes: cheaper Coke means more Coke bought and less demand for Pepsi.' },
    { q: 'At a given price Qd = 10,000 and Qs = 5,000. There is a…', o: ['Surplus of 5,000', 'Shortage of 5,000', 'Equilibrium', 'Shortage of 15,000'], a: 1, e: 'Qd > Qs means a shortage = 10,000 − 5,000.' },
    { q: 'Demand rises while supply falls. Equilibrium price and quantity…', o: ['Price ↑, quantity ↑', 'Price ↑, quantity uncertain', 'Price uncertain, quantity ↑', 'Both ↓'], a: 1, e: 'Both shifts push price up; their effects on quantity offset, so quantity is uncertain.' },
    { q: 'IPL: Qs = 5,000 and Qd = 15,000 − 1.25P. The equilibrium price is…', o: ['₹4,000', '₹8,000', '₹10,000', '₹12,000'], a: 1, e: '5,000 = 15,000 − 1.25P gives P = 10,000 ÷ 1.25 = ₹8,000.' },
    { q: 'Price rises 40% and quantity demanded falls 20%. E<sub>D</sub> = …', o: ['2', '0.5', '20', '1'], a: 1, e: '20 ÷ 40 = 0.5, so demand is inelastic.' },
    { q: 'If demand is inelastic, raising the price will…', o: ['Lower total revenue', 'Raise total revenue', 'Leave revenue unchanged', 'Make quantity zero'], a: 1, e: 'Quantity falls proportionally less than price rises, so TR rises.' },
    { q: 'The “short run” means…', o: ['Less than one year', 'At least one input is fixed', 'All inputs vary', 'Less than one month'], a: 1, e: 'It is defined by a fixed input, not by time.' },
    { q: 'Output with 3 workers = 120, with 4 = 140. The 4th worker’s MP is…', o: ['140', '35', '20', '120'], a: 2, e: 'MP = 140 − 120 = 20. Total output still rose, but MP is diminishing.' },
    { q: 'Rent ₹15,000; output rises from 500 to 10,000 units. AFC goes from…', o: ['₹30 to ₹1.50', '₹15 to ₹1.50', '₹30 to ₹0', 'It stays at ₹15,000'], a: 0, e: '15,000 ÷ 500 = 30 and 15,000 ÷ 10,000 = 1.5. AFC falls but never reaches zero.' },
    { q: 'Revenue ₹50,000, explicit cost ₹20,000, implicit cost ₹50,000. Economic profit is…', o: ['₹30,000', '−₹20,000', '₹80,000', '₹0'], a: 1, e: '50,000 − 20,000 − 50,000 = −₹20,000, even though accounting profit is ₹30,000.' }
  ])
});
addBank(2);
