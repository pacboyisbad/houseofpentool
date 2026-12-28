import { UK, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  const drink = v.type === 'drink', sg = drink ? Math.max(.5, v.sg) : 1, over = (x, L) => L.filter(t => x > t + 1e-9).length, step = (a, n = 10) => Array.from({ length: n }, (_, i) => +(a * (i + 1)).toFixed(4));
  const S = o => {
    const x = { kj: v.kj, sat: v.sat, sug: v.sug, salt: v.salt, fib: v.fib, pro: v.pro, fvn: v.fvn, ...o }, d = y => y / sg, na = x.salt * 400;
    const A = [over(d(x.kj), step(335)), over(d(x.sat), step(1)), over(d(x.sug), step(4.5)), over(d(na), step(90))], a = A.reduce((p, q) => p + q, 0);
    const f = x.fvn > 80 ? 5 : x.fvn > 60 ? 2 : x.fvn > 40 ? 1 : 0, fi = over(d(x.fib), v.fm === 'aoac' ? [.9, 1.9, 2.8, 3.7, 4.7] : [.7, 1.4, 2.1, 2.8, 3.5]), p0 = over(d(x.pro), [1.6, 3.2, 4.8, 6.4, 8]), block = a >= 11 && f < 5, p = block ? 0 : p0;
    return { A, a, f, fi, p, p0, block, s: a - f - fi - p };
  };
  const r = S({}), lim = drink ? 1 : 4, fail = r.s >= lim, inCat = v.cat !== 'none', fix = [];
  if (fail) [['sug', 'sugars', 'g', .1], ['sat', 'saturates', 'g', .1], ['salt', 'salt', 'g', .01]].forEach(([id, name, u, st]) => { const max = v[id]; for (let i = Math.floor(max / st); i >= 0; i--) if (S({ [id]: i * st }).s < lim) { if (i * st < max) fix.push(`Cut ${name} from ${h.num(max, 2)}${u} to ${h.num(i * st, 2)}${u} per 100${drink ? 'ml' : 'g'}`); break; } });
  if (fail && v.fvn <= 80 && S({ fvn: 81 }).s < lim) fix.push('Take fruit, vegetables and nuts above 80% of the recipe');
  const hit = fail && inCat;
  return {
    headline: [{ label: 'Nutrient profile score', value: h.num(r.s), bad: fail }, { label: 'Result', value: fail ? 'HFSS' : 'Not HFSS', bad: fail }],
    stats: [{ label: 'A points (negatives)', value: String(r.a) }, { label: 'C points (credits)', value: String(r.f + r.fi + r.p) }, { label: drink ? 'Drinks fail at' : 'Food fails at', value: lim + ' or more' }],
    verdict: !fail ? { text: `Passes with ${h.num(lim - 1 - r.s)} point${lim - 1 - r.s === 1 ? '' : 's'} to spare. The promotion and advertising limits don’t apply to it.` } : !inCat ? { tone: 'mid', text: 'It scores as less healthy, but your category isn’t on the government list, so the promotion and TV or online ad rules don’t catch it.' } : { tone: 'bad', text: 'It scores as less healthy and its category is on the list. See what that restricts below.' },
    html: `<div class="card"><h2>${hit ? 'What it stops you doing' : 'What the rules would restrict'}</h2><ul class="dots">${hit ? `<li><b>In shops in England:</b> no entrances, aisle ends or checkouts in stores of 2,000 sq ft or more, if the retailer has 50 or more staff. The same goes for the key pages of its website.</li><li><b>Volume deals:</b> no “3 for 2”, “buy one get one free” or “25% extra free” at those retailers. A plain price cut is still allowed.</li><li><b>Ads:</b> no TV ads before 9pm and no paid online ads across the UK, if your business has 250 or more staff.${v.staff ? '' : ' You told us you’re smaller, so this one doesn’t apply to you.'}</li>` : '<li>Nothing for this product today. Keep the calculation on file, because retailers ask for it.</li>'}</ul></div>${fix.length ? `<div class="card"><h2>One change that would pass it</h2><ul class="dots">${fix.map(x => `<li>${x}</li>`).join('')}</ul><p class="note">Each line works alone, with everything else unchanged. Cutting sugar or fat also changes the energy, which can help further.</p></div>` : fail ? '<div class="card"><h2>What would pass it</h2><p>No single cut to sugar, saturates or salt gets you there. You’d need to change two or more together.</p></div>' : ''}`,
    rowsTitle: 'Points', rows: [['Energy', String(r.A[0])], ['Saturates', String(r.A[1])], ['Sugars', String(r.A[2])], ['Salt (as sodium)', String(r.A[3])], ['Fruit, veg and nuts', h.num(-r.f)], ['Fibre', h.num(-r.fi)], ['Protein' + (r.block && r.p0 ? ' (blocked, 11+ A points)' : ''), h.num(-r.p)], ['Score', h.num(r.s), 1]],
  };
}
const n = (id, label, value, help, max) => ({ id, label, type: 'number', value, min: 0, ...(help ? { help } : {}), ...(max ? { max } : {}) });
const inputs = [
  { legend: 'Your product', fields: [
    { id: 'type', label: 'Type', type: 'select', value: 'food', options: [['food', 'Food (values per 100 g)'], ['drink', 'Drink (values per 100 ml)']] },
    { id: 'cat', label: 'Category', type: 'select', value: 'bars', options: [['bars', 'Sweet biscuits and cereal, nut or seed bars'], ['snack', 'Crisps and savoury snacks'], ['cereal', 'Breakfast cereal, granola, porridge'], ['conf', 'Chocolate and sweets'], ['ice', 'Ice cream and frozen desserts'], ['cake', 'Cakes and cupcakes'], ['morning', 'Croissants, scones and morning goods'], ['pud', 'Desserts and puddings'], ['yog', 'Sweetened yoghurt and fromage frais'], ['soft', 'Soft drinks with added sugar'], ['pizza', 'Pizza'], ['potato', 'Chips, fries and wedges'], ['meal', 'Ready meals, sandwiches, breaded or battered food'], ['none', 'None of these (sauces, nuts, cheese, spreads and so on)']] },
    { id: 'sg', label: 'Weight of 1 ml in grams', help: 'About 1.04 for a juice drink. The score is worked out per 100 g', type: 'number', value: 1.04, min: .5, max: 1.6, show: v => v.type === 'drink' },
    { id: 'staff', label: 'My business has 250 or more staff', type: 'check', value: false },
  ] },
  { legend: 'Nutrition values', fields: [n('kj', 'Energy (kJ)', 1504), n('sat', 'Saturates (g)', 1.4), n('sug', 'Total sugars (g)', 35.7), n('salt', 'Salt (g)', 0), n('fib', 'Fibre (g)', 4.8), { id: 'fm', label: 'Fibre method', type: 'select', value: 'aoac', options: [['aoac', 'AOAC (what UK labels use)'], ['nsp', 'NSP']] }, n('pro', 'Protein (g)', 4.3), n('fvn', 'Fruit, vegetables and nuts (%)', 46, 'Count dried fruit twice, in both halves of the sum', 100)] },
];
const at = o => compute(defaults(inputs, o), UK);
export default {
  slug: 'uk-hfss-calculator', short: 'HFSS calculator (UK)', card: 'Score your product, see if it’s HFSS, what that restricts and the cut that would pass it.',
  group: 'law', region: ['uk'], currency: 'GBP', locale: 'en-GB', color: 'rose',
  title: 'HFSS Calculator UK: Nutrient Profile Score Check',
  desc: 'Free HFSS calculator using the UK nutrient profiling model. Get your score, a pass or fail, what it restricts in shops and ads, and the change that would pass.',
  h1: ['HFSS calculator', '(UK).'],
  intro: 'Type the numbers from your nutrition table. You’ll get the official score, whether the promotion and advertising rules catch you, and what you’d have to change to pass.',
  inputs, compute,
  tests: [
    // All five from the government’s technical guidance
    { in: {}, has: ['"Nutrient profile score","value":"6"', '"12"', 'blocked'] }, // fruit and nut bar: A 12, C 6
    { in: { kj: 459, sat: 1.8, sug: 13.4, salt: 0, fvn: 8, fib: .6, pro: 6.5, cat: 'yog' }, has: ['"value":"0"', 'Not HFSS'] },
    { in: { kj: 741, sat: 6.1, sug: 18.7, salt: .15, fvn: 0, fib: 0, fm: 'nsp', pro: 3.6, cat: 'ice' }, has: ['"value":"12"'] },
    { in: { kj: 155, sat: .4, sug: 3.6, salt: 1.1775, fvn: 0, fib: .2, pro: .3, cat: 'none' }, has: ['"value":"5"', 'isn’t on the government list'] },
    { in: { type: 'drink', sg: 1, kj: 184, sat: 0, sug: 10.3, salt: 0, fvn: 15, fib: 0, pro: .1, cat: 'soft' }, has: ['"value":"2"', '"HFSS"'] },
  ],
  learn: `<h2>How the score works</h2>
<p>You collect up to 10 points each for energy, saturates, sugars and sodium per 100 g. Those are A points. Then you subtract C points, up to 5 each, for fruit, vegetables and nuts, for fibre and for protein. Food at 4 or more is “less healthy”, which is what HFSS means in law. Drinks fail at 1.</p>
${table('Points per 100 g', ['Nutrient', 'One point for every', 'Points stop at'], [['Energy', '335 kJ', 'Over 3,350 kJ'], ['Saturates', '1 g', 'Over 10 g'], ['Sugars', '4.5 g', 'Over 45 g'], ['Salt', '0.225 g (90 mg sodium)', 'Over 2.25 g']])}
<h2>The rule that catches protein bars and nuts</h2>
<p>Once a product reaches 11 A points, protein stops counting, unless fruit, vegetables and nuts score the full 5. That’s why a bar with plenty of protein can still fail. The starting numbers above are the government’s own example, a fruit and nut bar. It has 12 A points, takes off 1 for fruit and nuts and 5 for fibre, and gets nothing for protein. Final score: 6.</p>
<h2>Scoring HFSS doesn’t always restrict you</h2>
<p>The limits only bite if your product is also in one of 13 listed categories. Olive oil, cheese and peanut butter can score badly and still sit on an aisle end. For ads, your company also has to have 250 or more staff. Shop rules work differently: they depend on the retailer’s size, so a tiny brand on a supermarket shelf is still caught.</p>
<h2>A tougher model is on its way</h2>
<p>The government consulted from March to June 2026 on moving these rules to a newer nutrient model that looks at free sugars. It proposes giving businesses 12 months after the result. We found no start date yet. If you’re reformulating a granola or yoghurt now, leave yourself more than one point of headroom.</p>`,
  faqs: [
    ['My label shows salt, not sodium. Is that a problem?', 'No. We convert it for you. Divide salt by 2.5 to get sodium, so 1 g of salt is 400 mg.'],
    ['How do I work out the fruit, vegetable and nut percentage?', 'Use the raw recipe weight. Dried fruit and vegetables count double, and so does tomato purée. Add the doubled weight to both the top and the bottom of the fraction.'],
    ['Can I still print “33% extra free” on the pack?', 'Not for restricted products sold through shops that are covered. Volume deals ended on 1 October 2025, and packs already printed with them could only be sold until 30 September 2026.'],
    ['Is the rule the same in Scotland and Wales?', 'The advertising rules are UK-wide. The shop rules on this page are England’s. Scotland and Wales have their own regulations, so check those before you plan a national promotion.'],
  ],
  sources: [
    { name: 'UK Government: nutrient profiling technical guidance (PDF)', url: 'https://assets.publishing.service.gov.uk/media/695e87982a4a53b73d513855/NutrientProfilingModel_2004_2005_TechnicalGuidance.pdf' },
    { name: 'GOV.UK: promotions by location and volume price, guidance', url: 'https://www.gov.uk/government/publications/restricting-promotions-of-products-high-in-fat-sugar-or-salt-by-location-and-by-volume-price/restricting-promotions-of-products-high-in-fat-sugar-or-salt-by-location-and-by-volume-price-implementation-guidance' },
    { name: 'GOV.UK: advertising restrictions, products in scope', url: 'https://www.gov.uk/government/publications/restricting-advertising-of-less-healthy-food-or-drink-on-tv-and-online-products-in-scope/restricting-advertising-of-less-healthy-food-or-drink-on-tv-and-online-products-in-scope' },
    { name: 'GOV.UK: consultation on the new nutrient model', url: 'https://www.gov.uk/government/consultations/applying-the-new-npm-to-advertising-and-promotions-restrictions/applying-the-new-npm-to-advertising-and-promotions-restrictions' },
  ], checked: DAY,
  disclaimer: 'You’re responsible for the nutrition values. Retailers usually want the score backed by a lab or a nutritionist.',
  related: ['uk-front-of-pack-label-generator', 'nutri-score-calculator', 'eu-food-label-checklist', 'thumbnail-test'],
  cta: ['No aisle end? The pack has to work harder', 'When you can’t buy a prime spot, the design does the stopping. That’s our job.'],
};
