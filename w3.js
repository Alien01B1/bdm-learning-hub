/* ================= WEEK 3 — Customers, Marketing, B2B/B2C, Services & Utility ================= */
addWeek(3, 'Customers, Marketing & Services', 'Customer vs consumer, marketing vs sales, 4Ps/5Cs/STP, B2B vs B2C, services & IHIP, organisational buying, DMU and utility. (Week 4 is merged into Week 3 in your notes.)');

/* ---------- 3.1 Customers & marketing ---------- */
addSection({
  id: 'w3-marketing', week: 3, title: 'Customers, marketing & STP', short: 'Customers, 4Ps & STP',
  goals: ['Separate customer from consumer', 'Tell marketing from sales', 'Recall the 4 Ps and 5 Cs', 'Apply segmentation, targeting and positioning', 'Reason about selling below cost'],
  html: `
${callout('note', 'Where is Week 4?', 'Your notes state that Week 4’s content is <b>incorporated into Week 3</b>, so there’s no separate Week 4 in this hub.')}
<h2>Customer vs consumer</h2>
${formula('Golden rule', 'Customer <b>pays</b> · Consumer <b>uses</b>', 'You buy yourself a coffee: you’re both. A parent pays for a course the student attends: parent = customer, student = consumer. The buyer of a product is a <b>customer</b>; the buyer of a service is often called a <b>client</b>.')}
${sortGame('w3-cc', ['Customer only', 'Consumer only', 'Both'], [
  { t: 'A parent paying a child’s coaching fees', a: 0, why: 'Pays but doesn’t use the service.' },
  { t: 'The child attending that coaching', a: 1, why: 'Uses but doesn’t pay.' },
  { t: 'You buy and eat your own lunch', a: 2, why: 'Pays and uses.' },
  { t: 'An employee using a laptop the company bought', a: 1, why: 'The company is the customer; the employee is the consumer.' }
])}

<h2>Marketing vs sales</h2>
${cards([
  { cls: 'l', h: 'Marketing: creates awareness', b: 'Identify a target market and create, communicate and deliver value: advertising, promotions, campaigns. Usually a <b>cash outflow</b>.' },
  { cls: 'g', h: 'Sales: converts interest', b: 'Persuades customers to buy, so it generates <b>cash inflow / revenue</b>.' }
])}
<div class="split">
${cards([{ h: 'The 4 Ps', b: '<b>Product</b>: what is offered<br><b>Price</b>: what the customer pays<br><b>Promotion</b>: how it’s communicated<br><b>Place</b>: how it reaches the customer' }])}
${cards([{ h: 'The 5 Cs', b: '<b>Customer</b> · <b>Company</b> · <b>Context</b> · <b>Competitor</b> · <b>Collaborator</b><br><small>Don’t confuse these with the 4 Ps.</small>' }])}
</div>

<h2>STP: segment, target, position</h2>
${widget('w-stp', 'Campus mess: 10,000 students', `
<div id="stp-bar"></div>
<div class="ctls">${selectIn('stp-t', 'Target segment (choose)', [['0', 'South Indian (35%)'], ['1', 'North Indian (25%)'], ['2', 'Continental (20%)'], ['3', 'Chinese (20%)']], '0')}</div>
<div id="stp-out"></div>`)}
${table(['Step', 'In 3 words', 'Mess example'], [['Segmentation', '<b>Divide</b> the market', 'Split students by food preference'], ['Targeting', '<b>Choose</b> a segment', 'Serve South Indian food lovers'], ['Positioning', 'Create a <b>perception</b>', '“Good-quality, nutritious South Indian food at a decent price”']])}
${callout('tip', 'Value proposition', '<b>Price</b> is what the customer gives. <b>Value</b> is what the customer believes they receive. A value proposition states that benefit clearly.')}

<h2>Cost price, selling price, profit &amp; loss</h2>
${widget('w-cp', 'Should you sell below cost?', `
<div class="ctls">${slider('cp-c', 'Cost price (CP)', 1, 100, 1, 10)}${slider('cp-s', 'Selling price (SP)', 0, 100, 1, 5)}</div><div id="cp-out"></div>`)}
`,
  init(root) {
    const seg = [['South Indian', 35, PALETTE.teal], ['North Indian', 25, PALETTE.amber], ['Continental', 20, PALETTE.blue], ['Chinese', 20, PALETTE.violet]];
    const w = root.querySelector('#w-stp');
    live(w, () => {
      const t = V(w, 'stp-t');
      w.querySelector('#stp-bar').innerHTML = '<b style="font-size:14px">① Segmentation (divide)</b>' + stackBar(seg.map((s, i) => ({ label: s[0] + ' ' + s[1] + '%', value: s[1], color: i === t ? s[2] : '#cbd5e1' })), 100);
      w.querySelector('#stp-out').innerHTML = `<div class="msg"><b>② Targeting (choose):</b> ${seg[t][0]} food lovers, about <b>${num(seg[t][1] * 100, 0)}</b> students.<br><b>③ Positioning (perception):</b> “The best-value, nutritious ${seg[t][0]} food on campus.”</div>`;
    });
    const c = root.querySelector('#w-cp');
    live(c, () => {
      const cp = V(c, 'cp-c'), sp = V(c, 'cp-s'), d = sp - cp;
      c.querySelector('#cp-out').innerHTML = `<div class="out"><div class="stat ${d > 0 ? 'g' : d < 0 ? 'r' : ''}"><div class="k">${d > 0 ? 'Profit' : d < 0 ? 'Loss' : 'No profit, no loss'}</div><div class="v">${inr(Math.abs(d))}</div></div><div class="stat r"><div class="k">Loss if left unsold</div><div class="v">${inr(cp)}</div></div></div><div class="msg">${d < 0 && sp > 0 ? `Selling at ${inr(sp)} loses ${inr(-d)}, but keeping obsolete stock unsold loses the full ${inr(cp)}. <b>The smaller loss can be rational</b> when stock is becoming obsolete, needs clearing, or competition forces prices down.` : d >= 0 ? 'SP ≥ CP: no dilemma.' : 'Giving it away: only sensible to clear space or build goodwill.'}</div>`;
    });
  }
});

/* ---------- 3.2 B2B vs B2C ---------- */
addSection({
  id: 'w3-b2b', week: 3, title: 'B2B vs B2C, jilting & sales channels', short: 'B2B vs B2C',
  goals: ['Compare B2B and B2C on 10 factors', 'Compare purchasing by value, not volume', 'Explain impulse buying, jilting and negative inheritance', 'Name the sales channels'],
  html: `
${table(['Factor', 'B2C', 'B2B'], [['Customer', 'Individual', 'Business / organisation'], ['Number of customers', 'Many', 'Fewer'], ['Purchase value', 'Usually lower', 'Often very high'], ['Relationship', 'Transactional', 'Long-term'], ['Purchase process', 'Shorter', 'Longer'], ['Contracts', 'Fewer', 'More'], ['Decision maker', 'Individual', 'DMU / buying centre'], ['Promotion', 'More common', 'Generally lower'], ['Impulse buying', 'Relevant', 'Generally absent'], ['Price sensitivity', 'Relatively elastic', 'Generally more inelastic <i>(conditional)</i>']])}
${callout('exam', 'Purchase value, not volume', 'A consumer buying 10,000 pens buys more <i>units</i> than a company buying one aircraft, but the aircraft’s <b>purchase value</b> is vastly larger. The course compares B2B and B2C by <b>value</b>.')}
${callout('warn', 'B2B inelasticity is conditional', 'Businesses still care about cost, alternatives, value and efficiency, and they will switch supplier if the price or value gap gets large enough.')}
${cards([
  { cls: 'a', h: '🛍️ Impulse buying', b: 'An unplanned purchase triggered by an offer, ad, discount or promotion. Common in B2C, generally absent in B2B (high value, formal, many evaluators, contracts).' },
  { cls: 'x', h: '💔 Jilting', b: 'The shock to a seller when a customer cancels after long negotiation. Much worse in B2B: six months negotiating a ₹20 cr deal that collapses hurts far more than losing a ₹500 sale.' },
  { cls: 'l', h: '🧱 Negative inheritance', b: 'Also called the domino effect or spillover. Supplier A sends defective material → Manufacturer B makes defective products → Customer C suffers. Supply chains spread one failure downstream.' }
])}
<h2>Sales channels</h2>
${steps([{ t: 'Manufacturer', d: '' }, { t: 'Distributor', d: '' }, { t: 'Wholesaler', d: 'Large volumes' }, { t: 'Retailer', d: 'Kirana, supermarket' }, { t: 'Customer', d: '' }])}
${table(['Channel', 'Meaning'], [['Direct selling', 'Seller → buyer with no intermediary; prominent in B2B'], ['Indirect selling', 'Through an agent, distributor or channel partner'], ['Wholesaling', 'Large-volume movement through the channel'], ['Retailing', 'Selling to final customers'], ['Online', 'Digital platforms'], ['Door-to-door', 'The salesperson visits customers']])}
<p><b>Marketplace</b> = a physical environment (a shop or market). <b>Marketspace</b> = a virtual, technology-enabled one (an online platform).</p>
${sortGame('w3-bb', ['B2C', 'B2B'], [
  { t: 'You buy a phone on an online sale after seeing an ad', a: 0, why: 'An individual, and likely an impulse purchase.' },
  { t: 'A supplier sells packaging to Amazon under a 2-year contract', a: 1, why: 'Business to business, contract-based.' },
  { t: 'A hospital buys MRI machines after evaluation by a 9-person committee', a: 1, why: 'A high-value purchase decided by a DMU.' },
  { t: 'A wholesaler sells rice in bulk to kirana stores', a: 1, why: 'Wholesaler to retailer is B2B.' }
])}
`
});

/* ---------- 3.3 Services ---------- */
addSection({
  id: 'w3-services', week: 3, title: 'Products vs services & IHIP', short: 'Services & IHIP',
  goals: ['Tell products from services, and pure from add-on services', 'Explain IHIP with examples', 'Explain why services carry higher perceived risk', 'Separate experience and credence attributes'],
  html: `
${cards([{ cls: 'a', h: 'Product', b: 'Tangible: you can touch, see and feel it (a phone, a bottle).' }, { cls: 'e', h: 'Service', b: 'An intangible act performed by one party for another <b>without ownership</b>. A flight ticket gives you the right to a journey, not the aircraft.' }])}
<p><b>Pure service</b>: education, consultancy, banking. <b>Add-on service</b>: attached to a product, such as a laptop warranty or a maintenance package.</p>
<h2>IHIP: the four service characteristics</h2>
${cards([
  { cls: 'e', h: 'I · Intangible', b: 'Can’t be touched or examined like a product.' },
  { cls: 'e', h: 'H · Heterogeneous', b: 'Quality varies: a great flight today, an average one tomorrow.' },
  { cls: 'e', h: 'I · Inseparable', b: 'Produced and consumed together, as in a live class.' },
  { cls: 'e', h: 'P · Perishable', b: 'Can’t be stored: yesterday’s empty seat can’t be sold tomorrow.' }
])}
${callout('tip', 'Memory', '<b>I</b> Can’t <b>H</b>old <b>I</b>t <b>P</b>ermanently.')}
${sortGame('w3-ihip', ['Intangible', 'Heterogeneous', 'Inseparable', 'Perishable'], [
  { t: 'An unsold 3 pm doctor’s slot is lost forever', a: 3, why: 'Capacity can’t be stored.' },
  { t: 'The same airline gives you great and poor service on two trips', a: 1, why: 'Variability across occasions.' },
  { t: 'A haircut happens while you sit in the chair', a: 2, why: 'Production and consumption happen together.' },
  { t: 'You can’t inspect a consultancy report before buying the service', a: 0, why: 'There is nothing physical to examine beforehand.' }
])}
<h2>Why services matter, and why they’re hard to judge</h2>
<p>Services contribute heavily to <b>GDP</b> and <b>employment</b>, create <b>competitive advantage</b>, and can bring <b>recurring revenue</b> (a Netflix subscription). Because they can’t be inspected before purchase, customers face higher <b>perceived risk</b>.</p>
${cards([{ cls: 'g', h: 'Experience attributes', b: 'Judged <b>after</b> use: a flight’s comfort, punctuality, staff behaviour.' }, { cls: 'l', h: 'Credence attributes', b: 'Hard to judge <b>even after</b> use: medical, legal, expert services.' }])}
${callout('exam', 'Exam trap', 'Services are associated with <b>experience and credence</b> attributes, not easy pre-purchase inspection.')}
`
});

/* ---------- 3.4 Organisational buying ---------- */
const SUPPLIERS = [['Vendor A', [8, 6, 7, 9]], ['Vendor B', [6, 9, 8, 6]], ['Vendor C', [9, 5, 6, 7]]];
addSection({
  id: 'w3-buying', week: 3, title: 'Organisational buying, buying situations & the DMU', short: 'B2B buying & DMU',
  goals: ['Order the 8 stages of organisational buying', 'Classify new task, straight rebuy and modified rebuy', 'Identify the five DMU roles', 'Score suppliers on critical success factors'],
  html: `
<h2>The eight-stage organisational buying process</h2>
${steps([{ t: 'Problem recognition', d: 'Laptops too slow' }, { t: 'Need description', d: 'We need better laptops' }, { t: 'Product specification', d: 'RAM, CPU, battery, security' }, { t: 'Supplier search', d: '' }])}
${steps([{ t: 'Proposal & evaluation', d: 'Shortlist and compare' }, { t: 'Supplier selection', d: '' }, { t: 'Order routine', d: 'Place the order' }, { t: 'Performance review', d: 'Did it work?' }])}
<h2>Three buying situations: the hoodie example</h2>
${table(['Situation', 'When', 'Hoodie example', 'Process'], [['<b>New task</b>', 'Expensive and/or first time', 'First large IIT Madras hoodie order', 'Full process'], ['<b>Straight rebuy</b>', 'Inexpensive or <b>frequent</b> repeat', 'Same hoodie again', 'Skips most steps'], ['<b>Modified rebuy</b>', 'An existing purchase changes', 'Same hoodie + logo + student names', 'Partial']])}
${callout('warn', 'Traps', 'Expensive ≠ automatically a new task: an expensive item bought <b>repeatedly</b> from an established supplier is a straight rebuy. And a modified rebuy doesn’t necessarily mean changing supplier.')}
${sortGame('w3-buy', ['New task', 'Straight rebuy', 'Modified rebuy'], [
  { t: 'Monthly reorder of printer paper from the usual vendor', a: 1, why: 'Frequent repeat purchase.' },
  { t: 'Buying 250 laptops from a completely new vendor', a: 0, why: 'First time and high value.' },
  { t: 'Same uniforms as last year, now with embroidered names', a: 2, why: 'An existing order modified.' },
  { t: 'Quarterly repeat order of a costly CNC spare part from the same supplier', a: 1, why: 'Expensive but routine: still a straight rebuy.' }
])}
<h2>The decision-making unit (DMU / buying centre)</h2>
<p>B2B purchases are usually decided by a group of roughly <b>5–15 people</b>, also called the buying and usage centre (BUC).</p>
${cards([
  { h: '🚪 Gatekeeper', b: 'Controls access and filters options: “Above this budget, reject.”' },
  { h: '🧑‍💻 User', b: 'Uses the product: “Our laptops are too slow.”' },
  { h: '🚀 Initiator', b: 'Starts the process, e.g. a supervisor acting on complaints.' },
  { h: '🗣️ Influencer', b: 'Evaluates and recommends: finance, quality, HR, operations.' },
  { h: '✅ Decision maker', b: 'Final authority: the CEO, chief purchase officer or a committee.' }
])}
${sortGame('w3-dmu', ['Gatekeeper', 'User', 'Initiator', 'Influencer', 'Decision maker'], [
  { t: 'Engineers who will use the new laptops daily', a: 1, why: 'They use the product.' },
  { t: 'Finance rejects any vendor above ₹80,000 per unit', a: 0, why: 'Filters which options get through.' },
  { t: 'The chief purchase officer signs the final order', a: 4, why: 'Final authority.' },
  { t: 'IT security scores each vendor on safety features', a: 3, why: 'Evaluates and influences.' },
  { t: 'A team lead raises the purchase request after complaints', a: 2, why: 'Starts the process.' }
])}
${widget('w-sup', 'Weighted supplier scoring (critical success factors)', `
<p style="margin-top:0;font-size:15px">Set how much each factor matters. Scores are out of 10.</p>
<div class="ctls">${slider('sw-0', 'Weight: cost / budget fit', 0, 10, 1, 4, '')}${slider('sw-1', 'Weight: quality', 0, 10, 1, 3, '')}${slider('sw-2', 'Weight: market image', 0, 10, 1, 1, '')}${slider('sw-3', 'Weight: fits our operations', 0, 10, 1, 2, '')}</div>
<div id="sw-out"></div>`)}
`,
  init(root) {
    const w = root.querySelector('#w-sup');
    live(w, () => {
      const wt = [0, 1, 2, 3].map(i => V(w, 'sw-' + i)), tot = wt.reduce((a, b) => a + b, 0) || 1;
      const sc = SUPPLIERS.map(([n, s]) => [n, s.reduce((a, v, i) => a + v * wt[i], 0) / tot]);
      const best = sc.reduce((a, b) => b[1] > a[1] ? b : a);
      w.querySelector('#sw-out').innerHTML = table(['Supplier', 'Cost', 'Quality', 'Image', 'Fit', 'Weighted score'], SUPPLIERS.map(([n, s], i) => [n, ...s, `<b>${num(sc[i][1], 2)}</b>${sc[i] === best ? ' ' + verdict('ok', 'Pick') : ''}`]), 'num') + '<div class="msg">Change the weights and the winner changes. That is why DMU members (finance vs quality) argue about the criteria.</div>';
    });
  }
});

/* ---------- 3.5 Utility ---------- */
const DELAY = [[0, 'On time', 'None needed', 0], [2, '2 hours', 'Food + water', 90], [4, '4 hours', 'Coffee + cookies', 45], [7, '7 hours', '₹1,000 future coupon', 5], [10, '10 hours', 'Only an apology', -40]];
addSection({
  id: 'w3-utility', week: 3, title: 'Utility, the airline-delay case & the water-diamond paradox', short: 'Utility & paradoxes',
  goals: ['Compute TU and MU', 'List the assumptions of diminishing MU', 'Apply MU to service compensation (airline delays)', 'Explain the water-diamond paradox'],
  html: `
${formula('Marginal utility', 'MU = ' + frac('ΔTU', 'ΔQ'), 'TU after 1–4 pizza slices = 10, 18, 24, 28, so MU = 10, 8, <b>6</b>, <b>4</b>.')}
${callout('exam', 'Assumptions (Week 3 list)', 'Standard units · identical goods · no significant time gap · tastes unchanged · income constant · price constant · utility measurable. Don’t apply the law blindly if any of these break.')}
<h2>Airline delay: marginal utility of compensation</h2>
${widget('w-delay', 'How valuable is each gesture?', `
<div class="ctls">${slider('dl-i', 'Delay stage', 0, 4, 1, 1, '')}</div><div id="dl-out"></div><div id="dl-chart"></div>`)}
${callout('analyst', 'The pivot point (about 3–4 hours)', 'Beyond roughly 3–4 hours, small gestures stop working. The airline needs something meaningful (a refund, a hotel, the next flight), or it risks destroying <b>customer lifetime value (CLV)</b>. Compensation must match the customer’s <b>immediate need</b>.')}
<h2>The water-diamond paradox</h2>
${cards([{ cls: 'a', h: '💧 Water', b: 'Very high <b>total</b> utility (you need it to live). But when it’s abundant, one more glass has low <b>marginal</b> utility, so the price is low.' }, { cls: 'e', h: '💎 Diamond', b: 'Not needed for survival, but <b>scarce</b>, so its marginal value is high.' }])}
${callout('warn', 'Wrong vs right', '❌ “Diamonds are pricier because their total utility is higher.” ✅ Price reflects <b>scarcity + marginal utility</b>. In a desert, one glass of water’s MU becomes enormous: utility depends on context.')}
<h2>Demand revisited: the 5G example</h2>
${table(['Event', 'Effect'], [['5G phone price falls from ₹50,000 to ₹30,000', 'Own price → <b>movement</b> along the demand curve'], ['Remote work raises the need for 5G data', 'Non-price factor → demand curve <b>shifts</b>'], ['5G handset + 5G data', '<b>Complements</b>, consumed together']])}
`,
  init(root) {
    const w = root.querySelector('#w-delay');
    live(w, () => {
      const i = V(w, 'dl-i'), d = DELAY[i];
      w.querySelector('#dl-out').innerHTML = `<div class="out"><div class="stat"><div class="k">Delay</div><div class="v">${d[1]}</div></div><div class="stat"><div class="k">Airline offers</div><div class="v" style="font-size:18px">${d[2]}</div></div><div class="stat ${d[3] > 30 ? 'g' : d[3] >= 0 ? '' : 'r'}"><div class="k">Marginal utility</div><div class="v">${d[3] > 60 ? 'High' : d[3] > 20 ? 'Lower' : d[3] >= 0 ? 'Near zero' : 'Negative'}</div></div></div>`;
      barChart(w.querySelector('#dl-chart'), { cats: DELAY.slice(1).map(x => x[1]), series: [{ name: 'Perceived value (illustrative)', color: DELAY.slice(1).map((x, k) => k + 1 === i ? (x[3] >= 0 ? PALETTE.teal : PALETTE.red) : '#d6d3cb'), vals: DELAY.slice(1).map(x => x[3]) }], yFmt: v => num(v, 0) });
    });
  }
});

/* ---------- Week 3 quiz ---------- */
addSection({
  id: 'w3-quiz', week: 3, title: 'Week 3 quiz', short: '✅ Week 3 quiz',
  html: quiz('w3', [
    { q: 'A parent pays for a course; the student attends. The student is the…', o: ['Customer', 'Consumer', 'Supplier', 'Gatekeeper'], a: 1, e: 'Customer pays, consumer uses.' },
    { q: 'Which activity primarily generates revenue (cash inflow)?', o: ['Marketing', 'Sales', 'Segmentation', 'Positioning'], a: 1, e: 'Marketing creates awareness (an outflow); sales converts it into revenue.' },
    { q: 'Choosing to serve only South Indian food lovers is…', o: ['Segmentation', 'Targeting', 'Positioning', 'Promotion'], a: 1, e: 'Segment = divide, Target = choose, Position = perception.' },
    { q: 'The better basis for comparing B2B and B2C purchasing is…', o: ['Purchase volume', 'Purchase value', 'Number of ads', 'Number of stores'], a: 1, e: 'One aircraft vs 10,000 pens: value, not units.' },
    { q: 'Jilting has a higher impact in B2B mainly because…', o: ['B2B buyers are emotional', 'Fewer customers, higher values and long negotiations', 'Impulse buying is common', 'Prices are elastic'], a: 1, e: 'Losing one big, long-negotiated deal is a major shock.' },
    { q: 'An empty airline seat can’t be sold after take-off. Which IHIP trait is this?', o: ['Intangible', 'Heterogeneous', 'Inseparable', 'Perishable'], a: 3, e: 'Perishable: service capacity can’t be stored.' },
    { q: 'You can’t judge whether a legal opinion was excellent, even after receiving it. This is a…', o: ['Search attribute', 'Experience attribute', 'Credence attribute', 'Price attribute'], a: 2, e: 'Credence: hard to evaluate even after consumption.' },
    { q: 'Re-ordering the same expensive part every quarter from the same supplier is a…', o: ['New task', 'Straight rebuy', 'Modified rebuy', 'Jilting'], a: 1, e: 'Frequency makes it routine. Expensive doesn’t automatically mean new task.' },
    { q: 'In a DMU, who controls access and filters options?', o: ['User', 'Initiator', 'Gatekeeper', 'Decision maker'], a: 2, e: 'The gatekeeper filters; the decision maker has final authority.' },
    { q: 'TU = 18 after 2 units and 24 after 3. MU of the 3rd unit =', o: ['24', '6', '42', '8'], a: 1, e: 'ΔTU = 24 − 18 = 6.' },
    { q: 'After a 10-hour delay, the airline offers only an apology. Its marginal utility is likely…', o: ['High', 'Moderate', 'Negative', 'Equal to the coupon'], a: 2, e: 'It can frustrate the passenger: negative utility past the pivot point.' },
    { q: 'Diamonds cost more than water mainly because of…', o: ['Higher total utility', 'Scarcity and high marginal utility', 'Government taxes', 'Inelastic supply of water'], a: 1, e: 'The water-diamond paradox: price reflects marginal utility and scarcity.' }
  ])
});
addBank(3);
