/* ================= WEEK 5 — Accounting Foundations ================= */
addWeek(5, 'Accounting Foundations', 'What accounting is, GAAP, assets, liabilities, equity, revenue & expenses, and the accounting equation in action.');

/* ---------- 5.1 What is accounting ---------- */
addSection({
  id: 'w5-basics', week: 5, title: 'What is accounting?', short: 'What is accounting?',
  goals: ['Define financial accounting and its four functions', 'Explain why businesses need accounting', 'Tell financial, cost/management and tax accounting apart', 'Classify internal vs external users'],
  html: `
<p class="lead">Warren Buffett famously called accounting <b>“the language of business.”</b> It is how a business tells the world what it did, whether that was selling, buying, spending, borrowing or investing.</p>
<p>Every day a business carries out <b>transactions</b>, the day-to-day activities it undertakes with outsiders: making sales, incurring expenses, purchasing goods, making investments. Financial accounting converts these scattered activities into <b>structured financial information</b> that users can understand. Its core goal is to <b>record and report the company’s financial performance</b>.</p>

<h2>The four functions of accounting</h2>
${steps([
  { t: 'Record', d: 'Log every transaction. Historically this was <i>bookkeeping</i>, using the double-entry system (Week 6).' },
  { t: 'Classify', d: 'Group similar transactions under heads: all sales together, expenses together, investments together.' },
  { t: 'Summarise', d: 'Turn the classified data into reports: the P&L (income statement), the balance sheet and the cash flow statement.' },
  { t: 'Interpret & communicate', d: 'Users analyse the reports to make strategic decisions about their relationship with the company.' }
])}

<h2>Why do businesses need accounting?</h2>
${cards([
  { h: '1 · Capture the business', b: 'Records and reports all economic activity meaningfully, so nothing is lost.' },
  { h: '2 · Track performance', b: 'Answers the most basic question for a CEO or a shareholder: <b>is the company making money or losing money?</b>' },
  { h: '3 · Build trust', b: 'One shared language, prepared under <b>GAAP</b> and legal rules, so investors can rely on the numbers and compare companies.' }
])}

<h2>Three types of accounting</h2>
${table(['Type', 'Focus', 'Mainly for', 'Typical question'], [
  ['<b>Financial accounting</b> (this course)', 'Record → classify → summarise → report all transactions', 'Internal <i>and</i> external users', 'How did the company perform this year?'],
  ['<b>Cost &amp; management accounting</b>', 'Costs, efficiency and internal investment decisions', 'Internal management only', 'Can we cut costs vs competitors? Should we buy this machine or acquire that business?'],
  ['<b>Tax accounting</b>', 'Meeting tax obligations under the regulator’s (state or central) rules', 'Tax authorities and the company', 'How much tax do we owe, and are we compliant?']
])}

<h2>Who uses accounting information?</h2>
${cards([
  { cls: 'a', h: 'Internal users', b: 'People who run the company or are integral to it:<ul><li>Management / CEO</li><li>Employees</li><li>Departments using data for their own purposes</li><li>An in-house data team</li></ul>' },
  { cls: 'l', h: 'External users', b: 'Outside the company but connected to it:<ul><li>Lenders (e.g. SBI, after lending to the company)</li><li>Investors / shareholders (the biggest group of users)</li><li>Analysts tracking listed companies</li><li>Government agencies</li><li>Suppliers</li></ul>' }
])}
${callout('analyst', 'Are you, as a data analyst, internal or external?', '<b>Both are possible.</b> On a company’s own data team you are an <b>internal</b> user. At an independent firm (as a financial, credit or equity analyst) studying that company from outside, you are an <b>external</b> user.')}
${callout('note', 'Heads-up on suppliers', 'In the lecture, suppliers are mentioned first in the internal list and later called external. The standard view, used here, is that suppliers are <b>external</b> users: they are connected to the company but sit outside it.')}

<h3>Quick check: internal or external?</h3>
${sortGame('w5-users', ['Internal', 'External'], [
  { t: 'The CFO preparing next year’s budget', a: 0, why: 'Management runs the company, so the CFO is an internal user.' },
  { t: 'SBI, which has given the company a ₹50 cr loan', a: 1, why: 'A lender is outside the company but wants to know whether it will be repaid.' },
  { t: 'A retail investor holding 200 shares', a: 1, why: 'Shareholders are external users and the biggest group of them.' },
  { t: 'The sales department reviewing regional numbers', a: 0, why: 'Departments use the data for their own internal purposes.' },
  { t: 'The Income Tax Department', a: 1, why: 'Government agencies are external users.' },
  { t: 'A credit-rating analyst at an independent agency', a: 1, why: 'An analyst looking in from outside is an external user.' },
  { t: 'An analyst on the company’s own data team', a: 0, why: 'Working inside the organisation makes you an internal user.' }
])}
`
});

/* ---------- 5.2 GAAP ---------- */
addSection({
  id: 'w5-gaap', week: 5, title: 'GAAP: the core principles', short: 'GAAP principles',
  goals: ['Explain why standard accounting rules exist', 'Apply the revenue recognition principle', 'Apply the matching (expense recognition) principle', 'Apply the cost (measurement) principle'],
  html: `
<p class="lead">Imagine if every company used its own rules. You could not compare one company with another. <b>Generally Accepted Accounting Principles (GAAP)</b> bring standardisation and consistency: a common set of rules every company follows when preparing its financial statements.</p>
${callout('note', 'India', 'In India, the <b>Accounting Standards Board</b> sets the standards, drawing heavily on generally accepted accounting principles.')}

<h2>1 · Revenue recognition principle</h2>
<p>Revenue (sales) is recognised <b>when goods or services are delivered and accepted</b> by the customer, at the amount <b>expected to be received</b>, <b>regardless of when the cash arrives</b>. In practice that is the moment the business is generated and the invoice is raised.</p>
${callout('example', 'Class example: wireless headphones', 'You deliver headphones to a customer in <b>October</b>, and they pay in <b>December</b>. Revenue is recognised in <b>October</b>. Until December the unpaid amount sits on the balance sheet as a <b>receivable</b> (debtor).')}
${widget('w-rev', 'Revenue recognition timeline', `
<div class="ctls">${selectIn('rv-d', 'Goods delivered in', ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'].map((m, i) => [i, m]), 6)}${selectIn('rv-p', 'Customer pays in', ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'].map((m, i) => [i, m]), 8)}</div>
<div id="rv-line"></div><div class="msg" id="rv-msg"></div>`)}

<h2>2 · Expense recognition (matching) principle</h2>
<p>An expense must be recognised <b>in the same period as the revenue it helped generate</b>, even if you pay it later.</p>
${callout('example', 'Class example: sales commission', 'A salesperson earns commission for a sale made in March. Even if the commission is paid in May, the <b>commission expense belongs to March</b>, the period of the sale it helped generate.')}

<h2>3 · Cost (measurement) principle</h2>
<p>Assets are recorded at their <b>original historical cost</b>, not at today’s market value.</p>
${widget('w-cost', 'Market value moves, the books don’t', `
<div class="ctls">${slider('cp-y', 'Year', 2010, 2026, 1, 2018, '')}${slider('cp-m', 'Today’s market value of the machine', 100000, 1200000, 10000, 750000)}</div>
<div class="out"><div class="stat a"><div class="k">Recorded in books (historical cost)</div><div class="v" id="cp-book"></div><div class="s">Bought in 2010</div></div><div class="stat"><div class="k">Market value</div><div class="v" id="cp-mkt"></div><div class="s" id="cp-diff"></div></div></div>`)}
${callout('tip', 'Coming up in Week 6', 'The book value does go down over time, but through <b>depreciation</b> (wear and tear), never through market price swings.')}
`,
  init(root) {
    const M = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
    const w = root.querySelector('#w-rev');
    live(w, () => {
      const d = V(w, 'rv-d'), p = V(w, 'rv-p');
      let h = '<div style="display:grid;grid-template-columns:repeat(12,1fr);gap:4px;margin:6px 0">';
      M.forEach((m, i) => {
        let bg = 'var(--soft)', lab = '', col = 'var(--ink2)';
        if (i === d) { bg = 'var(--green)'; col = '#fff'; lab = 'Revenue'; }
        else if (p < d && i >= p && i < d) { bg = 'var(--amber-s)'; lab = 'Advance'; }
        else if (p > d && i > d && i < p) { bg = 'var(--blue-s)'; lab = 'Debtor'; }
        if (i === p && i !== d) { bg = p > d ? 'var(--blue)' : 'var(--amber)'; col = '#fff'; lab = 'Cash in'; }
        if (i === p && i === d) lab = 'Rev + cash';
        h += `<div style="background:${bg};color:${col};border-radius:8px;padding:8px 2px;text-align:center;font-size:12px"><b>${m}</b><br><span style="font-size:10.5px">${lab}</span></div>`;
      });
      h += '</div>';
      w.querySelector('#rv-line').innerHTML = h;
      w.querySelector('#rv-msg').innerHTML = p === d ? `Delivery and payment both in <b>${M[d]}</b>: a plain cash sale, with revenue recognised in ${M[d]}.`
        : p > d ? `Revenue is recognised in <b>${M[d]}</b> (delivery), not ${M[p]}. From ${M[d]} until ${M[p]} the customer is a <b>debtor / receivable</b> (an asset).`
          : `The customer paid early, in ${M[p]}. That cash is an <b>advance from the customer</b> (a liability: you still owe the goods) until delivery in <b>${M[d]}</b>, when it becomes revenue.`;
    });
    const c = root.querySelector('#w-cost');
    live(c, () => {
      const m = V(c, 'cp-m');
      c.querySelector('#cp-book').textContent = inr(500000);
      c.querySelector('#cp-mkt').textContent = inr(m);
      const diff = m - 500000;
      c.querySelector('#cp-diff').innerHTML = `${diff >= 0 ? 'Up' : 'Down'} ${inr(Math.abs(diff))} vs cost in ${V(c, 'cp-y')}, and <b>ignored</b> in the books`;
    });
  }
});

/* ---------- 5.3 Assets ---------- */
addSection({
  id: 'w5-assets', week: 5, title: 'Assets: what the business owns', short: 'Assets',
  goals: ['Define an asset and apply the asset tests', 'Classify fixed, current and investment assets', 'Separate tangible from intangible assets', 'Explain why the same car can be an asset for one business and stock-in-trade for another'],
  html: `
<p class="lead">An <b>asset</b> is something the business <b>owns or controls</b> that will help it <b>generate revenue or profit in the future</b>.</p>
${callout('example', 'The Uber driver vs the car dealer', 'An Uber driver’s car carries passengers and earns money for years, so it is the driver’s <b>fixed asset</b>. A car dealer buys and sells cars, so for the dealer the car is a <b>product</b> held for resale. It is not a fixed asset; it is <b>stock-in-trade (inventory)</b>. The same applies to a real-estate company that buys and sells land.')}

<h2>The asset test</h2>
${cards([
  { cls: 'a', h: '① Owned or controlled?', b: 'Does the business own or control it?' },
  { cls: 'a', h: '② Future economic benefit?', b: 'Will it help generate revenue or value in the future?' },
  { cls: 'a', h: '③ Competitive advantage?', b: 'Does it give the company an edge over competitors?' },
  { cls: 'x', h: '✗ Held for resale?', b: 'If the business buys it to sell it, it is a product (inventory), not a fixed asset.' }
])}

<h2>Types of assets</h2>
${cards([
  { cls: 'a', h: '🏭 Fixed assets', b: 'Used over a <b>long period</b> (beyond 12 months, often 3–5 years or more) to generate revenue.<ul><li>Land, buildings</li><li>Plant &amp; machinery</li><li>Furniture &amp; fixtures</li></ul>' },
  { cls: 'g', h: '💧 Current assets', b: 'Liquid or near-liquid assets used to <b>run day-to-day operations</b> and convertible into cash within 12 months.<ul><li>Cash &amp; bank balances</li><li>Marketable securities / short-term investments</li><li>Debtors / receivables (credit customers)</li><li>Inventory: raw materials, WIP, finished goods</li><li>Loans &amp; advances given</li><li>Prepaid expenses (e.g. a year’s insurance paid upfront)</li></ul>' },
  { cls: 'e', h: '📈 Long-term investments', b: 'Surplus cash invested for the long term.<ul><li>Government securities and bonds</li><li>Strategic stakes (e.g. <b>Tata Motors in Jaguar Land Rover</b>)</li><li>Equity in other firms or startups (as an angel investor)</li></ul>' }
])}
${callout('exam', 'Most important current assets', 'If you remember three, remember: <b>cash &amp; bank</b>, <b>debtors / receivables</b> and <b>inventory</b>.')}

<h2>Tangible vs intangible</h2>
${table(['', 'Tangible', 'Intangible'], [
  ['Can you touch it?', 'Yes, it is physical', 'No, it is non-physical'],
  ['Examples', 'Machinery, building, plant, furniture, land', 'Drug <b>patents</b> (pharma), software <b>source code</b> and platforms (IT), <b>customer databases</b>, brands, trademarks, goodwill'],
  ['Still an asset?', 'Yes', 'Yes, it passes the same three tests (owned, future value, advantage)']
])}

<h3>Sort it: which type of asset?</h3>
${sortGame('w5-assets', ['Fixed asset', 'Current asset', 'Long-term investment'], [
  { t: 'An Uber driver’s car', a: 0, why: 'Used for years to earn fares, so it is a fixed asset.' },
  { t: 'Cars sitting in a dealer’s showroom', a: 1, why: 'Held for resale, so this is inventory (stock-in-trade), a current asset. It is not a fixed asset.' },
  { t: 'Money owed by customers who bought on credit', a: 1, why: 'Debtors / receivables are current assets.' },
  { t: 'A pharma company’s drug patent', a: 0, why: 'A long-lived intangible fixed asset.' },
  { t: '10-year government bonds bought with surplus cash', a: 2, why: 'A long-term investment.' },
  { t: 'Insurance premium paid in advance for the year', a: 1, why: 'A prepaid expense, part of other current assets.' },
  { t: 'Office furniture and fixtures', a: 0, why: 'Used in the business over many years, so it is a fixed asset.' },
  { t: 'Tata Motors’ stake in JLR', a: 2, why: 'A strategic long-term investment.' },
  { t: 'Land owned by a real-estate trading company', a: 1, why: 'Bought to sell, so it is that company’s inventory (a product), not a fixed asset.' },
  { t: 'Partly-assembled cars on the factory floor', a: 1, why: 'Work-in-progress inventory, a current asset.' }
])}
`
});

/* ---------- 5.4 Liabilities ---------- */
addSection({
  id: 'w5-liabilities', week: 5, title: 'Liabilities: what the business owes', short: 'Liabilities',
  goals: ['State the three characteristics of a liability', 'Separate current from non-current liabilities', 'Explain secured vs unsecured loans and why their interest rates differ'],
  html: `
<p class="lead">A <b>liability</b> is an obligation, something the business <b>owes</b> to outsiders in economic terms. Where an asset is what the business owns, a liability is what it owes.</p>
<p>Businesses owe money to <b>lenders</b> (loan + interest), <b>suppliers</b> (goods bought on credit), <b>employees</b> (salaries and wages) and the <b>government</b> (taxes on profit).</p>

<h2>Three characteristics of a liability</h2>
${cards([
  { cls: 'l', h: '1 · Arises from a past transaction', b: 'Something already happened, such as a purchase or a borrowing.' },
  { cls: 'l', h: '2 · Future outflow of resources', b: 'It will be settled in cash, goods or services.' },
  { cls: 'l', h: '3 · Legal / financial obligation', b: 'It is backed by a contract or law, such as a loan agreement or a buyer-seller contract.' }
])}
${callout('example', 'Class example: an electronics shop', 'The shop buys phones worth <b>₹2 lakh on credit</b>, payable in 30 days. Is there a past transaction? Yes, the purchase. A future outflow? Yes, ₹2 lakh in cash. A legal obligation? Yes, the buyer-seller contract. So it is a liability, and because it is due within a year it is a <b>current liability</b>.')}

<h2>Current vs non-current</h2>
${table(['', 'Current liabilities', 'Non-current (long-term) liabilities'], [
  ['Due within', '<b>12 months</b> (creditors usually 30–90 days)', '<b>Beyond 12 months</b>'],
  ['Arise from', 'Day-to-day operations', 'Funding long-term assets (machinery, building, land)'],
  ['Examples', 'Creditors / accounts payable, notes payable (promissory notes), outstanding salaries, tax payable, short-term loans', 'Long-term loans, e.g. a ₹20 lakh SBI loan over 5 years (like a 10–30 year home loan for an individual)'],
  ['You repay', 'The amount owed', 'Principal <b>plus interest</b>']
])}
${callout('tip', 'Matching rule of thumb', 'Fund long-term assets with long-term money, and day-to-day operations with short-term money.')}

<h2>Secured vs unsecured loans</h2>
<p>Security is seen from the <b>lender’s</b> side. A <b>secured loan</b> is backed by <b>collateral</b> (property, gold or other assets). An <b>unsecured loan</b> has no such backing.</p>
${widget('w-sec', 'Higher risk → higher return', `
<div class="seg" id="sec-seg"><button data-v="1" class="on">Secured (collateral)</button><button data-v="0">Unsecured (no collateral)</button></div>
<div class="ctls">${slider('sec-amt', 'Loan amount', 100000, 5000000, 100000, 2000000)}</div>
<div class="out"><div class="stat"><div class="k">Lender’s risk</div><div class="v" id="sec-risk"></div></div><div class="stat"><div class="k">Illustrative interest rate</div><div class="v" id="sec-rate"></div></div><div class="stat l"><div class="k">Annual interest cost</div><div class="v" id="sec-int"></div></div></div>
<div class="msg">The collateral gives the lender a cushion, so a secured loan gets <b>lower interest and better terms</b>. An unsecured loan is riskier for the bank, so it charges more. <i>(The rates shown are illustrative.)</i></div>`)}

<h3>Sort it: current or non-current?</h3>
${sortGame('w5-liab', ['Current', 'Non-current'], [
  { t: 'Phones bought on 30-day credit from a supplier', a: 0, why: 'Creditors are paid within 30–90 days, so this is current.' },
  { t: '5-year term loan from SBI to buy machinery', a: 1, why: 'Repayable over more than a year and funding a long-term asset, so it is non-current.' },
  { t: 'Salaries earned in March, to be paid on 5 April', a: 0, why: 'An outstanding expense, which is current.' },
  { t: 'Income tax payable on this year’s profit', a: 0, why: 'Payable within the year, so it is current.' },
  { t: '15-year mortgage on the factory building', a: 1, why: 'A long-term obligation.' },
  { t: 'Promissory note issued to a supplier, due in 60 days', a: 0, why: 'Notes or accounts payable are current.' }
])}
`,
  init(root) {
    const w = root.querySelector('#w-sec'); let secured = 1;
    const upd = () => {
      const amt = V(w, 'sec-amt'), r = secured ? 9 : 14;
      w.querySelector('#sec-risk').innerHTML = secured ? '<span class="pos">Lower</span>' : '<span class="neg">Higher</span>';
      w.querySelector('#sec-rate').textContent = r + '% p.a.';
      w.querySelector('#sec-int').textContent = inr(amt * r / 100);
    };
    w.querySelectorAll('#sec-seg button').forEach(b => b.onclick = () => { secured = +b.dataset.v; w.querySelectorAll('#sec-seg button').forEach(x => x.classList.toggle('on', x === b)); upd(); });
    live(w, upd);
  }
});

/* ---------- 5.5 Equity ---------- */
addSection({
  id: 'w5-equity', week: 5, title: 'Equity & the accounting equation', short: 'Equity & A = L + E',
  goals: ['Compute owner’s equity from capital, profits and drawings', 'Explain reserves & surplus, including capital reserve and securities premium', 'Compare equity and preference shares', 'Use A = L + E to check that every transaction balances'],
  html: `
<p class="lead"><b>Equity capital</b> is the owners’ (shareholders’) money invested in the business. It is the starting point, and it then grows with profits that are kept in the business and shrinks with losses and withdrawals.</p>
${formula('Owner’s equity', 'Equity = Capital invested + Accumulated profits − Accumulated losses − Drawings', 'Accumulated profits are profits not distributed or withdrawn. They are usually shown as <b>reserves</b>.')}

<h2>Reserves &amp; surplus</h2>
${cards([
  { cls: 'e', h: 'P&L balance', b: 'This year’s retained profit, e.g. SmartTech keeps its ₹1 cr profit in the business.' },
  { cls: 'e', h: 'General reserve', b: 'Profits set aside for the future or for unforeseen needs.' },
  { cls: 'e', h: 'Capital reserve', b: 'Profit from <b>non-operating</b> activity, e.g. a profit on selling plant &amp; machinery.' },
  { cls: 'e', h: 'Securities premium', b: 'The excess of the issue price over the share’s face value.' }
])}
${formula('Securities (share) premium per share', 'Premium = Issue price − Face value', 'Class example: face value ₹10, issued at ₹50, so the premium is ₹40 per share.')}
${formula('Total equity', 'Equity = Paid-up share capital + Reserves &amp; surplus')}
${widget('w-prem', 'Share issue calculator', `
<div class="ctls">${slider('pr-fv', 'Face value per share', 1, 100, 1, 10)}${slider('pr-ip', 'Issue price per share', 1, 500, 1, 50)}${slider('pr-n', 'Shares issued', 1000, 1000000, 1000, 100000, 'shares')}</div>
<div class="out"><div class="stat e"><div class="k">Share capital</div><div class="v" id="pr-sc"></div><div class="s">face value × shares</div></div><div class="stat e"><div class="k">Securities premium</div><div class="v" id="pr-sp"></div><div class="s">(issue − face) × shares</div></div><div class="stat"><div class="k">Cash raised</div><div class="v" id="pr-cash"></div></div></div>
<div id="pr-bar"></div>`)}

<h2>Equity shares vs preference shares</h2>
${table(['Feature', 'Equity shares', 'Preference shares'], [
  ['Return', '<b>No fixed return, and no ceiling.</b> Unlimited upside if the company does well', '<b>Fixed dividend rate</b> (e.g. 5% or 10%) agreed at issue'],
  ['Dividend order', 'After preference shareholders', '<b>Paid first</b>'],
  ['On liquidation', 'Repaid <b>last</b>, getting whatever is left', 'Capital repaid <b>before</b> equity'],
  ['Voting rights', '<b>Yes</b>', '<b>No</b>'],
  ['Why choose it?', 'High growth potential + control', 'Safer, steady income; the company raises money without more loans']
])}
${widget('w-liq', 'Liquidation waterfall: who gets paid?', `
<div class="ctls">${slider('lq-p', 'Preference capital', 0, 300, 10, 100)}${slider('lq-e', 'Equity capital', 0, 300, 10, 100)}${slider('lq-a', 'Cash available to distribute', 0, 500, 10, 150)}</div>
<div id="lq-out"></div>`)}

<h2>The accounting equation</h2>
${formula('The fundamental equation', '<span class="hl-a" style="color:#93c5fd">Assets</span>&nbsp;=&nbsp;<span style="color:#fdba74">Liabilities</span>&nbsp;+&nbsp;<span style="color:#c4b5fd">Owner’s Equity</span>', 'Everything the company owns (assets) was funded either by outsiders (liabilities) or by the owners (equity). It must <b>always</b> balance.')}
${callout('example', 'Alpha Consulting: the equation in three steps', `<ol><li>You invest <b>₹50,000</b> cash. Assets: Cash 50,000 = Equity 50,000.</li><li>You buy <b>servers worth ₹10,000 on credit</b>. Assets 60,000 = Liabilities 10,000 + Equity 50,000.</li><li>You <b>pay the vendor ₹4,000</b>. Assets 56,000 = Liabilities 6,000 + Equity 50,000. ✓</li></ol>You’ll run the full Alpha Consulting month in the <a href="#w5-alpha">case study simulator</a>.`)}
`,
  init(root) {
    const w = root.querySelector('#w-prem');
    live(w, () => {
      const fv = V(w, 'pr-fv'), ip = Math.max(V(w, 'pr-ip'), 0), n = V(w, 'pr-n');
      const sc = fv * n, sp = Math.max(0, ip - fv) * n;
      w.querySelector('#pr-sc').textContent = inr(sc);
      w.querySelector('#pr-sp').textContent = ip < fv ? 'Below face value!' : inr(sp);
      w.querySelector('#pr-cash').textContent = inr(ip * n);
      w.querySelector('#pr-bar').innerHTML = stackBar([{ label: 'Share capital', value: Math.min(sc, ip * n), color: PALETTE.violet }, { label: 'Securities premium', value: sp, color: '#a78bfa' }]);
    });
    const l = root.querySelector('#w-liq');
    live(l, () => {
      const p = V(l, 'lq-p'), e = V(l, 'lq-e'), a = V(l, 'lq-a');
      const toP = Math.min(a, p), toE = Math.max(0, a - toP);
      const shortP = p - toP, shortE = Math.max(0, e - toE);
      l.querySelector('#lq-out').innerHTML = `
        <div class="out"><div class="stat e"><div class="k">① Preference holders get</div><div class="v">${inr(toP)}</div><div class="s">${shortP > 0 ? `<span class="neg">short by ${inr(shortP)}</span>` : 'capital fully repaid'}</div></div>
        <div class="stat"><div class="k">② Equity holders get</div><div class="v">${inr(toE)}</div><div class="s">${toE > e ? `<span class="pos">${inr(toE - e)} more than capital (residual claim)</span>` : shortE > 0 ? `<span class="neg">lose ${inr(shortE)} of capital</span>` : 'capital fully repaid'}</div></div></div>
        ${stackBar([{ label: 'Preference', value: toP, color: PALETTE.amber }, { label: 'Equity', value: toE, color: PALETTE.violet }], Math.max(a, 1))}
        <div class="msg">Class example: ₹100 preference + ₹100 equity, with ₹150 to distribute. Preference takes its full <b>₹100 first</b>, so equity gets only <b>₹50</b>. Equity carries more risk, but in good times it has <b>unlimited upside</b>.</div>`;
    });
  }
});

/* ---------- 5.6 Revenue & expenses ---------- */
addSection({
  id: 'w5-pnl', week: 5, title: 'Revenue & expenses (the P&L basics)', short: 'Revenue & expenses',
  goals: ['Compute revenue as price × quantity', 'Separate fixed from variable expenses', 'Explain why higher revenue ≠ higher profit', 'Tell an asset from an expense', 'Handle credit sales and bad debts'],
  html: `
<p class="lead">The <b>profit &amp; loss account</b> (income statement) starts with the <b>top line</b>, revenue, and subtracts the costs of earning it.</p>

<h2>Revenue = price × quantity</h2>
<p>Revenue (sales) is the money a business earns by selling goods or services: consulting fees, software subscriptions, products. Analysts also look at <i>which</i> products bring in how much.</p>
${widget('w-lem', 'Ravi’s lemonade stall: revenue', `
<div class="ctls">${slider('lm-p', 'Price per glass', 5, 30, 1, 10)}${slider('lm-q', 'Glasses sold per day', 10, 200, 5, 60, 'glasses')}${slider('lm-d', 'Days in the month', 1, 31, 1, 30, 'days')}</div>
<div class="out"><div class="stat g"><div class="k">Revenue per day</div><div class="v" id="lm-day"></div></div><div class="stat g"><div class="k">Revenue for the month</div><div class="v" id="lm-mon"></div></div></div>
<div class="msg">Class numbers: 1 June, 50 glasses × ₹10 = <b>₹500</b>. June average, 60/day × 30 days = 1,800 glasses × ₹10 = <b>₹18,000</b>.</div>`)}

<h2>Expenses: fixed vs variable</h2>
<p>Expenses are the costs of running the business to generate revenue: rent, salaries, marketing, utilities (gas, electricity) and raw materials.</p>
${cards([
  { cls: 'x', h: 'Variable expenses', b: 'Change with production or sales. Ravi spends more on lemons, sugar and cups the more glasses he sells. Example day: lemons ₹200 + sugar ₹100 + cups ₹50 = <b>₹350</b>.' },
  { cls: 'l', h: 'Fixed expenses', b: 'Stay the same whatever the volume, at least in the short term. Ravi’s shop rent is the same whether he sells 1 glass or 1,000. It rises only if he scales up, e.g. renting a second shop.' }
])}
${widget('w-fv', 'Fixed vs variable costs, and the break-even point', `
<div class="ctls">${slider('fv-p', 'Price per glass', 5, 30, 1, 10)}${slider('fv-v', 'Variable cost per glass (lemon + sugar + cup)', 1, 20, 0.5, 4)}${slider('fv-f', 'Fixed cost per day (rent, helper)', 0, 1500, 50, 300)}</div>
<div id="fv-chart"></div><div class="msg" id="fv-msg"></div>`)}
${callout('note', 'Extension (not in the lecture)', 'The <b>break-even point</b> builds directly on fixed vs variable costs: Break-even units = Fixed costs ÷ (Price − Variable cost per unit). Below it you make a loss; above it, a profit.')}

<h2>Higher revenue ≠ higher profit</h2>
<div id="ab-chart" class="widget"></div>
<p>Company B sells 50% more than A but earns <b>less profit</b> because its costs are out of control. As an analyst at B, your job is to find which costs to rein in. Young companies often chase revenue first to scale, then work on costs. The sector matters too: capital-intensive businesses like <b>cement</b> carry far higher setup costs than <b>software</b>.</p>

<h2>Asset or expense?</h2>
${table(['Asset (future benefit)', 'Expense (used up now)'], [
  ['The Uber driver’s <b>car</b>', 'The <b>fuel</b> used to run it'],
  ['A <b>machine</b> in the factory', 'The <b>warehouse / factory rent</b> where it is kept'],
  ['Ravi’s <b>juice machine</b>, used for years', 'Ravi’s <b>lemons, sugar, salt, cups</b>']
])}

<h2>Cash sales, credit sales &amp; bad debts</h2>
<p>A <b>cash sale</b> is paid on the spot. A <b>credit sale</b> is paid later, within a credit period of 30–60 days. The customer becomes a <b>debtor / receivable</b>. Credit sales are normal, especially in B2B, and help win clients, but they must be monitored.</p>
<p>If a debtor never pays (for example because they went bankrupt), the amount is written off as a <b>bad debt</b>, which is an <b>expense / loss</b>.</p>
${widget('w-bd', 'Credit sales and bad debts', `
<div class="ctls">${slider('bd-s', 'Credit sales', 0, 1000, 10, 200)}${slider('bd-b', 'Amount that will never be paid', 0, 1000, 10, 50)}</div><div id="bd-out"></div>`)}
${callout('analyst', 'Analyst’s lens', 'When sales grow fast, <b>check cash flow</b>. Growth that is mostly unpaid credit sales may not be “real” growth.')}
`,
  init(root) {
    const w = root.querySelector('#w-lem');
    live(w, () => { const d = V(w, 'lm-p') * V(w, 'lm-q'); w.querySelector('#lm-day').textContent = inr(d); w.querySelector('#lm-mon').textContent = inr(d * V(w, 'lm-d')); });
    const f = root.querySelector('#w-fv');
    live(f, () => {
      const p = V(f, 'fv-p'), v = V(f, 'fv-v'), fx = V(f, 'fv-f');
      const xs = []; for (let q = 0; q <= 200; q += 10) xs.push(q);
      const be = p > v ? fx / (p - v) : Infinity;
      lineChart(f.querySelector('#fv-chart'), {
        xs, xLabel: 'Glasses sold per day', yLabel: '₹', yFmt: v2 => '₹' + shortNum(v2),
        series: [{ name: 'Revenue', color: PALETTE.green, ys: xs.map(q => p * q) }, { name: 'Total cost (fixed + variable)', color: PALETTE.red, ys: xs.map(q => fx + v * q) }, { name: 'Fixed cost', color: PALETTE.slate, ys: xs.map(() => fx), dash: true }],
        vlines: isFinite(be) && be <= 200 ? [{ x: be, label: 'Break-even ≈ ' + Math.ceil(be), color: PALETTE.teal }] : []
      });
      f.querySelector('#fv-msg').innerHTML = p <= v ? '<span class="neg">Each glass costs more than it sells for, so the stall can never break even.</span>' : `Each glass leaves <b>${inr(p - v, 1)}</b> to cover fixed costs. Break-even at about <b>${Math.ceil(be)} glasses/day</b>. Selling 60 glasses gives a profit of <b>${inr(60 * (p - v) - fx)}</b>.`;
    });
    barChart(root.querySelector('#ab-chart'), { cats: ['Revenue', 'Expenses', 'Profit'], series: [{ name: 'Company A', color: PALETTE.teal, vals: [100000, 50000, 50000] }, { name: 'Company B', color: PALETTE.amber, vals: [150000, 120000, 30000] }], yFmt: v => '₹' + shortNum(v) });
    const b = root.querySelector('#w-bd');
    live(b, () => {
      const s = V(b, 'bd-s'), bd = Math.min(V(b, 'bd-b'), s);
      b.querySelector('#bd-out').innerHTML = stackBar([{ label: 'Collected', value: s - bd, color: PALETTE.green }, { label: 'Bad debt', value: bd, color: PALETTE.red }], Math.max(s, 1)) +
        `<div class="msg">Revenue was recorded as <b>${inr(s)}</b> when the sales were made. The <b>${inr(bd)}</b> that will never come in is written off as a <b>bad-debt expense</b>. Class example: ₹200 credit sales with ₹50 unpaid gives a ₹50 bad debt.</div>`;
    });
  }
});

/* ---------- 5.7 Timing concepts ---------- */
addSection({
  id: 'w5-timing', week: 5, title: 'Purchases, prepaid & outstanding expenses, dividends', short: 'Timing & dividends',
  goals: ['Record cash vs credit purchases and expenses', 'Explain why an unpaid expense is still an expense', 'Treat prepaid expenses as assets and outstanding expenses as liabilities', 'Explain why a dividend is not an expense'],
  html: `
<p class="lead">Timing matters. Under the accrual idea, an expense belongs to the period in which it is <b>incurred</b>, not the day it is <b>paid</b>.</p>

<h2>Purchases: cash or credit</h2>
<p><b>Purchases</b> are the biggest expense for most businesses: raw materials, or goods to resell. A <b>cash purchase</b> is paid immediately. A <b>credit purchase</b> is paid later, and the supplier becomes a <b>creditor / payable</b>. Other expenses such as utilities, salaries and rent can also be <b>credit expenses</b>.</p>
${callout('example', 'One day at Ravi’s stall', `Lemons ₹200 (cash) + sugar ₹100 (credit, a couple of days) + rent ₹300 (paid weekly in arrears) = <b>total expense ₹600</b>. ₹400 of it is unpaid, but <b>all ₹600 is still that day’s expense</b>, because it was incurred to earn that day’s revenue (the matching principle).`)}

<h2>Prepaid vs outstanding expenses</h2>
${widget('w-rent', 'Ravi’s weekly rent: ₹2,100 (₹300 per day)', `
<div class="seg" id="rent-seg"><button data-v="pre" class="on">Prepaid: paid the full week upfront</button><button data-v="out">Outstanding: not paid yet</button></div>
<div class="ctls">${slider('rent-d', 'Days of the week used so far', 0, 7, 1, 1, 'days')}</div>
<div class="out"><div class="stat r"><div class="k">Rent expense so far</div><div class="v" id="rent-exp"></div></div><div class="stat" id="rent-bs"><div class="k" id="rent-k"></div><div class="v" id="rent-v"></div><div class="s" id="rent-s"></div></div></div>
<div id="rent-bar"></div>`)}
${table(['', 'Prepaid expense', 'Outstanding (accrued) expense'], [
  ['Meaning', 'Paid <b>before</b> you use it', 'Used, but <b>not yet paid</b>'],
  ['Balance sheet', '<span class="hl-a">Current asset</span>: future benefit still to come', '<span class="hl-l">Current liability</span>: you owe it'],
  ['Class example', 'Paid ₹2,100 for the week. After day 1: expense ₹300, prepaid asset <b>₹1,800</b>', 'Rent unpaid for 3 days: expense and liability of ₹300 × 3 = <b>₹900</b>']
])}

<h2>Dividends: sharing the profit</h2>
${formula('Net profit', 'Net profit = Sales − Total expenses')}
<p>A <b>dividend</b> is the part of <b>net profit</b> paid out to shareholders as a reward for investing. The rest is retained to grow the business. Companies announce <b>interim</b> and <b>final</b> dividends.</p>
${widget('w-div', 'Profit → retained earnings + dividend', `
<div class="ctls">${slider('dv-r', 'Revenue', 0, 1000, 10, 500)}${slider('dv-e', 'Total expenses', 0, 1000, 10, 400)}${slider('dv-p', 'Payout as dividend', 0, 100, 5, 40, '%')}</div>
<div id="dv-out"></div>`)}
${callout('exam', 'Remember', 'A dividend is <b>not an expense</b>. It is a <b>distribution of profit</b>: expenses come <i>before</i> profit is worked out, dividends come <i>after</i>. <b>No profit → no dividend.</b> A steady dividend record matters to investors who want regular income.')}
`,
  init(root) {
    const w = root.querySelector('#w-rent'); let mode = 'pre';
    const upd = () => {
      const d = V(w, 'rent-d'), exp = 300 * d;
      w.querySelector('#rent-exp').textContent = inr(exp);
      const bs = w.querySelector('#rent-bs');
      if (mode === 'pre') {
        bs.className = 'stat a'; w.querySelector('#rent-k').textContent = 'Prepaid rent (asset)';
        w.querySelector('#rent-v').textContent = inr(2100 - exp); w.querySelector('#rent-s').textContent = `${7 - d} days of benefit still to come`;
        w.querySelector('#rent-bar').innerHTML = stackBar([{ label: 'Expensed', value: exp, color: PALETTE.red }, { label: 'Prepaid (asset)', value: 2100 - exp, color: PALETTE.blue }], 2100);
      } else {
        bs.className = 'stat l'; w.querySelector('#rent-k').textContent = 'Outstanding rent (liability)';
        w.querySelector('#rent-v').textContent = inr(exp); w.querySelector('#rent-s').textContent = `owed for ${d} day(s) used`;
        w.querySelector('#rent-bar').innerHTML = stackBar([{ label: 'Owed (liability)', value: exp, color: PALETTE.amber }, { label: 'Not yet used', value: 2100 - exp, color: '#cbd5e1' }], 2100);
      }
    };
    w.querySelectorAll('#rent-seg button').forEach(b => b.onclick = () => { mode = b.dataset.v; w.querySelectorAll('#rent-seg button').forEach(x => x.classList.toggle('on', x === b)); upd(); });
    live(w, upd);
    const d = root.querySelector('#w-div');
    live(d, () => {
      const p = V(d, 'dv-r') - V(d, 'dv-e'), po = V(d, 'dv-p');
      if (p <= 0) { d.querySelector('#dv-out').innerHTML = `<div class="msg"><span class="neg">Net ${p < 0 ? 'loss' : 'profit'} of ${inr(p)}</span>: there is no profit, so <b>no dividend</b> can be paid.</div>`; return; }
      const dv = p * po / 100;
      d.querySelector('#dv-out').innerHTML = `<div class="out"><div class="stat g"><div class="k">Net profit</div><div class="v">${inr(p)}</div></div><div class="stat e"><div class="k">Retained in business</div><div class="v">${inr(p - dv)}</div></div><div class="stat"><div class="k">Dividend to owner</div><div class="v">${inr(dv)}</div></div></div>` +
        stackBar([{ label: 'Retained', value: p - dv, color: PALETTE.violet }, { label: 'Dividend', value: dv, color: PALETTE.gold }], p) +
        `<div class="msg">Class example: ₹500 − ₹400 = ₹100 profit, of which Ravi keeps ₹60 for expansion and takes ₹40 as dividend.</div>`;
    });
  }
});

/* ---------- 5.8 Alpha Consulting case simulator ---------- */
const ALPHA = [
  { tag: 'Setup 1', t: 'Founders invest <b>₹50,000 cash</b> to start Alpha Consulting.', d: { cash: 50000, cap: 50000 }, why: 'Cash (asset) comes in, funded by the owners, so equity rises.' },
  { tag: 'Setup 2', t: 'Buys <b>computer servers worth ₹10,000 on credit</b>, paying the vendor next month.', d: { equip: 10000, pay: 10000 }, why: 'An asset arrives with no cash going out, so a liability (payable) is created.' },
  { tag: 'Setup 3', t: 'Pays the server vendor <b>₹4,000</b>.', d: { cash: -4000, pay: -4000 }, why: 'Cash goes down and the liability goes down by the same amount.' },
  { tag: 'A', t: 'Day 1: pays <b>₹6,000 cash</b> for a <b>6-month</b> insurance policy.', d: { cash: -6000, pre: 6000 }, why: 'Not an expense yet. It is a <b>prepaid expense</b> (current asset) because it gives value over 6 months. One asset swaps for another, so the total is unchanged. (After month 1, ₹1,000 becomes expense and ₹5,000 stays prepaid.)' },
  { tag: 'B', t: 'Delivers an IT project for <b>₹20,000</b>: client pays <b>₹5,000 now</b> and the <b>₹15,000</b> balance in 30 days.', d: { cash: 5000, rec: 15000, re: 20000 }, why: 'Revenue is the full ₹20,000 (revenue recognition). ₹5,000 arrives in cash and ₹15,000 becomes a receivable. Revenue increases equity.' },
  { tag: 'C', t: 'Buys <b>₹3,000 of supplies</b> on credit (pay in 45 days).', d: { inv: 3000, pay: 3000 }, why: 'Inventory (asset) up, accounts payable (liability) up.' },
  { tag: 'D', t: 'Runs a Google ad campaign, paying <b>₹2,000 cash</b>.', d: { cash: -2000, re: -2000 }, why: 'An expense: cash goes down and equity goes down.' },
  { tag: 'E', t: 'Employees have earned <b>₹8,000</b> salary; payday is the 5th of next month.', d: { sal: 8000, re: -8000 }, why: 'An outstanding expense: no cash moves, a liability goes up, and the expense reduces equity.' },
  { tag: 'F', t: 'A small client goes bankrupt and will never pay <b>₹1,000</b>.', d: { rec: -1000, re: -1000 }, why: 'A bad debt. The receivable is written off and the loss reduces equity.' },
  { tag: 'G', t: 'Founders take <b>₹4,000</b> of accumulated profits as a dividend.', d: { cash: -4000, re: -4000 }, why: 'Cash goes out and equity goes down. Not an expense, but a distribution of profit.' }
];
const ALPHA_ROWS = { A: [['cash', 'Cash'], ['rec', 'Receivables'], ['inv', 'Inventory / supplies'], ['pre', 'Prepaid insurance'], ['equip', 'Servers (equipment)']], L: [['pay', 'Accounts payable'], ['sal', 'Salaries payable']], E: [['cap', 'Capital'], ['re', 'Retained earnings (profit − dividends)']] };
addSection({
  id: 'w5-alpha', week: 5, title: 'Case study: Alpha Consulting’s first month', short: 'Case: Alpha Consulting',
  goals: ['Trace each transaction through the balance sheet', 'See revenue and expenses flow into equity', 'Confirm that A = L + E after every step'],
  html: `
<p class="lead">Step through Alpha Consulting’s transactions. Before each one, <b>predict</b> which accounts will move, then reveal it. Watch the scale: assets always equal liabilities + equity.</p>
${widget('w-alpha', 'Balance-sheet simulator', `
<div class="btns"><button class="btn ghost" id="al-prev">← Back</button><button class="btn" id="al-next">Apply next transaction →</button><button class="btn ghost" id="al-reset">↺ Reset</button></div>
<div id="al-step"></div>
<div class="scale"><div class="pan a"><div class="k">Total assets</div><div class="v" id="al-ta"></div></div><div class="eq" id="al-eq">=</div><div class="pan le"><div class="k">Liabilities + Equity</div><div class="v" id="al-tle"></div></div></div>
<div class="split"><div id="al-a"></div><div id="al-le"></div></div>`)}
${callout('exam', 'Patterns to memorise', `<ul><li><b>Revenue</b> → equity ↑ (with cash ↑ and/or receivables ↑)</li><li><b>Expense</b> → equity ↓ (with cash ↓ or liability ↑)</li><li><b>Prepaying</b> → one asset swaps for another, with no equity change today</li><li><b>Bad debt</b> → receivables ↓, equity ↓</li><li><b>Dividend</b> → cash ↓, equity ↓, and it is <i>not</i> an expense</li></ul>`)}
`,
  init(root) {
    const w = root.querySelector('#w-alpha'); let k = 0;
    const totals = n => { const b = {}; ALPHA.slice(0, n).forEach(s => Object.entries(s.d).forEach(([a, v]) => b[a] = (b[a] || 0) + v)); return b; };
    const draw = () => {
      const b = totals(k), last = k ? ALPHA[k - 1].d : {};
      const sum = keys => keys.reduce((a, [id]) => a + (b[id] || 0), 0);
      const TA = sum(ALPHA_ROWS.A), TL = sum(ALPHA_ROWS.L), TE = sum(ALPHA_ROWS.E);
      const rows = list => list.map(([id, name]) => { const c = last[id]; return [name + (c ? ` <span class="chg ${c > 0 ? 'pos' : 'neg'}">${c > 0 ? '+' : ''}${inr(c)}</span>` : ''), inr(b[id] || 0)]; });
      w.querySelector('#al-a').innerHTML = table(['Assets', '₹'], [...rows(ALPHA_ROWS.A), ['<b>Total assets</b>', `<b>${inr(TA)}</b>`]], 'num');
      w.querySelector('#al-le').innerHTML = table(['Liabilities & equity', '₹'], [...rows(ALPHA_ROWS.L), ['<i>Total liabilities</i>', `<i>${inr(TL)}</i>`], ...rows(ALPHA_ROWS.E), ['<i>Total equity</i>', `<i>${inr(TE)}</i>`], ['<b>Total L + E</b>', `<b>${inr(TL + TE)}</b>`]], 'num');
      w.querySelector('#al-ta').textContent = inr(TA); w.querySelector('#al-tle').textContent = inr(TL + TE);
      const nx = ALPHA[k];
      w.querySelector('#al-step').innerHTML = (k ? `<div class="sim-step flash"><b class="tag">${ALPHA[k - 1].tag}</b>${ALPHA[k - 1].t}<br><span style="color:var(--teal)">→ ${ALPHA[k - 1].why}</span></div>` : '<div class="sim-step">Empty books. Press <b>Apply next transaction</b> to start.</div>') +
        (nx ? `<div class="sim-step" style="background:#fff;border:1.5px dashed var(--line)"><b class="tag" style="background:var(--teal)">Next · ${nx.tag}</b>${nx.t}<br><small style="color:var(--muted)">Predict: which accounts move, and by how much?</small></div>` : '<div class="sim-step" style="background:var(--green-s)">✅ Month complete. Final position: Assets <b>₹72,000</b> = Liabilities <b>₹17,000</b> + Equity <b>₹55,000</b>.</div>');
      w.querySelector('#al-prev').disabled = k === 0; w.querySelector('#al-next').disabled = k === ALPHA.length;
    };
    w.querySelector('#al-next').onclick = () => { if (k < ALPHA.length) { k++; draw(); } };
    w.querySelector('#al-prev').onclick = () => { if (k > 0) { k--; draw(); } };
    w.querySelector('#al-reset').onclick = () => { k = 0; draw(); };
    draw();
  }
});

/* ---------- 5.9 Analyst lens ---------- */
addSection({
  id: 'w5-analyst', week: 5, title: 'Why data analysts need accounting', short: 'The analyst’s lens',
  goals: ['Read business health from assets, liabilities and equity', 'Spot credit-driven (unreal) growth', 'Turn an observation into a decision proposal'],
  html: `
<p class="lead">Most “business data” is money in disguise. Knowing assets shows you <b>where money is invested</b>. Knowing liabilities shows you <b>how it was raised</b>. Knowing equity shows you <b>how much value is created for shareholders</b>.</p>
${callout('analyst', 'Debt isn’t automatically bad', 'Rising debt alone tells you little. Ask <b>how the debt is deployed</b> and whether it drives <b>profitable growth</b>.')}

<h2>1 · Understanding business health: ABC Ltd</h2>
${widget('w-abc', 'How fragile is ABC Ltd? (₹ crore)', `
<div class="ctls">${slider('abc-a', 'Total assets', 50, 200, 5, 100, 'cr')}${slider('abc-l', 'Total liabilities', 0, 190, 5, 85, 'cr')}${slider('abc-x', 'Shock: a loss of', 0, 40, 1, 10, 'cr')}</div>
<div id="abc-out"></div>`)}
<p>With assets of ₹100 cr, liabilities of ₹85 cr and equity of only ₹15 cr, the company is <b>highly leveraged</b>. A loss of ₹10–15 cr could <b>wipe out the owners’ entire equity</b>, so its financial health looks <b>fragile and risky</b>. This is a first signal to investigate, not a final verdict.</p>

<h2>2 · Interpreting data correctly: real growth or credit-driven?</h2>
${table(['Data point', 'Trend', 'Naïve reading', 'Accounting-aware reading'], [
  ['Sales', '↑ 25%', '“Great year!”', 'Sales are up, but is the cash coming in?'],
  ['Cash balance', '↓ declining', '—', 'Customers aren’t paying.'],
  ['Receivables', '↑ high', '—', 'Sales are mostly on credit.'],
  ['Liabilities', '↑ rising', '—', 'Borrowing to fund the cash gap.'],
  ['<b>Conclusion</b>', '', '', '<b>The growth is credit-driven, not real.</b>']
])}

<h2>3 · Making better decisions: idle cash</h2>
<p>ABC Ltd has <b>₹20 cr of cash sitting idle</b>. Insight: idle assets drag down the <b>return on assets</b>. You might propose:</p>
${cards([
  { cls: 'a', h: '🏗️ Invest', b: 'Fund an expansion project that earns a return.' },
  { cls: 'l', h: '💳 Repay', b: 'Pay off outstanding liabilities and save on interest.' },
  { cls: 'e', h: '🎁 Return', b: 'Pay the cash back to shareholders as dividends.' }
])}
`,
  init(root) {
    const w = root.querySelector('#w-abc');
    live(w, () => {
      const A = V(w, 'abc-a'), L = Math.min(V(w, 'abc-l'), A), E = A - L, x = V(w, 'abc-x'), left = E - x;
      const lev = E > 0 ? L / E : Infinity;
      const v = lev > 4 ? verdict('bad', 'Highly leveraged') : lev > 2 ? verdict('mid', 'Moderately leveraged') : verdict('ok', 'Comfortable');
      w.querySelector('#abc-out').innerHTML = `<div class="out"><div class="stat e"><div class="k">Equity</div><div class="v">₹${num(E, 0)} cr</div></div><div class="stat l"><div class="k">Liabilities per ₹1 of equity</div><div class="v">${isFinite(lev) ? num(lev, 2) : '∞'}</div><div class="s">${v}</div></div><div class="stat ${left > 0 ? 'g' : 'r'}"><div class="k">Equity after the loss</div><div class="v">₹${num(left, 0)} cr</div><div class="s">${left <= 0 ? '<span class="neg">Owners wiped out</span>' : num(left / Math.max(E, 1e-9) * 100, 0) + '% of equity left'}</div></div></div>` +
        stackBar([{ label: 'Liabilities', value: L, color: PALETTE.amber }, { label: 'Equity', value: Math.max(0, E), color: PALETTE.violet }], A);
    });
  }
});

/* ---------- Week 5 quiz ---------- */
addSection({
  id: 'w5-quiz', week: 5, title: 'Week 5 quiz', short: '✅ Week 5 quiz',
  html: `<p class="lead">12 questions on everything in Week 5. Each answer comes with an explanation.</p>` + quiz('w5', [
    { q: 'Which sequence correctly describes the functions of financial accounting?', o: ['Classify → record → report → audit', 'Record → classify → summarise → interpret & communicate', 'Summarise → record → classify → tax', 'Record → report → classify → invest'], a: 1, e: 'Transactions are first recorded (bookkeeping), then grouped under heads, summarised into the three statements, and finally interpreted and communicated to users.' },
    { q: 'Goods are delivered in October; the customer pays in December. When is revenue recognised?', o: ['December', 'October', 'Half in October, half in December', 'When the auditor approves it'], a: 1, e: 'Revenue recognition: revenue is recorded when goods are delivered and accepted, regardless of when cash is received.' },
    { q: 'A machine bought for ₹5 lakh in 2010 now has a market value of ₹8 lakh. Under the cost principle it is recorded at…', o: ['₹8 lakh', '₹6.5 lakh (average)', '₹5 lakh', '₹3 lakh'], a: 2, e: 'The cost (measurement) principle records assets at their original historical cost, ignoring market value.' },
    { q: 'For a car dealer, the cars in its showroom are…', o: ['Fixed assets', 'Intangible assets', 'Products held for sale (inventory)', 'Liabilities'], a: 2, e: 'Something bought in order to sell it is a product, i.e. inventory (stock-in-trade), not a fixed asset. For an Uber driver, the same car is a fixed asset.' },
    { q: 'Which of these is an intangible asset?', o: ['Delivery van', 'Software source code', 'Factory land', 'Raw materials'], a: 1, e: 'Intangible assets cannot be touched but still create future value: patents, source code, customer databases, brands.' },
    { q: 'Which is NOT a characteristic of a liability?', o: ['Arises from a past transaction', 'Involves a future outflow of resources', 'Is a legal/financial obligation', 'Generates future revenue for the business'], a: 3, e: 'Generating future revenue describes an asset. Liabilities come from past transactions, require future outflows and are obligations.' },
    { q: 'Why does a secured loan usually carry a lower interest rate than an unsecured loan?', o: ['Banks like secured loans more', 'Collateral lowers the lender’s risk, so a lower return is required', 'Unsecured loans are always longer', 'The government caps secured loan rates'], a: 1, e: 'Higher risk, higher return: collateral gives the lender a cushion, so it accepts a lower interest rate.' },
    { q: 'Shares with a face value of ₹10 are issued at ₹50. The securities premium per share is…', o: ['₹10', '₹50', '₹40', '₹60'], a: 2, e: 'Premium = issue price − face value = 50 − 10 = ₹40.' },
    { q: 'On liquidation, ₹150 is available for ₹100 preference and ₹100 equity capital. Equity holders receive…', o: ['₹100', '₹75', '₹50', '₹0'], a: 2, e: 'Preference shareholders are repaid first (₹100); equity gets what remains (₹50).' },
    { q: 'A company pays ₹6,000 on day 1 for a 6-month insurance policy. On day 1 this is…', o: ['An expense of ₹6,000', 'A current asset (prepaid expense) of ₹6,000', 'A liability of ₹6,000', 'A reduction in equity'], a: 1, e: 'The benefit comes over the next 6 months, so it is a prepaid expense (current asset). ₹1,000 becomes expense each month.' },
    { q: 'Employees earned ₹8,000 salary this month but will be paid next month. The effect today is…', o: ['Cash ↓, equity ↓', 'Liability ↑, equity ↓', 'Asset ↑, liability ↑', 'No effect until paid'], a: 1, e: 'An outstanding expense: salaries payable (liability) rises and the expense lowers equity, with no cash movement yet.' },
    { q: 'Which statement about dividends is correct?', o: ['Dividends are an operating expense', 'Dividends can be paid even with no profit', 'Dividends are a distribution of profit, paid after profit is determined', 'Dividends increase equity'], a: 2, e: 'Expenses come before profit is worked out; dividends are distributed out of profit afterwards. No profit means no dividend.' }
  ])
});

addBank(5);
