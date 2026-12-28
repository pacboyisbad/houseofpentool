import { US, UK, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  const us = v.where === 'us', priv = !us && v.who === 'private', C = us ? 'USD' : 'GBP', M = (x, d) => h.money(x, C, d);
  // first rate %, up to, rate % above. whole = the higher band changes the rate on everything
  const U = { most: [13.6, 7500, 2.35], media: [15.3, 7500, 2.35], cards: [13.25, 7500, 2.35], jewel: [15, 5000, 9, 1], bags: [15, 2000, 9, 1], shoes: [13.6, 7500, 2.35] }, B = { most: [12.7, 2500, 2.35], media: [15.3, 2500, 2.35], cards: [13.25, 7500, 2.35], jewel: [13, 5000, 7, 1], bags: [13, 2000, 7, 1], shoes: [12.7, 2500, 2.35] };
  const K = { beauty: [10.9], toys: [10.9], cloth: [11.9], home: [11.9, 500, 7.9], media: [9.9], phone: [6.9, 1000, 3], craft: [12.9], food: [12.9], parts: [9.5, 750, 3], jewel: [14.9, 1000, 4], trainers: [11.9] };
  const calc = p => {
    const sale = p * v.qty + v.shipin, tax = us ? sale * v.tax / 100 : 0, base = sale + tax, each = base / v.qty; let r = us ? (v.own ? [v.rate] : (v.store === 'basic' ? B : U)[v.cat]) : v.own ? [v.rate] : K[v.catuk], noOrder = false;
    if (us && !v.own && v.cat === 'shoes' && p >= 150) { r = [v.store === 'basic' ? 7 : 8]; noOrder = true; } if (!us && !v.own && v.catuk === 'trainers' && p >= 100) r = [7];
    const fvf = priv ? 0 : v.qty * (!r[1] || each <= r[1] ? each * r[0] / 100 : r[3] ? each * r[2] / 100 : r[1] * r[0] / 100 + (each - r[1]) * r[2] / 100), order = priv || noOrder || !base ? 0 : base <= 10 ? .3 : .4;
    const reg = us || priv ? 0 : base * .0035, intl = base * (us ? (v.away === 'home' ? 0 : 1.65) : priv ? (v.away === 'home' ? 0 : 3) : { home: 0, eu: 1.05, na: 1.8, row: 2 }[v.away]) / 100, ad = base * v.ads / 100;
    const fee0 = fvf + order + reg + intl + ad, vatFee = !us && !priv && !v.reg ? fee0 * .2 : 0, vat = !us && !priv && v.reg ? sale - sale / (1 + v.vat / 100) : 0, fees = fee0 + vatFee;
    return { sale, base, fvf, order, reg, intl, ad, vatFee, vat, fees, profit: sale - vat - fees - v.cost * v.qty - v.shipout };
  };
  const x = calc(v.price), m = x.sale ? x.profit / x.sale * 100 : 0; let lo = 0, hi = 100000; for (let i = 0; i < 60; i++) { const c = (lo + hi) / 2; calc(c).profit >= 0 ? hi = c : lo = c; } const even = hi < 99999 ? Math.ceil(hi * 100 - 1e-6) / 100 : 0;
  const pr = v.price, bp = pr > 0 ? .1 + Math.min(pr, 20) * .07 + Math.max(0, Math.min(pr, 300) - 20) * .04 + Math.max(0, Math.min(pr, 4000) - 300) * .02 : 0;
  return {
    headline: [{ label: 'Profit', value: M(x.profit), bad: x.profit < 0 }, { label: 'eBay takes', value: M(x.fees) }],
    stats: [{ label: 'Fees as a share of the sale', value: h.pct(x.sale ? x.fees / x.sale * 100 : 0) }, { label: 'Margin', value: h.pct(m) }, { label: 'Break-even price', value: even ? M(even) : 'Not possible' }, ...(priv ? [{ label: 'Buyer sees, per item', value: M(pr + bp) }] : [])],
    verdict: x.profit < 0 ? { tone: 'bad', text: `You lose money on this sale. You need at least ${M(even)} an item to break even.` } : priv ? { tone: 'mid', text: `You pay no selling fee, but eBay adds ${M(bp)} buyer protection to your price. Buyers judge the ${M(pr + bp)}, so price with that in mind.` } : v.ads > 0 && x.ad > x.profit ? { tone: 'mid', text: 'You’re giving eBay’s ads more than you keep. Try a lower ad rate.' } : m < 15 ? { tone: 'mid', text: 'Thin. One return would wipe out the profit on several sales.' } : { text: 'A healthy sale, even after postage.' },
    bars: { title: 'Where the money goes', items: [{ label: 'VAT', value: x.vat }, { label: 'eBay fees', value: x.fees - x.ad }, { label: 'Promoted listing', value: x.ad }, { label: 'Item cost', value: v.cost * v.qty }, { label: 'Postage and packing', value: v.shipout }, { label: 'You', value: Math.max(0, x.profit), keep: true }] },
    rows: [['Item and postage paid by buyer', M(x.sale)], ...(x.vat ? [['VAT you pass on', M(-x.vat)]] : []), ['Final value fee', M(-x.fvf)], ['Per-order fee', M(-x.order)], ...(!us && !priv ? [['Regulatory operating fee, 0.35%', M(-x.reg)]] : []), ['International fee', M(-x.intl)], ['Promoted listing', M(-x.ad)], ...(x.vatFee ? [['VAT on eBay’s fees', M(-x.vatFee)]] : []), ['Item cost', M(-v.cost * v.qty)], ['Postage and packing', M(-v.shipout)], ['Profit', M(x.profit), 1]],
  };
}
const inputs = [
  { legend: 'You', fields: [
    { id: 'where', label: 'Where you sell', type: 'select', value: 'us', options: [['us', 'United States (ebay.com)'], ['uk', 'United Kingdom (ebay.co.uk)']] },
    { id: 'store', label: 'eBay Store', type: 'select', value: 'none', options: [['none', 'No store, or Starter'], ['basic', 'Basic, Premium, Anchor or Enterprise']], show: v => v.where === 'us' },
    { id: 'who', label: 'Account type', type: 'select', value: 'business', options: [['business', 'Business seller'], ['private', 'Private seller']], show: v => v.where === 'uk' },
    { id: 'reg', label: 'I’m VAT registered', type: 'check', value: false, show: v => v.where === 'uk' && v.who !== 'private' },
    { id: 'vat', label: 'VAT rate on the item (%)', type: 'number', value: 20, min: 0, max: 20, show: v => v.where === 'uk' && v.who !== 'private' && v.reg },
  ] },
  { legend: 'The sale', fields: [
    { id: 'cat', label: 'Category', type: 'select', value: 'most', options: [['most', 'Most categories'], ['media', 'Books, movies and music'], ['cards', 'Trading cards'], ['jewel', 'Jewelry (not watches)'], ['bags', 'Women’s handbags'], ['shoes', 'Athletic shoes']], show: v => v.where === 'us' && !v.own },
    { id: 'catuk', label: 'Category', type: 'select', value: 'beauty', options: [['beauty', 'Health and beauty, baby, sport or garden'], ['toys', 'Toys and collectables'], ['cloth', 'Clothes, shoes and accessories'], ['trainers', 'Trainers'], ['home', 'Home, furniture and DIY'], ['media', 'Books, music and most electronics'], ['phone', 'Phones, laptops and tablets'], ['craft', 'Crafts and pet supplies'], ['food', 'Food and everything else'], ['parts', 'Vehicle parts'], ['jewel', 'Jewellery and watches']], show: v => v.where === 'uk' && v.who !== 'private' && !v.own },
    { id: 'own', label: 'My category has a different rate', type: 'check', value: false, show: v => v.where === 'us' || v.who !== 'private' },
    { id: 'rate', label: 'Final value fee (%)', type: 'number', value: 12, min: 0, max: 50, show: v => v.own && (v.where === 'us' || v.who !== 'private') },
    { id: 'price', label: 'Item price', type: 'number', value: 35, min: 0 }, { id: 'qty', label: 'Quantity', type: 'number', value: 1, min: 1 }, { id: 'shipin', label: 'Postage the buyer pays', type: 'number', value: 0, min: 0 },
    { id: 'tax', label: 'Sales tax (%)', help: 'eBay’s fee is charged on it too', type: 'number', value: 7, min: 0, max: 15, show: v => v.where === 'us' },
    { id: 'away', label: 'Where is the buyer?', type: 'select', value: 'home', options: [['home', 'Same country, or eBay International Shipping'], ['eu', 'Abroad: eurozone or Nordics'], ['na', 'Abroad: US or Canada (UK sellers)'], ['row', 'Abroad: anywhere else']] },
  ] },
  { legend: 'Your costs', fields: [
    { id: 'cost', label: 'What the item cost you', type: 'number', value: 12, min: 0 }, { id: 'shipout', label: 'Postage, box and packing', type: 'number', value: 5.5, min: 0 }, { id: 'ads', label: 'Promoted listing rate (%)', type: 'number', value: 0, min: 0, max: 100 },
  ] },
];
const at = o => compute(defaults(inputs, { cost: 0, shipout: 0, ...o }), o.where === 'uk' ? UK : US), fee = o => at(o).headline[1].value;
export default {
  slug: 'ebay-fee-calculator', short: 'eBay fee calculator (US and UK)', card: 'Final value fee, order fee, ads and profit, for US sellers and UK private or business sellers.',
  group: 'market', region: ['us', 'uk'], currency: 'USD', locale: 'en-US', color: 'lime',
  title: 'eBay Fee Calculator 2026: US and UK Seller Fees',
  desc: 'Work out eBay fees and profit for 2026. Covers US final value fees with or without a store, UK business sellers, and UK private sellers with buyer protection.',
  h1: ['eBay fee calculator', 'US and UK.'],
  intro: 'Pick your country and account type, then type one sale. You’ll see each eBay fee, what you keep, and the lowest price that doesn’t lose money.',
  inputs, compute,
  tests: [
    { in: { price: 100, tax: 0, cost: 0, shipout: 0 }, has: ['−$13.60', '−$0.40', '"$86.00"'] },
    { in: { price: 100, tax: 10, cost: 0, shipout: 0, store: 'basic' }, has: ['−$13.97', '"$85.63"'] }, // 110 x 12.7%
    { in: { price: 200, tax: 0, cat: 'shoes' }, has: ['−$16.00', '"Per-order fee","$0.00"'] },
    { in: { where: 'uk', price: 100, cost: 0, shipout: 0 }, has: ['−£10.90', '−£0.35', '−£2.33', '"£86.02"'] }, // 11.65 + 20% VAT = 13.98
    { in: { where: 'uk', who: 'private', price: 100, cost: 0, shipout: 0 }, has: ['"£100.00"', '£104.70'] }, // .10 + 1.40 + 3.20
    { in: { where: 'uk', price: 700, catuk: 'home', reg: true, vat: 20 }, has: ['−£75.30'] }, // 500 x 11.9% + 200 x 7.9%
  ],
  learn: `<h2>How much eBay takes in the US</h2>
<p>Most categories cost 13.6% of the sale, plus 30 cents on orders of $10 or less and 40 cents above that. The percentage applies to everything the buyer pays, so postage and sales tax are in there too. That’s why your bill is always a little higher than 13.6% of your price.</p>
${table('eBay.com fees with free shipping and 7% sales tax', ['Sale price', 'No store', 'Basic store or above'], [10, 25, 50, 100].map(p => [US.money(p), fee({ price: p }), fee({ price: p, store: 'basic' })]))}
<h2>UK business sellers</h2>
<p>Rates run from 6.9% on phones to 14.9% on jewellery, and most everyday categories sit between 9.9% and 12.9%. Add a 0.35% regulatory fee and 30p or 40p an order. The 40p rate for orders over £10 started on 12 February 2026. All of that excludes VAT, so if you aren’t registered, add 20% to every fee.</p>
<h2>UK private sellers pay nothing, but buyers do</h2>
<p>If you’re clearing out your own things, there’s no final value fee and no order fee, except on vehicles. Instead eBay adds a buyer protection fee to the price: 10p, plus 7% up to £20, 4% from £20 to £300 and 2% from £300 to £4,000.</p>
${table('What a UK buyer sees on a private listing', ['Your price', 'Buyer protection', 'Buyer sees'], [10, 25, 60, 150].map(p => { const r = at({ where: 'uk', who: 'private', price: p }), t = +r.stats[3].value.slice(1); return [UK.money(p), UK.money(t - p), UK.money(t)]; }))}
<h2>Is an eBay Store worth it?</h2>
<p>A US Basic store costs $21.95 a month on a yearly plan and cuts the rate in most categories from 13.6% to 12.7%. The 0.9% you save covers the subscription at about ${US.money(21.95 / .009, null, 0)} of sales a month, tax included.</p>`,
  faqs: [
    ['Can I stay a private seller in the UK if I make things to sell?', 'No. If you make or buy items to sell for profit, you’re trading, and eBay expects a business account. Private accounts are for your own used or unwanted things.'],
    ['Are payment processing fees extra?', 'eBay handles payment itself, and its published fee tables don’t list a separate card fee. Currency conversion is one that is separate.'],
    ['Why does eBay charge a fee on sales tax I never receive?', 'The final value fee is based on the total the buyer pays. eBay collects the tax and passes it on, but the percentage has already been worked out on the full amount. At 7% tax it adds about 1% of your price.'],
    ['How do I price for an international buyer?', 'If you use eBay International Shipping with a US or UK address, there’s no international fee on eligible items. If you post abroad yourself, add 1.65% in the US, or 1.05% to 2% for a UK business.'],
  ],
  sources: [
    { name: 'eBay US: seller fees', url: 'https://www.ebay.com/sellercenter/selling/start-selling-on-ebay/seller-fees' },
    { name: 'eBay US: store fees', url: 'https://www.ebay.com/help/selling/fees-credits-invoices/store-selling-fees-managed-payments-sellers?id=4809' },
    { name: 'eBay UK: fees for business sellers', url: 'https://www.ebay.co.uk/help/selling/fees-credits-invoices/fees-business-sellers-activated-managed-payments?id=4809' },
    { name: 'eBay UK: fees for private sellers', url: 'https://www.ebay.co.uk/help/selling/fees-credits-invoices/fees-private-sellers-activated-managed-payments?id=4822' },
    { name: 'eBay UK: buyer protection fee', url: 'https://www.ebay.co.uk/help/buying/paying-items/buyer-protection-fee?id=5594' },
    { name: 'eBay UK: February 2026 rate changes', url: 'https://www.ebay.co.uk/sellercentre/news/2026-january/rate-card-change' },
  ], checked: DAY,
  disclaimer: 'Watches, coins, vehicles and some subcategories have their own rates. For those, and for trading cards with a Basic store or above, tick the box and type the rate. Store subscriptions and listing fees beyond your free allowance aren’t included.',
  related: ['etsy-fee-calculator', 'amazon-fba-calculator-us', 'tiktok-shop-fee-calculator', 'amazon-uk-fba-calculator'],
  cta: ['Selling your own product now?', 'When you move from reselling to your own brand, we design the logo, label and box to match.'],
};
