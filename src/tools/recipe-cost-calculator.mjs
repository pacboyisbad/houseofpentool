import { inject, cash, curField, colCss } from './_print-helpers.mjs';

function compute(v, h) {
  const $ = (x, d) => cash(x, v.cur, d == null ? 2 : d), bad = [], items = [];
  String(v.list || '').split(/\n/).forEach(l => {
    if (!l.trim()) return; const p = l.includes('\t') ? l.split('\t') : l.split(','), num = s => parseFloat(String(s).replace(/[^\d.]/g, '')), c = num(p[p.length - 1]), g = num(p[p.length - 2]);
    if (p.length < 3 || !isFinite(c) || !isFinite(g)) return bad.push(l.trim()); items.push({ n: p.slice(0, -2).join(',').trim() || 'Item', g, c, t: g / 1000 * c });
  });
  const G = items.reduce((s, i) => s + i.g, 0), mat = items.reduce((s, i) => s + i.t, 0), out = G * (1 - v.loss / 100), packs = v.net > 0 ? Math.floor(out / v.net + 1e-9) : 0, left = out - packs * v.net;
  if (!packs) return { headline: [{ label: 'Cost per pack', value: '–' }], verdict: { tone: 'mid', text: bad.length ? `We couldn’t read this line: ${bad[0]}. Write it as name, grams, price per kg.` : 'This batch doesn’t fill one pack yet. Add ingredients or make the pack smaller.' } };
  const one = mat / packs, mk = (v.labour + v.over) / packs, cost = one + mk + v.pack, price = v.goal < 100 ? cost / (1 - v.goal / 100) : 0, big = items.reduce((a, b) => b.t > a.t ? b : a), lossC = mat * v.loss / 100 / packs;
  return {
    headline: [{ label: 'Cost per pack', value: $(cost) }, { label: `Sell at, for ${h.num(v.goal, 1)}% margin`, value: $(price) }],
    stats: [{ label: 'Packs from this batch', value: h.num(packs) }, { label: 'Ingredients per pack', value: $(one) }, { label: 'Batch weight after losses', value: `${h.num(out)} g` }, { label: 'Left over', value: `${h.num(left)} g` }],
    verdict: bad.length ? { tone: 'mid', text: `Skipped ${bad.length} line${bad.length > 1 ? 's' : ''} we couldn’t read, starting with “${bad[0]}”. Write it as name, grams, price per kg.` } : { text: `${big.n} is your biggest cost at ${h.num(big.t / mat * 100 || 0)}% of the ingredients. A 10% price rise there adds ${$(big.t * 0.1 / packs)} to every pack.` },
    bars: { title: 'What one pack is made of', items: [{ label: 'Ingredients in the pack', value: one - lossC, keep: true }, { label: 'Lost in cooking and handling', value: lossC }, { label: 'Labour and running costs', value: mk }, { label: 'Packaging', value: v.pack }] },
    rowsTitle: 'Ingredients in one batch', rows: items.map(i => [`${i.n}, ${h.num(i.g, 1)} g`, $(i.t)]).concat([[`Total, ${h.num(G, 1)} g`, $(mat), 1]]),
  };
}

export default {
  slug: 'recipe-cost-calculator', short: 'Recipe cost calculator', card: 'Turn a batch recipe into the cost of one pack, with cooking loss, labour and packaging.',
  group: 'price', region: ['any'], color: 'lime', currency: 'INR', locale: 'en-IN',
  title: 'Recipe Cost Calculator for Packaged Food Brands',
  desc: 'Paste your batch recipe and get the cost per pack. Counts cooking loss, labour, running costs and packaging, then gives the selling price for your margin.',
  h1: ['Recipe cost', 'calculator.'],
  intro: 'Paste your recipe as it is on your sheet. You’ll see how many packs a batch really makes and what each one costs you.',
  style: colCss + '#list{min-height:170px;font-size:15px}',
  inputs: [
    { legend: 'One batch', fields: [
      curField('INR'),
      { id: 'list', label: 'Ingredients', help: 'One per line: name, grams used, price per kg. You can paste three columns from Excel', type: 'textarea', value: 'Rolled oats, 6000, 110\nAlmonds, 1200, 850\nJaggery, 1500, 80\nCocoa powder, 300, 900\nSunflower oil, 600, 150' },
      { id: 'loss', label: 'Weight lost while making it (%)', help: 'Steam, trays, crumbs, tasting', type: 'number', value: 8, min: 0, max: 95 },
      { id: 'labour', label: 'Labour for this batch', type: 'number', value: 900, min: 0 },
      { id: 'over', label: 'Gas, power and rent for this batch', type: 'number', value: 250, min: 0 },
    ] },
    { legend: 'One pack', fields: [
      { id: 'net', label: 'Net weight (g)', type: 'number', value: 250, min: 1 },
      { id: 'pack', label: 'Packaging per pack', help: 'Pouch, label, share of the carton', type: 'number', value: 9, min: 0 },
      { id: 'goal', label: 'Margin you want (%)', help: 'Before tax and before any shop’s cut', type: 'number', value: 50, min: 0, max: 95 },
    ] },
  ],
  compute: inject(compute, cash),
  tests: [
    { in: {}, has: ['₹106.71', '₹213.43', '"35"', '82 g', '₹64.', '8,832 g'] },
    { in: { list: 'Sugar\t1,000\t50', loss: 0, net: 100, labour: 0, over: 0, pack: 1, goal: 0 }, has: ['₹6.00', '"10"'] }, // 1 kg at 50 = 10 packs of 5 + 1
    { in: { list: 'just words' }, has: ['couldn’t read'] },
  ],
  learn: 'TBD', faqs: [],
  sources: [], checked: '29 December 2026',
  related: ['pack-size-price-calculator', 'margin-chain-calculator', 'packaging-cost-per-unit-calculator', 'break-even-calculator'],
  cta: ['Great recipe, plain jar', 'We turn kitchen-table food brands into packs that look right next to the big names.'],
};
