/* ================= WEEK 12 — Service Failure, Zone of Tolerance & Recovery ================= */
addWeek(12, 'Service Failure & Recovery', 'IHIP recap, service failure, the Zone of Tolerance (adequate vs desired), customer delight, service recovery and its paradox, and the data-science angle.');

/* ---------- 12.1 Service failure & ZoT ---------- */
addSection({
  id: 'w12-zot', week: 12, title: 'Service failure & the Zone of Tolerance', short: 'Zone of Tolerance',
  goals: ['Recap IHIP and why services vary', 'Define service failure (unintentional, strictly below adequate)', 'Place any performance into failure, tolerance or delight', 'Explain why delight needn’t be expensive'],
  html: `
<h2>Why services fail: the IHIP recap</h2>
${table(['Letter', 'Trait', 'Meaning', 'Example'], [['I', 'Intangibility', 'Can’t touch or possess it', 'A haircut, a hotel stay'], ['H', 'Heterogeneity (variability)', 'Experiences vary', 'Same route, different crew and delay next week'], ['I', 'Inseparability', 'Produced and consumed together', 'Surgery, vehicle repair'], ['P', 'Perishability', 'Capacity can’t be stored', '10 empty seats lost at take-off; a missed 3 pm slot']])}
${callout('warn', 'Trap', 'Heterogeneity (<i>varies</i>) ≠ inseparability (<i>produced and consumed together</i>).')}

<h2>What is a service failure?</h2>
${cards([{ cls: 'x', h: 'Expectation-based', b: 'The experience falls below the customer’s <b>adequate</b> level of service.' }, { cls: 'x', h: 'Operational', b: 'An error or breakdown that causes dissatisfaction, anger or disappointment (you ordered a veg dosa and got non-veg food).' }])}
${callout('exam', 'Failures are unintentional', 'Service failures are <b>non-deliberate</b>. Even good firms suffer employee mistakes, tech failures, miscommunication and unexpected events. No service system is perfectly error-free.')}
${table(['Industry', 'Typical failures'], [['✈️ Aviation', 'Cancellation, major delay, lost or damaged baggage, broken seat, poor crew behaviour'], ['🛒 E-commerce', 'Late, damaged, defective or wrong item (ordered dosa, got paratha)'], ['🏦 Banking', 'ATM outage, card declined despite balance, unresponsive staff'], ['🍽️ Hospitality', 'Inconsistent food, declining taste, slow table turnaround']])}

<h2>The Zone of Tolerance (ZoT)</h2>
${widget('w-zot', 'Place the service performance', `
<div class="ctls">${slider('zt-a', 'Adequate level (minimum acceptable)', 0, 100, 1, 70, '')}${slider('zt-d', 'Desired level (could and should be)', 0, 100, 1, 90, '')}${slider('zt-p', 'Actual performance', 0, 100, 1, 80, '')}</div>
<div id="zt-viz"></div><div id="zt-out"></div>`)}
${formula('The rule', 'Performance &lt; Adequate ⇒ <b>Failure</b> · Adequate ≤ Performance ≤ Desired ⇒ <b>Satisfaction (ZoT)</b> · Performance &gt; Desired ⇒ <b>Delight</b>', 'Failure is <b>strictly below</b> adequate: performance exactly at the adequate level (70 with adequate = 70) is <b>not</b> a failure. 69 is.')}
${table(['Baggage example', 'Result'], [['Arrives in 10 minutes (desired: 20)', '<b>Delight</b>: an “aha moment”'], ['Arrives in 20–30 minutes, intact', '<b>Zone of Tolerance</b>: satisfied'], ['Lost', '<b>Service failure</b>']])}
${callout('tip', 'Delight doesn’t need a big budget', 'Small, high-empathy touches (a birthday gesture from the hotel, a thoughtful note with the order) can lift perception above the desired level at very little cost. And satisfaction ≠ delight: a customer inside the ZoT is satisfied but not necessarily amazed.')}
`,
  init(root) {
    const w = root.querySelector('#w-zot');
    live(w, () => {
      let a = V(w, 'zt-a'), d = V(w, 'zt-d'); const p = V(w, 'zt-p');
      if (d < a) { const t = a; a = d; d = t; }
      const zone = p < a ? ['Service failure', 'r', PALETTE.red] : p > d ? ['Customer delight', 'g', PALETTE.green] : ['Zone of Tolerance: satisfied', 'e', PALETTE.violet];
      w.querySelector('#zt-viz').innerHTML = `<div style="position:relative;height:56px;border-radius:12px;overflow:hidden;display:flex;margin:10px 0 24px">
        <div style="width:${a}%;background:#fee2e2;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#b91c1c">FAILURE</div>
        <div style="width:${d - a}%;background:#ede9fe;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#7c3aed">ZONE OF TOLERANCE</div>
        <div style="width:${100 - d}%;background:#dcfce7;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#15803d">DELIGHT</div>
        <div style="position:absolute;left:calc(${p}% - 2px);top:0;bottom:0;width:4px;background:#16202f;border-radius:2px"></div></div>`;
      w.querySelector('#zt-out').innerHTML = `<div class="out"><div class="stat ${zone[1]}"><div class="k">Verdict</div><div class="v" style="color:${zone[2]}">${zone[0]}</div><div class="s">${p < a ? `${p} < adequate ${a}` : p > d ? `${p} > desired ${d}` : `${a} ≤ ${p} ≤ ${d}`}</div></div><div class="stat"><div class="k">ZoT width</div><div class="v">${d - a}</div><div class="s">desired − adequate</div></div></div>`;
    });
  }
});

/* ---------- 12.2 Service recovery ---------- */
addSection({
  id: 'w12-recovery', week: 12, title: 'Service recovery & the recovery paradox', short: 'Service recovery',
  goals: ['List the tools of effective service recovery', 'Explain why frontline empowerment and speed matter', 'Explain the service recovery paradox and when it fails'],
  html: `
<h2>Effective recovery: the toolkit</h2>
${steps([{ t: 'Listen', d: 'Understand what really went wrong' }, { t: 'Acknowledge', d: 'Recognise the frustration' }, { t: 'Apologise', d: 'A sincere apology is a core tool' }, { t: 'Resolve fast', d: 'Arrange an alternative quickly' }, { t: 'Compensate', d: 'Fairly, where appropriate' }, { t: 'Record & learn', d: 'Log it to fix root causes' }])}
${cards([
  { cls: 'g', h: '⚡ Empower the frontline', b: 'Let staff resolve minor issues (a small compensation, say) <b>without waiting for a manager</b>. “I can’t do anything until my manager comes tomorrow” is the opposite. Empowerment means speed plus authority, but it doesn’t guarantee zero failures or remove the need for managers.' },
  { cls: 'x', h: '🚫 Avoid', b: 'Arguing about who’s at fault, blaming the customer, ignoring feedback, cutting training.' },
  { cls: 'a', h: '📈 Long-term benefit', b: 'Complaints are insights. Analysing thousands of them can reveal one badly designed process to redesign, <b>preventing future failures</b>. Specific complaints (“delivery is always two days late in my area”) are the most actionable.' }
])}
<h2>The service recovery paradox</h2>
${widget('w-par', 'Satisfaction after a failure', `
<div class="seg" id="pr-seg"><button data-k="great" class="on">Extraordinary, personalised recovery</button><button data-k="ok">Adequate recovery</button><button data-k="poor">Poor / no recovery</button><button data-k="rep">Repeated failure, repeated compensation</button></div>
<div id="pr-chart"></div><div class="msg" id="pr-msg"></div>`)}
${callout('exam', 'When the paradox is LEAST likely', 'When the <b>same failure keeps recurring</b> and is compensated again and again. The underlying problem isn’t fixed, so frustration builds. It is most likely when a serious one-off failure is followed by an extraordinary, personalised recovery.')}
${callout('note', 'Assignment wording', 'When a failure causes <b>social losses</b> to the customer, your assignment’s expected classification is simply “<b>service failure</b>” (not outcome failure or process failure).')}
`,
  init(root) {
    const S = { great: [80, 80, 30, 88, 90, 90], ok: [80, 80, 30, 72, 74, 74], poor: [80, 80, 30, 28, 25, 22], rep: [80, 80, 30, 70, 40, 60, 30, 50, 25] };
    const MSG = { great: '<b>Paradox!</b> After an exceptional recovery, satisfaction ends <b>higher</b> than if nothing had gone wrong.', ok: 'Recovered to near the original level: the customer stays, but isn’t wowed.', poor: 'No real recovery: satisfaction stays low, and churn or defection is likely.', rep: 'Each new failure undoes the compensation. Trust erodes, and no paradox is possible.' };
    const w = root.querySelector('#w-par');
    const draw = k => {
      const ys = S[k], xs = ys.map((_, i) => i);
      lineChart(w.querySelector('#pr-chart'), { xs, xFmt: i => ['Before', 'Service', 'Failure', 'Recovery', '+1 mo', '+2 mo', '+3 mo', '+4 mo', '+5 mo'][i] || '', xLabel: 'Time', yLabel: 'Satisfaction', yFmt: v => num(v, 0), series: [{ name: 'With this recovery', color: k === 'great' ? PALETTE.green : k === 'poor' || k === 'rep' ? PALETTE.red : PALETTE.amber, ys, dots: true }, { name: 'If no failure had happened', color: '#94a3b8', ys: xs.map(() => 80), dash: true }] });
      w.querySelector('#pr-msg').innerHTML = MSG[k];
    };
    w.querySelectorAll('#pr-seg button').forEach(b => b.onclick = () => { w.querySelectorAll('#pr-seg button').forEach(x => x.classList.toggle('on', x === b)); draw(b.dataset.k); });
    draw('great');
  }
});

/* ---------- 12.3 Data science of service failure ---------- */
const LEX = { neg: ['late', 'delay', 'delayed', 'cold', 'rude', 'useless', 'broken', 'lost', 'damaged', 'wrong', 'never', 'worst', 'bad', 'slow', 'refund', 'poor', 'terrible', 'disappointed'], pos: ['amazing', 'great', 'excellent', 'fast', 'friendly', 'love', 'perfect', 'helpful', 'quick', 'delight', 'good', 'thanks', 'best'] };
addSection({
  id: 'w12-data', week: 12, title: 'Service failure as data: churn, sentiment & root cause', short: 'Churn & sentiment',
  goals: ['Connect service failure to churn and defection', 'Explain sentiment analysis on reviews', 'Use complaint data for root-cause diagnostics'],
  html: `
<p class="lead">Complaints, reviews, support tickets, social posts, call transcripts, refund requests and cancellations are all <b>data</b>. Week 12 ties service management back to <b>Business Data Management</b>.</p>
${steps([{ t: 'Service failure', d: 'Frequent delivery delays' }, { t: 'Dissatisfaction', d: 'Complaints rise' }, { t: 'Trust lost', d: '' }, { t: 'Churn / defection', d: 'Customer cancels, or moves from Bank A to Bank B' }])}
${cards([{ h: 'Churn', b: 'Customers stop using the service (cancelling Netflix). Failure data feeds churn-prediction models.' }, { h: 'Defection', b: 'Leaving one provider for another. Which failures preceded defections?' }, { h: 'Brand perception', b: 'Consistently good service (Emirates, Qatar Airways) shapes how a brand is seen.' }])}
${widget('w-sent', 'Mini sentiment analyser (keyword-based)', `
<label class="ctl"><span class="ctl-l">Type or edit a customer review</span><textarea id="se-t" rows="3" style="font:inherit;font-size:15px;padding:8px 10px;border:1px solid #d4cfc3;border-radius:9px;width:100%">Delivery was two hours late and the food arrived cold. Support was useless.</textarea></label>
<div id="se-out"></div>`)}
<p style="font-size:13.5px;color:var(--muted)">Real systems use trained language models; this toy version just counts positive and negative words to show the idea.</p>
${widget('w-rc', 'Root-cause diagnostics: complaints rose 30%. Where from?', `
<div class="ctls">${slider('rc-a', 'Delivery delays', 0, 100, 1, 60, '%')}${slider('rc-b', 'Damaged products', 0, 100, 1, 25, '%')}${slider('rc-c', 'Support responsiveness', 0, 100, 1, 15, '%')}</div><div id="rc-out"></div>`)}
${formula('The loop', 'Service data → Analysis → Root cause → Operational improvement', 'For example: repeated baggage failures linked to higher churn tell management exactly what to fix.')}
`,
  init(root) {
    const s = root.querySelector('#w-sent');
    const run = () => {
      const words = (s.querySelector('#se-t').value.toLowerCase().match(/[a-z]+/g) || []);
      const n = words.filter(x => LEX.neg.includes(x)), p = words.filter(x => LEX.pos.includes(x)), sc = p.length - n.length;
      s.querySelector('#se-out').innerHTML = `<div class="out"><div class="stat ${sc < 0 ? 'r' : sc > 0 ? 'g' : ''}"><div class="k">Sentiment</div><div class="v">${sc < 0 ? 'Negative' : sc > 0 ? 'Positive' : 'Neutral'}</div><div class="s">score ${sc > 0 ? '+' : ''}${sc}</div></div><div class="stat"><div class="k">Negative cues</div><div class="v" style="font-size:16px">${n.join(', ') || '—'}</div></div><div class="stat"><div class="k">Positive cues</div><div class="v" style="font-size:16px">${p.join(', ') || '—'}</div></div></div>`;
    };
    s.querySelector('#se-t').addEventListener('input', run); run();
    const r = root.querySelector('#w-rc');
    live(r, () => {
      const v = [V(r, 'rc-a'), V(r, 'rc-b'), V(r, 'rc-c')], t = v.reduce((a, b) => a + b, 0) || 1, lab = ['Delivery delays', 'Damaged products', 'Support responsiveness'];
      const top = v.indexOf(Math.max(...v));
      barChart(r.querySelector('#rc-out'), { cats: lab, series: [{ name: 'Share of complaints', color: v.map((_, i) => i === top ? PALETTE.red : '#94a3b8'), vals: v.map(x => x / t * 100) }], yFmt: x => num(x, 0) + '%' });
      r.querySelector('#rc-out').insertAdjacentHTML('beforeend', `<div class="msg">Investigate <b>${lab[top]}</b> first: it drives ${num(v[top] / t * 100, 0)}% of complaints.</div>`);
    });
  }
});

/* ---------- Week 12 quiz ---------- */
addSection({
  id: 'w12-quiz', week: 12, title: 'Week 12 quiz', short: '✅ Week 12 quiz',
  html: quiz('w12', [
    { q: 'Unused airline seats can’t be sold after departure. Which IHIP trait?', o: ['Intangibility', 'Heterogeneity', 'Inseparability', 'Perishability'], a: 3, e: 'Perishability: capacity can’t be stored.' },
    { q: 'A service failure is generally…', o: ['Deliberate', 'Unintentional / non-deliberate', 'Always the customer’s fault', 'Rare in good firms'], a: 1, e: 'Failures are non-deliberate errors or breakdowns.' },
    { q: 'The Zone of Tolerance lies between…', o: ['Zero and adequate', 'Adequate and desired levels', 'Desired and delight', 'Any two prices'], a: 1, e: 'ZoT = the band from adequate to desired.' },
    { q: 'Adequate = 70, desired = 90, performance = 70. The result is…', o: ['Service failure', 'Within tolerance / minimum acceptable, not a failure', 'Delight', 'Undefined'], a: 1, e: 'Failure is strictly below adequate. 70 is not < 70.' },
    { q: 'Adequate = 70, actual = 65. The result is…', o: ['Delight', 'Satisfaction', 'Service failure', 'Zone of Tolerance'], a: 2, e: '65 < 70.' },
    { q: 'Baggage expected in 20 minutes arrives in 10. The customer most likely feels…', o: ['Failure', 'Satisfaction only', 'Delight', 'Indifference'], a: 2, e: 'Above the desired level means delight.' },
    { q: 'Customer delight…', o: ['Always needs big compensation', 'Can come from small, high-empathy gestures', 'Is impossible after a failure', 'Equals satisfaction'], a: 1, e: 'Low cost doesn’t mean low impact.' },
    { q: 'Which is a core service-recovery tool?', o: ['A sincere apology', 'Arguing about fault', 'Cutting training', 'Ignoring feedback'], a: 0, e: 'Listen, acknowledge, apologise, resolve, compensate, learn.' },
    { q: 'Empowering frontline employees mainly helps because…', o: ['It guarantees zero failures', 'Staff can resolve issues quickly without waiting for approval', 'Managers become unnecessary', 'It removes complaints'], a: 1, e: 'Speed + authority.' },
    { q: 'The service recovery paradox is…', o: ['Customers never complain', 'After an exceptional recovery, satisfaction can exceed what it would have been with no failure', 'Firms create failures deliberately', 'Customers always leave'], a: 1, e: 'Most likely after a serious one-off failure with an extraordinary, personalised recovery.' },
    { q: 'Which scenario is LEAST likely to produce the paradox?', o: ['Loyal customer, big failure, extraordinary recovery', 'The same failure repeatedly, compensated each time', 'Low expectations, exceptional recovery', 'First-time customer, quick empathetic fix'], a: 1, e: 'Repeated failure means the problem isn’t fixed.' },
    { q: 'Analysing review text to classify it as positive or negative is…', o: ['Churn', 'Sentiment analysis', 'Prospecting', 'Variance analysis'], a: 1, e: 'Sentiment analysis, alongside churn, defection and root-cause diagnostics.' }
  ])
});
addBank(12);
