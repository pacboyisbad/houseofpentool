import { inject, cash, curField, r2, colCss } from './_print-helpers.mjs';

function compute(v, h) {
  const $ = (x, d) => cash(x, v.cur, d == null ? 2 : d), net = p => p / (1 + v.tax / 100) * (1 - v.trade / 100);
  const mk = (n, g, p, k) => { const got = net(p), cost = g / 100 * v.prod + k, pr = got - cost; return { n, g, p, on: g > 0 && p > 0, per: g ? p / g * 100 : 0, got, cost, pr, m: got ? pr / got * 100 : 0, p100: g ? pr / g * 100 : 0 }; };
  const L = [mk('Small', v.g1, v.p1, v.k1), mk('Large', v.g2, v.p2, v.k2), mk('Multipack', v.g3 * v.n3, v.p3, v.k3)].filter(x => x.on), a = L[0];
  if (!a) return { headline: [{ label: 'Result', value: 'Type a pack' }], verdict: { tone: 'mid', text: 'Give at least one pack a size and a price.' } };
  const save = x => a.per ? (1 - x.per / a.per) * 100 : 0, best = L.reduce((s, x) => x.pr > s.pr ? x : s, a), cheap = L.reduce((s, x) => x.per < s.per ? x : s, a), loss = L.find(x => x.pr < 0), worse = L.find(x => x !== a && x.per > a.per * 1.001), thin = L.find(x => x !== a && x.pr < a.pr), eq = x => a.pr > 0 ? r2(x.pr / a.pr) : 0;
  const sp = s => { const n = s < -0.05 ? `${h.pct(-s, 0)} dearer` : s < 0.05 ? 'Same' : `${h.pct(s, 0)} cheaper`; return n; };
  const nm = x => x.n === 'Multipack' ? 'multipack' : x.n.toLowerCase() + ' pack';
  const verdict = loss ? { tone: 'bad', text: `You lose ${$(-loss.pr)} on every ${nm(loss)}. Raise its price or cut its cost before you launch it.` }
    : worse ? { tone: 'mid', text: `Your ${nm(worse)} costs more per 100 ${v.unit} than the small one. Shoppers do check, and unit prices make it easy to spot.` }
    : thin ? { tone: 'mid', text: `You make less money on the ${nm(thin)} than on one small pack. The discount is too deep.` }
    : { text: `The ${nm(best)} earns you the most per sale${best !== a && a.pr > 0 ? `, as much as ${eq(best)} small packs` : ''}. ${cheap !== a ? `Shoppers save ${h.pct(save(cheap), 0)} per 100 ${v.unit} on the ${nm(cheap)}.` : ''}` };
  return {
    headline: [{ label: 'Best earner per sale', value: `${best.n}, ${$(best.pr)}` }, { label: 'Best deal for shoppers', value: `${cheap.n}, ${$(cheap.per)} per 100 ${v.unit}` }],
    verdict,
    html: `<div class="card"><h2>Pack against pack</h2><div class="scroll"><table class="lt" style="margin-bottom:0"><thead><tr><th></th>${L.map(x => `<th>${x.n}<br>${h.num(x.g)} ${v.unit}</th>`).join('')}</tr></thead><tbody>${[['Shelf price', x => $(x.p)], [`Price per 100 ${v.unit}`, x => $(x.per)], ['Against the small pack', x => x === a ? '–' : sp(save(x))], ['You’re paid', x => $(x.got)], ['Product and pack cost', x => $(x.cost)], ['Your profit per sale', x => $(x.pr)], ['Your margin', x => h.pct(x.m)], [`Profit per 100 ${v.unit}`, x => $(x.p100)]].map(([l, f]) => `<tr><th>${l}</th>${L.map(x => `<td>${f(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`,
  };
}
const pk = (i, name, g, p, k, extra = []) => ({ legend: name, fields: [{ id: 'g' + i, label: i === 3 ? 'Size of each pack inside (g or ml)' : 'Contents (g or ml)', type: 'number', value: g, min: 0 }, ...extra, { id: 'p' + i, label: 'Shelf price', type: 'number', value: p, min: 0 }, { id: 'k' + i, label: 'Packaging cost', help: i === 3 ? 'All the packs plus the outer sleeve' : '', type: 'number', value: k, min: 0 }] });

export default {
  slug: 'pack-size-price-calculator', short: 'Pack size and price calculator', card: 'Compare a small pack, a large pack and a multipack for shopper savings and your profit.',
  group: 'price', region: ['any'], color: 'sun', currency: 'INR', locale: 'en-IN',
  title: 'Pack Size Price Calculator: Single, Large or Multipack',
  desc: 'Compare small, large and multipack prices side by side. See price per 100 g, what shoppers save, your margin, and which pack earns you the most per sale.',
  h1: ['Pack size', 'and price calculator.'],
  intro: 'Bigger pack, lower price per gram, happier shopper. But who’s paying for that discount? Put your packs side by side and check.',
  style: colCss + '.lt{font-size:15px}.heads b{font-size:clamp(19px,2vw,28px)}',
  inputs: [
    { legend: 'Shared numbers', fields: [
      curField('INR'),
      { id: 'unit', label: 'Sold by', type: 'select', value: 'g', options: [['g', 'Weight (g)'], ['ml', 'Volume (ml)']] },
      { id: 'prod', label: 'Product cost per 100 g or ml', help: 'What’s inside, without the pack', type: 'number', value: 16, min: 0 },
      { id: 'tax', label: 'Tax inside the shelf price (%)', type: 'number', value: 5, min: 0, max: 50 },
      { id: 'trade', label: 'Shop, distributor or platform takes (%)', type: 'number', value: 30, min: 0, max: 95 },
    ] },
    pk(1, 'Small pack', 100, 60, 4), pk(2, 'Large pack', 250, 135, 6.5),
    pk(3, 'Multipack', 100, 165, 15, [{ id: 'n3', label: 'Packs inside', type: 'number', value: 3, min: 1, max: 100, step: 1 }]),
  ],
  compute: inject(compute, cash, r2),
  tests: [
    { in: {}, has: ['Multipack, ₹47.00', 'Large, ₹54.00 per 100 g', '₹20.00', '₹43.50', '10% cheaper', '8% cheaper'] }, // 60/1.05×.7 = 40 − 20; 90 − 46.5; 110 − 63
    { in: { p2: 160 }, has: ['costs more per 100 g'] },
    { in: { p3: 90 }, has: ['You lose ₹3.00'] }, // 90/1.05×0.7 = 60, less 63
    { in: { p3: 100 }, has: ['discount is too deep', '₹3.67'] },
  ],
  learn: `<h2>What the three packs are really telling you</h2>
<p>In the example a 100 g pack sells for ₹60, a 250 g pack for ₹135 and a pack of three for ₹165. After 5% tax and a 30% trade cut, you’re paid ₹40, ₹90 and ₹110. Take off the product and the packaging, and you keep ₹20, ₹43.50 and ₹47.</p>
<p>So the multipack makes the most money per sale. Yet its margin is the lowest of the three, 42.7% against 50%, because you’re paying for three pouches and a sleeve. Both things are true. If each order costs you the same to pick and ship, chase profit per sale. If your money is stuck in stock, chase margin.</p>
<h2>How big should the discount be?</h2>
<p>Shoppers need a reason to spend more today. The 250 g pack here is 10% cheaper per 100 g than the small one, which is easy to notice. Before you go deeper, look at the row called “Profit per 100 g”. That’s what each gram stops earning when a regular buyer moves up a size.</p>
<h2>Watch the price per gram, because shoppers can see it</h2>
<p>In India the pack itself has to carry a unit price: per gram below 1 kg, per kilogram above it, and per millilitre or litre for liquids. Many supermarkets elsewhere print it on the shelf label. If your large pack works out dearer per gram, someone will post a photo of it.</p>`,
  faqs: [
    ['Why would a small pack cost more per gram?', 'The pouch, filling and handling cost nearly the same for 100 g as for 250 g. On a small pack that cost sits on fewer grams, so the price per gram has to be higher.'],
    ['When does a small trial pack make sense?', 'When people don’t know you yet. A low price on the shelf gets the first purchase, even with a thin margin. Just don’t let it become the pack your regulars live on.'],
    ['Is a multipack better than a large pack?', 'It suits food that goes stale after opening, lunch boxes and mixed flavours. It costs more to pack. If your product keeps well after opening, the large pack usually earns more per gram.'],
    ['Can I shrink the pack and keep the price?', 'You can, but the unit price goes up in plain sight, and people notice when a familiar pack feels lighter. If you must, say so on the pack and change the design at the same time.'],
  ],
  sources: [{ name: 'India: Legal Metrology (Packaged Commodities) Rules, unit sale price', url: 'https://www.khaitanco.com/sites/default/files/2026-03/Legal%20Metrology%20%28Packaged%20Commodities%29%20Rules%202011.pdf' }], checked: '29 December 2026',
  related: ['recipe-cost-calculator', 'margin-chain-calculator', 'packaging-cost-per-unit-calculator', 'pouch-size-calculator'],
  cta: ['One range, clear sizes', 'We design pack families where shoppers can spot the size and flavour without reading a word.'],
};
