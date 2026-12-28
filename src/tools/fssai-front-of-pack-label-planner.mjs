import { n, s, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'fssai-front-of-pack-label-planner', short: 'FSSAI front-of-pack warning planner',
  card: 'Would your food carry the red hexagons? Test it against each proposed limit and see the space they’d take.',
  group: 'law', region: ['in'], currency: 'INR', locale: 'en-IN', color: 'rose',
  title: 'FSSAI Red Hexagon Label Planner: Front-of-Pack Warnings',
  desc: 'India’s red hexagon warning for sugar, salt and fat isn’t law yet. Test your product against the limits proposed so far and plan the space on your pack.',
  h1: ['Red hexagon', 'label planner.'],
  intro: 'No front-of-pack warning is compulsory in India as of 29 December 2026, and the final limits don’t exist yet. You can still see how your product looks against the numbers proposed so far, and leave room for it.',
  inputs: [
    { legend: 'Per 100 g or 100 ml', fields: [
      s('kind', 'Your product is', 'solid', [['solid', 'Solid (per 100 g)'], ['liquid', 'Drink or liquid (per 100 ml)']]),
      n('sug', 'Total sugars (g)', 24, { max: 100 }), n('add', 'Added sugar (g)', 22, { max: 100 }), n('sat', 'Saturated fat (g)', 9, { max: 100 }), n('af', 'Added fat (g)', 18, { max: 100, help: 'Oil, butter or fat you put in' }), n('na', 'Sodium (mg)', 280, { max: 40000 }),
    ] },
    { legend: 'Your pack', fields: [ n('w', 'Front panel width (mm)', 120), n('hh', 'Front panel height (mm)', 170), s('pc', 'Space per hexagon', 5, [[4, '4% of the panel'], [5, '5% of the panel']], { numeric: true }) ] },
    { legend: 'Your own guess at the final limits', fields: [ n('l1', 'Total sugars (g)', 10), n('l2', 'Saturated fat (g)', 5), n('l3', 'Salt (mg)', 1000) ] },
  ],
  compute(v, h) {
    const salt = v.na * 2.5, sol = v.kind === 'solid', P = sol ? [3, 4.2, 625] : [2, 1.5, 175];
    const g = x => h.num(x, 1) + ' g', mg = x => h.num(x) + ' mg';
    const A = [v.add > P[0], v.af > P[1], salt > P[2]], B = [v.sug > 21, v.sat > 5, v.na > 450], C = [v.sug > v.l1, v.sat > v.l2, salt > v.l3];
    const cnt = a => a.filter(Boolean).length, a = cnt(A), b = cnt(B), c = cnt(C), max = Math.max(a, sol ? b : 0, c), min = Math.min(a, sol ? b : a, c);
    const panel = v.w * v.hh, area = panel * v.pc / 100, side = Math.sqrt(area * 2 / (3 * Math.sqrt(3))), wide = side * 2, tall = side * Math.sqrt(3);
    const names = ['High sugar', 'High fat', 'High salt'], on = [0, 1, 2].filter(i => A[i] || (sol && B[i]) || C[i]);
    const hex = (cx, cy, r) => [0, 1, 2, 3, 4, 5].map(i => (cx + r * Math.cos(i * Math.PI / 3)).toFixed(1) + ',' + (cy + r * Math.sin(i * Math.PI / 3)).toFixed(1)).join(' ');
    const fits = Math.max(1, Math.floor((v.w - 4) / (wide + 3))), gap = 3;
    const svg = panel ? '<svg viewBox="-3 -3 ' + (v.w + 6) + ' ' + (v.hh + 6) + '" role="img" aria-label="Front panel with ' + on.length + ' hexagons drawn to scale" style="display:block;width:100%;max-height:380px;margin-top:14px"><rect width="' + v.w + '" height="' + v.hh + '" fill="#fff" stroke="#000" stroke-width="1.5"/><text x="' + v.w / 2 + '" y="' + v.hh * .68 + '" text-anchor="middle" font-size="' + v.w * .08 + '" font-weight="800" fill="#64748b">Your design</text>' + on.map((i, k) => { const x = v.w - 2 - side - (k % fits) * (wide + gap), y = 2 + tall / 2 + Math.floor(k / fits) * (tall + gap), w = names[i].split(' '); return '<polygon points="' + hex(x, y, side) + '" fill="#c81e1e" stroke="#000" stroke-width=".8"/><text x="' + x + '" y="' + (y - side * .05) + '" text-anchor="middle" font-size="' + side * .42 + '" font-weight="800" fill="#fff">' + w[0].toUpperCase() + '</text><text x="' + x + '" y="' + (y + side * .4) + '" text-anchor="middle" font-size="' + side * .42 + '" font-weight="800" fill="#fff">' + w[1].toUpperCase() + '</text>'; }).join('') + '</svg>' : '';
    const yn = x => x ? 'Over' : 'Under', td = x => '<td style="text-align:right">' + x + '</td>';
    const tr = (l, x, y, z, y2) => '<tr><td>' + l + '</td><td>' + yn(x) + '</td>' + td(y2 ? 'n/a' : yn(y)) + td(yn(z)) + '</tr>';
    return {
      raw: { a, b, c, wide, tall, salt },
      headline: [{ label: 'Hexagons, worst case', value: max + ' of 3', bad: max > 0 }, { label: 'Front panel to keep free', value: h.pct(max * v.pc, 0) }],
      stats: [{ label: 'Status today', value: 'Not law yet' }, { label: 'Your salt', value: mg(salt) }, { label: 'One hexagon', value: h.num(wide) + ' × ' + h.num(tall) + ' mm' }, { label: 'Best case', value: min + ' of 3' }],
      verdict: max === 0 ? { text: 'Under every limit tested here. The final numbers could still be lower.' } : { tone: 'mid', text: (min === max ? 'Every version tested gives you ' + max + (max === 1 ? ' hexagon' : ' hexagons') : 'Depending on the limits FSSAI picks, you’d carry between ' + min + ' and ' + max) + '. Keep a clear area on the front when you next redesign, and don’t print a warning yet.' },
      html: '<div class="card"><h2>Against each set of limits</h2><div class="scroll"><table class="rows"><tbody><tr class="t"><td></td><td>2026 plan</td><td style="text-align:right">2022 draft</td><td style="text-align:right">Your guess</td></tr>' + tr('Sugar', A[0], B[0], C[0], !sol) + tr('Fat', A[1], B[1], C[1], !sol) + tr('Salt', A[2], B[2], C[2], !sol) + '</tbody></table></div><p class="note" style="margin-top:12px">2026 plan: added sugar over ' + g(P[0]) + ', added fat over ' + g(P[1]) + ', salt over ' + mg(P[2]) + '. The Supreme Court has told FSSAI to rework it.' + (sol ? ' 2022 draft: total sugar over 21 g, saturated fat over 5 g, sodium over 450 mg.' : '') + '</p></div><div class="card"><h2>Drawn to scale on your front panel</h2>' + (on.length ? svg : '<p style="margin-top:10px">No hexagon in any version tested.</p>') + '<p class="note" style="margin-top:12px">A sketch for planning space. The official artwork, pictograms and colour haven’t been published.</p></div>',
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['3 of 3', '700 mg', '40 × 34 mm', '15%'] }, // 280×2.5 ; 1020 sq mm → side 19.81
    { in: { sug: 2, add: 0, sat: 1, af: 0, na: 100 }, has: ['0 of 3', 'Under every limit'] },
    { in: { kind: 'liquid', sug: 11, add: 11, sat: 0, af: 0, na: 10 }, has: ['1 of 3', 'n/a'] },
  ],
  faqs: [
    ['Should I print the hexagon on my next batch?', 'No. There’s no approved artwork, limit or exemption list to follow, so anything you print now is a guess you’ll have to redo. Leave a clean area near the top of the front panel and keep your nutrition figures ready.'],
    ['My product has no added sugar, only dates. Am I safe?', 'Maybe not. FSSAI wanted to count added sugar, but the court told it to use total sugars. Fruit, jaggery and milk sugar could then count. FSSAI has to publish an exemption list with reasons.'],
    ['Do ghee, honey, salt and edible oil need a warning?', 'FSSAI proposed leaving out single-ingredient foods like these. The court wants any such list to be complete and explained. Until it’s published, nobody can promise you an exemption.'],
    ['How do I turn sodium into salt?', 'Multiply by 2.5. The 625 mg salt limit in the 2026 plan is only 250 mg of sodium per 100 g, which many namkeens cross several times over.'],
  ],
  sources: [
    { name: 'NyayVidhan: summary of the Supreme Court order of 26 November 2026 (2026 INSC 1275)', url: 'https://nyayvidhan.in/judgments/3s-and-our-health-society-v-union-of-india-front-of-pack-labels-2026-insc-1275' },
    { name: 'Legal Republic: limits proposed in 2022 and 2026, size and timeline', url: 'https://www.legalrepublic.in/supreme-court/3s-and-our-health-society-v-union-of-india-supreme-court-front-of-pack-warning-labels/' },
    { name: 'FoodOS360: status tracker', url: 'https://www.foodos360.com/blog/fssai-front-of-pack-warning-labels-status-tracker' },
    { name: 'FSSAI: Labelling and Display compendium of 4 December 2026, which has no hexagon rule', url: 'https://www.fssai.gov.in/docs/food-law/regulations/Comp_Labelling_Display_Version_IX_04_12_2026.pdf' },
  ], checked: CHECKED,
  disclaimer: 'We read summaries of the court order, not the full judgment. The “your guess” limits are examples we made up so you can test, not a forecast.',
  related: ['label-requirement-checker', 'legal-metrology-font-size-calculator', 'fssai-licence-finder', 'dieline-generator'],
  cta: ['Redesigning in 2027?', 'We’ll plan a front panel that still works if three red hexagons land on it.'],
};
const r = sim(t);
t.learn = `<h2>Is the red hexagon label compulsory in India?</h2>
<p>Not yet. On 26 November 2026 the Supreme Court told FSSAI to bring in a separate red hexagon for high sugar, high fat and high salt, each with a small picture. It also sent back FSSAI’s proposed limits. FSSAI now has to write new ones and consult the public.</p>
<h2>When could it start?</h2>
<p>FSSAI said it needs about four months to finish the rules, and the court accepted a 365-day changeover after that. Count from late November and you land around March 2028. That’s our arithmetic, not an official date.</p>
<h2>How the proposed limits compare</h2>
${table(['Per 100 g of a solid food', 'FSSAI’s 2026 plan', '2022 draft'], [['Sugar', 'Over 3 g added sugar', 'Over 21 g total sugar'], ['Fat', 'Over 4.2 g added fat', 'Over 5 g saturated fat'], ['Salt', 'Over 625 mg salt', 'Over 450 mg sodium (1,125 mg salt)']], 1)}
<p>For drinks the 2026 plan was 2 g added sugar, 1.5 g added fat and 175 mg salt per 100 ml. The judges noted a study in which about 94% of products would have crossed at least one of those lines, which is why they asked for a rethink.</p>
<h2>How big will it be?</h2>
<p>The order talks about 4% or 5% of the main panel for each hexagon. That sounds small. On a 120 × 170 mm pouch at 5%, one hexagon is ${r.h.num(r({}).raw.wide)} mm across. Three of them side by side would fill the full width of the front.</p>`;
export default t;
