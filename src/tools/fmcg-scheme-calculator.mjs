import { n, s, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'fmcg-scheme-calculator', short: 'FMCG trade scheme calculator',
  card: 'What “buy 10 get 1 free” really costs you, and how much more you must sell to break even.',
  group: 'price', region: ['any', 'in'], currency: 'INR', locale: 'en-IN', color: 'rose',
  title: 'FMCG Scheme Calculator: Buy X Get Y Free, True Discount',
  desc: 'Work out the real discount in a buy X get Y trade scheme, the shop’s new margin, your profit after it, and the extra sales you need to break even.',
  h1: ['Trade scheme', 'calculator.'],
  intro: 'A 10+1 scheme sounds like 10% off. It isn’t. Enter your scheme to see the real discount, what the shop earns, and the extra volume you need to come out even.',
  inputs: [
    { legend: 'The scheme', fields: [
      n('buy', 'Shop buys (packs)', 10, { min: 1 }), n('get', 'Gets free (packs)', 1),
      s('gift', 'What’s free', 'same', [['same', 'The same product'], ['other', 'A different product']]),
      n('gcost', 'Cost to you of each free item (₹)', 20, { show: v => v.gift === 'other' }), n('gval', 'What the shop can sell it for (₹)', 40, { show: v => v.gift === 'other' }),
      n('off', 'Extra discount on the bill (%)', 0, { max: 90 }), n('cd', 'Cash discount for quick payment (%)', 0, { max: 50 }),
    ] },
    { legend: 'The product, before GST', fields: [ n('price', 'Your price to the shop (₹)', 80), n('sell', 'Shop sells at (₹)', 100, { help: 'MRP less GST' }), n('cost', 'Your cost per pack (₹)', 50) ] },
    { legend: 'Your sales', fields: [ n('vol', 'Packs billed a month without a scheme', 5000), n('exp', 'Extra sales you expect (%)', 20, { max: 1000 }), n('fix', 'Cost of running it (₹)', 5000, { help: 'Posters, sales incentive, freight' }) ] },
  ],
  compute(v, h) {
    const m = x => h.money(x, 'INR', 2), M = x => h.money(x, 'INR', 0), same = v.gift === 'same', cut = (1 - v.off / 100) * (1 - v.cd / 100);
    const pay = v.buy * v.price * cut, units = v.buy + (same ? v.get : 0), net = pay / units; // what you earn per pack handed over
    const cost = v.buy * v.cost + v.get * (same ? v.cost : v.gcost), prof = pay - cost, per = prof / v.buy, base = v.price - v.cost;
    const value = v.buy * v.price + v.get * (same ? v.price : v.gval), disc = value ? (1 - pay / value) * 100 : 0, sales = v.buy * v.sell + v.get * (same ? v.sell : v.gval), shop = sales ? (sales - pay) / sales * 100 : 0, was = v.sell ? (v.sell - v.price) / v.sell * 100 : 0;
    const billed = v.vol * (1 + v.exp / 100), before = v.vol * base, after = billed * per - v.fix, need = per > 0 && v.vol ? ((before + v.fix) / per / v.vol - 1) * 100 : null;
    return {
      raw: { disc, per, need, shop, prof },
      headline: [{ label: 'Real discount', value: h.pct(disc, 2) }, { label: 'Extra sales to break even', value: need == null ? 'Never' : h.pct(Math.max(0, need)), bad: need == null || need > v.exp }],
      stats: [{ label: same ? 'You get per pack given' : 'You get per pack billed', value: m(same ? net : pay / v.buy) }, { label: 'Profit per pack billed', value: m(per) }, { label: 'It was', value: m(base) }, { label: 'Shop’s margin', value: h.pct(was) + ' → ' + h.pct(shop) }, { label: 'Free stock you give away', value: h.num(billed / v.buy * v.get) + (same ? ' packs' : ' items') }, { label: 'Monthly change in profit', value: (after >= before ? '+' : '') + M(after - before) }],
      verdict: per <= 0 ? { tone: 'bad', text: 'Every pack billed under this scheme loses money. No amount of volume fixes that.' } : after < before ? { tone: 'mid', text: 'At ' + h.num(v.exp) + '% extra sales you’d earn ' + M(before - after) + ' less than doing nothing. You need ' + h.pct(need) + ' more to break even.' } : { text: 'If you do get ' + h.num(v.exp) + '% extra sales, you’re ' + M(after - before) + ' ahead for the month.' },
      rowsTitle: 'One scheme lot',
      rows: [['Shop pays for ' + h.num(v.buy, 1) + ' packs', m(pay)], ['Cost of packs sold', m(-v.buy * v.cost)], ['Cost of ' + h.num(v.get, 1) + ' free', m(-v.get * (same ? v.cost : v.gcost))], ['Your profit on the lot', m(prof), 1], ['Profit without a scheme', m(v.buy * base)]],
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['9.09%', '₹25.00', '24.0%', '27.3%'] }, // (150000+5000)/25/5000=1.24 ; shop (1100−800)/1100
    { in: { buy: 6, get: 1, fix: 0 }, has: ['14.29%', '₹21.67', '38.5%'] }, // 30−50/6
    { in: { buy: 1, get: 1 }, has: ['50.00%', 'Never'] },
    { in: { gift: 'other', buy: 10, get: 1, fix: 0 }, has: ['4.76%', '₹28.00'] }, // 40/840 ; 30−2
  ],
  faqs: [
    ['How do I know if the shop passes the scheme on to shoppers?', 'Mostly it doesn’t. Trade schemes raise the shop’s margin so that it stocks more and pushes your pack. If you want shoppers to feel it, print the offer on the pack, like “20 g extra”, so it can’t be kept behind the counter.'],
    ['Will sales drop after the scheme ends?', 'Expect it. Shops fill their shelves while the offer runs and then order less. Judge a scheme on three months of sales, not on the month it ran.'],
    ['How is GST charged on free packs in a scheme?', 'GST circular 92 treats “buy one get one” as two packs sold for one price, so you charge GST on what’s paid and keep your input credit. Free samples given with nothing bought are different: there’s no GST, and no input credit on them.'],
    ['Is a free different product cheaper than more of the same?', 'Often, since you give away something at your cost that the shop values at its selling price. It also gets a new product onto the shelf. Switch the “What’s free” box to compare.'],
  ],
  sources: [ { name: 'GST Council: CBIC circular 92 on sales promotion schemes', url: 'https://gstcouncil.gov.in/sites/default/files/2024-06/circular-cgst-92.pdf' }, { name: 'FMCG Math: typical retailer and distributor margins in India', url: 'https://fmcgmath.in/blog/distributor-margins-india' } ], checked: CHECKED,
  disclaimer: 'Prices and sales figures above are examples. Work in prices before GST throughout.',
  related: ['margin-chain-calculator', 'mrp-calculator', 'modern-trade-margin-calculator', 'swiggy-instamart-profit-calculator'],
  cta: ['A pack that sells without a scheme', 'Schemes rent shelf space for a month. A better pack keeps it. Let’s look at yours.'],
};
const r = sim(t), m = x => r.h.money(x, 'INR', 2);
t.learn = `<h2>Why 10+1 is 9.09%, not 10%</h2>
<p>The shop pays for 10 packs and takes home 11. One pack in 11 is free, and 1 ÷ 11 is 9.09%. The formula is free ÷ (bought + free). You still pay for making that eleventh pack, so your own profit falls by much more than 9%.</p>
<h2>Common schemes side by side</h2>
<p>Your price is ₹80, your cost is ₹50, and running costs are left out:</p>
${table(['Scheme', 'Real discount', 'Profit per pack billed', 'Extra sales to break even'], [[24, 1], [12, 1], [10, 1], [6, 1], [5, 1], [3, 1]].map(([b, g]) => { const x = r({ buy: b, get: g, fix: 0 }); return [`${b}+${g}`, r.h.pct(x.raw.disc, 2), m(x.raw.per), r.h.pct(x.raw.need)]; }))}
<p>Look at 6+1. The discount is about 14%, but you need nearly 39% more sales to earn the same money. The thinner your margin, the wider that gap.</p>
<h2>Free packs or a straight discount?</h2>
<p>A 9.09% price cut costs you ₹7.27 on every ₹80 pack sold. A 10+1 costs you ₹5 for each pack billed, because a free pack costs you ₹50 and not ₹80. For the same benefit to the shop, free packs are cheaper for you, and they put more of your stock on the shelf.</p>`;
export default t;
