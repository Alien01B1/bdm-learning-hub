/* ================= WEEK 11 — Dashboard Governance & the Sales Pipeline ================= */
addWeek(11, 'Dashboard Governance & Sales', 'Internal negotiation, data silos and KPI control (notes), plus the sales pipeline: prospecting, PSP, SPIN, FAB, LAARC and after-sales (question bank).');

/* ---------- 11.1 Dashboard governance ---------- */
addSection({
  id: 'w11-governance', week: 11, title: 'Internal negotiation, data silos & KPI control', short: 'Dashboard governance',
  goals: ['Explain why departments negotiate internally', 'Describe how dashboards remove data silos', 'Compare stores fairly with revenue per m²', 'Classify data by sensitivity and manage third-party risk'],
  html: `
${callout('note', 'Two sources for Week 11', 'Your <b>notes</b> cover dashboard governance (extending Week 10). Your <b>question bank</b> covers the <b>sales pipeline</b> (next section). Both are included here.')}
<h2>Why departments negotiate internally</h2>
${cards([{ h: '🔗 Interdependence', b: 'Marketing → Sales → Finance → Customer service: each depends on the others.' }, { h: '💰 Resources & bonuses', b: 'KPIs drive bonuses, rankings, budgets and headcount, so definitions matter.' }, { h: '🔭 Competing realities', b: 'Sales sees deals, logistics sees stock, finance sees costs, marketing sees acquisition.' }])}
<h2>Data silos → dashboards</h2>
<p><b>Data silos</b> are disconnected pools of data (marketing CRM, sales system, finance ledger, warehouse system) that produce clashing reports. A dashboard integrates sources such as <b>POS, CRM, ERP, cloud infrastructure and warehouse systems</b>.</p>
${steps([{ t: 'Eliminate silos', d: 'Data A + B + C → one dashboard' }, { t: 'Real-time monitoring', d: 'Orders falling? Returns spiking?' }, { t: 'Single source of truth', d: 'One shared reference, not separate spreadsheets' }])}
${callout('warn', 'The dashboard paradox (again)', 'Everyone agrees sales fell 15%. Marketing blames the campaign, Sales blames pricing, Operations blames stock-outs, Finance blames discounts. The dashboard shows <b>what</b>, not <b>why</b>.')}
<h2>KPI conflicts in practice</h2>
${table(['Process', 'Customer service', 'Finance', 'Logistics / other'], [['Product returns', 'Speed of processing', 'Refund cost, lost revenue', 'Reverse-logistics handling'], ['Retail promotions', '—', 'Margins eroded', 'Supply chain: stock shortages; merchandising: volume'], ['User engagement (SaaS)', 'Customer success: feature adoption, retention, depth', '—', 'Product team: daily logins']])}
${widget('w-store', 'Store performance: total revenue vs revenue per m²', `
<div class="split"><div><b>Store A</b><div class="ctls" style="grid-template-columns:1fr">${slider('sa-r', 'Revenue (₹ lakh)', 10, 500, 5, 300, 'L')}${slider('sa-a', 'Floor area', 100, 5000, 50, 3000, 'm²')}</div></div><div><b>Store B</b><div class="ctls" style="grid-template-columns:1fr">${slider('sb-r', 'Revenue (₹ lakh)', 10, 500, 5, 180, 'L')}${slider('sb-a', 'Floor area', 100, 5000, 50, 1200, 'm²')}</div></div></div><div id="st-out"></div>`)}
<h2>Third-party risk &amp; data classification</h2>
<p>When a bank shares customer data with a vendor, the risk chain becomes <b>Bank → Vendor → customer data</b>. Ask who can access it, why, how much, whether it is reused, and whether the vendor is secure.</p>
${sortGame('w11-tier', ['Low sensitivity', 'Medium (internal)', 'Very high'], [
  { t: 'Company’s published annual report', a: 0, why: 'Already public.' },
  { t: 'Internal sales targets by region', a: 1, why: 'Internal business information.' },
  { t: 'Patient diagnosis records', a: 2, why: 'Healthcare data is the highest tier.' },
  { t: 'Customer card numbers and balances', a: 2, why: 'Financial data is the highest tier.' },
  { t: 'Draft product roadmap', a: 1, why: 'Internal and confidential, but not personal.' }
])}
${table(['Sector', 'Innovation uses', 'Main risk'], [['Healthcare', 'AI diagnosis, predictive monitoring, wearables, health dashboards', 'Clinical, life-critical (misdiagnosis, wrong medication)'], ['Banking', 'AI credit scoring, open-banking APIs, fraud monitoring, algorithmic trading', 'Fraud, financial loss, identity theft, trust']])}
${callout('note', 'Week 11 cases', 'SingHealth (1.5 M patient records) · <b>BNP Paribas</b> (AI fraud detection under GDPR, privacy by design) · NHS UK (AI research vs privacy; National Data Guardian) · JPMorgan Chase (third-party / open-banking API exposure). Note: Week 10 cites BBVA where Week 11 cites BNP Paribas.')}
`,
  init(root) {
    const w = root.querySelector('#w-store');
    live(w, () => {
      const ra = V(w, 'sa-r'), aa = V(w, 'sa-a'), rb = V(w, 'sb-r'), ab = V(w, 'sb-a');
      const pa = ra * 1e5 / aa, pb = rb * 1e5 / ab;
      w.querySelector('#st-out').innerHTML = table(['KPI', 'Store A', 'Store B', 'Winner'], [['Total revenue (store manager)', `₹${ra} L`, `₹${rb} L`, ra >= rb ? 'A' : 'B'], ['Revenue per m² (regional mgmt)', inr(pa), inr(pb), pa >= pb ? 'A' : 'B']], 'num') + `<div class="msg">${(ra >= rb) !== (pa >= pb) ? '⚖️ <b>The KPI choice flips the winner.</b> That’s exactly why KPI definitions are political and need steering-committee governance.' : 'Both KPIs agree here. Try making Store A bigger.'}</div>`;
    });
  }
});

/* ---------- 11.2 Sales pipeline ---------- */
const FABS = [['16 GB RAM', 'Runs many apps smoothly', 'You work faster without slowdowns'], ['Automated reporting', 'Less manual data entry', 'Your team saves several hours a week'], ['IP68 water resistance', 'Survives rain and spills', 'No repair bills or downtime on site'], ['Cloud sync', 'Files update across devices', 'You never lose work or send an old version']];
addSection({
  id: 'w11-pipeline', week: 11, title: 'The sales pipeline: PSP, SPIN, FAB & LAARC', short: 'Sales pipeline',
  goals: ['Order the sales stages from prospecting to after-sales', 'Match each technique to its stage', 'Build a FAB statement', 'Handle objections with LAARC and forestalling'],
  html: `
${steps([{ t: 'Prospecting', d: 'Who could be my customer?' }, { t: 'Pre-approach', d: 'Research the buyer, company and selling situation' }, { t: 'Approach', d: '<b>PSP</b>' }, { t: 'Needs analysis', d: '<b>SPIN</b>' }])}
${steps([{ t: 'Offer / pitch', d: '<b>FAB</b> / SAB / ADAPT' }, { t: 'Objections', d: '<b>LAARC</b>' }, { t: 'Close', d: '' }, { t: 'After-sales', d: 'Install, repair, warranty' }])}
${table(['Technique', 'Stage', 'Stands for', 'Purpose'], [['<b>PSP</b>', 'Approach', 'Professional · Sympathetic · Polite', 'Start the interaction well'], ['<b>SPIN</b>', 'Needs analysis', 'Situation · Problem · Implication · Need-payoff questions*', 'Discover needs'], ['<b>FAB</b>', 'Offer / pitch', 'Features · Advantages · Benefits', 'Present value'], ['<b>LAARC</b>', 'Objections', 'Listen · Acknowledge · Assess · Respond · Confirm', 'Handle resistance']])}
<p style="font-size:13.5px;color:var(--muted)">*Your assignment tests only that SPIN is used for needs analysis. The letter meanings shown are the standard SPIN-selling ones; if your lecture defines them differently, use the lecture’s version.</p>
${callout('exam', 'Prospecting ≠ pre-approach', '<b>Prospecting</b>: “Who should I contact?” (identify potential customers). <b>Pre-approach</b>: “What do I need to know about them?” (the buyer, the company and the selling situation).')}
<h2>Who talks more?</h2>
<div class="split"><div><b>Needs analysis</b>${stackBar([{ label: 'Customer 80%', value: 80, color: PALETTE.amber }, { label: 'Seller', value: 20, color: PALETTE.blue }], 100)}<small>The seller asks and listens.</small></div><div><b>Offer / pitch</b>${stackBar([{ label: 'Seller 80%', value: 80, color: PALETTE.blue }, { label: 'Cust.', value: 20, color: PALETTE.amber }], 100)}<small>The seller presents the solution.</small></div></div>
<h2>FAB: features → advantages → benefits</h2>
${widget('w-fab', 'FAB builder', `${selectIn('fb-s', 'Pick a feature', FABS.map((f, i) => [i, f[0]]), 0)}<div id="fb-out"></div>`)}
${callout('tip', 'Why the benefit matters', 'Feature = what it <b>has</b>. Advantage = what it <b>does</b>. Benefit = why it matters <b>to this customer</b>. Listing features alone isn’t FAB.')}
<h2>Handling objections: LAARC</h2>
${steps([{ t: 'Listen', d: 'Don’t argue or discount immediately' }, { t: 'Acknowledge', d: 'Show the concern is heard (≠ agreeing)' }, { t: 'Assess', d: 'Is it really price, timing or something else?' }, { t: 'Respond', d: 'Give the right explanation or solution' }, { t: 'Confirm', d: 'Check the concern is resolved' }])}
${cards([{ cls: 'g', h: 'Forestall', b: 'Address an objection <b>before</b> the customer raises it: “You may wonder why we cost more than X…”. (Forestall ≠ stall.)' }, { cls: 'l', h: 'Objection categories', b: '<b>No need</b> (“we don’t need this”) · <b>Price</b> (too expensive, competitor cheaper, can’t afford, 30% above XYZ) · <b>Time delay</b> (“ask me next month”). Offer/pitch is a <i>stage</i>, not an objection category.' }])}
${sortGame('w11-obj', ['Price objection', 'Time-delay objection', 'No-need objection'], [
  { t: '“We think you’re 30% above XYZ Pvt Ltd.”', a: 0, why: 'A price comparison.' },
  { t: '“Ask me again next month when you stop by.”', a: 1, why: 'Delay, not price: a classic trap.' },
  { t: '“We can’t afford to spend that much now.”', a: 0, why: 'Budget means price.' },
  { t: '“Our current process works fine; we don’t need this.”', a: 2, why: 'No perceived need.' },
  { t: '“Your competitor has a better offer.”', a: 0, why: 'A price/value comparison.' }
])}
<h2>After-sales (especially B2B)</h2>
<p>After-sales shows <b>supplier commitment</b> and builds <b>competitive advantage</b>. It includes installation, repair, warranty/guarantee and support. Benefits: less churn, more trust and commitment, loyalty and positive word of mouth. When a problem occurs: <b>apologise, explain the root cause, compensate where appropriate</b>, and never lie.</p>
${formula('Good after-sales chain', 'Good after-sales → Trust → Commitment → Loyalty → Retention')}
`,
  init(root) {
    const w = root.querySelector('#w-fab');
    live(w, () => {
      const f = FABS[V(w, 'fb-s')];
      w.querySelector('#fb-out').innerHTML = steps([{ t: 'Feature (has)', d: f[0] }, { t: 'Advantage (does)', d: f[1] }, { t: 'Benefit (for you)', d: f[2] }]) + `<div class="msg">Pitch: “This has <b>${f[0].toLowerCase()}</b>, so it ${f[1].charAt(0).toLowerCase() + f[1].slice(1)}, which means <b>${f[2].charAt(0).toLowerCase() + f[2].slice(1)}</b>.”</div>`;
    });
  }
});

/* ---------- 11.3 Scenario drill ---------- */
addSection({
  id: 'w11-drill', week: 11, title: 'Scenario drill: identify the stage', short: 'Stage-spotting drill',
  goals: ['Spot the sales stage or technique in unfamiliar scenarios'],
  html: `<p class="lead">The exam usually gives a scenario and asks which stage or technique it shows. Practise here.</p>` +
    sortGame('w11-stage', ['Prospecting', 'Pre-approach', 'Approach (PSP)', 'Needs (SPIN)', 'Pitch (FAB)', 'Objections (LAARC)', 'After-sales'], [
      { t: 'Searching for 20 companies that could need your software', a: 0, why: 'Identifying potential customers.' },
      { t: 'Researching a prospect’s job role, company size and current supplier', a: 1, why: 'Research before contact.' },
      { t: 'Opening the meeting professionally, sympathetically and politely', a: 2, why: 'PSP is how you approach.' },
      { t: '“What problems are you facing, and how do they affect your business?”', a: 3, why: 'Questions that uncover needs.' },
      { t: '“It has automated analytics, which cuts manual reporting and saves your team hours weekly.”', a: 4, why: 'Feature → advantage → benefit.' },
      { t: 'The customer says it’s too expensive; you listen, acknowledge, assess, respond and confirm', a: 5, why: 'LAARC.' },
      { t: 'Installing the machine and honouring the warranty', a: 6, why: 'After-sales service.' },
      { t: 'A supplier apologises for a breakdown, explains the cause and compensates the loss', a: 6, why: 'Effective after-sales recovery.' }
    ]) + callout('exam', 'Full-sequence answer', 'Prospecting → Pre-approach → PSP → SPIN → FAB → LAARC (→ close → after-sales).')
});

/* ---------- Week 11 quiz ---------- */
addSection({
  id: 'w11-quiz', week: 11, title: 'Week 11 quiz', short: '✅ Week 11 quiz',
  html: quiz('w11', [
    { q: 'Disconnected departmental data pools that produce clashing reports are called…', o: ['Data lakes', 'Data silos', 'KPIs', 'APIs'], a: 1, e: 'Dashboards aim to eliminate data silos.' },
    { q: 'Which KPI lets you compare stores of different sizes fairly?', o: ['Total store revenue', 'Revenue per square metre', 'Foot traffic', 'Discount volume'], a: 1, e: 'Normalising by space allows efficiency comparisons.' },
    { q: 'Identifying potential customers for the business is called…', o: ['Pre-approach', 'Prospecting', 'Needs analysis', 'Closing'], a: 1, e: 'Prospecting = who could be my customer.' },
    { q: 'PSP stands for…', o: ['Polite, Sympathetic, Professional', 'Professional, Sympathetic, Polite', 'Polite, Sacrificing, Professional', 'Professional, Salient, Polite'], a: 1, e: 'PSP = Professional + Sympathetic + Polite, used in the Approach stage.' },
    { q: 'Which approach is used for needs analysis?', o: ['SPIN', 'LAARC', 'PSP', 'FAB'], a: 0, e: 'Needs analysis = SPIN.' },
    { q: 'During needs analysis, who should speak about 80% of the time?', o: ['Seller', 'Customer', 'Both equally', 'Neither'], a: 1, e: 'The seller asks and listens. In the pitch it’s reversed.' },
    { q: 'FAB stands for…', o: ['Features, Advantages, Benefits', 'Features, Advancements, Benefits', 'Frustrations, Advantages, Benefits', 'Facts, Arguments, Budget'], a: 0, e: 'Used at the offer/pitch stage.' },
    { q: 'LAARC (as taught) is…', o: ['Listen, Adapt, Assess, Respond, Compensate', 'Listen, Acknowledge, Assess, Respond, Confirm', 'Listen, Assess, Adopt, Respond, Confirm', 'Learn, Ask, Agree, Repeat, Close'], a: 1, e: 'It starts with Listen and ends with Confirm.' },
    { q: 'Raising the source of an objection before the customer brings it up is…', o: ['Stall', 'Forestall', 'Boomerang', 'Compensation'], a: 1, e: 'Forestall = address it proactively.' },
    { q: 'Which is NOT a price objection?', o: ['“A competitor offers it cheaper.”', '“We can’t afford that now.”', '“Ask me again next month.”', '“You’re 30% above XYZ.”'], a: 2, e: 'That is a time-delay objection.' },
    { q: 'Which is NOT a major category of customer objection?', o: ['No need', 'Time-delaying tactics', 'Offer/pitch', 'High pricing'], a: 2, e: 'Offer/pitch is a sales stage.' },
    { q: 'Effective after-sales service in B2B mainly…', o: ['Shows suppliers follow SOPs', 'Demonstrates commitment and can create competitive advantage', 'Proves every product needs repair', 'Ends the relationship'], a: 1, e: 'Commitment leads to trust, loyalty and retention.' }
  ])
});
addBank(11);
