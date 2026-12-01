/* ================= WEEK 1 — Economics Fundamentals ================= */
addWeek(1, 'Economics Fundamentals', 'Scarcity, needs vs demand, factors of production, utility, opportunity & sunk cost, optimisation, PPF and economic systems.');

/* ---------- 1.1 The economic problem ---------- */
addSection({
  id: 'w1-problem', week: 1, title: 'The economic problem: scarcity & choice', short: 'Scarcity & choice',
  goals: ['State the basic economic problem', 'Explain why economics is not just about money', 'Separate need, want, desire and demand', 'Tell economic goods from free goods'],
  html: `
<p class="lead">You wake up with 24 hours, ₹1,000, limited energy and limited knowledge, but you want to study, sleep, exercise, watch Netflix, meet friends, earn money and travel. You can’t do everything. That is the problem economics studies.</p>
${formula('The basic economic problem', 'Unlimited wants + Scarce resources → Choices must be made', 'Economics studies how to solve it through <b>choice + allocation + optimisation</b>.')}

<h2>What “scarce” really means</h2>
<p>Scarce does <b>not</b> mean rare. A resource is scarce when it is <b>limited relative to the wants for it</b>.</p>
${cards([
  { cls: 'a', h: '⏰ Time', b: 'You want 10 h of sleep + 8 h of study + 8 h of fun + 5 h with friends, but a day has 24 h.' },
  { cls: 'a', h: '💰 Money', b: 'Laptop, phone, clothes, a vacation: your budget can’t cover them all.' },
  { cls: 'a', h: '👩‍💻 Labour', b: 'A firm wants 1,000 skilled programmers but can find only 100.' },
  { cls: 'a', h: '🏭 Capacity', b: 'Orders for 1,00,000 units, but the machines can make only 60,000.' }
])}
${callout('exam', 'Economics ≠ money', 'Economics is about <b>allocating limited resources among competing uses</b>. Money is just one resource. Time, labour, land, machines, technology, knowledge, data and production capacity are others. Choosing between 3 hours of study and 3 hours of freelancing is an economic decision even if no money changes hands.')}

<h2>Need → Want → Desire → Demand</h2>
${steps([
  { t: 'Need', d: 'Essential for survival or well-being: food, basic clothing, shelter, healthcare' },
  { t: 'Want', d: 'Improves quality of life but isn’t essential: travel, a better phone, an expensive jacket' },
  { t: 'Desire', d: 'Wishing to obtain something, e.g. a ₹3 lakh MacBook when you have ₹20,000' },
  { t: 'Demand', d: 'Desire backed by <b>ability and willingness to pay</b>' }
])}
${formula('Demand', 'Demand = Desire + Ability to pay + Willingness to pay', 'Memory trick: <b>Want + Wallet + Willingness</b>.')}
${widget('w-dem', 'Is it demand? Toggle the three ingredients', `
<div class="seg" id="dm-seg"><button data-k="d" class="on">✓ Desire</button><button data-k="a">✗ Ability to pay</button><button data-k="w">✗ Willingness to pay</button></div>
<div id="dm-out"></div>`)}
${callout('warn', 'Exam trap', 'Want ≠ demand, and desire ≠ demand. Saying “I want that ₹5 crore Ferrari” with ₹10,000 in the bank is desire, not <b>effective demand</b>, from the firm’s point of view.')}

<h2>Insatiable wants</h2>
<p>Once one want is satisfied, another appears (phone → laptop → headphones → better phone → car → vacation…). The course presents this as a broad economic <b>assumption</b>, not a scientifically tested law. Its implication is that <b>choices are unavoidable</b>.</p>

<h2>Economic goods vs free goods</h2>
${cards([
  { cls: 'x', h: 'Economic good', b: 'Scarce, and needs scarce resources to produce: food, healthcare, housing, machinery.' },
  { cls: 'g', h: 'Free good', b: 'Available in sufficient quantity relative to wants. The course example is <b>air</b>.' }
])}
${callout('exam', 'Free to you ≠ free good', 'Free government healthcare still uses doctors’ time, nurses, beds, medicines, equipment and electricity, all of which are scarce. So it is still an <b>economic good</b>. “No price paid” does not make something a free good.')}

<h3>Sort it: need, want, desire or demand?</h3>
${sortGame('w1-nwd', ['Need', 'Want', 'Desire (no demand)', 'Demand'], [
  { t: 'Basic food to survive', a: 0, why: 'Essential for survival: a need.' },
  { t: 'A foreign vacation you’d enjoy', a: 1, why: 'Improves quality of life but isn’t essential: a want.' },
  { t: 'Riya wants a ₹1.5 L laptop but has ₹20,000 and no financing', a: 2, why: 'She has desire but no ability to pay, so it isn’t demand.' },
  { t: 'Arjun wants a ₹60,000 phone, has the money and will pay that price', a: 3, why: 'Desire + ability + willingness = demand.' },
  { t: 'Shelter from the weather', a: 0, why: 'A basic need.' },
  { t: 'A rich person who could buy a sports car but refuses to pay its price', a: 2, why: 'Ability without willingness to pay is not demand.' }
])}
`,
  init(root) {
    const w = root.querySelector('#w-dem'), st = { d: true, a: false, w: false };
    const lab = { d: 'Desire', a: 'Ability to pay', w: 'Willingness to pay' };
    const draw = () => {
      w.querySelectorAll('#dm-seg button').forEach(b => { b.classList.toggle('on', st[b.dataset.k]); b.textContent = (st[b.dataset.k] ? '✓ ' : '✗ ') + lab[b.dataset.k]; });
      const all = st.d && st.a && st.w;
      const missing = Object.keys(st).filter(k => !st[k]).map(k => lab[k].toLowerCase());
      w.querySelector('#dm-out').innerHTML = `<div class="msg" style="background:${all ? 'var(--green-s)' : 'var(--amber-s)'}">${all ? '✅ <b>Effective demand.</b> The firm can count this buyer.' : `❌ <b>Not demand.</b> Missing: ${missing.join(', ')}. ${st.d ? 'This is desire only.' : 'Without desire there isn’t even a want.'}`}</div>`;
    };
    w.querySelectorAll('#dm-seg button').forEach(b => b.onclick = () => { st[b.dataset.k] = !st[b.dataset.k]; draw(); });
    draw();
  }
});

/* ---------- 1.2 Factors, economy, micro/macro, sectors, systems ---------- */
addSection({
  id: 'w1-factors', week: 1, title: 'Factors of production, sectors & economic systems', short: 'Factors, sectors & systems',
  goals: ['Name the four factors of production (LLCE)', 'Trace production → distribution → consumption', 'Separate economics from economy, and micro from macro', 'Classify economic sectors and economic systems'],
  html: `
<h2>The four factors of production</h2>
${cards([
  { cls: 'g', h: '🌍 Land', b: 'Natural resources: land, water, oil, minerals, forests. <i>Think: nature.</i>' },
  { cls: 'a', h: '👷 Labour', b: 'Human effort: factory workers, developers, teachers, drivers. <i>Think: people.</i>' },
  { cls: 'e', h: '⚙️ Capital', b: 'Resources used to produce other goods: machinery, buildings, computers, generators. <b>Not simply money.</b>' },
  { cls: 'l', h: '🚀 Enterprise', b: 'The entrepreneur who coordinates the rest and decides what, how much, which technology, how many workers, where, and how to finance. <i>Think: decision-maker.</i>' }
])}
${callout('tip', 'Memory: L-L-C-E', 'Land – Labour – Capital – Enterprise = Nature + People + Tools + Decision-maker. In this course, <b>working capital</b> means recurring operating needs (salaries, electricity, subscriptions), while <b>fixed/physical capital</b> means long-term assets (building, machine, generator).')}

<h2>Production → distribution → consumption</h2>
${steps([
  { t: 'Raw materials', d: 'Wheat, vegetables, water' },
  { t: 'Production', d: 'The restaurant makes a pizza' },
  { t: 'Distribution', d: 'A delivery app and driver' },
  { t: 'Market', d: 'Restaurant or app' },
  { t: 'Consumption', d: 'The customer eats the pizza' }
])}

<h2>Economics vs economy · micro vs macro</h2>
<div class="split">
${table(['', 'Meaning'], [['<b>Economics</b>', 'The <b>study</b>: choices, scarcity, constraints, optimisation, models'], ['<b>Economy</b>', 'The <b>real system</b> where production, work, buying and money flows happen']])}
${table(['', 'Unit analysed'], [['<b>Micro</b>', 'One consumer, firm, store or market (an IPL team spending its ₹100 cr)'], ['<b>Macro</b>', 'The whole economy: GDP, inflation, unemployment, national policy']])}
</div>
${callout('exam', 'Ask “what unit?”, not “is government involved?”', 'A government-run hospital deciding its staffing is still <b>micro</b>. “How will fuel prices affect India’s inflation?” is <b>macro</b>. Analogy: economics = studying how a car works; the economy = the cars on the road.')}
${sortGame('w1-micro', ['Microeconomics', 'Macroeconomics'], [
  { t: 'An IPL franchise choosing players within its budget', a: 0, why: 'One firm’s decision.' },
  { t: 'India’s national unemployment rate', a: 1, why: 'Economy-wide.' },
  { t: 'Price of tomatoes in one city mandi', a: 0, why: 'One market.' },
  { t: 'Effect of a fuel-price rise on national inflation', a: 1, why: 'Economy-wide outcome.' },
  { t: 'A government hospital deciding how many nurses to hire', a: 0, why: 'Government involvement doesn’t make it macro: it’s one organisation.' }
])}

<h2>Economic sectors</h2>
${table(['Sector', 'Activity', 'Examples'], [
  ['Primary', 'Take from nature', 'Agriculture, fishing, mining, forestry'],
  ['Secondary', 'Make things', 'Manufacturing, factories, electricity production'],
  ['Tertiary', 'Provide services', 'Banking, IT, retail, tourism, logistics'],
  ['Quaternary', 'Knowledge', 'R&amp;D, education, research'],
  ['<i>Quinary</i>', '<i>Top-level strategic decisions</i>', '<i>Mentioned in the live session only; the core material uses four sectors</i>']
])}
${sortGame('w1-sect', ['Primary', 'Secondary', 'Tertiary', 'Quaternary'], [
  { t: 'Coal mining', a: 0, why: 'Extracting from nature.' },
  { t: 'Car assembly plant', a: 1, why: 'Processing materials into products.' },
  { t: 'A bank branch', a: 2, why: 'A service.' },
  { t: 'A pharma R&D lab', a: 3, why: 'Knowledge and research.' },
  { t: 'Fishing fleet', a: 0, why: 'Taken from nature.' },
  { t: 'Online retail platform', a: 2, why: 'A service.' }
])}

<h2>Economic systems</h2>
${table(['System', 'Who decides?', 'Feature'], [
  ['Command', 'Central government / authority decides what, how, when and for whom', 'Central planning, but rigid'],
  ['Free market', 'Firms + consumers + market forces', 'Decentralised prices, competition, innovation'],
  ['Mixed (e.g. India)', 'Market + government regulation', 'Firms compete; the government regulates banking, KYC, consumer protection, safety and fraud']
])}
<h2>Markets &amp; specialisation</h2>
<p>A <b>market</b> is any place or system where buyers and sellers exchange: a mandi or mall (physical), or Amazon or Uber (digital). <b>Specialisation</b> means people focus on particular tasks (farmer, tailor, engineer, teacher) and build expertise, instead of everyone doing everything.</p>
`
});

/* ---------- 1.3 Scarcity types & utility ---------- */
addSection({
  id: 'w1-utility', week: 1, title: 'Types of scarcity, utility & marginal utility', short: 'Scarcity types & utility',
  goals: ['Tell demand-induced, supply-induced and structural scarcity apart', 'Define utility and marginal utility', 'Apply the law of diminishing marginal utility and its assumptions'],
  html: `
<h2>Three types of scarcity</h2>
${cards([
  { cls: 'a', h: '📈 Demand-induced', b: 'Supply roughly the same, <b>demand rises</b>. A city gains 10 lakh new residents and housing becomes scarce.' },
  { cls: 'l', h: '📉 Supply-induced', b: 'Demand roughly the same, <b>supply falls</b>. Heavy rain destroys crops. (Natural events like this are called <i>force majeure</i>.)' },
  { cls: 'e', h: '⚖️ Structural', b: '<b>Unequal access</b> between groups or places: a tier-1 city has 100 hospitals, a remote village very few.' }
])}
${callout('warn', 'Trap', 'Structural scarcity isn’t simply “not enough supply”. It is about <b>unequal access and distribution</b>.')}
${sortGame('w1-scar', ['Demand-induced', 'Supply-induced', 'Structural'], [
  { t: 'A heatwave makes everyone buy ACs at once; stock runs out', a: 0, why: 'Demand jumped while supply stayed the same.' },
  { t: 'A factory fire halts chip production', a: 1, why: 'Supply fell.' },
  { t: 'Rural districts have far fewer schools than cities', a: 2, why: 'Unequal access between locations.' },
  { t: 'Floods cut vegetable deliveries to a city', a: 1, why: 'Supply disrupted by a natural event (force majeure).' }
])}

<h2>Utility</h2>
<p><b>Utility</b> is the satisfaction or benefit a consumer gets from a good or service. It is <b>subjective</b>: a winter coat gives far more utility in freezing weather than in a Delhi summer.</p>
${formula('Marginal utility', 'MU = ' + frac('ΔTotal utility', 'ΔQuantity'), '“Marginal” always means <b>one more / additional</b>: marginal cost, marginal revenue, marginal product…')}
${widget('w-mu', 'Diminishing marginal utility: the pizza test', `
<div class="ctls">${slider('mu-n', 'Slices eaten', 1, 6, 1, 4, 'slices')}</div>
<div id="mu-chart"></div><div class="msg" id="mu-msg"></div>`)}
${formula('Law of diminishing marginal utility', 'As consumption ↑, marginal utility ↓', 'Total utility can keep rising while each <b>additional</b> slice adds less, until MU reaches zero or goes negative and you feel sick.')}
${callout('exam', 'The law has assumptions', 'Units identical · consumed relatively quickly (no long gap) · consumer rational · utility measurable · tastes constant · units not abnormally large or small. Don’t write “MU always falls”: it falls <b>under these assumptions</b>.')}
`,
  init(root) {
    const MU = [100, 80, 60, 30, 10, -10];
    const w = root.querySelector('#w-mu');
    live(w, () => {
      const n = V(w, 'mu-n'), tu = []; let s = 0; MU.forEach(m => { s += m; tu.push(s); });
      barChart(w.querySelector('#mu-chart'), { cats: MU.map((_, i) => `Slice ${i + 1}`), series: [{ name: 'Marginal utility', color: MU.map((m, i) => i < n ? (m >= 0 ? PALETTE.teal : PALETTE.red) : '#d6d3cb'), vals: MU }, { name: 'Total utility', color: MU.map((m, i) => i < n ? PALETTE.violet : '#e7e5df'), vals: tu }], yFmt: v => num(v, 0) });
      w.querySelector('#mu-msg').innerHTML = `After ${n} slice${n > 1 ? 's' : ''}: total utility <b>${tu[n - 1]}</b>, and the last slice added <b class="${MU[n - 1] >= 0 ? 'pos' : 'neg'}">${MU[n - 1]}</b>. ${MU[n - 1] < 0 ? 'Negative MU: eating more now makes you <i>worse off</i>, so total utility falls.' : n > 1 ? 'Each extra slice adds less than the one before.' : 'The first slice gives the most satisfaction.'}`;
    });
  }
});

/* ---------- 1.4 Choices: opportunity cost, sunk cost, optimisation ---------- */
addSection({
  id: 'w1-choices', week: 1, title: 'Opportunity cost, sunk cost & optimisation', short: 'Opportunity cost & optimisation',
  goals: ['Compute opportunity cost as the next-best alternative', 'Ignore sunk costs in forward decisions', 'Explain switching costs', 'Solve objective + constraint problems (tea & coffee, farm water)'],
  html: `
<h2>Rational choice &amp; cost-benefit</h2>
<p>The course assumes people generally weigh alternatives: <b>choose an option when its expected benefits outweigh its costs</b>. Businesses do the same when they compare suppliers on price, quality, service and brand using <b>weights and scores</b> (you’ll build a weighted scorer in Week 3).</p>
<p><b>Switching cost</b> is the cost or difficulty of moving from one provider to another (bank, mobile network, software, cloud). It’s usually easier with many alternatives (typical in B2C) and harder with few (common in B2B).</p>

<h2>Opportunity cost vs sunk cost</h2>
${formula('Opportunity cost', 'Opportunity cost = value of the next-best alternative sacrificed', 'Study 3 hours instead of working for ₹600, and the opportunity cost of studying = <b>₹600</b>.')}
${table(['', 'Opportunity cost', 'Sunk cost'], [
  ['Meaning', 'Best alternative given up', 'Past cost already incurred'],
  ['Direction', 'Forward-looking', 'Backward-looking'],
  ['Relevant to the decision?', '<b>Yes</b>', '<b>No</b>: it can’t be recovered'],
  ['Example', 'Clothes you didn’t buy because you bought a movie ticket', 'A non-refundable ticket; 45 minutes already lost in traffic']
])}
${callout('warn', 'Trap', 'With ₹1,000 spent on a movie, the opportunity cost isn’t automatically ₹1,000. It’s the value of the <b>best thing you gave up</b>. And the 45 minutes already spent in traffic shouldn’t decide your next route: only future consequences matter.')}
${sortGame('w1-oc', ['Opportunity cost', 'Sunk cost'], [
  { t: 'Salary you give up to do an MBA', a: 0, why: 'The forgone alternative.' },
  { t: 'Fees already paid for a course you’re thinking of quitting', a: 1, why: 'Already spent and unrecoverable.' },
  { t: 'Profit from Product B when you invest ₹10 L in Product A', a: 0, why: 'The best forgone use of the money.' },
  { t: 'Money already spent on an under-performing IPL player', a: 1, why: 'A past cost: it shouldn’t drive the next decision.' }
])}

<h2>Optimisation = objective + constraints</h2>
${cards([
  { cls: 'g', h: '🎯 Objective', b: 'What to maximise or minimise: profit, sales, market share, model accuracy; or cost, error.' },
  { cls: 'x', h: '🚧 Constraints', b: 'Limits: ₹10 L budget, 100 workers, 10 machines, 24 hours, raw materials, computing power.' }
])}
${widget('w-tea', 'Tea & filter-coffee stall (₹1,200 daily budget)', `
<p style="margin-top:0;font-size:15px">Tea costs ₹6 and earns ₹4 profit per cup. Coffee costs ₹12 and earns ₹6 per cup. Constraint: <b>6T + 12F ≤ 1,200</b>. Objective: <b>Profit = 4T + 6F</b>.</p>
<div class="ctls">${slider('tc-f', 'Coffees you commit to (F)', 0, 100, 5, 40, 'cups')}${slider('tc-b', 'Daily budget', 300, 3000, 100, 1200)}</div>
<div id="tc-out"></div><div id="tc-chart"></div>`)}
${widget('w-farm', 'Farm water allocation', `
<p style="margin-top:0;font-size:15px">Basmati uses 500 L/acre and earns ₹15,000 profit/acre. Wheat uses 200 L/acre and earns ₹8,000/acre. At least <b>5 acres of basmati</b> are mandatory.</p>
<div class="ctls">${slider('fm-w', 'Water available per day', 2500, 20000, 500, 10000, 'L')}${slider('fm-b', 'Acres of basmati', 5, 40, 1, 5, 'acres')}</div>
<div id="fm-out"></div>`)}
${callout('exam', 'Technique for constrained numericals', 'Satisfy <b>mandatory conditions first</b> → work out the <b>remaining resources</b> → allocate what’s left. Class answers: tea & coffee (F = 40) gives T = 120 and profit <b>₹720</b>; farm (5 acres basmati) gives 37.5 acres wheat and profit <b>₹3,75,000</b>.')}
`,
  init(root) {
    const w = root.querySelector('#w-tea');
    live(w, () => {
      const B = V(w, 'tc-b'), F = Math.min(V(w, 'tc-f'), Math.floor(B / 12)), T = Math.floor((B - 12 * F) / 6), P = 4 * T + 6 * F;
      w.querySelector('#tc-out').innerHTML = `<div class="out"><div class="stat"><div class="k">Max tea</div><div class="v">${T} cups</div><div class="s">(${num(B, 0)} − 12×${F}) ÷ 6</div></div><div class="stat g"><div class="k">Profit</div><div class="v">${inr(P)}</div><div class="s">4×${T} + 6×${F}</div></div></div>` +
        (V(w, 'tc-f') * 12 > B ? '<div class="msg"><span class="neg">That many coffees exceeds the budget, so it’s capped.</span></div>' : '');
      const xs = [], ys = []; for (let f = 0; f <= Math.floor(B / 12); f += Math.max(1, Math.floor(B / 120))) { xs.push(f); ys.push(4 * Math.floor((B - 12 * f) / 6) + 6 * f); }
      lineChart(w.querySelector('#tc-chart'), { xs, xLabel: 'Coffees (F), with the rest of the budget spent on tea', yLabel: 'Profit', yFmt: v => '₹' + num(v, 0), series: [{ name: 'Profit for each mix', color: PALETTE.teal, ys }], points: [{ x: F, y: P, label: 'you', color: PALETTE.red }] });
    });
    const f = root.querySelector('#w-farm');
    live(f, () => {
      const Wt = V(f, 'fm-w'), b = V(f, 'fm-b'), used = b * 500;
      if (used > Wt) { f.querySelector('#fm-out').innerHTML = `<div class="msg"><span class="neg">${b} acres of basmati need ${num(used, 0)} L, more than the ${num(Wt, 0)} L available. That isn’t feasible.</span></div>`; return; }
      const wheat = (Wt - used) / 200, P = b * 15000 + wheat * 8000;
      f.querySelector('#fm-out').innerHTML = `<div class="out"><div class="stat"><div class="k">① Basmati water</div><div class="v">${num(used, 0)} L</div><div class="s">${b} × 500</div></div><div class="stat"><div class="k">② Water left → wheat</div><div class="v">${num(wheat, 1)} acres</div><div class="s">${num(Wt - used, 0)} ÷ 200</div></div><div class="stat g"><div class="k">③ Total profit</div><div class="v">${inr(P)}</div><div class="s">${inr(b * 15000)} + ${inr(wheat * 8000)}</div></div></div>
      <div class="msg">Per litre of water, basmati earns ₹${num(15000 / 500, 0)} and wheat earns ₹${num(8000 / 200, 0)}. Wheat uses water more profitably, so beyond the mandatory 5 acres, extra basmati <b>lowers</b> profit.</div>`;
    });
  }
});

/* ---------- 1.5 PPF ---------- */
function ppfY(x, scale) { /* concave PPF: dashboards = 100*scale*sqrt(1-(x/(10*scale))^2) */ const X = 10 * scale, Y = 100 * scale; return x >= X ? 0 : Y * Math.sqrt(1 - Math.pow(x / X, 2)); }
addSection({
  id: 'w1-ppf', week: 1, title: 'Production Possibility Frontier (PPF)', short: 'PPF & MRT',
  goals: ['Read points on, inside and outside the PPF', 'Compute opportunity cost and MRT from a PPF table', 'Explain why the PPF is curved and what shifts or rotates it', 'Answer the central problems: what, how, for whom'],
  html: `
<p class="lead">A <b>PPF</b> (also called a production- or transformation-possibility curve) shows the combinations of two goods that can be produced when available resources are used <b>efficiently</b>. More of one means less of the other.</p>
${widget('w-ppf', 'PPF explorer: AI models vs Power BI dashboards', `
<div class="ctls">${slider('pf-x', 'AI models planned', 0, 16, 0.5, 6, 'models')}${slider('pf-y', 'Dashboards planned', 0, 160, 2, 60, 'dashboards')}${slider('pf-s', 'Resources / technology', 60, 150, 5, 100, '%')}</div>
<div id="pf-chart"></div><div class="msg" id="pf-msg"></div>`)}
${table(['Position', 'Meaning'], [['<b>On</b> the PPF', 'Efficient: full use of resources'], ['<b>Inside</b>', 'Possible but <b>inefficient</b>: idle or underused resources'], ['<b>Outside</b>', '<b>Currently unattainable</b>: needs more resources or better technology']])}
${callout('exam', 'Assumptions', 'Resources fixed · fully utilised · technology fixed · other conditions fixed. Change resources or technology and the PPF <b>shifts</b>.')}

<h2>Opportunity cost and MRT</h2>
${table(['Combination', 'AI models', 'Dashboards', 'Dashboards given up for +1 model'], [['A', '0', '100', '—'], ['B', '1', '98', '2'], ['C', '2', '95', '3'], ['D', '3', '90', '5']], 'num')}
${formula('Marginal rate of transformation', 'MRT = ' + frac('Output sacrificed', 'Output gained'), 'A → B: give up 2 dashboards for 1 AI model, so MRT = 2. The rising sacrifice (2 → 3 → 5) is why the PPF <b>bows outward</b>.')}
${callout('tip', 'Why the curve bends', 'Resources aren’t equally good at everything. Moving your first workers from dashboards to AI costs little (you move the AI-minded ones). Eventually you must move your best dashboard builders, so each extra AI model costs more dashboards: <b>rising opportunity cost</b>.')}
${cards([
  { cls: 'g', h: '➡️ Rightward shift', b: 'More capacity: more workers, machines, investment, better technology or funding.' },
  { cls: 'x', h: '⬅️ Leftward shift', b: 'Less capacity: worker shortage, machine failure, supply-chain disruption.' },
  { cls: 'e', h: '↗️ Rotation', b: 'Capacity changes for <b>one</b> output more than the other (e.g. a new AI tool helps only model building).' }
])}

<h2>The three central economic problems</h2>
${cards([
  { h: '1 · What to produce?', b: 'Budget or premium phones? Laptops? Depends on customer needs and demand.' },
  { h: '2 · How to produce?', b: 'Labour-intensive, machine-intensive, AI-enabled, outsourced or in-house?' },
  { h: '3 · For whom?', b: 'Students, professionals, high-income buyers, rural customers, businesses?' }
])}
<h2>Week 1 in one chain</h2>
${steps([{ t: 'Wants', d: 'Numerous' }, { t: 'Resources', d: 'Limited' }, { t: 'Scarcity', d: '→ choices' }, { t: 'Opportunity cost', d: 'Every choice sacrifices something' }, { t: 'Optimisation', d: 'Best feasible outcome' }])}
`,
  init(root) {
    const w = root.querySelector('#w-ppf');
    live(w, () => {
      const x = V(w, 'pf-x'), y = V(w, 'pf-y'), s = V(w, 'pf-s') / 100;
      const xs = []; for (let i = 0; i <= 16; i += 0.5) xs.push(i);
      const onY = ppfY(x, s), base = xs.map(v => ppfY(v, 1));
      const series = [{ name: `PPF at ${num(s * 100, 0)}% resources`, color: PALETTE.teal, ys: xs.map(v => ppfY(v, s)) }];
      if (s !== 1) series.push({ name: 'Original PPF', color: '#94a3b8', ys: base, dash: true });
      const tol = 1.5; let st, col;
      if (y > onY + tol) { st = 'outside'; col = PALETTE.red; } else if (y < onY - tol) { st = 'inside'; col = PALETTE.gold; } else { st = 'on'; col = PALETTE.green; }
      lineChart(w.querySelector('#pf-chart'), { xs, xLabel: 'AI models', yLabel: 'Dashboards', yFmt: v => num(v, 0), series, points: [{ x, y, label: st.toUpperCase(), color: col }] });
      const msg = { on: '✅ <b>On the frontier: efficient.</b> To get more AI models you must give up dashboards.', inside: `⚠️ <b>Inside: possible but inefficient.</b> With these resources you could make up to <b>${num(onY, 0)}</b> dashboards alongside ${x} models.`, outside: `🚫 <b>Outside: currently unattainable.</b> At most <b>${num(onY, 0)}</b> dashboards are possible with ${x} models. Raise resources/technology to shift the PPF out.` }[st];
      const mrt = (ppfY(Math.max(0, x - 0.5), s) - ppfY(x + 0.5, s));
      w.querySelector('#pf-msg').innerHTML = msg + (x < 10 * s ? ` Around this point, one more AI model costs about <b>${num(mrt, 1)}</b> dashboards (MRT). Slide right and watch it grow.` : '');
    });
  }
});

/* ---------- Week 1 quiz ---------- */
addSection({
  id: 'w1-quiz', week: 1, title: 'Week 1 quiz', short: '✅ Week 1 quiz',
  html: `<p class="lead">12 questions covering all of Week 1. More practice is in the question bank that follows.</p>` + quiz('w1', [
    { q: 'Which best defines economics as taught in this course?', o: ['The study of money and banking', 'The science of constrained choice: allocating scarce resources to meet unlimited wants', 'The study of stock markets', 'The study of taxation'], a: 1, e: 'Unlimited wants + scarce resources create the need for choice and allocation. Money is only one resource.' },
    { q: 'Demand requires…', o: ['Desire only', 'Desire + ability to pay', 'Desire + ability to pay + willingness to pay', 'A need'], a: 2, e: 'Demand = desire + ability to pay + willingness to pay (want + wallet + willingness).' },
    { q: 'Free government healthcare is…', o: ['A free good, because the patient pays nothing', 'An economic good, because it uses scarce resources', 'Neither', 'A free good only in rural areas'], a: 1, e: 'Free to the user ≠ free good. Doctors, beds and medicines are scarce.' },
    { q: 'A startup buys GPU servers to run AI services for years. In economics the servers are…', o: ['Land', 'Labour', 'Capital', 'Enterprise'], a: 2, e: 'Capital = productive assets used to produce other goods and services. It is not simply money.' },
    { q: 'Heavy rain destroys crops while demand is unchanged. This is…', o: ['Demand-induced scarcity', 'Supply-induced scarcity', 'Structural scarcity', 'A free good'], a: 1, e: 'Same demand with lower supply means supply-induced scarcity (a force-majeure event).' },
    { q: 'TU after 2 slices = 18, after 3 slices = 24. The MU of the 3rd slice is…', o: ['24', '18', '6', '8'], a: 2, e: 'MU = ΔTU / ΔQ = 24 − 18 = 6.' },
    { q: 'You can study 3 hours or work for ₹600. Choosing to study, your opportunity cost is…', o: ['₹0', '₹600', '3 hours of study', 'Your tuition fee'], a: 1, e: 'Opportunity cost is the value of the next-best alternative given up: ₹600.' },
    { q: 'You’ve already lost 45 minutes in traffic. For choosing the next route, those 45 minutes are…', o: ['An opportunity cost', 'A sunk cost and should be ignored', 'A variable cost', 'A marginal benefit'], a: 1, e: 'A sunk cost is past and unrecoverable. Decide on future consequences only.' },
    { q: 'Tea stall: budget ₹1,200, tea costs ₹6 (₹4 profit), coffee ₹12 (₹6 profit), 40 coffees mandatory. Maximum profit is…', o: ['₹480', '₹720', '₹800', '₹600'], a: 1, e: '12×40 = 480 spent, so 720 ÷ 6 = 120 teas. Profit = 4×120 + 6×40 = ₹720.' },
    { q: 'A point inside the PPF means…', o: ['Impossible to produce', 'Efficient production', 'Possible but resources are underused', 'Technology has improved'], a: 2, e: 'Inside = possible but inefficient. Outside = currently unattainable.' },
    { q: 'Gaining 2 AI models requires giving up 6 dashboards. MRT =', o: ['2', '3', '6', '12'], a: 1, e: 'MRT = output sacrificed ÷ output gained = 6 ÷ 2 = 3.' },
    { q: 'India, where businesses compete but the government regulates banking, KYC and consumer protection, is a…', o: ['Command economy', 'Free-market economy', 'Mixed economy', 'Barter economy'], a: 2, e: 'A mixed economy combines market forces with government regulation.' }
  ])
});
addBank(1);
