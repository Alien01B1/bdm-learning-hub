/* ================= WEEK 6 — Recording Transactions & Financial Statements ================= */
addWeek(6, 'Recording & Statements', 'Accounts, double entry and the golden rules, trial balance, inventory valuation, depreciation and the three financial statements.');

/* ---------- 6.1 Accounts ---------- */
addSection({
  id: 'w6-accounts', week: 6, title: 'What is an account?', short: 'Five types of accounts',
  goals: ['Define an account', 'Name the five types of accounts with examples', 'Classify any item into its account type'],
  html: `
<p class="lead">An <b>account</b> is a record that tracks and summarises <b>all transactions related to one specific item</b>, such as cash, sales or rent. Accounts are the building blocks of the financial statements.</p>
${callout('tip', 'Picture a warehouse of buckets', 'Think of the business as a big warehouse full of labelled buckets. Every bucket is an account: a <b>cash</b> bucket, a <b>sales</b> bucket, a <b>loan</b> bucket… Every transaction drops into the right buckets.')}

<h2>The five types, illustrated with Rohan’s Juice Stall</h2>
<p>Rohan starts a juice stall with ₹50,000 of his own money.</p>
${cards([
  { cls: 'a', h: '1 · Asset accounts: what it owns', b: '<ul><li>Equipment (juicer, mixer, knives): ₹15,000</li><li>Inventory (oranges, apples, mangoes): ₹10,000</li><li>Receivables (juice sold on credit): ₹3,000</li><li>Shop furniture &amp; fixtures</li><li>Cash: ₹20,000</li></ul>' },
  { cls: 'l', h: '2 · Liability accounts: what it owes', b: '<ul><li>Accounts payable / creditors</li><li>Loans (for equipment or the shop)</li><li>Salaries payable (the helper, paid month-end)</li><li>Taxes payable: GST collected ₹1,000, not yet paid</li></ul>' },
  { cls: 'e', h: '3 · Equity accounts: the owner’s interest', b: '<ul><li>Capital: ₹50,000 of Rohan’s own money</li><li>Retained earnings: profit of ₹8,000</li><li>Drawings: Rohan takes ₹3,000 for personal use. This <b>reduces</b> capital; it is <i>not</i> an expense.</li></ul>' },
  { cls: 'r', h: '4 · Revenue accounts: money earned', b: '<ul><li>Sales revenue (core business): ₹12,000 of juice</li><li>Service income: catering juice at events</li><li>Other income: interest on an FD with spare cash</li></ul>' },
  { cls: 'x', h: '5 · Expense accounts: money spent to earn', b: '<ul><li>Rent expense</li><li>Salary expense: ₹4,000 to the helper</li><li>Advertising / promotion</li><li>Utilities: power, water</li></ul>' }
])}
${formula('Profit or loss', 'Revenue − Expenses = Profit (if positive) or Loss (if negative)')}

<h3>Sort it: which type of account?</h3>
${sortGame('w6-acc', ['Asset', 'Liability', 'Equity', 'Revenue', 'Expense'], [
  { t: 'Juicer machine', a: 0, why: 'Equipment the stall owns: an asset.' },
  { t: 'GST collected, not yet paid to government', a: 1, why: 'Owed to the government: taxes payable (a liability).' },
  { t: 'Rohan’s initial ₹50,000', a: 2, why: 'The owner’s capital: equity.' },
  { t: 'Interest earned on a fixed deposit', a: 3, why: 'Other income: a revenue account.' },
  { t: 'Monthly shop rent', a: 4, why: 'A cost of running the business: an expense.' },
  { t: 'Rohan takes ₹3,000 home for personal use', a: 2, why: 'Drawings reduce owner’s equity. They are not a business expense.' },
  { t: 'Juice sold to a café on credit (amount due)', a: 0, why: 'A receivable: an asset.' },
  { t: 'Unpaid salary of the helper', a: 1, why: 'Salaries payable: a liability.' },
  { t: 'Income from catering at a wedding', a: 3, why: 'Service income: a revenue account.' },
  { t: 'Electricity bill', a: 4, why: 'Utilities: an expense.' },
  { t: 'Profits kept in the business', a: 2, why: 'Retained earnings belong to the owner: equity.' }
])}
`
});

/* ---------- 6.2 Double entry & golden rules ---------- */
const JACC = ['Cash A/c', 'Capital A/c', 'SBI Loan A/c', 'Equipment A/c', 'Purchases (raw materials) A/c', 'Supplier A A/c', 'Sales A/c', 'Hotel X (debtor) A/c', 'Rent A/c', 'Drawings A/c', 'Interest income A/c', 'Salary A/c', 'Salaries payable A/c'];
const JTX = [
  { t: 'Rohan invests ₹50,000 cash as capital.', amt: 50000, dr: 0, cr: 1, why: 'Cash <b>comes in</b>, so debit Cash (Rule 1). Rohan is the <b>giver</b>, so credit Capital (Rule 2).' },
  { t: 'The stall takes a ₹10,000 loan from SBI.', amt: 10000, dr: 0, cr: 2, why: 'Cash comes in, so debit Cash. SBI is the giver, so credit SBI Loan.' },
  { t: 'Buys equipment worth ₹15,000 in cash.', amt: 15000, dr: 3, cr: 0, why: 'Equipment <b>comes in</b>, so debit it. Cash <b>goes out</b>, so credit Cash. (The lecture first says ₹10,000, then corrects it to ₹15,000.)' },
  { t: 'Buys fruit (raw materials) worth ₹10,000 on credit from Supplier A.', amt: 10000, dr: 4, cr: 5, why: 'Raw materials come in, so debit Purchases. No cash leaves; Supplier A is the <b>giver</b> we must pay later, so credit Supplier A.' },
  { t: 'Sells juice for ₹2,000 cash.', amt: 2000, dr: 0, cr: 6, why: 'Cash comes in, so debit Cash. Sales is <b>income</b>, so credit Sales (Rule 3).' },
  { t: 'Sells juice worth ₹3,000 on credit to Hotel X.', amt: 3000, dr: 7, cr: 6, why: 'Hotel X is the <b>receiver</b> who will pay later, so debit Hotel X. Sales is income, so credit Sales.' },
  { t: 'Pays rent of ₹1,500 in cash.', amt: 1500, dr: 8, cr: 0, why: 'Rent is an <b>expense</b>, so debit it (Rule 3). Cash goes out, so credit Cash.' },
  { t: 'Pays Supplier A ₹6,000 in cash.', amt: 6000, dr: 5, cr: 0, why: 'Supplier A <b>receives</b> money, so debit Supplier A (reducing what we owe). Cash goes out, so credit Cash.' },
  { t: 'Receives ₹3,000 from Hotel X.', amt: 3000, dr: 0, cr: 7, why: 'Cash comes in, so debit Cash. Hotel X <b>gives</b>, so credit Hotel X (the debtor is cleared).' },
  { t: 'Rohan withdraws ₹3,000 cash for personal use.', amt: 3000, dr: 9, cr: 0, why: 'Drawings reduce capital, so debit Drawings. Cash goes out, so credit Cash. It is not an expense.' },
  { t: 'Receives ₹500 interest on a fixed deposit.', amt: 500, dr: 0, cr: 10, why: 'Cash comes in, so debit Cash. Interest is <b>income</b>, so credit Interest income.' },
  { t: 'Helper’s salary of ₹4,000 is due but not yet paid.', amt: 4000, dr: 11, cr: 12, why: 'Salary is an <b>expense</b>, so debit Salary. It is owed to the helper, so credit Salaries payable (a liability).' }
];
addSection({
  id: 'w6-double', week: 6, title: 'Double entry & the golden rules', short: 'Double entry & golden rules',
  goals: ['Explain the dual aspect of every transaction', 'Apply the three golden rules of debit and credit', 'Write journal entries in the standard format'],
  html: `
<p class="lead">The <b>double-entry system</b> was set out by the Italian mathematician <b>Fra Luca Pacioli</b>, often called the <i>father of accounting</i>. Its idea is that every transaction has <b>two sides</b>: at least one account is <b>debited</b> and another is <b>credited</b> by the same amount.</p>

<h2>The three golden rules</h2>
${cards([
  { cls: 'a', h: 'Rule 1', b: '<b>Debit what comes in, credit what goes out.</b><br><small>Things like cash, equipment and goods. (Traditional name: <i>real accounts</i>.)</small>' },
  { cls: 'l', h: 'Rule 2', b: '<b>Debit the receiver, credit the giver.</b><br><small>People and entities: customers, suppliers, banks, the owner. (<i>Personal accounts</i>.)</small>' },
  { cls: 'r', h: 'Rule 3', b: '<b>Debit all expenses &amp; losses, credit all incomes &amp; gains.</b><br><small>Rent, salary, sales, interest. (<i>Nominal accounts</i>.)</small>' }
])}

<h2>Journal entry format</h2>
<div class="journal">Cash A/c ............................ Dr <span class="amt">50,000</span><br><span class="cr">To Capital A/c</span><span class="amt">50,000</span><br><i style="color:var(--muted)">(Being capital introduced by Rohan)</i></div>
<p>The account debited comes first, with <b>Dr</b>. The account credited is indented and starts with <b>To</b>. Both amounts are equal.</p>

${widget('w-jt', 'Journal entry trainer: Rohan’s Juice Stall', `
<div id="jt-q"></div>
<div class="ctls">${selectIn('jt-dr', 'Debit (Dr)', [['', '— choose —'], ...JACC.map((a, i) => [i, a])], '')}${selectIn('jt-cr', 'Credit (Cr)', [['', '— choose —'], ...JACC.map((a, i) => [i, a])], '')}</div>
<div class="btns"><button class="btn" id="jt-check">Check entry</button><button class="btn ghost" id="jt-show">Show answer</button><button class="btn ghost" id="jt-next">Next transaction →</button></div>
<div id="jt-fb"></div>
<div class="msg" id="jt-score"></div>`)}
${callout('exam', 'Exam habit', 'For every transaction ask three questions. <b>What came in or went out?</b> (Rule 1) <b>Who received or gave?</b> (Rule 2) <b>Is there an expense or income?</b> (Rule 3) Use whichever two apply.')}
`,
  init(root) {
    const w = root.querySelector('#w-jt'); let i = 0, right = 0, tried = 0, answered = false;
    const show = () => {
      const t = JTX[i]; answered = false;
      w.querySelector('#jt-q').innerHTML = `<div class="sim-step"><b class="tag">${i + 1} / ${JTX.length}</b>${t.t} <b>(${inr(t.amt)})</b></div>`;
      w.querySelector('#jt-dr').value = ''; w.querySelector('#jt-cr').value = ''; w.querySelector('#jt-fb').innerHTML = '';
      w.querySelector('#jt-score').innerHTML = `Score: <b>${right}</b> correct out of ${tried} attempted`;
    };
    const entry = t => `<div class="journal">${JACC[t.dr]} ............ Dr <span class="amt">${num(t.amt, 0)}</span><br><span class="cr">To ${JACC[t.cr]}</span><span class="amt">${num(t.amt, 0)}</span></div>`;
    w.querySelector('#jt-check').onclick = () => {
      const t = JTX[i], d = w.querySelector('#jt-dr').value, c = w.querySelector('#jt-cr').value;
      if (d === '' || c === '') { w.querySelector('#jt-fb').innerHTML = '<div class="msg">Pick both a debit and a credit account.</div>'; return; }
      const ok = +d === t.dr && +c === t.cr;
      if (!answered) { tried++; if (ok) right++; answered = true; }
      w.querySelector('#jt-fb').innerHTML = `<div class="msg" style="background:${ok ? 'var(--green-s)' : 'var(--red-s)'}"><b>${ok ? '✓ Correct!' : '✗ Not quite.'}</b> ${ok ? t.why : 'Hint: ' + t.why.split('.')[0] + '.'}</div>` + (ok ? entry(t) : '');
      w.querySelector('#jt-score').innerHTML = `Score: <b>${right}</b> correct out of ${tried} attempted`;
    };
    w.querySelector('#jt-show').onclick = () => { const t = JTX[i]; if (!answered) { tried++; answered = true; } w.querySelector('#jt-fb').innerHTML = `<div class="msg">${t.why}</div>` + entry(t); w.querySelector('#jt-score').innerHTML = `Score: <b>${right}</b> correct out of ${tried} attempted`; };
    w.querySelector('#jt-next').onclick = () => { i = (i + 1) % JTX.length; show(); };
    show();
  }
});

/* ---------- 6.3 Trial balance ---------- */
addSection({
  id: 'w6-trial', week: 6, title: 'Ledger, trial balance & the equation', short: 'Trial balance',
  goals: ['Explain why total debits must equal total credits', 'Build a trial balance from ledger balances', 'Explain why equity sits on the liabilities side'],
  html: `
<p class="lead">Because every transaction has equal debits and credits, <b>total debits must always equal total credits</b>. The <b>trial balance</b>, a list of every ledger balance, checks this.</p>
${cards([
  { h: 'What it proves', b: 'The books are <b>arithmetically accurate</b>, and every transaction has two equal sides.' },
  { h: 'If it doesn’t tally', b: 'The difference is parked in a <b>suspense account</b> until the error is found. Computerised systems make this rare today.' }
])}
<h2>Ledgers: T-accounts</h2>
<p>Each account’s entries are collected in its <b>ledger</b>, drawn as a “T” with debits on the left and credits on the right. Here are some of the ledgers produced by the 12 journal entries in the trainer:</p>
<div class="tacc" id="tb-t"></div>
<h2>The trial balance</h2>
<div id="tb-table"></div>

<h2>Why does equity sit with liabilities?</h2>
<p>The <b>owner and the business are separate entities</b> (the business entity concept). Rohan sees ₹50,000 as “his” business, but from the stall’s point of view it <b>owes</b> that ₹50,000 back to Rohan. So capital, a claim on the assets after all outside liabilities are paid, sits on the liabilities side.</p>
${formula('Accounting equation (recap)', 'Assets = Liabilities + Equity')}
${table(['Balance-sheet group', 'Includes', 'Rohan’s Juice Stall examples'], [
  ['<span class="hl-a">Current assets</span>', 'Cash &amp; cash equivalents (marketable securities), receivables, inventory (RM / WIP / FG), prepaid expenses', 'Cash, fruit stock, café receivable, 6 months’ rent paid ahead'],
  ['<span class="hl-a">Fixed assets</span>', 'Tangible: plant, property, furniture, land. Intangible: brand, goodwill, patents, trademarks', 'Juicer, blender, tables &amp; chairs, the stall’s brand'],
  ['<span class="hl-l">Current liabilities</span>', 'Payables, outstanding expenses, short-term loans (repay within a year)', 'Fruit supplier, unpaid helper salary, electricity due'],
  ['<span class="hl-l">Long-term liabilities</span>', 'Loans repayable beyond a year (2–3+ years), used to fund long-term assets', 'Like a home loan or mortgage'],
  ['<span class="hl-e">Equity</span>', 'Owner’s capital + retained earnings', '₹50,000 capital + ₹8,000 retained profit']
])}
${callout('tip', 'Brand value', 'A brand built over years can be worth far more than all of a company’s tangible fixed assets.')}
`,
  init(root) {
    const bal = {};
    JTX.forEach(t => { bal[t.dr] = (bal[t.dr] || 0) + t.amt; bal[t.cr] = (bal[t.cr] || 0) - t.amt; });
    const show = [0, 6, 5, 7];
    root.querySelector('#tb-t').innerHTML = show.map(a => {
      const drs = JTX.filter(t => t.dr === a).map(t => `<div class="row"><span>${JACC[t.cr].replace(' A/c', '')}</span><span>${num(t.amt, 0)}</span></div>`).join('');
      const crs = JTX.filter(t => t.cr === a).map(t => `<div class="row"><span>${JACC[t.dr].replace(' A/c', '')}</span><span>${num(t.amt, 0)}</span></div>`).join('');
      const b = bal[a] || 0;
      return `<div class="t"><div class="t-h">${JACC[a]}</div><div class="t-b"><div><small style="color:var(--muted)">Dr</small>${drs}</div><div><small style="color:var(--muted)">Cr</small>${crs}</div></div><div style="text-align:center;font-size:13px;padding:4px;background:var(--soft)">Balance: <b>${num(Math.abs(b), 0)} ${b >= 0 ? 'Dr' : 'Cr'}</b></div></div>`;
    }).join('');
    let td = 0, tc = 0;
    const rows = JACC.map((n, i) => { const b = bal[i] || 0; if (!b) return null; if (b > 0) td += b; else tc -= b; return [n, b > 0 ? num(b, 0) : '', b < 0 ? num(-b, 0) : '']; }).filter(Boolean);
    rows.push(['<b>Total</b>', `<b>${num(td, 0)}</b>`, `<b>${num(tc, 0)}</b>`]);
    root.querySelector('#tb-table').innerHTML = table(['Account', 'Debit ₹', 'Credit ₹'], rows, 'num') + `<div class="msg">${td === tc ? '✅ <b>Debits = credits</b>, so the trial balance tallies.' : 'Mismatch!'} (Hotel X has a zero balance because it paid in full, so it doesn’t appear.)</div>`;
  }
});

/* ---------- 6.4 Inventory & COGS ---------- */
addSection({
  id: 'w6-inventory', week: 6, title: 'Inventory, COGS & valuation methods', short: 'Inventory: FIFO / LIFO / WAvg',
  goals: ['Name the three stages of inventory', 'Compute the cost of goods sold', 'Value closing stock with FIFO, LIFO and weighted average', 'Choose a method that fits the business'],
  html: `
<p class="lead"><b>Inventory</b> is the stock of goods and materials a business holds in order to sell, or to turn into products it will sell.</p>
${steps([
  { t: 'Raw materials', d: 'Car maker: steel, rubber' },
  { t: 'Work in progress', d: 'A partly built car, still a skeleton' },
  { t: 'Finished goods', d: 'The finished car shipped to the dealer’s showroom' },
  { t: 'Sale', d: 'The customer buys it' }
])}
<p><b>Why value it carefully?</b> Inventory value feeds directly into profit. If companies changed methods from year to year, their statements would be inconsistent and misleading.</p>

<h2>Cost of goods sold (COGS)</h2>
${formula('Cost of goods sold', 'COGS = Opening inventory + Purchases (incl. freight in) − Closing inventory', 'Opening inventory + purchases = <b>goods available for sale</b>. Take away what is left (closing inventory) and what remains is what you sold.')}
${widget('w-cogs', 'COGS in units: the bottle shop', `
<div class="ctls">${slider('cg-o', 'Opening bottles', 0, 100, 1, 10, 'units')}${slider('cg-p', 'Bottles purchased', 0, 300, 5, 100, 'units')}${slider('cg-c', 'Bottles left at the end', 0, 300, 1, 20, 'units')}</div>
<div id="cg-out"></div>`)}
${callout('exam', 'The key point', 'You can’t know COGS without valuing <b>closing inventory</b>. That is why valuation methods matter.')}

<h2>Three valuation methods</h2>
${cards([
  { cls: 'a', h: 'FIFO: first in, first out', b: 'The oldest stock is assumed sold first, so closing stock = the <b>latest</b> purchases. Fits <b>perishables</b> such as fruit and vegetables.' },
  { cls: 'l', h: 'LIFO: last in, first out', b: 'The newest stock is assumed sold first, so closing stock = the <b>oldest</b> layers. The course’s example is <b>fashion</b>, where the latest trends sell first.' },
  { cls: 'e', h: 'Weighted average', b: 'Every unit carries the <b>average cost</b> = total cost ÷ total units available.' }
])}
${widget('w-inv', 'Inventory valuation simulator', `
<div class="ctls">${slider('iv-q0', 'Opening units', 0, 300, 10, 100, 'units')}${slider('iv-p0', 'Opening cost / unit', 1, 30, 0.5, 5)}${slider('iv-q1', 'Units purchased', 0, 400, 10, 200, 'units')}${slider('iv-p1', 'Purchase cost / unit', 1, 30, 0.5, 7)}${slider('iv-s', 'Units sold', 0, 700, 10, 150, 'units')}${slider('iv-sp', 'Selling price / unit', 1, 60, 1, 15)}</div>
<div id="iv-table"></div><div id="iv-chart"></div><div class="msg" id="iv-msg"></div>`)}
${table(['Class example (100 @ ₹5 opening, 200 @ ₹7 bought, 150 sold)', 'FIFO', 'LIFO', 'Weighted avg'], [
  ['COGS', '100×5 + 50×7 = <b>₹850</b>', '150×7 = <b>₹1,050</b>', '150 × 6.33 = <b>₹950</b>'],
  ['Closing inventory (150 units)', '150×7 = <b>₹1,050</b>', '100×5 + 50×7 = <b>₹850</b>', '150 × 6.33 = <b>₹950</b>']
], 'num')}
${callout('warn', 'LIFO in the real world', 'The course teaches LIFO as a valid choice (e.g. fashion retail), and that’s what you should know for the exam. In practice, <b>Indian accounting standards (Ind AS 2 / AS 2) and IFRS do not permit LIFO</b> for financial reporting. Whichever method is used, it must follow the accounting standards and be applied <b>consistently</b>, and changes need justification.')}
${callout('analyst', 'Analyst’s lens', 'When prices are rising, FIFO shows <b>lower COGS → higher profit → higher closing stock</b> than LIFO. Always check which method a company uses before comparing margins.')}
`,
  init(root) {
    const c = root.querySelector('#w-cogs');
    live(c, () => {
      const o = V(c, 'cg-o'), p = V(c, 'cg-p'), avail = o + p, cl = Math.min(V(c, 'cg-c'), avail), sold = avail - cl;
      c.querySelector('#cg-out').innerHTML = `<div class="out"><div class="stat"><div class="k">Available for sale</div><div class="v">${avail}</div><div class="s">${o} + ${p}</div></div><div class="stat a"><div class="k">Closing stock</div><div class="v">${cl}</div></div><div class="stat g"><div class="k">Units sold</div><div class="v">${sold}</div><div class="s">${avail} − ${cl}</div></div></div>` +
        stackBar([{ label: 'Sold (COGS)', value: sold, color: PALETTE.green }, { label: 'Closing stock', value: cl, color: PALETTE.blue }], Math.max(avail, 1));
    });
    const w = root.querySelector('#w-inv');
    live(w, () => {
      const q0 = V(w, 'iv-q0'), p0 = V(w, 'iv-p0'), q1 = V(w, 'iv-q1'), p1 = V(w, 'iv-p1'), sp = V(w, 'iv-sp');
      const avail = q0 + q1, s = Math.min(V(w, 'iv-s'), avail), totalCost = q0 * p0 + q1 * p1;
      const fifo = Math.min(s, q0) * p0 + Math.max(0, s - q0) * p1;
      const lifo = Math.min(s, q1) * p1 + Math.max(0, s - q1) * p0;
      const avg = avail ? totalCost / avail : 0, wav = s * avg;
      const rev = s * sp;
      const m = [['FIFO', fifo], ['LIFO', lifo], ['Weighted avg', wav]];
      w.querySelector('#iv-table').innerHTML = table(['', 'FIFO', 'LIFO', 'Weighted avg'], [
        ['Units sold / closing', ...m.map(() => `${s} / ${avail - s}`)],
        ['COGS', ...m.map(x => inr(x[1], 2))],
        ['Closing inventory', ...m.map(x => inr(totalCost - x[1], 2))],
        [`Gross profit (sales ${inr(rev)})`, ...m.map(x => `<b>${inr(rev - x[1], 2)}</b>`)]
      ], 'num') + (s < V(w, 'iv-s') ? '<div class="msg">Units sold is capped at the units available.</div>' : '');
      barChart(w.querySelector('#iv-chart'), { cats: ['FIFO', 'LIFO', 'Weighted avg'], series: [{ name: 'COGS', color: PALETTE.red, vals: m.map(x => x[1]) }, { name: 'Closing inventory', color: PALETTE.blue, vals: m.map(x => totalCost - x[1]) }], yFmt: v => '₹' + shortNum(v) });
      w.querySelector('#iv-msg').innerHTML = `Average cost = ${inr(totalCost)} ÷ ${avail} units = <b>${inr(avg, 2)}</b> per unit. ` + (p1 > p0 ? 'Prices are <b>rising</b>, so FIFO gives the highest profit and LIFO the lowest.' : p1 < p0 ? 'Prices are <b>falling</b>, so LIFO now gives the higher profit.' : 'Prices are flat, so all three methods agree.') + ' Notice that COGS + closing inventory is always the same total.';
    });
  }
});

/* ---------- 6.5 Depreciation ---------- */
addSection({
  id: 'w6-depreciation', week: 6, title: 'Depreciation: SLM vs WDV', short: 'Depreciation',
  goals: ['Define depreciation and explain why it is charged', 'Compute straight-line depreciation', 'Compute written-down-value depreciation', 'Explain why depreciation is a non-cash expense'],
  html: `
<p class="lead"><b>Depreciation</b> is the reduction in a fixed asset’s value from <b>wear and tear, usage or obsolescence</b>. Instead of charging the whole cost in year one, we spread it as an expense over the asset’s <b>useful life</b>, because the asset earns revenue across all those years.</p>
${cards([
  { cls: 'x', h: 'In the P&L', b: 'Charged each year as an <b>indirect expense</b>.' },
  { cls: 'a', h: 'In the balance sheet', b: 'The asset is shown <b>net of accumulated depreciation</b>.' },
  { cls: 'g', h: 'Cash?', b: '<b>No cash leaves</b>, so it is a non-cash, notional expense. Indirectly, it helps the firm set aside funds to replace the asset at the end of its life.' }
])}

<h2>1 · Straight-line method (SLM)</h2>
${formula('Straight-line depreciation (per year)', 'Depreciation = ' + frac('Cost − Residual (salvage) value', 'Useful life (years)'), 'The <b>same amount</b> every year. Class example: (₹11,000 − ₹1,000) ÷ 5 = <b>₹2,000 a year</b>, so book value goes 11,000 → 9,000 → 7,000 → 5,000 → 3,000 → <b>1,000</b> (the salvage value).')}
<h2>2 · Written-down value (WDV) / reducing balance</h2>
${formula('WDV depreciation (each year)', 'Depreciation = Rate % × Opening book value of that year', 'The <b>same percentage</b> each year, applied to a shrinking balance. Class example: ₹10,000 at 20%, so depreciation is 2,000 → 1,600 → 1,280 and book value 8,000 → 6,400 → <b>5,120</b>.')}

${widget('w-dep', 'Depreciation lab', `
<div class="ctls">${slider('dp-c', 'Cost of asset', 1000, 100000, 1000, 11000)}${slider('dp-s', 'Salvage value', 0, 50000, 500, 1000)}${slider('dp-n', 'Useful life', 1, 15, 1, 5, 'years')}${slider('dp-r', 'WDV rate', 5, 60, 1, 20, '%')}</div>
<div id="dp-chart"></div><div id="dp-table"></div><div class="msg" id="dp-msg"></div>`)}
${table(['', 'Straight line (SLM)', 'Written-down value (WDV)'], [
  ['Charge each year', 'Same <b>amount</b>', 'Same <b>%</b> on the reducing balance'],
  ['Pattern', 'Flat', 'High early, lower later'],
  ['Based on', 'Original cost − salvage', 'Opening book value each year'],
  ['Book value reaches zero?', 'Reaches the salvage value at end of life', 'Never exactly zero']
])}
`,
  init(root) {
    const w = root.querySelector('#w-dep');
    live(w, () => {
      const C = V(w, 'dp-c'), S = Math.min(V(w, 'dp-s'), C), n = Math.max(1, V(w, 'dp-n')), r = V(w, 'dp-r') / 100;
      const sl = (C - S) / n, xs = [], bvS = [], bvW = [], rows = [];
      let bw = C;
      for (let y = 0; y <= n; y++) {
        xs.push(y); bvS.push(C - sl * y); bvW.push(bw);
        if (y < n) { const d = bw * r; rows.push([`Year ${y + 1}`, inr(sl), inr(C - sl * (y + 1)), inr(d), inr(bw - d)]); bw -= d; }
      }
      lineChart(w.querySelector('#dp-chart'), { xs, xLabel: 'Year', yLabel: 'Book value (₹)', yFmt: v => '₹' + shortNum(v), series: [{ name: 'SLM book value', color: PALETTE.teal, ys: bvS, dots: true }, { name: `WDV book value @ ${num(r * 100, 0)}%`, color: PALETTE.amber, ys: bvW, dots: true }, { name: 'Salvage value', color: PALETTE.slate, ys: xs.map(() => S), dash: true }] });
      w.querySelector('#dp-table').innerHTML = table(['', 'SLM depreciation', 'SLM closing value', 'WDV depreciation', 'WDV closing value'], rows, 'num');
      const exact = C > 0 && S > 0 ? (1 - Math.pow(S / C, 1 / n)) * 100 : NaN;
      w.querySelector('#dp-msg').innerHTML = `SLM: <b>${inr(sl)}</b> every year. WDV: largest charge in year 1 (<b>${inr(C * r)}</b>), then it shrinks.` + (isFinite(exact) ? ` <i>Bonus:</i> a WDV rate of about <b>${num(exact, 1)}%</b> would bring this asset to exactly its salvage value in ${n} years.` : '');
    });
  }
});

/* ---------- 6.6 The three statements ---------- */
addSection({
  id: 'w6-statements', week: 6, title: 'The three financial statements', short: 'P&L, balance sheet, cash flow',
  goals: ['Trace how transactions become financial statements', 'Lay out the trading account and the P&L', 'Read a balance sheet as sources vs uses of funds', 'Classify cash flows as operating, investing or financing'],
  html: `
<p class="lead"><b>Financial statements</b> are formal records that summarise a business’s financial activities and position. Internal users (employees, management, the board) and external users (shareholders, investors, lenders, government) rely on them.</p>
${steps([
  { t: 'Journal', d: 'Each transaction recorded with Dr / Cr' },
  { t: 'Ledger', d: 'Entries grouped into accounts' },
  { t: 'Trial balance', d: 'Ledger balances listed; Dr = Cr' },
  { t: 'Financial statements', d: 'P&L · balance sheet · cash flow' }
])}
${table(['', 'Income statement (P&L)', 'Balance sheet', 'Cash flow statement'], [
  ['Shows', '<b>Performance</b>', '<b>Position</b>', '<b>Liquidity</b>'],
  ['Covers', 'A <b>period</b> (12 months; quarterly or half-yearly for listed companies)', 'A <b>date</b>, e.g. “as on 31 March 2026”', 'A <b>period</b>'],
  ['Key question', 'Did the company make a profit, and how much?', 'What does it own, who funds it, and how much?', 'Where did cash come from and where did it go?'],
  ['Core logic', 'Revenue − Expenses = Profit', 'Assets = Liabilities + Equity', 'Operating + Investing + Financing = Net change in cash']
])}
${callout('note', 'Cash flow statement', 'It is the newest of the three. As taught in the course, it became <b>mandatory in India in 1997</b> (it had only been recommended before). Your professor calls it <i>the most important statement</i> for investors: “cash is king.”')}

<h2>Income statement = trading account + P&L account</h2>
<div class="split">
${table(['Trading A/c: Dr (direct expenses)', 'Cr (direct income)'], [['Opening stock', 'Sales'], ['Purchases', 'Closing stock'], ['Direct expenses: factory wages, factory rent, freight in', ''], ['<b>→ Gross profit</b> (balancing figure)', '']])}
${table(['P&L A/c: Dr (indirect expenses)', 'Cr (indirect income)'], [['Office salaries, selling expenses', 'Gross profit b/d'], ['Stationery, telephone, insurance', 'Rent received, royalty'], ['Depreciation, interest', 'Interest / investment income'], ['<b>→ Net profit</b> → reserves &amp; surplus', '']])}
</div>
${widget('w-pl', 'Build an income statement', `
<div class="ctls">${numIn('pl-os', 'Opening stock', 20000, 1000)}${numIn('pl-pu', 'Purchases', 120000, 1000)}${numIn('pl-de', 'Direct expenses', 15000, 1000)}${numIn('pl-sa', 'Sales', 200000, 1000)}${numIn('pl-cs', 'Closing stock', 30000, 1000)}${numIn('pl-ii', 'Indirect income', 5000, 1000)}${numIn('pl-ie', 'Indirect expenses', 40000, 1000)}${numIn('pl-tx', 'Tax rate %', 25, 1)}</div>
<div id="pl-out"></div>`)}

<h2>Balance sheet: sources vs uses of funds</h2>
<div class="split">
${cards([{ cls: 'l', h: 'Sources of funds (liabilities side)', b: '<ul><li>Equity capital</li><li>Reserves &amp; surplus</li><li>Long-term liabilities (beyond a year: mortgages, plant loans)</li><li>Current liabilities (within 12 months: short-term loans, creditors, outstanding expenses)</li></ul>' }])}
${cards([{ cls: 'a', h: 'Application of funds (assets side)', b: '<ul><li>Fixed assets: plant &amp; machinery, land, furniture, patents</li><li>Current assets: stock, debtors (60–90 days), bills receivable, marketable securities, cash at bank</li></ul>Current assets show the company’s <b>liquidity</b>.' }])}
</div>

<h2>Cash flow statement: three activities</h2>
${cards([
  { cls: 'g', h: 'Operating', b: 'Core business: cash from customers, payments to suppliers, salaries, rent, utilities.' },
  { cls: 'a', h: 'Investing', b: 'Buying and selling long-term assets: plant, land, investments in other firms (M&amp;A).' },
  { cls: 'l', h: 'Financing', b: 'Raising and repaying funds: issuing shares, borrowing, repaying loans, paying dividends (and interest, as taught).' }
])}
${sortGame('w6-cf', ['Operating', 'Investing', 'Financing'], [
  { t: 'Cash received from customers for cars sold', a: 0, why: 'Core business activity.' },
  { t: 'Paid suppliers for raw materials', a: 0, why: 'Part of running operations.' },
  { t: 'Bought new plant & machinery to expand', a: 1, why: 'Buying a long-term asset is investing.' },
  { t: 'Sold an obsolete machine', a: 1, why: 'Selling a long-term asset is investing.' },
  { t: 'Issued new shares to raise capital', a: 2, why: 'Raising money from owners is financing.' },
  { t: 'Took a bank loan to buy land', a: 2, why: 'Borrowing is financing; the land purchase itself would be investing.' },
  { t: 'Paid dividends to shareholders', a: 2, why: 'Paying the owners is financing.' },
  { t: 'Paid salaries and wages', a: 0, why: 'An operating cash expense.' },
  { t: 'Acquired a stake in another company', a: 1, why: 'Investing in other organisations is investing.' },
  { t: 'Repaid a long-term loan', a: 2, why: 'Repaying lenders is financing.' }
])}
`,
  init(root) {
    const w = root.querySelector('#w-pl');
    live(w, () => {
      const os = V(w, 'pl-os'), pu = V(w, 'pl-pu'), de = V(w, 'pl-de'), sa = V(w, 'pl-sa'), cs = V(w, 'pl-cs'), ii = V(w, 'pl-ii'), ie = V(w, 'pl-ie'), tx = V(w, 'pl-tx');
      const cogs = os + pu + de - cs, gp = sa - cogs, np = gp + ii - ie, tax = np > 0 ? np * tx / 100 : 0, pat = np - tax;
      w.querySelector('#pl-out').innerHTML = table(['Line', '₹'], [
        ['Sales', inr(sa)], ['− (Opening stock + Purchases + Direct exp − Closing stock)', inr(-cogs)],
        ['<b>Gross profit</b>', `<b class="${gp >= 0 ? 'pos' : 'neg'}">${inr(gp)}</b>`], ['+ Indirect income', inr(ii)], ['− Indirect expenses', inr(-ie)],
        ['<b>Net profit before tax</b>', `<b class="${np >= 0 ? 'pos' : 'neg'}">${inr(np)}</b>`], ['− Tax', inr(-tax)], ['<b>Net profit after tax (PAT)</b> → to reserves & surplus', `<b class="${pat >= 0 ? 'pos' : 'neg'}">${inr(pat)}</b>`]
      ], 'num') + `<div class="out"><div class="stat g"><div class="k">Gross margin</div><div class="v">${sa ? pct(gp / sa * 100) : '—'}</div></div><div class="stat g"><div class="k">Net margin (PAT ÷ sales)</div><div class="v">${sa ? pct(pat / sa * 100) : '—'}</div></div></div>`;
    });
  }
});

/* ---------- 6.7 Interlinkages ---------- */
const TX3 = [
  { t: 'Owner invests ₹2,00,000 in the business (Ramesh)', is: [], bs: ['Cash (asset) <b class="pos">+2,00,000</b>', 'Owner’s equity <b class="pos">+2,00,000</b>'], cf: ['Financing inflow <b class="pos">+2,00,000</b>'], eq: [200000, 0, 200000] },
  { t: 'Buys equipment for ₹1,20,000 cash', is: ['No effect now. Depreciation will be charged over its life.'], bs: ['Cash <b class="neg">−1,20,000</b>', 'Equipment <b class="pos">+1,20,000</b>'], cf: ['Investing outflow <b class="neg">−1,20,000</b>'], eq: [0, 0, 0] },
  { t: 'Maya earns ₹60,000 of tax-consulting revenue and pays ₹50,000 of expenses (rent 15k, supplies 5k, salaries 30k), all in cash', is: ['Revenue <b class="pos">+60,000</b>', 'Expenses <b class="neg">−50,000</b>', 'Net profit <b class="pos">+10,000</b>'], bs: ['Cash <b class="pos">+10,000</b>', 'Equity (retained profit) <b class="pos">+10,000</b>'], cf: ['Operating: +60,000 in, −50,000 out, net <b class="pos">+10,000</b>'], eq: [10000, 0, 10000] },
  { t: 'Pays last month’s ₹5,000 utility bill', is: ['No effect: the expense was already recorded last month (accrual).'], bs: ['Cash <b class="neg">−5,000</b>', 'Outstanding expenses (liability) <b class="neg">−5,000</b>'], cf: ['Operating outflow <b class="neg">−5,000</b>'], eq: [-5000, -5000, 0] },
  { t: 'Sells inventory that cost ₹4,000 for ₹10,000 cash', is: ['Sales <b class="pos">+10,000</b>', 'Cost of goods sold <b class="neg">−4,000</b>', 'Profit <b class="pos">+6,000</b>'], bs: ['Cash <b class="pos">+10,000</b>', 'Inventory <b class="neg">−4,000</b>', 'Equity <b class="pos">+6,000</b>'], cf: ['Operating inflow <b class="pos">+10,000</b>'], eq: [6000, 0, 6000] },
  { t: 'Takes a ₹5,00,000 long-term bank loan', is: ['No effect now. Interest will be an expense later.'], bs: ['Cash <b class="pos">+5,00,000</b>', 'Long-term loan (liability) <b class="pos">+5,00,000</b>'], cf: ['Financing inflow <b class="pos">+5,00,000</b>'], eq: [500000, 500000, 0] },
  { t: 'Pays ₹50,000 interest on that loan', is: ['Interest (indirect, financial expense) <b class="neg">−50,000</b>'], bs: ['Cash <b class="neg">−50,000</b>', 'Equity <b class="neg">−50,000</b>'], cf: ['Financing outflow <b class="neg">−50,000</b> (as taught in this course)'], eq: [-50000, 0, -50000] },
  { t: 'Charges ₹24,000 depreciation on equipment', is: ['Depreciation (indirect expense) <b class="neg">−24,000</b>'], bs: ['Equipment (net of accumulated depreciation) <b class="neg">−24,000</b>', 'Equity <b class="neg">−24,000</b>'], cf: [], eq: [-24000, 0, -24000], cfNote: 'No cash moves: depreciation is a non-cash expense.' },
  { t: 'Buys goods for ₹30,000 on credit from a supplier', is: ['Recorded as purchases in the trading account; profit is affected only when the goods are sold.'], bs: ['Inventory <b class="pos">+30,000</b>', 'Creditors (current liability) <b class="pos">+30,000</b>'], cf: [], eq: [30000, 30000, 0], cfNote: 'No cash yet. When the creditor is paid (creditors fall), that is an operating outflow.' },
  { t: 'Pays a ₹20,000 dividend to shareholders', is: ['Not an expense: an appropriation of profit.'], bs: ['Cash <b class="neg">−20,000</b>', 'Equity (reserves) <b class="neg">−20,000</b>'], cf: ['Financing outflow <b class="neg">−20,000</b>'], eq: [-20000, 0, -20000] }
];
addSection({
  id: 'w6-links', week: 6, title: 'One transaction, three statements', short: 'How statements connect',
  goals: ['Follow a single transaction into all three statements', 'Explain how fixed assets, inventory, loans, creditors and capital show up in each statement', 'Use A = L + E to check every transaction'],
  html: `
<p class="lead">Because of double entry, the three statements are <b>tightly interconnected</b>. Method for any transaction: <b>identify</b> the accounts affected → <b>classify</b> them (asset, liability or equity) → decide whether each <b>increases or decreases</b> → check A = L + E.</p>
${widget('w-tx3', 'Transaction visualiser', `
${selectIn('tx3-s', 'Choose a transaction', TX3.map((t, i) => [i, t.t]), 0)}
<div class="three"><div class="st is"><h4>Income statement</h4><div id="tx3-is"></div></div><div class="st bs"><h4>Balance sheet</h4><div id="tx3-bs"></div></div><div class="st cf"><h4>Cash flow</h4><div id="tx3-cf"></div></div></div>
<div class="scale"><div class="pan a"><div class="k">Δ Assets</div><div class="v" id="tx3-a"></div></div><div class="eq">=</div><div class="pan le"><div class="k">Δ Liabilities + Δ Equity</div><div class="v" id="tx3-le"></div></div></div>`)}

<h2>How each balance-sheet item echoes through the statements</h2>
${table(['Item', 'Income statement', 'Balance sheet', 'Cash flow statement'], [
  ['<b>Fixed asset</b> (plant &amp; machinery)', 'Depreciation as an indirect expense', 'Shown net of accumulated depreciation', 'Purchase or sale proceeds → <b>investing</b>'],
  ['<b>Inventory</b>', 'Opening stock debited, closing stock credited in the trading account', 'Current asset', 'Decrease in inventory → cash <b>inflow</b>; increase → outflow (operating)'],
  ['<b>Long-term loan</b>', 'Interest = financial expense', 'Long-term liability', 'Borrowing = inflow, repayment / interest = outflow → <b>financing</b>'],
  ['<b>Creditors</b>', 'Purchases are a direct expense in the trading account', 'Current liability', 'Decrease in creditors (you paid them) → <b>operating outflow</b>'],
  ['<b>Share capital</b>', 'Dividends appropriated from profit', 'Owner’s equity (liabilities side)', 'Issue = inflow; buy-back / dividends = outflow → <b>financing</b>']
])}
${callout('exam', 'Classic trap', 'Paying an <b>old</b> bill (last month’s utilities) does <b>not</b> touch this period’s P&L. The expense was recorded when it was incurred. Only cash and the liability fall.')}
`,
  init(root) {
    const w = root.querySelector('#w-tx3');
    const sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + inr(Math.abs(v)).replace('−', '');
    live(w, () => {
      const t = TX3[V(w, 'tx3-s')];
      const ul = (a, none) => a.length ? `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>` : `<div class="none">${none}</div>`;
      w.querySelector('#tx3-is').innerHTML = ul(t.is, 'No effect');
      w.querySelector('#tx3-bs').innerHTML = ul(t.bs, 'No effect');
      w.querySelector('#tx3-cf').innerHTML = ul(t.cf, t.cfNote || 'No cash movement');
      if (t.cf.length && t.cfNote) w.querySelector('#tx3-cf').innerHTML += `<div class="none">${t.cfNote}</div>`;
      w.querySelector('#tx3-a').textContent = sgn(t.eq[0]);
      w.querySelector('#tx3-le').textContent = `${sgn(t.eq[1])}  +  ${sgn(t.eq[2])}`;
      $$('.st', w).forEach(s => { s.classList.remove('flash'); void s.offsetWidth; s.classList.add('flash'); });
    });
  }
});

/* ---------- Week 6 quiz ---------- */
addSection({
  id: 'w6-quiz', week: 6, title: 'Week 6 quiz', short: '✅ Week 6 quiz',
  html: `<p class="lead">12 questions on recording, valuation and the statements.</p>` + quiz('w6', [
    { q: 'Rohan withdraws ₹3,000 from the business for personal use. This is…', o: ['An expense', 'Drawings, which reduce owner’s equity', 'Revenue', 'A liability'], a: 1, e: 'Drawings are withdrawals by the owner. They reduce capital (equity) and are not a business expense.' },
    { q: 'Which golden rule applies to the account of a customer who bought on credit?', o: ['Debit what comes in, credit what goes out', 'Debit the receiver, credit the giver', 'Debit expenses, credit incomes', 'None of these'], a: 1, e: 'Customers, suppliers, banks and the owner are persons, so use "debit the receiver, credit the giver". The credit customer received goods, so they are debited.' },
    { q: 'The business buys fruit worth ₹10,000 on credit from Supplier A. The entry is…', o: ['Cash Dr / Supplier A Cr', 'Purchases Dr / Cash Cr', 'Purchases Dr / Supplier A Cr', 'Supplier A Dr / Purchases Cr'], a: 2, e: 'Goods come in, so debit Purchases. Supplier A is the giver who must be paid later, so credit Supplier A.' },
    { q: 'If the trial balance does not tally, the difference is temporarily placed in…', o: ['Capital account', 'Suspense account', 'Drawings account', 'Cash account'], a: 1, e: 'A suspense account holds the difference until the error is located.' },
    { q: 'Opening stock ₹500, purchases ₹1,400, closing stock ₹1,050. COGS is…', o: ['₹850', '₹950', '₹1,900', '₹1,050'], a: 0, e: 'COGS = 500 + 1,400 − 1,050 = ₹850. That is the FIFO answer from the class example.' },
    { q: 'Opening 100 units @ ₹5, purchases 200 @ ₹7, 150 sold. Closing inventory under LIFO is…', o: ['₹1,050', '₹950', '₹850', '₹750'], a: 2, e: 'LIFO sells the newest first, so the 150 sold come from the ₹7 layer. Closing = 100×5 + 50×7 = ₹850.' },
    { q: 'Using the same data, the weighted-average cost per unit is about…', o: ['₹6.00', '₹6.33', '₹6.50', '₹7.00'], a: 1, e: '(500 + 1,400) ÷ 300 = ₹6.33. Closing inventory = 150 × 6.33 ≈ ₹950.' },
    { q: 'A machine costs ₹11,000 with salvage ₹1,000 and a 5-year life. Annual SLM depreciation is…', o: ['₹2,200', '₹2,000', '₹1,800', '₹2,500'], a: 1, e: '(11,000 − 1,000) ÷ 5 = ₹2,000 every year.' },
    { q: 'A ₹10,000 machine is depreciated at 20% WDV. Its book value at the end of year 3 is…', o: ['₹4,000', '₹5,120', '₹6,400', '₹4,880'], a: 1, e: '10,000 → 8,000 → 6,400 → 5,120 (20% of each opening value).' },
    { q: 'Which statement shows the financial POSITION on a specific date?', o: ['Income statement', 'Balance sheet', 'Cash flow statement', 'Trading account'], a: 1, e: 'The balance sheet is prepared “as on” a date. The P&L and cash flow cover a period.' },
    { q: 'Buying new plant & machinery for cash appears in the cash flow statement under…', o: ['Operating activities', 'Investing activities', 'Financing activities', 'It does not appear'], a: 1, e: 'Buying or selling long-term assets is an investing activity.' },
    { q: 'The company pays last month’s ₹5,000 utility bill this month. The effect on this month’s P&L is…', o: ['Expense of ₹5,000', 'Income of ₹5,000', 'No effect', 'Expense of ₹10,000'], a: 2, e: 'The expense was recognised last month when it was incurred. Paying it now only reduces cash and the outstanding liability (an operating cash outflow).' }
  ])
});

addBank(6);
