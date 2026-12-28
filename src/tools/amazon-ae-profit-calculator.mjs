import { n, s, c, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'amazon-ae-profit-calculator', short: 'Amazon.ae and Amazon.sa profit calculator',
  card: 'The same product on Amazon in the UAE and Saudi Arabia, with referral and FBA fees.',
  group: 'market', region: ['gulf'], currency: 'AED', locale: 'en-AE',
  title: 'Amazon.ae Fee & Profit Calculator: UAE and Saudi FBA',
  desc: 'Compare your profit on Amazon.ae and Amazon.sa. Uses each site’s referral fees by category, FBA fulfilment by weight, storage and VAT, with your landed cost.',
  h1: ['Amazon UAE and Saudi', 'profit calculator.'],
  intro: 'One product, two countries. Enter your price and landed cost to see referral fees, FBA fees and profit on Amazon.ae and Amazon.sa.',
  inputs: [
    { legend: 'Your product', fields: [
      s('cat', 'Category', 'grocery', [['grocery', 'Grocery'], ['beauty', 'Beauty'], ['health', 'Health and personal care'], ['baby', 'Baby'], ['pet', 'Pet products'], ['home', 'Home'], ['kitchen', 'Kitchen'], ['toy', 'Toys'], ['apparel', 'Clothing and shoes'], ['perfume', 'Perfume (FBA)'], ['sapp', 'Small appliances'], ['elec', 'Consumer electronics'], ['eacc', 'Electronics accessories'], ['pc', 'PC store'], ['phone', 'Mobile phones'], ['furn', 'Furniture'], ['jewel', 'Jewellery'], ['watch', 'Watches'], ['office', 'Office products'], ['sport', 'Sports'], ['book', 'Books'], ['auto', 'Automotive'], ['other', 'Everything else']]),
      n('ae', 'Price in the UAE (AED, VAT included)', 48), n('sa', 'Price in Saudi (SAR, VAT included)', 52),
      n('cae', 'Landed cost in the UAE (AED)', 14, { help: 'Product, pack, freight, duty' }), n('csa', 'Landed cost in Saudi (SAR)', 16),
      c('vat', 'I’m VAT registered in both', true, { help: 'Untick to treat VAT on fees as a cost and to keep nothing back' }),
    ] },
    { legend: 'FBA size', fields: [
      s('size', 'Size tier', 'parcel', [['small', 'Small envelope, 20×15×1 cm, 100 g'], ['std', 'Standard envelope, 33×23×2.5 cm, 500 g'], ['large', 'Large envelope, 33×23×5 cm, 1 kg'], ['parcel', 'Standard parcel, 45×34×26 cm, 12 kg'], ['over', 'Oversize, up to 30 kg']]),
      n('kg', 'Shipping weight (kg)', 0.45, { max: 60 }), n('vol', 'Volume of one unit (litres)', 2, { help: 'L × W × H in cm ÷ 1,000' }), n('months', 'Months in storage', 1.5, { max: 12 }),
      n('dec', 'Extra UAE fee over AED 50 (AED)', 1, { help: 'Reported from 1 December 2026. See the note below' }),
    ] },
    { legend: 'Other costs', fields: [
      n('ads', 'Ads (% of price before VAT)', 10, { max: 90 }), n('ret', 'Units returned and unsellable (%)', 3, { max: 90 }), n('units', 'Units a month, each site', 300), n('rate', 'AED for 1 SAR', 0.98, { step: 'any', help: 'To compare the two sites' }),
    ] },
  ],
  compute(v, h) {
    // [rate, limit, rate above, 1 = only the part above the limit gets the second rate]
    const AE = { grocery: [5, 50, 11], beauty: [8, 50, 15], health: [8, 50, 15], baby: [8, 50, 15], pet: [8, 50, 15], home: [15], kitchen: [15], toy: [15], apparel: [15], perfume: [13], sapp: [14], elec: [7], eacc: [15, 250, 8, 1], pc: [6.5], phone: [5], furn: [15, 750, 10, 1], jewel: [16, 1000, 5, 1], watch: [16, 5000, 3, 1], office: [14], sport: [14], book: [15], auto: [12], other: [10] };
    const SA = { grocery: [3, 25, 9], beauty: [8.5, 50, 11], health: [8.5, 50, 11], baby: [8, 50, 15], pet: [15], home: [14], kitchen: [14], toy: [14], apparel: [15], perfume: [15], sapp: [12], elec: [5.5], eacc: [15, 250, 8, 1], pc: [6], phone: [5.5], furn: [15, 750, 10, 1], jewel: [16, 1000, 5, 1], watch: [15, 5000, 5, 1], office: [15], sport: [13], book: [15], auto: [12], other: [10] };
    const up = Math.ceil, k = v.kg, over1 = Math.max(1, up(k));
    const fee = (r, p, min) => Math.max(p ? min : 0, r.length < 2 ? p * r[0] / 100 : r[3] ? (Math.min(p, r[1]) * r[0] + Math.max(0, p - r[1]) * r[2]) / 100 : p * (p <= r[1] ? r[0] : r[2]) / 100);
    const fbaAE = p => { const hi = p > 25, a = (hi ? 2 : 0) + (p > 50 ? v.dec : 0);
      if (v.size === 'small') return 5.5 + a; if (v.size === 'std') return (k <= .1 ? 6 : k <= .2 ? 6.2 : 6.5) + a; if (v.size === 'large') return 7 + (hi ? .5 : 0) + (p > 50 ? v.dec : 0);
      if (v.size === 'parcel') return (k <= .25 ? 7.2 : k <= .5 ? 7.5 : k <= 1 ? 8.5 : k <= 1.5 ? 9 : k <= 2 ? 9.5 : 10.5 + Math.max(0, up(k - 3))) + a;
      return (k <= 10 ? 9.5 + over1 : k <= 15 ? 24.5 : k <= 20 ? 29.5 : k <= 25 ? 34.5 : 39.5 + Math.max(0, up(k - 30))) + a; };
    const fbaSA = p => { const hi = p > 25;
      if (v.size === 'small') return hi ? 7.5 : 5.5; if (v.size === 'std') return (k <= .1 ? 6 : k <= .2 ? 6.2 : 6.5) + (hi ? 2 : 0); if (v.size === 'large') return hi ? 9 : 7;
      if (v.size === 'parcel') return k <= .25 ? (hi ? 9.2 : 7.2) : k <= .5 ? (hi ? 9.5 : 7.5) : k <= 1 ? (hi ? 10 : 8) : (k <= 1.5 ? 8.5 : k <= 2 ? 9 : 10 + Math.max(0, up(k - 3))) + (hi ? 3 : 0);
      return (k <= 10 ? 9 + over1 : k <= 15 ? 24 : k <= 20 ? 29 : k <= 25 ? 34 : 39 + Math.max(0, up(k - 30))) + (hi ? 4 : 0); };
    const cu = v.vol * 1000 / 28316.84 * v.months;
    const calc = (p, cost, V, rf, fb, st) => { const q = v.vat ? 1 : 1 + V, net = v.vat ? p / (1 + V) : p, ads = p / (1 + V) * v.ads / 100, bad = cost * v.ret / 100, fees = rf + fb + st; return { p, net, rf, fb, st, ads, bad, cost, fees, pr: net - fees * q - ads * q - bad - cost, extra: (fees + ads) * (q - 1) }; };
    const zero = v.cat === 'grocery', A = calc(v.ae, v.cae, .05, fee(AE[v.cat], v.ae, zero || v.cat === 'pet' ? 0 : 1), fbaAE(v.ae), cu * 2), S = calc(v.sa, v.csa, .15, fee(SA[v.cat], v.sa, zero ? 0 : 1), fbaSA(v.sa), cu * 3);
    const a = x => h.money(x, 'AED', 2), b = x => h.money(x, 'SAR', 2), sInA = S.pr * v.rate;
    const row = (l, f, t) => '<tr' + (t ? ' class="t"' : '') + '><td>' + l + '</td><td>' + a(f(A)) + '</td><td style="text-align:right;white-space:nowrap">' + b(f(S)) + '</td></tr>';
    return {
      raw: { ae: A.pr, sa: S.pr, rf: A.rf, fb: A.fb },
      headline: [{ label: 'Amazon.ae profit', value: a(A.pr), bad: A.pr < 0 }, { label: 'Amazon.sa profit', value: b(S.pr), bad: S.pr < 0 }],
      stats: [{ label: 'UAE margin on price', value: h.pct(v.ae ? A.pr / v.ae * 100 : 0) }, { label: 'Saudi margin on price', value: h.pct(v.sa ? S.pr / v.sa * 100 : 0) }, { label: 'UAE fees as % of price', value: h.pct(v.ae ? A.fees / v.ae * 100 : 0) }, { label: 'Saudi fees as % of price', value: h.pct(v.sa ? S.fees / v.sa * 100 : 0) }, { label: 'UAE profit a month', value: a(A.pr * v.units) }, { label: 'Saudi profit a month', value: b(S.pr * v.units) }],
      verdict: A.pr < 0 && S.pr < 0 ? { tone: 'bad', text: 'Both sites lose money at these prices. FBA is a flat fee, so sell a bigger pack or a bundle.' } : A.pr < 0 || S.pr < 0 ? { tone: 'mid', text: 'Only ' + (A.pr < 0 ? 'Saudi Arabia' : 'the UAE') + ' makes money at these prices.' } : { text: (A.pr >= sInA ? 'The UAE' : 'Saudi Arabia') + ' pays you about ' + a(Math.abs(A.pr - sInA)) + ' more per unit.' },
      bars: { title: 'Amazon.ae: where the price goes', items: [{ label: 'VAT', value: v.ae - v.ae / 1.05 }, { label: 'Referral fee', value: A.rf }, { label: 'FBA and storage', value: A.fb + A.st }, { label: 'Landed cost', value: v.cae }, { label: 'Ads', value: A.ads }, { label: 'You', value: Math.max(A.pr, 0), keep: true }] },
      html: '<div class="card"><h2>Side by side, per unit</h2><div class="scroll"><table class="rows"><tbody><tr class="t"><td></td><td>UAE</td><td>Saudi</td></tr>' + row('Selling price', x => x.p) + row('Counted as sales', x => x.net) + row('Referral fee', x => -x.rf) + row('FBA fulfilment', x => -x.fb) + row('Storage', x => -x.st) + row('Landed cost', x => -x.cost) + row('Ads', x => -x.ads) + row('Unsellable returns', x => -x.bad) + (v.vat ? '' : row('VAT you can’t claim', x => -x.extra)) + row('Profit', x => x.pr, 1) + '</tbody></table></div></div>',
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['14.61', '9.72'] },
    { in: { cat: 'health', ae: 105, cae: 20, vol: 0, kg: .25, ads: 0, ret: 0 }, has: ['15.75', '10.20', '54.05'] }, // 100−15.75−10.2−20
  ],
  faqs: [
    ['Did Amazon.ae fees change in December 2026?', 'Two sources that checked the rate card in December say yes: a new FBA price band above AED 50, toys up from 14% to 15%, small appliances 14%, PC 6.5%, and watches 16% then 3%. The copy of Amazon’s page we could read still showed the August 2025 FBA table. We use the newer referral rates and add AED 1 to FBA above AED 50, which matches the two examples published. Check yours in the Revenue Calculator.'],
    ['Is there a monthly subscription?', 'Amazon’s UAE and Middle East pages currently say there’s no monthly fee and call it a limited-time offer. Leave some room for it to return.'],
    ['Which weight does FBA use?', 'The packed shipping weight, not the net weight on your label. A 400 g jar in a carton can cross 500 g and move up a band. Weigh a finished parcel.'],
    ['Why does Saudi look worse at the same price?', 'VAT is 15% there and 5% in the UAE. From SAR 115 you keep SAR 100 of sales, while AED 105 gives you AED 100. Price for each country instead of converting.'],
  ],
  sources: [
    { name: 'Amazon.ae: pricing, referral fees, FBA and storage', url: 'https://sell.amazon.ae/en/pricing' },
    { name: 'Amazon.sa: pricing, referral fees, FBA and storage', url: 'https://sell.amazon.sa/en/pricing' },
    { name: 'Amazon Global Selling: cost to sell in the Middle East', url: 'https://sell.amazon.in/grow-your-business/amazon-global-selling/cost-to-sell-in-middle-east' },
    { name: 'Tiraz Digital: Amazon.ae rates checked on 4 December 2026', url: 'https://tirazdigital.ae/en/insights/noon-or-amazon-ae-which-first/' },
    { name: 'Developer notes on the 1 December 2026 Amazon.ae change', url: 'https://github.com/Muniba26/fba-calculator/pull/3' },
  ], checked: CHECKED,
  disclaimer: 'The December 2026 UAE changes come from third parties, not from an Amazon page we could open. Long-term storage and dangerous goods fees aren’t included. The SAR to AED rate is an example you can change.',
  related: ['noon-profit-calculator-uae', 'food-export-price-calculator', 'uae-food-label-checklist', 'gulf-shelf-life-checker'],
  cta: ['One pack for the UAE and Saudi', 'We plan Arabic and English on the same pack from day one, so you don’t have to sticker your way into a second country.'],
};
const r = sim(t), a = x => r.h.money(x, 'AED', 2), b = x => r.h.money(x, 'SAR', 2);
t.learn = `<h2>What does it cost to sell on Amazon.ae?</h2>
<p>Three things: a referral fee that’s a share of the price, an FBA fee for picking and delivery, and storage at AED 2 a cubic foot each month. Referral runs from 5% for phones to 15% for home, clothing and books. Grocery is the bargain, at 5% up to AED 50 and 11% on the full price above it. In Saudi Arabia grocery is 3% up to SAR 25 and 9% above, with storage at SAR 3.</p>
<h2>Why AED 50 is a price to respect</h2>
<p>A 450 g food pack that lands at AED 14, sold with the ad budget above:</p>
${table(['UAE price', 'Referral fee', 'FBA fee', 'Profit'], [24, 25, 26, 48, 50, 52, 60].map(p => { const x = r({ ae: p }); return ['AED ' + p, a(x.raw.rf), a(x.raw.fb), a(x.raw.ae)]; }))}
<p>Going from AED 50 to AED 52 costs you money. The higher referral rate hits the whole price, and the FBA band moves as well. Going from AED 25 to AED 26 hurts too, because the delivery fee rises by AED 2.</p>
<h2>What to count as landed cost</h2>
<p>Take the price from your factory and add freight, insurance, duty, clearance, prep, and the trip to Amazon’s warehouse. Divide the lot by units that arrive in sellable condition. If you’re shipping from India, the <a href="{{root}}tools/food-export-price-calculator">food export price calculator</a> gets you that number.</p>`;
export default t;
