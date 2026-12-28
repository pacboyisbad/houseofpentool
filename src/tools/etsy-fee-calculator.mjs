import { US, UK, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  // currency, payment %, payment fixed, regulatory operating fee %
  const T = { us: ['USD', 3, .25, 0], uk: ['GBP', 4, .20, .48], de: ['EUR', 4, .30, 0], fr: ['EUR', 4, .30, 1.14], it: ['EUR', 4, .30, .80], es: ['EUR', 4, .30, .88] }[v.where], M = (x, d) => h.money(x, T[0], d);
  const calc = p => {
    const sale = p * v.qty + v.shipin, tax = sale * v.tax / 100, list = v.list * v.qty, trans = sale * .065, reg = sale * T[3] / 100, pay = (sale + tax) * T[1] / 100 + (p > 0 ? T[2] : 0);
    const cap = T[0] === 'USD' ? 100 : v.cap, off = v.off === '0' ? 0 : Math.min(cap, sale * +v.off / 100), conv = v.conv ? sale * .025 : 0, vat = (list + trans + reg + off + conv + v.ads) * v.vat / 100;
    const fees = list + trans + reg + pay + off + conv + vat + v.ads;
    return { sale, list, trans, reg, pay, off, conv, vat, fees, profit: sale - fees - v.cost * v.qty - v.shipout };
  };
  const x = calc(v.price), m = x.sale ? x.profit / x.sale * 100 : 0;
  let need = 0; if (v.goal < 80) { let lo = 0, hi = 100000; for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2, c = calc(mid); (c.sale && c.profit / c.sale * 100 >= v.goal) ? hi = mid : lo = mid; } need = hi < 99999 ? Math.ceil(hi * 100) / 100 : 0; }
  return {
    headline: [{ label: 'Profit on this order', value: M(x.profit), bad: x.profit < 0 }, { label: 'Etsy takes', value: h.pct(x.sale ? x.fees / x.sale * 100 : 0) }],
    stats: [{ label: 'Margin', value: h.pct(m) }, { label: 'Total Etsy fees', value: M(x.fees) }, { label: `Price for a ${h.num(v.goal)}% margin`, value: need ? M(need) : 'Not possible' }],
    verdict: x.profit < 0 ? { tone: 'bad', text: 'You’re paying to make this sale. Raise the price or bring the postage down.' } : v.off === '0' && x.profit - x.sale * .15 < 0 ? { tone: 'mid', text: `Fine as it stands, but an Offsite Ads order would cost another ${M(x.sale * .15)} and push you into a loss.` } : m < v.goal ? { tone: 'mid', text: `You’re under your ${h.num(v.goal)}% goal. ${need ? `${M(need)} an item gets you there.` : 'Cut your costs before you raise the price.'}` } : { text: 'You’re above your goal. Leave the price alone.' },
    bars: { title: 'Where the order goes', items: [{ label: 'Etsy fees', value: x.fees - x.pay }, { label: 'Payment processing', value: x.pay }, { label: 'Making it', value: v.cost * v.qty }, { label: 'Postage and packing', value: v.shipout }, { label: 'You', value: Math.max(0, x.profit), keep: true }] },
    rows: [['Items and postage paid by buyer', M(x.sale)], ['Listing fee', M(-x.list)], ['Transaction fee, 6.5%', M(-x.trans)], [`Payment processing, ${T[1]}% + ${M(T[2])}`, M(-x.pay)], ...(T[3] ? [[`Regulatory operating fee, ${T[3]}%`, M(-x.reg)]] : []), ['Offsite Ads', M(-x.off)], ['Etsy Ads', M(-v.ads)], ...(v.conv ? [['Currency conversion, 2.5%', M(-x.conv)]] : []), ...(v.vat ? [['VAT on Etsy’s fees', M(-x.vat)]] : []), ['Cost to make', M(-v.cost * v.qty)], ['Postage and packing', M(-v.shipout)], ['Profit', M(x.profit), 1]],
  };
}
const inputs = [
  { legend: 'The order', fields: [
    { id: 'where', label: 'Where your bank account is', type: 'select', value: 'us', options: [['us', 'United States ($)'], ['uk', 'United Kingdom (£)'], ['de', 'Germany or most of the eurozone (€)'], ['fr', 'France (€)'], ['it', 'Italy (€)'], ['es', 'Spain (€)']] },
    { id: 'price', label: 'Item price', type: 'number', value: 28, min: 0 },
    { id: 'qty', label: 'Items in the order', type: 'number', value: 1, min: 1 },
    { id: 'shipin', label: 'Postage the buyer pays', type: 'number', value: 5, min: 0 },
    { id: 'tax', label: 'Sales tax added at checkout (%)', help: 'US orders. You pay processing on it', type: 'number', value: 7, min: 0, max: 30 },
  ] },
  { legend: 'Your costs', fields: [
    { id: 'cost', label: 'Cost to make one', type: 'number', value: 8, min: 0 },
    { id: 'shipout', label: 'Postage, box and packing', type: 'number', value: 6, min: 0 },
    { id: 'goal', label: 'Margin you want (%)', type: 'number', value: 35, min: 0, max: 90 },
  ] },
  { legend: 'Fees that depend on you', fields: [
    { id: 'off', label: 'Did it come from an Offsite Ad?', type: 'select', value: '0', options: [['0', 'No'], ['15', 'Yes, shop under $10,000 a year (15%)'], ['12', 'Yes, shop has passed $10,000 a year (12%)']] },
    { id: 'cap', label: 'Offsite Ads cap in your currency', help: 'Etsy’s cap is $100 an order', type: 'number', value: 100, min: 0, show: v => v.where !== 'us' && v.off !== '0' },
    { id: 'ads', label: 'Etsy Ads cost per order', type: 'number', value: 0, min: 0 },
    { id: 'list', label: 'Listing fee per item', help: 'Etsy charges $0.20. Type what your bill shows in £ or €', type: 'number', value: .2, min: 0 },
    { id: 'vat', label: 'VAT added to Etsy’s fees (%)', help: 'Use 0 in the US, or if you give Etsy a VAT number', type: 'number', value: 0, min: 0, max: 30 },
    { id: 'conv', label: 'I list in a different currency from my bank account', type: 'check', value: false },
  ] },
];
const at = o => compute(defaults(inputs, { tax: 0, ...o }), o.where && o.where !== 'us' ? UK : US);
export default {
  slug: 'etsy-fee-calculator', short: 'Etsy fee calculator (US, UK and EU)', card: 'Every Etsy fee on one order, by country, and the price that hits your margin.',
  group: 'market', region: ['us', 'uk', 'eu'], currency: 'USD', locale: 'en-US', color: 'sun',
  title: 'Etsy Fee Calculator for US, UK and EU Sellers',
  desc: 'See every Etsy fee on an order: listing, 6.5% transaction, payment processing, Offsite Ads and the regulatory fee for the UK, France, Italy and Spain.',
  h1: ['Etsy fee calculator for', 'US, UK and EU shops.'],
  intro: 'Pick your country and type one order. You’ll see each fee, your real profit, and the item price that gets you the margin you want.',
  inputs, compute,
  tests: [
    { in: { price: 100, shipin: 0, tax: 0, cost: 0, shipout: 0 }, has: ['−$0.20', '−$6.50', '−$3.25', '$90.05'] },
    { in: { where: 'uk', price: 100, shipin: 0, tax: 0, cost: 0, shipout: 0 }, has: ['−£4.20', '−£0.48', '£88.62'] }, // .20 + 6.50 + .48 + 4.20 = 11.38
    { in: { where: 'fr', price: 100, shipin: 0, tax: 0, cost: 0, shipout: 0, off: '15' }, has: ['−€15.00', '−€1.14', '€72.86'] },
    { in: { price: 1000, shipin: 0, tax: 0, off: '15' }, has: ['−$100.00'] }, // cap
  ],
  learn: `<h2>What Etsy takes from the same order in each country</h2>
${table('One item at 30, with 5 postage paid by the buyer', ['Bank account in', 'Total fees', 'Share of order', 'Fees if from an Offsite Ad'], [['United States', 'us'], ['United Kingdom', 'uk'], ['Germany', 'de'], ['France', 'fr'], ['Italy', 'it'], ['Spain', 'es']].map(([n, w]) => { const a = at({ where: w, price: 30 }), b = at({ where: w, price: 30, off: '15' }); return [n, a.stats[1].value, a.headline[1].value, b.stats[1].value]; }))}
<p>The table leaves out sales tax and VAT on fees. France looks pricier than it did a year ago because its regulatory operating fee went from 0.47% to 1.14% in June 2026.</p>
<h2>Fees apply to postage too</h2>
<p>The 6.5% transaction fee is charged on the item price plus postage and gift wrap. Moving 5 from the item price into postage doesn’t save you a cent. Payment processing goes further and applies to the whole amount the buyer pays, sales tax included.</p>
<h2>Offsite Ads is the one that surprises people</h2>
<p>If a buyer clicks an ad Etsy runs on Google or social media and then orders, you pay 15% of the order, or 12% once your shop has sold $10,000 in a year. It’s capped at $100 an order. Price as if every fifth order comes that way, and it stops being a shock.</p>`,
  faqs: [
    ['Do I pay the listing fee again when an item sells?', 'A listing lasts four months or until it sells. If you have more stock and it renews, that’s another $0.20. This calculator counts one listing fee for each item in the order.'],
    ['Why is VAT added to my Etsy fees?', 'Etsy’s published fees exclude VAT, and it adds VAT where the law asks for it. If you’re VAT registered and give Etsy your number, the treatment changes. If you aren’t, type your country’s rate in the VAT box.'],
    ['Does this take off the VAT I owe on my own sales?', 'No. If you’re VAT registered, type your price without VAT, then treat the profit as before income tax.'],
    ['What if I sell in dollars but bank in pounds?', 'Etsy converts the money and charges 2.5% of the sale. Listing in your own currency avoids it. Tick the last box to see what it costs you.'],
  ],
  sources: [
    { name: 'Etsy: Fees and Payments Policy', url: 'https://www.etsy.com/legal/fees/' },
    { name: 'Etsy: Etsy Payments Policy, processing fees by country', url: 'https://www.etsy.com/legal/etsy-payments/' },
    { name: 'Etsy Help: Regulatory Operating Fee', url: 'https://help.etsy.com/hc/en-gb/articles/1500011073202-What-is-a-Regulatory-Operating-Fee' },
    { name: 'The Maker Ledger: fee changes by country, June 2026', url: 'https://themakerledger.com/guides/etsy-fees-by-country/' },
  ], checked: DAY,
  related: ['ebay-fee-calculator', 'tiktok-shop-fee-calculator', 'faire-wholesale-calculator', 'shopify-plan-calculator', 'barcode-generator'],
  cta: ['Outgrowing kraft boxes and stickers', 'When your Etsy shop turns into a real brand, we design the label, box and logo that go with it.'],
};
