/* Home page */
addSection({
  id: 'home', title: 'Home', short: '🏠 Home', hideHead: true,
  html: `
<div class="hero">
  <div class="crumb">IIT Madras BS · Business Data Management</div>
  <h1>Every BDM concept, explained and interactive.</h1>
  <p>A study companion for Weeks 1–12: economics, marketing and services, financial accounting and ratio analysis (with the Ashok Leyland case), costing, negotiation and data governance, sales, and service recovery. Every formula is worked, every idea has a simulator, and each week has a quiz plus your full question bank.</p>
</div>

<h2 style="margin-top:10px">Your weeks</h2>
<div class="weekgrid" id="home-weeks"></div>

<h2>How the course fits together</h2>
${table(['Block', 'Weeks', 'Core question'], [['Economics', '1–2', 'How do scarce resources, demand, supply and costs shape decisions?'], ['Customers & services', '3 (incl. 4)', 'Who buys, how do businesses buy, and why are services different?'], ['Financial accounting', '5–8', 'How are transactions recorded, reported and analysed with ratios?'], ['Management accounting', '9', 'What does it cost, and what should we do next?'], ['Organisation & data', '10–11', 'How do we negotiate, govern KPIs, protect data and sell?'], ['Service management', '12', 'What happens when service fails, and how do we recover?']])}
${callout('note', 'No Week 4?', 'Your notes merge Week 4 into Week 3, so the hub goes Week 3 → Week 5.')}
<h2>The accounting big picture (Weeks 5–8)</h2>
<p>Everything in this course hangs off one chain. A business does something (a <b>transaction</b>). Accounting <b>records</b> it with debits and credits, <b>classifies</b> it into accounts, <b>summarises</b> it into three statements, and analysts then <b>interpret</b> those statements with ratios to make decisions.</p>
<div class="diagram">
<svg viewBox="0 0 900 210" role="img" aria-label="Course map">
  <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#64748b"/></marker></defs>
  <g font-family="Inter, sans-serif" text-anchor="middle">
    <rect x="10" y="60" width="150" height="80" rx="14" fill="#e6f4f2" stroke="#0f766e"/>
    <text x="85" y="94" font-size="15" font-weight="700" fill="#0f766e">Transactions</text>
    <text x="85" y="114" font-size="12" fill="#3d4a5c">sell · buy · borrow · pay</text>
    <rect x="200" y="60" width="150" height="80" rx="14" fill="#fff" stroke="#16202f"/>
    <text x="275" y="94" font-size="15" font-weight="700">Journal &amp; Ledger</text>
    <text x="275" y="114" font-size="12" fill="#3d4a5c">double entry (W6)</text>
    <rect x="390" y="60" width="130" height="80" rx="14" fill="#fff" stroke="#16202f"/>
    <text x="455" y="94" font-size="15" font-weight="700">Trial Balance</text>
    <text x="455" y="114" font-size="12" fill="#3d4a5c">Dr = Cr check</text>
    <rect x="560" y="10" width="160" height="50" rx="12" fill="#e8f5ec" stroke="#15803d"/>
    <text x="640" y="40" font-size="14" font-weight="700" fill="#15803d">Profit &amp; Loss</text>
    <rect x="560" y="75" width="160" height="50" rx="12" fill="#eaf0fd" stroke="#1d4ed8"/>
    <text x="640" y="105" font-size="14" font-weight="700" fill="#1d4ed8">Balance Sheet</text>
    <rect x="560" y="140" width="160" height="50" rx="12" fill="#fdf0e7" stroke="#c2410c"/>
    <text x="640" y="170" font-size="14" font-weight="700" fill="#c2410c">Cash Flow</text>
    <rect x="760" y="60" width="130" height="80" rx="14" fill="#16202f"/>
    <text x="825" y="94" font-size="15" font-weight="700" fill="#fff">Ratios</text>
    <text x="825" y="114" font-size="12" fill="#9fb2c6">analysis (W7)</text>
    <g stroke="#64748b" stroke-width="2" fill="none" marker-end="url(#ah)">
      <path d="M160 100H196"/><path d="M350 100H386"/>
      <path d="M520 90L556 40"/><path d="M520 100H556"/><path d="M520 110L556 162"/>
      <path d="M720 35L758 85"/><path d="M720 100H756"/><path d="M720 165L758 115"/>
    </g>
  </g>
</svg>
</div>

<h2>How to use this hub</h2>
${cards([
  { h: '📖 Read', b: 'Each section starts with goals, then explains the idea in plain language with the examples from class (Ravi’s lemonade, Rohan’s juice stall, Alpha Consulting…).' },
  { h: '🎛️ Play', b: 'Panels marked <b>Try it</b> are live. Drag sliders, step through transactions and watch the numbers and charts respond.' },
  { h: '✅ Test', b: 'Each week ends with a 12-question quiz plus a <b>practice bank</b> of 12–48 more questions from your question bank, all with explanations. Scores and progress are saved in this browser.' },
  { h: '🧾 Revise', b: 'The <a href="#cheatsheet">Formula Cheat Sheet</a> collects every formula and benchmark on one page for last-minute revision.' }
])}
${callout('note', 'A note on accuracy', 'Where the lecture audio slipped on a number (for example ₹10,000 vs ₹15,000 for Rohan’s equipment), this hub uses the corrected figure and flags it. Where the course teaches a simplified rule that differs from formal standards (for example LIFO), you’ll see the course version first, plus a short note.')}
`,
  init(root) {
    const visited = Store.get('visited') || {};
    const el = root.querySelector('#home-weeks');
    el.innerHTML = Object.values(Course.weeks).sort((a, b) => a.n - b.n).map(w => {
      const secs = Course.sections.filter(s => s.week === w.n);
      if (w.status === 'soon') return `<div class="wcard soon"><span class="wn">Week ${w.n}</span><span class="wt">${w.title}</span><span class="wb">${w.blurb}</span><span class="wp">Coming soon</span></div>`;
      const seen = secs.filter(s => visited[s.id]).length;
      return `<a class="wcard" href="#${secs[0].id}"><span class="wn">Week ${w.n}</span><span class="wt">${w.title}</span><span class="wb">${w.blurb}</span><span class="wp">${seen}/${secs.length} sections visited</span><div class="bar"><i style="width:${seen / secs.length * 100}%"></i></div></a>`;
    }).join('');
  }
});
