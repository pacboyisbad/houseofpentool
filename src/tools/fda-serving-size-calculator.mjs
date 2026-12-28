import { US, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  // reference amount, unit, how it is measured: piece, cup, tbsp, tsp, fl oz or a fixed spoon/cup measure
  const T = { chips: [30, 'g', 'cup'], crackers: [30, 'g', 'piece'], cookies: [30, 'g', 'piece'], brownie: [40, 'g', 'piece'], muffin: [110, 'g', 'piece'], bread: [50, 'g', 'piece'], cereal: [40, 'g', 'cup'], heavycereal: [60, 'g', 'cup'], nuts: [30, 'g', 'cup'], jerky: [30, 'g', 'piece'], candy: [30, 'g', 'piece'], hard: [15, 'g', 'piece'], driedfruit: [40, 'g', 'cup'], yogurt: [170, 'g', 'cup'], cheese: [30, 'g', 'piece'], soup: [245, 'g', 'cup'], pastasauce: [125, 'g', 'cup'], dressing: [30, 'g', 'tbsp'], mayo: [15, 'g', 'tbsp'], nutbutter: [2, 'tbsp', 'tbsp'], dip: [2, 'tbsp', 'tbsp'], bbq: [2, 'tbsp', 'tbsp'], ketchup: [1, 'tbsp', 'tbsp'], honey: [1, 'tbsp', 'tbsp'], oil: [1, 'tbsp', 'tbsp'], hotsauce: [1, 'tsp', 'tsp'], frozen: [140, 'g', 'piece'], soda: [360, 'mL', 'floz'], juice: [240, 'mL', 'floz'] };
  const [amt, unit, how] = T[v.food], liquid = how === 'floz', spoon = unit === 'tbsp' || unit === 'tsp', racc = spoon ? amt * v.meas : amt, U = liquid ? 'mL' : 'g', net = v.net, pct = racc ? net / racc * 100 : 0;
  const w = x => (x < 2 ? h.num(x, 1) : x < 5 ? h.num(Math.round(x * 2) / 2, 1) : h.num(x)) + U, piece = Math.max(v.piece, .01), pl = n => h.num(n) + (n === 1 ? ' piece' : ' pieces');
  const frac = { .125: '1/8', .25: '1/4', .3333: '1/3', .5: '1/2', .6667: '2/3', .75: '3/4' }, show = n => { const a = Math.floor(n + 1e-6), f = n - a, k = Object.keys(frac).find(x => Math.abs(x - f) < .01); return (a || !k ? a : '') + (k ? (a ? ' ' : '') + frac[k] : ''); };
  const near = (x, L) => L.reduce((a, b) => Math.abs(b - x) < Math.abs(a - x) - 1e-9 ? b : a);
  let s, label, why;
  if (how === 'piece') { const r = piece / racc; if (r <= .5) { const n = Math.max(1, Math.round(racc / piece)); s = n * piece; label = pl(n); why = `Each piece is half the reference amount or less, so you use the number of whole pieces closest to ${racc} g.`; } else if (r < .67) { s = piece; label = '1 piece'; why = `A piece is between 50% and 67% of the reference amount. You may choose 1 piece or 2 pieces (${w(piece * 2)}).`; } else if (r < 2) { s = piece; label = '1 piece'; why = 'A piece is 67% to under 200% of the reference amount, so one piece is the serving.'; } else { const n = Math.max(2, Math.round(piece / racc)); s = piece / n; label = `1/${n} piece`; why = r <= 3 ? 'One piece is 200% to 300% of the reference amount, so the serving is a fraction and you add a column for the whole piece.' : 'One piece is more than three times the reference amount, so the serving is a fraction of it.'; } }
  else if (liquid) { s = racc; label = h.num(racc / 30) + ' fl oz'; why = 'Drinks use the reference amount as the serving, shown in fluid ounces.'; }
  else { const m = Math.max(v.meas, .01), q = racc / m, cups = []; for (let i = 1; i <= 24; i++) cups.push(i / 4, +(i / 3).toFixed(4)); const n = near(q, how === 'cup' ? cups : how === 'tbsp' ? [1, 1.3333, 1.5, 1.6667, 2, 3] : [.125, .25, .5, .75, 1, 2]); s = n * m; label = show(n) + ' ' + how + (how === 'cup' && n > 1 ? 's' : ''); why = `The household measure closest to ${spoon ? amt + ' ' + unit : racc + ' g'} that FDA allows on a label.`; }
  const one = v.solo && pct < 200, dual = v.solo && pct >= 200 && pct <= 300; if (one) { s = net; label = '1 container'; why = 'It’s sold individually and holds less than 200% of the reference amount, so the whole pack is one serving.'; }
  const raw = s ? net / s : 0, sv = one ? 1 : raw >= 2 && raw <= 5 ? Math.round(raw * 2) / 2 : Math.max(1, Math.round(raw)), ab = !one && Math.abs(sv - raw) > .001;
  const unitDual = how === 'piece' && !one && piece / racc >= 2 && piece / racc <= 3, col = dual || unitDual;
  return {
    headline: [{ label: 'Serving size', value: `${label} (${w(s)})` }, { label: 'Servings per container', value: (ab ? 'About ' : '') + h.num(sv, 1) }],
    stats: [{ label: 'FDA reference amount', value: spoon ? `${amt} ${unit} (${w(racc)})` : racc + ' ' + U }, { label: 'Pack against reference', value: h.pct(pct, 0) }, { label: 'Dual column', value: col ? 'Required' : one && pct >= 150 ? 'Optional' : 'Not needed' }],
    verdict: col ? { tone: 'mid', text: dual ? `You need two columns: one per serving and one for the whole pack. Go to ${h.num(Math.ceil(racc * 2) - 1)} ${U} or less and it becomes a single serving with one column.` : 'You need a second column for one whole piece.' } : one && pct >= 150 ? { text: 'One column is enough. You may add a second one per household measure if you want to show smaller numbers.' } : { text: 'One column is enough for this pack.' },
    rows: [['Net contents', h.num(net, 1) + ' ' + U], ['200% of the reference amount', h.num(racc * 2, 1) + ' ' + U], ['300% of the reference amount', h.num(racc * 3, 1) + ' ' + U], ['Exact servings', h.num(raw, 2)], ['Servings on the label', (ab ? 'About ' : '') + h.num(sv, 1)]],
    html: `<div class="card"><h2>Why this serving</h2><p>${why}</p></div>`,
  };
}
const inputs = [
  { legend: 'Your food', fields: [
    { id: 'food', label: 'Which is closest?', type: 'select', value: 'chips', options: [['chips', 'Chips, popcorn, pretzels, puffs (30 g)'], ['crackers', 'Snack crackers (30 g)'], ['cookies', 'Cookies (30 g)'], ['brownie', 'Brownies (40 g)'], ['muffin', 'Muffins, bagels, toaster pastries (110 g)'], ['bread', 'Bread and rolls (50 g)'], ['cereal', 'Cereal, 20 to under 43 g a cup (40 g)'], ['heavycereal', 'Granola and heavy cereal, 43 g+ a cup (60 g)'], ['nuts', 'Nuts and seeds (30 g)'], ['nutbutter', 'Nut butter (2 tbsp)'], ['jerky', 'Jerky (30 g)'], ['candy', 'Chocolate and most candy (30 g)'], ['hard', 'Hard candy (15 g)'], ['driedfruit', 'Dried fruit (40 g)'], ['yogurt', 'Yogurt (170 g)'], ['cheese', 'Cheese (30 g)'], ['soup', 'Soup (245 g)'], ['frozen', 'Pizza, burritos, sandwiches (140 g)'], ['pastasauce', 'Pasta sauce (125 g)'], ['dressing', 'Salad dressing (30 g)'], ['mayo', 'Mayonnaise and sandwich spread (15 g)'], ['dip', 'Dips and salsa (2 tbsp)'], ['bbq', 'Barbecue and dipping sauce (2 tbsp)'], ['ketchup', 'Ketchup, soy sauce, vinegar (1 tbsp)'], ['hotsauce', 'Hot sauce and mustard (1 tsp)'], ['honey', 'Honey, jam, jelly (1 tbsp)'], ['oil', 'Oil and butter (1 tbsp)'], ['soda', 'Soda, water, energy drinks, sweet tea (12 fl oz)'], ['juice', 'Juice and milk drinks (8 fl oz)']] },
    { id: 'net', label: 'Net contents of the pack (g, or mL for drinks)', type: 'number', value: 75, min: 1 },
    { id: 'solo', label: 'It’s sold on its own', help: 'Not a small pack inside a bigger one', type: 'check', value: true },
  ] },
  { legend: 'How people measure it', fields: [
    { id: 'piece', label: 'Weight of one piece (g)', type: 'number', value: 12, min: .1, show: v => /crackers|cookies|brownie|muffin|bread|jerky|candy|hard|cheese|frozen/.test(v.food) },
    { id: 'meas', label: 'Weight of one cup, tablespoon or teaspoon (g)', help: 'Cup for snacks, cereal, yogurt and soup. Tablespoon for spreads and sauces. Teaspoon for hot sauce', type: 'number', value: 25, min: .1, show: v => /chips|cereal|nuts|nutbutter|driedfruit|yogurt|soup|pastasauce|dressing|mayo|dip|bbq|ketchup|hotsauce|honey|oil/.test(v.food) },
  ] },
];
const at = o => compute(defaults(inputs, o), US);
export default {
  slug: 'fda-serving-size-calculator', short: 'FDA serving size calculator', card: 'Serving size, servings per container and whether you need a dual-column label.',
  group: 'law', region: ['us'], currency: 'USD', locale: 'en-US', color: 'sun',
  title: 'FDA Serving Size Calculator With Dual Column Check',
  desc: 'Find the FDA reference amount for your food, the right serving size and servings per container, and whether your pack needs a dual-column Nutrition Facts label.',
  h1: ['FDA serving size', 'calculator.'],
  intro: 'You don’t get to choose your serving size. FDA sets a reference amount for each kind of food, and your pack size decides the rest. Type yours to see what the label must say.',
  inputs, compute,
  tests: [
    { in: { food: 'chips', net: 75 }, has: ['250%', 'Required', 'About 2.5'] }, // FDA’s example: a 75 g bag of chips needs two columns
    { in: { food: 'soda', net: 600 }, has: ['1 container (600mL)', '167%', 'Optional', '"1"'] }, // FDA’s example: 20 oz soda is one serving
    { in: { food: 'cookies', net: 340, piece: 12, solo: true }, has: ['3 pieces (36g)', '"About 9"', 'Not needed'] }, // 30/12 = 2.5, halves round up; 340/36 = 9.4
    { in: { food: 'nutbutter', net: 454, meas: 16 }, has: ['2 tbsp (32g)', '"About 14"'] },
    { in: { food: 'brownie', net: 400, piece: 100 }, has: ['1/3 piece', 'Required'] }, // 250% of 40 g
  ],
  learn: `<h2>The three pack sizes that change your label</h2>
<p>Everything hangs on one ratio: net contents divided by FDA’s reference amount for that food. Here’s how it plays out for a bag of chips, where the reference amount is 30 g.</p>
${table('Chips sold individually, 25 g to a cup', ['Bag', 'Against reference', 'Serving size', 'Servings', 'Second column'], [28, 50, 59, 75, 100].map(n => { const r = at({ net: n }); return [n + ' g', r.stats[1].value, r.headline[0].value, r.headline[1].value, r.stats[2].value]; }))}
<p>A 59 g bag shows one set of numbers for the whole bag. A 60 g bag hits 200% and needs two columns, which eats a big part of a small back panel. If you’re near a line, choose the bag size with the label in mind.</p>
<h2>When the food comes in pieces</h2>
<p>If a piece weighs half the reference amount or less, count the whole pieces closest to it. A 12 g cookie against a 30 g reference gives 2.5, and halves round up, so the serving is 3 cookies (36 g). If a piece weighs 67% to under 200%, one piece is the serving. Between 50% and 67%, you can pick one or two.</p>
<h2>Rounding servings per container</h2>
<p>Round to the nearest whole number. Between 2 and 5 servings, round to the nearest half. When you’ve rounded, put “about” in front. A 340 g box with 36 g servings holds 9.44, so it reads “about 9 servings”.</p>`,
  faqs: [
    ['Can I use a smaller serving to make the calories look better?', 'No. That’s exactly what the reference amounts are there to stop. A 20 oz soda has to list the whole bottle as one serving because it’s only 167% of the 12 oz reference amount.'],
    ['My product isn’t in the list. What now?', 'The full table in 21 CFR 101.12(b) covers far more foods. Pick the category that matches how people eat your product, not what you’d like to compete with. If two fit, ask a labeling consultant or write to FDA.'],
    ['Do multipacks need the single-serving rule?', 'The outer box has its own numbers. The under-200% rule is for products packaged and sold individually, so untick that box when the small pack is only sold inside a bigger one.'],
    ['Is there a way out of the second column?', 'There are exemptions, including one for labels small enough to use the tabular or linear format. For most other packs the practical way out is changing the fill weight.'],
  ],
  sources: [
    { name: '21 CFR 101.9, serving sizes and dual columns (govinfo.gov)', url: 'https://www.govinfo.gov/content/pkg/CFR-2022-title21-vol2/pdf/CFR-2022-title21-vol2-sec101-9.pdf' },
    { name: '21 CFR 101.12(b) Table 2, reference amounts', url: 'https://www.env.nm.gov/cannabis-hemp/wp-content/uploads/sites/34/2026/01/21-CFR-101.12-Table-2.pdf' },
    { name: 'FDA: serving size and dual-column guidance with examples', url: 'https://fda.gov/media/133699/download' },
  ], checked: DAY,
  disclaimer: 'For the general food supply only. Foods for infants and children under 4 use different amounts. You’re responsible for the final label, so have it checked before you print.',
  related: ['nutrition-facts-label-generator', 'us-food-label-checklist', 'cpg-velocity-calculator', 'dieline-generator'],
  cta: ['Pick the pack size and the design together', 'We work out what fits on the panel before anyone falls in love with a pouch that’s too small.'],
};
