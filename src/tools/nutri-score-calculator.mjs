import { EU, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  const over = (x, L) => L.filter(t => x > t + 1e-9).length, steps = (a, n) => Array.from({ length: n }, (_, i) => +(a * (i + 1)).toFixed(4)), SUG = [3.4, 6.8, 10, 14, 17, 20, 24, 27, 31, 34, 37, 41, 44, 48, 51];
  const S = o => {
    const x = { kj: v.kj, fat: v.fat, sat: v.sat, sug: v.sug, salt: v.salt, fib: v.fib, pro: v.pro, fvl: v.fvl, ...o }, T = v.type;
    if (T === 'water') return { N: 0, P: 0, s: 0, g: 'A', parts: [] };
    const salt = over(x.salt, steps(.2, 20)), fib = over(x.fib, [3, 4.1, 5.2, 6.3, 7.4]); let e, su, sa, pro, f, sw = 0, g;
    if (T === 'drink') { e = over(x.kj, [30, 90, 150, 210, 240, 270, 300, 330, 360, 390]); su = over(x.sug, [.5, 2, 3.5, 5, 6, 7, 8, 9, 10, 11]); sa = over(x.sat, steps(1, 10)); pro = over(x.pro, [1.2, 1.5, 1.8, 2.1, 2.4, 2.7, 3]); f = x.fvl > 80 ? 6 : x.fvl > 60 ? 4 : x.fvl > 40 ? 2 : 0; sw = v.sweet ? 4 : 0; }
    else { f = x.fvl > 80 ? 5 : x.fvl > 60 ? 2 : x.fvl > 40 ? 1 : 0; pro = over(x.pro, [2.4, 4.8, 7.2, 9.6, 12, 14, 17]); su = over(x.sug, SUG);
      if (T === 'fat') { const r = x.fat > 0 ? x.sat / x.fat * 100 : 0; e = over(x.sat * 37, steps(120, 10)); sa = [10, 16, 22, 28, 34, 40, 46, 52, 58, 64].filter(t => r >= t - 1e-9).length; } else { e = over(x.kj, steps(335, 10)); sa = over(x.sat, steps(1, 10)); } }
    if (T === 'meat') pro = Math.min(2, pro);
    const N = e + su + sa + salt + sw, block = T !== 'drink' && T !== 'cheese' && N >= (T === 'fat' ? 7 : 11), P = f + fib + (block ? 0 : pro), s = N - P;
    if (T === 'drink') g = s <= 2 ? 'B' : s <= 6 ? 'C' : s <= 9 ? 'D' : 'E'; else g = s <= (T === 'fat' ? -6 : 0) ? 'A' : s <= 2 ? 'B' : s <= 10 ? 'C' : s <= 18 ? 'D' : 'E';
    return { N, P, s, g, block: block && pro > 0, parts: [[T === 'fat' ? 'Energy from saturates' : 'Energy', e], [T === 'fat' ? 'Saturates as a share of fat' : 'Saturates', sa], ['Sugars', su], ['Salt', salt], ...(T === 'drink' ? [['Sweeteners', sw]] : []), ['Fruit, veg and pulses', -f], ['Fibre', -fib], ['Protein' + (block && pro ? ' (blocked)' : ''), block ? 0 : -pro]] };
  };
  const r = S({}), L = 'ABCDE', col = { A: '#038141', B: '#85bb2f', C: '#fecb02', D: '#ee8100', E: '#e63e11' }, fix = [];
  if (r.g > 'A' && v.type !== 'water' && !(v.type === 'drink' && r.g === 'B')) [['sug', 'sugars', .1], ['salt', 'salt', .01], ['sat', 'saturates', .1]].forEach(([id, n, st]) => { for (let i = Math.floor(v[id] / st); i >= 0; i--) { const q = S({ [id]: i * st }); if (q.g < r.g) { if (i * st < v[id]) fix.push([v[id] ? 1 - i * st / v[id] : 1, `Cut ${n} from ${h.num(v[id], 2)} g to ${h.num(i * st, 2)} g for a ${q.g}`]); break; } } });
  if (r.g > 'A' && !(v.type === 'drink' && r.g === 'B') && v.type !== 'water') for (let i = 1; i <= 100; i++) { const q = S({ fib: v.fib + i / 10 }); if (q.g < r.g) { fix.push([.5, `Raise fibre from ${h.num(v.fib, 1)} g to ${h.num(v.fib + i / 10, 1)} g for a ${q.g}`]); break; } }
  fix.sort((a, b) => a[0] - b[0]);
  return {
    headline: [{ label: 'Nutri-Score', value: r.g, bad: r.g > 'C' }, { label: 'Points', value: h.num(r.s) }],
    verdict: v.type === 'water' ? { text: 'Plain water is the only drink that can get an A.' } : r.g === 'A' || v.type === 'drink' && r.g === 'B' ? { text: v.type === 'drink' ? 'B is the best grade a drink can get. Only water gets an A.' : 'You’ve got the top grade.' } : r.g < 'D' ? { tone: 'mid', text: fix.length ? fix[0][1] + '.' : 'No single change moves you up a grade.' } : { tone: 'bad', text: fix.length ? 'Fastest way up a grade: ' + fix[0][1][0].toLowerCase() + fix[0][1].slice(1) + '.' : 'No single change moves you up a grade. You’d need to alter two or more together.' },
    html: `<div class="card"><h2>Where you land</h2><div class="ns" role="img" aria-label="Grade ${r.g} on a scale from A to E">${[...L].map(x => `<i class="${x === r.g ? 'on' : ''}" style="background:${col[x]};color:${x === 'C' || x === 'B' ? '#000' : '#fff'}">${x}</i>`).join('')}</div>${r.block ? '<p>Protein earned points but they don’t count, because the negative points are too high.</p>' : ''}${fix.length ? `<h2>Ways to move up a grade</h2><ul class="dots">${fix.map(x => `<li>${x[1]}</li>`).join('')}</ul><p class="note">One change at a time, per 100 ${v.type === 'drink' ? 'ml' : 'g'}, with the rest unchanged.</p>` : ''}</div>`,
    ...(r.parts.length ? { rowsTitle: 'Points', rows: [...r.parts.map(p => [p[0], h.num(p[1])]), ['Total', h.num(r.s), 1]] } : {}),
  };
}
const nw = v => v.type !== 'water', n = (id, label, value, o = {}) => ({ id, label, type: 'number', value, min: 0, show: v => v.type !== 'water', ...o });
const inputs = [
  { legend: 'Your product', fields: [
    { id: 'type', label: 'Which group is it in?', type: 'select', value: 'gen', options: [['gen', 'Food (most products)'], ['cheese', 'Cheese'], ['meat', 'Red meat and products made from it'], ['fat', 'Oils, butter, cream, nuts and seeds'], ['drink', 'Drinks, including milk and plant drinks'], ['water', 'Plain water']] },
    { id: 'sweet', label: 'Contains a sweetener such as sucralose or stevia', type: 'check', value: false, show: v => v.type === 'drink' },
  ] },
  { legend: 'Values per 100 g or 100 ml', fields: [n('kj', 'Energy (kJ)', 1850, { show: v => v.type !== 'water' && v.type !== 'fat' }), n('fat', 'Total fat (g)', 15, { show: v => v.type === 'fat' }), n('sat', 'Saturates (g)', 2.1), n('sug', 'Sugars (g)', 21), n('salt', 'Salt (g)', .35), n('fib', 'Fibre (g)', 7.2), n('pro', 'Protein (g)', 9), n('fvl', 'Fruit, vegetables and pulses (%)', 10, { max: 100, help: 'Nuts don’t count here any more. For oils, count olive, avocado and similar' })] },
];
const at = o => compute(defaults(inputs, o), EU);
export default {
  slug: 'nutri-score-calculator', short: 'Nutri-Score calculator', card: 'Your A to E grade on the updated algorithm, plus the smallest change that lifts it.',
  group: 'law', region: ['eu'], currency: 'EUR', locale: 'en-IE', color: 'lime',
  title: 'Nutri-Score Calculator (Updated 2023 Algorithm)',
  desc: 'Work out your Nutri-Score with the updated algorithm for food, cheese, red meat, oils, nuts and drinks. See the points and the change that moves you up a grade.',
  h1: ['Nutri-Score', 'calculator.'],
  intro: 'Plenty of online calculators still use the old points. This one uses the updated tables, shows how each number scored, and tells you what would move you up a letter.',
  style: '.ns{display:flex;gap:6px;margin:12px 0 18px}.ns i{flex:1;display:grid;place-items:center;height:56px;border:3px solid #000;font:800 22px "Plus Jakarta Sans",sans-serif;opacity:.35}.ns .on{opacity:1;flex:1.5;height:72px;font-size:34px;box-shadow:4px 4px 0 #000}.ns{align-items:center}.out .card h2+ul{margin-top:10px}',
  inputs, compute,
  tests: [
    { in: {}, has: ['"value":"C"', '"Points","value":"10"'] }, // granola: 5 + 2 + 6 + 1 = 14, minus 4 for fibre; protein blocked
    { in: { type: 'fat', fat: 91.6, sat: 14, sug: 0, salt: 0, fib: 0, pro: 0, fvl: 100 }, has: ['"value":"B"', '"Points","value":"0"'] }, // olive oil: 518 kJ = 4, 15.3% = 1, minus 5
    { in: { type: 'drink', kj: 180, sat: 0, sug: 10.6, salt: 0, fib: 0, pro: 0, fvl: 0 }, has: ['"value":"E"', '"Points","value":"12"'] }, // cola: 3 + 9
    { in: { type: 'drink', kj: 1, sat: 0, sug: 0, salt: .02, fib: 0, pro: 0, fvl: 0, sweet: true }, has: ['"value":"C"', '"Points","value":"4"'] }, // diet cola
    { in: { type: 'cheese', kj: 1700, sat: 20, sug: .1, salt: 1.7, fib: 0, pro: 25, fvl: 0 }, has: ['"value":"D"', '"Points","value":"16"'] }, // 5+10+0+8 - 7
    { in: { type: 'water' }, has: ['"value":"A"'] },
  ],
  learn: `<h2>How the points turn into a letter</h2>
${table('Score needed for each grade', ['Grade', 'Food, cheese, meat', 'Oils, nuts and seeds', 'Drinks'], [['A', '0 or less', '−6 or less', 'Water only'], ['B', '1 to 2', '−5 to 2', '2 or less'], ['C', '3 to 10', '3 to 10', '3 to 6'], ['D', '11 to 18', '11 to 18', '7 to 9'], ['E', '19 or more', '19 or more', '10 or more']], false)}
<p>Energy, sugars, saturates and salt add points. Fruit, vegetables, pulses, fibre and protein take them away. Lower is better.</p>
<h2>A worked example: granola</h2>
<p>The starting numbers are an ordinary honey granola. Energy of 1,850 kJ gives 5 points, 21 g of sugar gives 6, 2.1 g of saturates gives 2 and 0.35 g of salt gives 1. That’s 14. Fibre takes off 4. Protein would take off 3, but at 11 or more negative points it stops counting. The total is 10, which is a C.</p>
<h2>What the update changed</h2>
<ul><li>Sugar and salt scales are stricter and go up to 15 and 20 points.</li><li>Red meat can only earn 2 points for protein.</li><li>Nuts and seeds moved in with oils, and are judged on the quality of their fat.</li><li>Milk and plant drinks are scored as drinks now, not as food.</li><li>Any non-nutritive sweetener adds 4 points to a drink.</li></ul>
<h2>Can you print it on your pack?</h2>
<p>The letters are a registered logo with usage rules, so you need to register with the authority in the country where you sell and use its artwork. The coloured blocks on this page are only a preview.</p>`,
  faqs: [
    ['Which countries use Nutri-Score?', 'France, Belgium, Spain, Germany, the Netherlands, Luxembourg and Switzerland. The updated algorithm took effect on 1 January 2024 in Germany, Belgium, the Netherlands and Switzerland, and in Luxembourg that March. It’s voluntary, though some retailers push suppliers for it.'],
    ['Why did my product drop from A to C?', 'Usually it’s sugar or salt, because those scales got stricter. If it’s a milk or yoghurt drink, it also moved to the drinks table, which is much harder on sugar.'],
    ['Do I use values as sold or as eaten?', 'As sold. The exception is a product you make up from detailed instructions on the pack, such as powdered soup, which is scored as prepared.'],
    ['Can I use it on packs for the UK?', 'The UK has its own traffic light scheme. Shoppers there won’t recognise the letters, so make a separate front for that market.'],
  ],
  sources: [
    { name: 'Swiss Federal Food Safety Office: Nutri-Score questions and answers with full point tables (PDF)', url: 'https://www.blv.admin.ch/dam/fr/sd-web/xemdwgNevqQT/faq-nutri-score-en.pdf' },
    { name: 'Nutrients (2024): updated grade limits for food and drinks', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10975142/' },
    { name: 'eClarion: reference for the 2023 calculation, including fats', url: 'https://www.eclarion.com/nutriscore-calculator/methodology/' },
    { name: 'Santé publique France: Nutri-Score', url: 'https://www.santepubliquefrance.fr/en/nutri-score' },
  ], checked: DAY,
  disclaimer: 'You’re responsible for the nutrition values and for registering before you use the logo.',
  related: ['eu-food-label-checklist', 'uk-front-of-pack-label-generator', 'uk-hfss-calculator', 'thumbnail-test'],
  cta: ['One letter can decide the front of your pack', 'If you’re reformulating, talk to us early. We’ll plan the design around the grade you’re heading for.'],
};
