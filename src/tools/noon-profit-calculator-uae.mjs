import { n, s, c, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'noon-profit-calculator-uae', short: 'Noon profit calculator (UAE)',
  card: 'Noon’s September 2026 fees for 23 categories, with FBN and ship-it-yourself side by side.',
  group: 'market', region: ['gulf'], currency: 'AED', locale: 'en-AE', color: 'sun',
  title: 'Noon Profit Calculator UAE: FBN and FBP Fees (2026)',
  desc: 'Work out profit per unit on noon UAE with the September 2026 fees. Compare Fulfilled by Noon with Directship, and see where a small price rise loses money.',
  h1: ['Noon UAE', 'profit calculator.'],
  intro: 'Noon changed its UAE fees in September 2026. Pick your category, size and price to see what you keep with FBN and with Directship.',
  inputs: [
    { legend: 'Your product', fields: [
      n('price', 'Selling price (AED)', 52, { help: 'What the shopper pays, 5% VAT included' }),
      s('cat', 'Category', 'beauty', [['food', 'Food and drinks'], ['beauty', 'Beauty, skin, hair, personal care'], ['nutri', 'Vitamins and nutrition'], ['frag', 'Perfume'], ['baby', 'Baby products'], ['toy', 'Toys'], ['clean', 'Cleaning and hygiene'], ['home', 'Home, kitchen, decor, bedding'], ['furn', 'Furniture'], ['fashion', 'Clothing and shoes'], ['bag', 'Bags (not luggage)'], ['lug', 'Travel luggage'], ['jewel', 'Fine jewellery'], ['watch', 'Watches'], ['pet', 'Pet food and supplies'], ['stat', 'Stationery'], ['sport', 'Sports'], ['phone', 'Phones and tablets'], ['acc', 'Phone accessories, smaller brands'], ['sapp', 'Small appliances'], ['book', 'Books'], ['auto', 'Car accessories'], ['other', 'Everything else']]),
      n('cost', 'Landed cost per unit (AED)', 14, { help: 'Product, pack, freight and duty, before VAT' }),
      c('vat', 'I’m registered for UAE VAT', true, { help: 'Untick and the VAT on fees becomes a cost' }),
    ] },
    { legend: 'Packed size', fields: [
      s('size', 'Size tier', 'parcel', [['small', 'Small envelope'], ['std', 'Standard envelope'], ['large', 'Large envelope'], ['parcel', 'Standard parcel'], ['over', 'Oversize parcel']]),
      n('kg', 'Shipping weight (kg)', 0.4, { max: 60 }), n('vol', 'Volume of one unit (litres)', 1.5, { help: 'L × W × H in cm ÷ 1,000' }), n('months', 'Months in storage', 1.5, { max: 24 }),
    ] },
    { legend: 'Other costs', fields: [
      n('ads', 'Ads (% of price before VAT)', 8, { max: 90 }), n('ret', 'Units returned (%)', 5, { max: 90 }), n('drop', 'Your own handling, Directship (AED)', 2), s('ds', 'Directship hand-over', 'pick', [['pick', 'Noon picks up'], ['drop', 'I drop off']]), n('units', 'Units a month', 300),
    ] },
  ],
  compute(v, h) {
    // [rate up to limit, limit, rate above, 'part' when only the part above the limit gets the second rate]
    const C = { food: [9], beauty: [8, 50, 15], nutri: [8, 50, 15], frag: [14], baby: [8, 50, 15], toy: [14], clean: [7.5, 50, 14], home: [15], furn: [15, 750, 10, 1], fashion: [27], bag: [25], lug: [20], jewel: [16, 1000, 5, 1], watch: [15, 5000, 5, 1], pet: [9], stat: [14], sport: [14], phone: [6, 500, 5, 1], acc: [20], sapp: [13], book: [15], auto: [12], other: [14] };
    const m = x => h.money(x, 'AED', 2), r = C[v.cat], up = Math.ceil;
    const ref = p => Math.max(p ? 1 : 0, r.length < 2 ? p * r[0] / 100 : r[3] ? (Math.min(p, r[1]) * r[0] + Math.max(0, p - r[1]) * r[2]) / 100 : p * (p <= r[1] ? r[0] : r[2]) / 100);
    const fbn = p => {
      const k = v.kg, a = p > 25 ? 2 : 0;
      if (v.size === 'small') return 5.5 + a; if (v.size === 'std') return (k <= .1 ? 6 : k <= .25 ? 6.2 : 6.5) + a; if (v.size === 'large') return 7 + a;
      if (v.size === 'parcel') return (k <= .25 ? 7.2 : k <= .5 ? 7.5 : k <= 1 ? 8.5 : k <= 1.5 ? 9 : k <= 2 ? 9.5 : 10.5 + up(k - 3 > 0 ? k - 3 : 0)) + a;
      return (k <= 10 ? 9.5 + Math.max(1, up(k)) : k <= 15 ? 24.5 : k <= 20 ? 29.5 : k <= 25 ? 34.5 : 39.5 + Math.max(0, up(k - 30))) + a;
    };
    const dir = () => { const k = v.kg; const f = v.size !== 'over' ? (k <= .25 ? 14 : k <= .5 ? 14.5 : k <= 1 ? 15 : k <= 1.5 ? 15.5 : k <= 2 ? 16 : 17.5 + Math.max(0, up(k - 3))) : k <= 10 ? 17.5 + Math.max(1, up(k)) : k <= 15 ? 32 : k <= 20 ? 36 : k <= 25 ? 40 : 44 + Math.max(0, up(k - 30)); return f - (v.ds === 'drop' ? 2 : 0); };
    const q = v.vat ? 1 : 1.05, stor = v.vol * 1000 / 28317 * 1.75 * v.months;
    const calc = (p, own) => {
      const net = v.vat ? p / 1.05 : p, f = ref(p), ship = own ? dir() + v.drop : fbn(p), st = own ? 0 : stor, ads = p / 1.05 * v.ads / 100;
      // a returned unit: sale and referral reversed, shipping gone, plus noon's return admin fee
      const sold = 1 - v.ret / 100, admin = Math.min(15, f * .2) * v.ret / 100;
      return { net, f, ship, st, ads, admin, sold, p: sold * (net - f * q - v.cost) - ship * q - st * q - ads * q - admin * q };
    };
    const A = calc(v.price, 0), B = calc(v.price, 1), best = Math.max(A.p, B.p), cliff = r.length > 2 && !r[3] ? r[1] : 25, at = calc(cliff, 0).p, trap = v.price > cliff && at > A.p;
    let back = cliff; while (trap && back < 2000 && calc(back += .5, 0).p < at);
    return {
      raw: { fbn: A.p, dir: B.p, ref: A.f, ship: A.ship, back: trap ? back : 0, at },
      headline: [{ label: 'Profit with FBN', value: m(A.p), bad: A.p < 0 }, { label: 'Profit with Directship', value: m(B.p), bad: B.p < 0 }],
      stats: [{ label: 'Referral fee', value: m(A.f) }, { label: 'Referral as % of price', value: h.pct(v.price ? A.f / v.price * 100 : 0) }, { label: 'FBN delivery fee', value: m(A.ship) }, { label: 'Margin on price (best)', value: h.pct(v.price ? best / v.price * 100 : 0) }, { label: 'Best profit a month', value: m(best * v.units) }, { label: 'Storage per unit', value: m(stor) }],
      verdict: trap ? { tone: 'mid', text: 'You’d earn more at AED ' + cliff + ' (' + m(at) + ' with FBN). Crossing that price lifts the fee on the whole sale, and you only catch up at about AED ' + h.num(back, 1) + '.' } : best < 0 ? { tone: 'bad', text: 'Loses money both ways. Delivery is a flat fee, so a multipack usually fixes this faster than a cheaper product.' } : { text: (A.p >= B.p ? 'FBN' : 'Directship') + ' leaves you ' + m(Math.abs(A.p - B.p)) + ' more per unit.' },
      bars: { title: 'FBN: where the shopper’s money goes', items: [{ label: 'VAT', value: v.price - v.price / 1.05 }, { label: 'Referral fee', value: A.f }, { label: 'Delivery and storage', value: A.ship + A.st }, { label: 'Product', value: v.cost }, { label: 'Ads', value: A.ads }, { label: 'You', value: Math.max(A.p, 0), keep: true }] },
      rowsTitle: 'FBN, average per unit shipped',
      rows: [['Selling price', m(v.price)], ['Sales value counted' + (v.vat ? ' (before VAT)' : ''), m(A.net)], ['Referral fee', m(-A.f)], ['FBN outbound fee', m(-A.ship)], ['Storage', m(-A.st)], ['Landed cost', m(-v.cost)], ['Ads', m(-A.ads)], ['Returns, and VAT you can’t claim', m(A.p - (A.net - A.f - A.ship - A.st - v.cost - A.ads))], ['Profit per unit', m(A.p), 1]],
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['12.66', '5.80'] }, // .95×(49.52−7.80−14)−9.50−0.14−3.96−0.08
    { in: { price: 21, cat: 'food', cost: 5, size: 'small', kg: .1, vol: 0, ads: 0, ret: 0 }, has: ['7.61', '1.89'] }, // 20−1.89−5.5−5
    { in: { price: 800, cat: 'furn', cost: 0, size: 'over', kg: 12, vol: 0, ads: 0, ret: 0 }, has: ['117.50', '26.50'] }, // 750×15%+50×10%
  ],
  faqs: [
    ['Is noon’s referral fee worked out with or without VAT?', 'Noon’s help page says the fee is a share of the sale price and that fees exclude VAT. It doesn’t spell out which price it means. We use the full price the shopper pays, which is the cautious reading. Check one line of your own statement to be sure.'],
    ['What happens when a shopper returns an item?', 'For returns caused by the seller, noon charges the lower of AED 15 or 20% of the referral fee. You’ve also paid for the first delivery. We assume the unit goes back on sale, so add the cost of damaged ones to your landed cost.'],
    ['How do I avoid storage penalties?', 'Stock over a year old is charged AED 25 a cubic foot, against the normal AED 1.75 a month. Goods marked non-saleable cost AED 12 a cubic foot after 30 days, and noon asks for removals by the 25th.'],
    ['Are the Saudi fees the same?', 'No. Skincare from a branded seller is 9% up to SAR 50 and 12.5% above it in Saudi Arabia, and storage is SAR 2.75. Don’t copy your UAE sheet across.'],
  ],
  sources: [
    { name: 'Noon Partners: FBN fees in UAE, effective 10 September and 1 October 2026', url: 'https://helpcenter.noon.partners/en/category/fulfilled-by-noon-fbn/fulfilled-by-noon-fbn-fees-in-uae' },
    { name: 'Noon Partners: FBP and Directship fees in UAE', url: 'https://helpcenter.noon.partners/en/category/fulfilled-by-partner-fbp/fulfilled-by-partner-fbp-fees-in-uae' },
    { name: 'Noon Partners: FBN fees in Saudi Arabia', url: 'https://helpcenter.noon.partners/en/category/fulfilled-by-noon-fbn/fulfilled-by-noon-fbn-fees-in-ksa' },
  ], checked: CHECKED,
  disclaimer: 'Noon lists exceptions for some brands and product types in a separate sheet we haven’t included. Directship also refunds part of the shipping charged to shoppers on smaller orders, which we leave out.',
  related: ['amazon-ae-profit-calculator', 'food-export-price-calculator', 'uae-food-label-checklist', 'gulf-shelf-life-checker'],
  cta: ['Selling into the UAE from India', 'We design packs with Arabic and English planned together, so neither one looks like an afterthought.'],
};
const r = sim(t), m = x => r.h.money(x, 'AED', 2), k = r({});
t.learn = `<h2>How much commission does noon take in the UAE?</h2>
<p>It depends on what you sell. From 10 September 2026 food pays 9%, most home goods 15%, and clothing 27%. Beauty, vitamins and baby products pay 8% when the price is AED 50 or less and 15% above that. The minimum is AED 1 an item. FBN delivery and storage come on top, and every fee is quoted before VAT.</p>
<h2>The AED 50 trap</h2>
<p>For beauty and baby products the higher rate applies to the whole price, not only the bit above AED 50. So a small price rise can leave you with less. Here’s a skincare product that lands at AED 14:</p>
${table(['Selling price', 'Referral fee', 'Profit with FBN'], [45, 50, 51, 55, 60, 65].map(p => { const x = r({ price: p }); return ['AED ' + p, m(x.raw.ref), m(x.raw.fbn)]; }))}
<p>Price it at AED 50 or go past AED ${r.h.num(k.raw.back, 1)}. Anything in between is charging your customer more so that noon can have it. There’s a smaller step at AED 25, where the delivery fee rises by AED 2.</p>
<h2>FBN or Directship</h2>
<p>FBN is cheaper to deliver for small, light goods: AED 9.50 for a 400 g parcel over AED 25, against AED 14.50 for a Directship pickup. Directship makes sense for slow items, since there’s no storage bill, and for testing a product before you send in a pallet.</p>`;
export default t;
