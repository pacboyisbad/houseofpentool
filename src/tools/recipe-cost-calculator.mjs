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
    verdict: bad.length ? { tone: 'mid', text: `Skipped ${bad.length} line${bad.length > 1 ? 's' : ''} we couldn’t read, starting with “${bad[0]}”. Write it as name, grams, price per kg.` } : { text: `Your biggest cost is ${big.n.toLowerCase()}, at ${h.num(big.t / mat * 100 || 0)}% of the ingredients. A 10% price rise there adds ${$(big.t * 0.1 / packs)} to every pack.` },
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
    { in: {}, has: ['₹103.57', '₹207.14', '"35"', '82 g', '₹61.71', '8,832 g'] }, // 2160/35 + 1150/35 + 9; 9600×0.92 = 8832 = 35×250 + 82
    { in: { list: 'Sugar\t1,000\t50', loss: 0, net: 100, labour: 0, over: 0, pack: 1, goal: 0 }, has: ['₹6.00', '"10"'] }, // 1 kg at 50 = 10 packs of 5 + 1
    { in: { list: 'just words' }, has: ['couldn’t read'] },
  ],
  learn: `<h2>How to cost a recipe for selling, step by step</h2>
<p>The example is a batch of granola. The ingredients weigh 9,600 g and cost ₹2,160. In the oven you lose steam, and some sticks to the tray, so 8% disappears. That leaves 8,832 g, which fills 35 packs of 250 g with 82 g to spare.</p>
<p>Divide by 35, not by the 38 packs the raw weight suggests. Ingredients come to ₹61.71 a pack. Labour and gas add ₹32.86, and the pouch adds ₹9. Each pack costs ₹103.57. For a 50% margin you’d need to be paid ₹207.14, before tax and before any shop takes its share.</p>
<h2>Margin and mark-up get mixed up here all the time</h2>
<p>If you add 50% to ₹103.57 you get ₹155.36. That isn’t a 50% margin, it’s 33%. To hit a margin, divide the cost by one minus the margin. For 50%, that means dividing by 0.5.</p>
<h2>Costs people forget</h2>
<ul><li>Your own time. Put a wage on it even if you don’t draw one yet, or you’ll never be able to hire someone.</li><li>Trial batches, tasting packs and the ones that seal badly.</li><li>Lab tests and licences, which belong in a launch budget and not in a batch.</li><li>Buying in small lots. Cost the recipe at the price you pay now, then again at the 25 kg bag price, and you’ll see how much growing helps.</li></ul>`,
  faqs: [
    ['How do I find my weight loss?', 'Weigh everything going in and everything you pack at the end, for three batches. Loss % is the difference divided by what went in. Frying and drying lose far more than mixing.'],
    ['How do I enter eggs, water or anything not sold by the kilo?', 'Convert to grams and a price per kg. If an egg gives you 50 g and costs ₹7, that’s ₹140 per kg. Water has weight, so include it at a price of 0, because it counts in the batch weight before it boils off.'],
    ['Should I add wastage to the recipe or the pack?', 'Food lost in cooking goes in the loss box. Pouches spoiled while sealing go in the packaging cost. Keep them apart so you know which one to fix.'],
    ['Can I use litres?', 'Yes, if you treat 1 ml as 1 g for watery liquids. Oil is a little lighter and honey a good bit heavier, so weigh those.'],
  ],
  sources: [], checked: '29 December 2026',
  related: ['pack-size-price-calculator', 'margin-chain-calculator', 'packaging-cost-per-unit-calculator', 'break-even-calculator'],
  cta: ['Great recipe, plain jar', 'We turn kitchen-table food brands into packs that look right next to the big names.'],
};
