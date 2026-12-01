/* ================= WEEK 10 — Negotiation, KPI Ownership & Data Governance ================= */
addWeek(10, 'Negotiation, KPIs & Data Governance', 'Why we negotiate, the four negotiation traps, dashboards as political spaces, three-layer KPI governance, and data protection vs innovation.');

/* ---------- 10.1 Negotiation ---------- */
addSection({
  id: 'w10-negotiation', week: 10, title: 'Negotiation & the four traps', short: 'Negotiation & 4 traps',
  goals: ['Define negotiation and give its four drivers', 'Recognise the four negotiation traps from a scenario', 'Find the bargaining space between two reservation prices'],
  html: `
${formula('Negotiation', 'A structured decision-making process in which multiple parties try to reach a shared agreement they can’t reach on their own', 'Salary, hours, benefits, deadlines, specs, SLAs, data access, resource allocation: negotiation is <b>not just bargaining over price</b>.')}
${cards([
  { h: '🤝 Interdependence', b: 'I need something from you and you need something from me (client wants fast delivery; vendor wants time and a higher price).' },
  { h: '🔀 Divergent interests', b: 'Same goal (an employment deal), different priorities (salary vs cost control).' },
  { h: '⚖️ Subjective value', b: '₹10,000 feels “not enough” to one person and “excellent” to another.' },
  { h: '🧯 Conflict resolution', b: 'Disagreements over resources, deadlines or responsibilities get solved instead of fought over.' }
])}
<p>Negotiation happens everywhere: <b>geopolitics</b> (emissions, resource sharing), <b>industrial relations</b> (unions and pay), <b>consumer / C2C</b> markets, and <b>B2B / tech</b> deals (SLAs, timelines, defect liability).</p>
<h2>The four traps</h2>
${table(['Trap', 'What went wrong', 'Typical cause'], [
  ['<b>Leaving money on the table</b>', 'Mutual gains were never discovered (only price discussed; volume, contract length, payment terms ignored)', 'Passive personalities, poor communication, cultural styles'],
  ['<b>Settling for too little (winner’s curse)</b>', 'Excessive or early concessions just to close the deal', 'Eagerness to “win” quickly'],
  ['<b>Walking away from the table</b>', 'A <i>beneficial</i> deal rejected for emotional reasons', 'Ego, pride, greed, perceived superiority'],
  ['<b>Accepting terms worse than the current state</b>', 'The deal leaves you worse off than no deal', 'Desperation, time pressure, lack of preparation']
])}
${widget('w-zopa', 'Bargaining space: who captured the value?', `
<div class="ctls">${slider('zp-s', 'Seller’s minimum acceptable price', 50, 150, 1, 80)}${slider('zp-b', 'Buyer’s maximum price', 50, 200, 1, 100)}${slider('zp-d', 'Agreed price', 50, 200, 1, 85)}</div><div id="zp-out"></div>`)}
${sortGame('w10-traps', ['Leaving money on table', 'Winner’s curse', 'Walking away', 'Worse than current'], [
  { t: 'Two firms haggle only on unit price and never discuss a 3-year volume contract that would have helped both', a: 0, why: 'Joint gains were never explored.' },
  { t: 'A seller who’d accept ₹100 opens at ₹105; the buyer (who’d pay ₹150) instantly agrees', a: 1, why: 'Too little value captured: excessive early concession.' },
  { t: 'A large company rejects a technically superior startup because “we’re too big to work with them”', a: 2, why: 'A beneficial deal rejected out of ego.' },
  { t: 'Under deadline pressure, you accept ₹45,000 when you currently earn ₹50,000 with nothing else gained', a: 3, why: 'You end up worse off than doing nothing.' }
])}
${callout('exam', 'Fine distinctions', '“Leaving money on the table” ≠ “accepted a bad deal”: it means <b>missed joint gains</b>. Walking away isn’t wrong in itself; the trap is walking away from a <b>beneficial</b> deal for emotional reasons. A signed deal isn’t automatically good: compare it with your <b>current alternative</b>.')}
`,
  init(root) {
    const w = root.querySelector('#w-zopa');
    live(w, () => {
      const s = V(w, 'zp-s'), b = V(w, 'zp-b'), d = V(w, 'zp-d');
      if (b < s) { w.querySelector('#zp-out').innerHTML = `<div class="msg"><span class="neg">No overlap:</span> the buyer’s max (${inr(b)}) is below the seller’s min (${inr(s)}). No deal is possible on price alone. Look for other issues to trade (volume, timing, services), or walk away.</div>`; return; }
      const space = b - s, inZone = d >= s && d <= b;
      const sellerGain = d - s, buyerGain = b - d;
      w.querySelector('#zp-out').innerHTML = `<div class="out"><div class="stat"><div class="k">Negotiation space</div><div class="v">${inr(space)}</div><div class="s">${inr(b)} − ${inr(s)}</div></div><div class="stat a"><div class="k">Seller captures</div><div class="v">${inr(sellerGain)}</div></div><div class="stat l"><div class="k">Buyer captures</div><div class="v">${inr(buyerGain)}</div></div></div>` +
        (inZone ? stackBar([{ label: 'Seller share', value: sellerGain, color: PALETTE.blue }, { label: 'Buyer share', value: buyerGain, color: PALETTE.amber }], Math.max(space, 1)) : '') +
        `<div class="msg">${!inZone ? (d < s ? '<b>Seller accepted below their minimum: worse than current state.</b>' : '<b>Buyer paid above their maximum: worse than current state.</b>') : sellerGain < space * 0.2 ? 'The seller gave away most of the space: a <b>winner’s curse</b> risk for the seller.' : buyerGain < space * 0.2 ? 'The buyer conceded most of the space.' : 'A balanced split of the available value.'}</div>`;
    });
  }
});

/* ---------- 10.2 Dashboards ---------- */
addSection({
  id: 'w10-dashboards', week: 10, title: 'Dashboards as political spaces', short: 'Dashboards & KPI politics',
  goals: ['Explain the single-source-of-truth paradox', 'Separate what a dashboard shows from why it happened', 'Explain why KPI definitions become political'],
  html: `
<p class="lead">A <b>dashboard</b> brings key performance metrics into one visual place, like a car dashboard for the business: sales, revenue, profit, conversion, retention, returns.</p>
${cards([
  { cls: 'g', h: 'The promise: single source of truth', b: 'Instead of Marketing, Sales and Finance each reporting a different “revenue”, everyone uses one standardised number.' },
  { cls: 'x', h: 'The paradox', b: 'The data is centralised, but departments can still <b>disagree about how the metric is defined</b>.' }
])}
${formula('Dashboard = WHAT, not WHY', 'Sales dropped 20% (WHAT) ≠ the reason (WHY: failed campaign? price rise? quality? competition? the economy?)')}
<h2>Why KPI definitions get political</h2>
<p>KPI definitions decide <b>resource allocation, bonuses, accountability, power and departmental reputation</b>. So departments push definitions that make them look good.</p>
${table(['Context', 'Department → preferred KPI'], [
  ['“Customer success”', 'Marketing: leads · Sales: closed deals · Finance: profit · Service: satisfaction'],
  ['Retail', 'Marketing: foot traffic · Regional: revenue per m² · Store manager: total store revenue · Merchandising: discount volume · Finance: margin'],
  ['E-commerce “active customer”', 'E-commerce: purchased within 30 days · Loyalty: repurchased within 90 days'],
  ['SaaS downtime', 'Infrastructure: any interruption counts · Product: exclude tiny blips users don’t notice']
])}
${callout('analyst', 'It’s a negotiation problem, not a technical one', 'When Marketing says a campaign worked (traffic up), Sales says it failed (no purchases) and Finance says profit fell, the real question is <b>which KPI officially defines success</b>. That needs governance (next section).')}
`
});

/* ---------- 10.3 KPI governance ---------- */
addSection({
  id: 'w10-governance', week: 10, title: 'Three-layer KPI governance', short: 'KPI governance (3 layers)',
  goals: ['Assign responsibilities to the three governance layers', 'Walk through the KPI lifecycle', 'Answer a KPI-conflict case question step by step'],
  html: `
<div class="diagram"><svg viewBox="0 0 860 200" role="img" aria-label="Three-layer KPI governance"><g font-family="Inter, sans-serif" text-anchor="middle">
<rect x="10" y="40" width="250" height="120" rx="16" fill="#e6f4f2" stroke="#0f766e" stroke-width="2"/><text x="135" y="72" font-weight="700" font-size="15" fill="#0f766e">LAYER 1 · KPI OWNER</text><text x="135" y="98" font-size="13">Sales, Marketing, Finance…</text><text x="135" y="120" font-size="13">Defines business meaning</text><text x="135" y="140" font-size="12" fill="#b91c1c">Not the final authority</text>
<rect x="305" y="40" width="250" height="120" rx="16" fill="#eaf0fd" stroke="#1d4ed8" stroke-width="2"/><text x="430" y="72" font-weight="700" font-size="15" fill="#1d4ed8">LAYER 2 · ANALYTICS</text><text x="430" y="98" font-size="13">Data governance team</text><text x="430" y="120" font-size="13">Validates data, quality, queries</text><text x="430" y="140" font-size="12" fill="#b91c1c">Neutral, not a policy maker</text>
<rect x="600" y="40" width="250" height="120" rx="16" fill="#16202f"/><text x="725" y="72" font-weight="700" font-size="15" fill="#7dd3c8">LAYER 3 · STEERING CTTEE</text><text x="725" y="98" font-size="13" fill="#fff">Highest authority</text><text x="725" y="120" font-size="13" fill="#fff">Approves, resolves disputes</text><text x="725" y="140" font-size="12" fill="#7dd3c8">One KPI, one definition</text>
<g stroke="#64748b" stroke-width="2.5" fill="none"><path d="M262 100H300"/><path d="M557 100H595"/></g>
<text x="281" y="92" font-size="18" fill="#64748b">›</text><text x="576" y="92" font-size="18" fill="#64748b">›</text>
</g></svg></div>
${steps([{ t: 'Metric proposal', d: 'KPI owner: “active customer = purchased within 30 days”' }, { t: 'Data validation', d: 'Analytics: does the data exist, is it reliable, can systems be joined?' }, { t: 'Final approval', d: 'Steering committee: approve and align with strategy' }])}
${sortGame('w10-who', ['KPI owner', 'Analytics / data governance', 'Steering committee'], [
  { t: 'Explains what “on-time delivery” means operationally', a: 0, why: 'Business meaning comes from the operational owner.' },
  { t: 'Checks whether CRM and ERP data can be joined consistently', a: 1, why: 'Technical validation.' },
  { t: 'Settles the Sales vs Finance dispute over the official revenue KPI', a: 2, why: 'Final authority and dispute resolution.' },
  { t: 'Translates the business logic into a SQL query and checks pipeline reliability', a: 1, why: 'The neutral technical layer.' },
  { t: 'Enforces “one KPI, one definition” across the company', a: 2, why: 'A steering-committee responsibility.' },
  { t: 'Proposes a new churn metric for the support team', a: 0, why: 'Proposal by the KPI owner.' }
])}
${callout('tip', 'Keep reviewing', 'KPIs should be reviewed regularly (quarterly or annually) because pandemics, supply shocks, geopolitics, regulation, tax changes and digitalisation change what “good” looks like.')}
<h2>Answering a KPI-conflict case</h2>
${table(['Step', 'Do'], [['1', 'Identify the conflicting operational interests'], ['2', 'List each department’s proposed KPI definition'], ['3', 'Recognise it as an internal governance / negotiation issue'], ['4', 'KPI owners explain the operational context'], ['5', 'Analytics validates measurability and consistency'], ['6', 'The steering committee decides strategically'], ['7', 'Establish one standardised definition']])}
`
});

/* ---------- 10.4 Data protection ---------- */
addSection({
  id: 'w10-privacy', week: 10, title: 'Data protection vs innovation', short: 'Privacy & innovation',
  goals: ['Contrast innovation and compliance priorities', 'Explain why healthcare and banking data risks differ', 'Prefer privacy by design over the firefighter mentality', 'Describe four privacy-enhancing technologies and the real-world cases'],
  html: `
${table(['Innovation team wants', 'Compliance team wants'], [['Broad data access', 'Strict access control'], ['Rapid deployment', 'Regulatory review'], ['Model experimentation', 'No data leakage'], ['Personalisation', 'Consent'], ['Speed', 'Control']])}
${cards([{ cls: 'x', h: '🏥 Healthcare', b: 'Patient A’s record attached to Patient B can cause wrong diagnosis, treatment or medication: potentially <b>life-threatening</b>.' }, { cls: 'l', h: '🏦 Banking', b: 'Exposed financial data can lead to identity theft, fraud, unauthorised transactions, direct loss and <b>loss of trust</b>.' }])}
${widget('w-gdpr', 'GDPR: privacy is a financial risk', `
<div class="ctls">${slider('gd-t', 'Global annual turnover (€ million)', 10, 5000, 10, 800, 'M')}</div><div id="gd-out"></div>`)}
<h2>Firefighter mentality vs privacy by design</h2>
<div class="split">
${cards([{ cls: 'x', h: '🔥 Firefighter (reactive)', b: 'Build → Launch → Breach → Patch' }])}
${cards([{ cls: 'g', h: '🛡️ Privacy by design', b: 'Plan → Design privacy → Build → Test → Deploy, with <b>legal, IT, cybersecurity and business</b> involved from the architecture stage.' }])}
</div>
<h2>Privacy-enhancing technologies</h2>
${cards([
  { cls: 'a', h: 'Decentralised ML', b: 'Train models locally (Data A → Model A…) instead of pooling all raw sensitive data centrally.' },
  { cls: 'a', h: 'Differential privacy', b: 'Add controlled mathematical noise so group statistics stay useful while individuals can’t be identified.' },
  { cls: 'a', h: 'Strong encryption', b: 'Readable data → encrypted data that unauthorised people can’t read.' },
  { cls: 'a', h: 'Risk-based access', b: 'Classify data into sensitivity tiers and grant need-to-know access by role, need, consent and risk.' }
])}
${widget('w-dp', 'Differential privacy in action: publish an average salary', `
<div class="ctls">${slider('dp-n', 'Noise level', 0, 5000, 100, 1500, '₹')}</div><div class="btns"><button class="btn ghost" id="dp-go">🎲 Re-publish</button></div><div id="dp-out"></div>`)}
<h2>Real-world cases in your notes</h2>
${table(['Case', 'Issue', 'Response'], [['SingHealth (Singapore)', 'Cyberattack on about 1.5 million patient records', 'Stronger access controls, data separation, cybersecurity, rebuilding trust'], ['BBVA', 'AI in regulated banking workflows', 'Compliance + cybersecurity + innovation coordinated under privacy by design'], ['NHS (UK)', 'AI health research vs patient privacy', 'Ethical oversight, including the National Data Guardian'], ['JPMorgan Chase', 'Customer data shared via third parties and open banking', 'Governance of data sharing, partnerships and security protocols']])}
${callout('exam', 'Innovation and compliance aren’t enemies', 'The goal is governance that <b>enables innovation while controlling risk</b>. And data governance = technical + organisational + strategic, because whoever defines a KPI influences how a department is judged.')}
`,
  init(root) {
    const g = root.querySelector('#w-gdpr');
    live(g, () => {
      const t = V(g, 'gd-t'), pct = t * 0.04, cap = Math.max(20, pct);
      g.querySelector('#gd-out').innerHTML = `<div class="out"><div class="stat"><div class="k">4% of turnover</div><div class="v">€${num(pct, 1)} M</div></div><div class="stat"><div class="k">Fixed cap</div><div class="v">€20 M</div></div><div class="stat r"><div class="k">Maximum fine</div><div class="v">€${num(cap, 1)} M</div><div class="s">whichever is higher</div></div></div><div class="msg">Your notes give the GDPR ceiling as <b>€20 million or 4% of global annual turnover</b>. Under the regulation it is whichever is <b>higher</b>, so for big firms the 4% dominates.</div>`;
    });
    const SAL = [42000, 51000, 47500, 63000, 39000, 58000, 52341, 45500, 61000, 49800];
    const d = root.querySelector('#w-dp');
    const draw = () => {
      const n = V(d, 'dp-n'), real = SAL.reduce((a, b) => a + b, 0) / SAL.length;
      const noise = () => { let u = Math.random() - 0.5; return -n * Math.sign(u) * Math.log(1 - 2 * Math.abs(u)); }; // Laplace
      const pub = real + noise();
      d.querySelector('#dp-out').innerHTML = `<div class="out"><div class="stat"><div class="k">True average (private)</div><div class="v">${inr(real)}</div></div><div class="stat g"><div class="k">Published average</div><div class="v">${inr(pub)}</div><div class="s">error ${inr(Math.abs(pub - real))}</div></div></div><div class="msg">${n === 0 ? 'No noise: anyone who knows 9 salaries can work out the 10th exactly. <b>Privacy leak.</b>' : n < 800 ? 'A little noise: useful, but still fairly revealing.' : n > 3500 ? 'Heavy noise: very private, but less useful.' : 'A balanced trade-off: the group statistic stays useful while no individual’s salary can be reverse-engineered.'}</div>`;
    };
    d.querySelector('#dp-go').onclick = draw; live(d, draw);
  }
});

/* ---------- Week 10 quiz ---------- */
addSection({
  id: 'w10-quiz', week: 10, title: 'Week 10 quiz', short: '✅ Week 10 quiz',
  html: quiz('w10', [
    { q: 'Negotiation becomes necessary mainly because of…', o: ['A single decision-maker', 'Interdependence between parties', 'Fixed prices', 'Government rules only'], a: 1, e: 'The parties need each other and can’t decide independently.' },
    { q: 'Two firms never discover a mutually beneficial long-term volume deal because they only argue about price. This is…', o: ['Winner’s curse', 'Leaving money on the table', 'Walking away', 'Worse-than-current terms'], a: 1, e: 'Missed joint gains.' },
    { q: 'Making excessive early concessions just to close quickly is…', o: ['Winner’s curse / settling for too little', 'Leaving money on the table', 'Firefighter mentality', 'Privacy by design'], a: 0, e: 'You “won” the deal but gave away too much.' },
    { q: 'A company rejects a beneficial partnership because the partner is “too small for us”. This is…', o: ['Walking away from the table', 'Winner’s curse', 'Leaving money on the table', 'A good BATNA'], a: 0, e: 'A beneficial deal rejected for ego or pride.' },
    { q: 'A dashboard shows sales fell 20%. It tells you…', o: ['Why sales fell', 'What happened, not necessarily why', 'Who to blame', 'The fix'], a: 1, e: 'Dashboard = WHAT. Root-cause analysis = WHY.' },
    { q: 'The single-source-of-truth paradox means…', o: ['Dashboards always remove disagreement', 'Data is centralised, but KPI definitions can still be contested', 'There are no KPIs', 'Each team keeps its own spreadsheet'], a: 1, e: 'Centralising data doesn’t end disputes over definitions.' },
    { q: 'Who defines the operational meaning of a KPI?', o: ['Steering committee', 'Analytics team', 'KPI owner (operational department)', 'External auditor'], a: 2, e: 'Layer 1 = business meaning.' },
    { q: 'Who has final authority to approve the official KPI definition?', o: ['KPI owner', 'Analytics team', 'KPI steering committee', 'Any manager'], a: 2, e: 'Layer 3 = final approval and strategic alignment.' },
    { q: 'The analytics / data governance layer is best described as…', o: ['The corporate policy maker', 'A neutral technical validation function', 'The bonus committee', 'The KPI owner'], a: 1, e: 'It checks data availability, quality, query logic and pipelines.' },
    { q: 'Adding security controls only after a data breach reflects…', o: ['Privacy by design', 'Firefighter mentality', 'Differential privacy', 'Risk-based access'], a: 1, e: 'Reactive patching after the fire.' },
    { q: 'Adding controlled noise so group statistics stay useful but individuals can’t be identified is…', o: ['Encryption', 'Differential privacy', 'Decentralised ML', 'Data silos'], a: 1, e: 'Differential privacy.' },
    { q: 'Compared with banking, the distinctive risk of healthcare data errors is that they can be…', o: ['Purely financial', 'Life-threatening (wrong diagnosis or medication)', 'Harmless', 'Only reputational'], a: 1, e: 'Healthcare: clinical, life-critical. Banking: fraud, loss and trust.' }
  ])
});
addBank(10);
