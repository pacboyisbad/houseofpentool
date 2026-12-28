import { US, UK, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  const us = v.region === 'us', C = us ? 'USD' : 'GBP', M = (x, d) => h.money(x, C, d);
  const paid = v.price - v.coupon + v.shipin, base = paid + (us ? v.platform : 0), got = paid + v.platform;
  const rate = v.offer ? v.newrate : us ? (v.cat === 'five' ? 5 : 6) : 9;
  const vat = us ? 0 : got - got / (1 + v.vat / 100), ref = base * rate / 100, aff = (v.price - v.coupon) * v.aff * v.affshare / 10000, ads = got * v.ads / 100;
  const ship = v.shipout + v.cost, kept = got - vat - ref - aff - ads - ship;
  // a returned order: money goes back, product and postage are gone, US keeps 20% of the referral fee (max $5)
  const admin = us ? Math.min(5, ref * .2) : 0, r = v.ret / 100, back = r * (ship + admin + ads), profit = (1 - r) * kept - back, m = got ? profit / got * 100 : 0;
  const room = (v.price - v.coupon) * v.affshare / 100 * (1 - r), breakAff = room ? v.aff + profit / room * 100 : 0;
  return {
    headline: [{ label: 'Profit per order', value: M(profit), bad: profit < 0 }, { label: 'Margin', value: h.pct(m) }],
    stats: [{ label: 'TikTok’s fee', value: M(ref) }, { label: 'Paid to creators', value: M(aff) }, { label: 'Highest creator rate you can pay', value: v.affshare > 0 ? h.pct(Math.max(0, Math.min(100, breakAff)), 0) : '–' }, { label: 'Profit per month', value: M(profit * v.orders, 0) }],
    verdict: profit < 0 ? { tone: 'bad', text: 'Every order loses money. Creator commission and postage are usually the two to fix first.' } : aff > ref * 1.5 ? { tone: 'mid', text: `Creators cost you ${M(aff)} an order and TikTok only ${M(ref)}. The commission you offer matters more than the platform fee.` } : m < 15 ? { tone: 'mid', text: 'You’re in profit, but one more point of returns or commission hurts.' } : { text: 'There’s room to raise creator commission when a video starts working.' },
    bars: { title: 'Where the order value goes', items: [{ label: 'VAT', value: vat }, { label: 'TikTok fee', value: ref }, { label: 'Creators', value: aff }, { label: 'Ads', value: ads }, { label: 'Postage and packing', value: v.shipout }, { label: 'Product', value: v.cost }, { label: 'Returns', value: Math.max(0, kept - profit) }, { label: 'You', value: Math.max(0, profit), keep: true }] },
    rows: [['Order value you’re credited', M(got)], ...(us ? [] : [['VAT in that price', M(-vat)]]), [`TikTok commission, ${h.pct(rate, 1)}`, M(-ref)], ['Creator commission, averaged', M(-aff)], ['Ads', M(-ads)], ['Postage and packing', M(-v.shipout)], ['Product cost', M(-v.cost)], ['Profit on an order that sticks', M(kept)], [`Cost of ${h.num(v.ret, 1)}% returns`, M(profit - kept)], ['Profit per order', M(profit), 1]],
  };
}
const inputs = [
  { legend: 'Your order', fields: [
    { id: 'region', label: 'Where you sell', type: 'select', value: 'us', options: [['us', 'United States ($)'], ['uk', 'United Kingdom (£)']] },
    { id: 'price', label: 'Product price', type: 'number', value: 24, min: 0 },
    { id: 'coupon', label: 'Discount you pay for', type: 'number', value: 2, min: 0 },
    { id: 'platform', label: 'Discount TikTok pays for', help: 'TikTok credits this back to you', type: 'number', value: 0, min: 0 },
    { id: 'shipin', label: 'Shipping the buyer pays', type: 'number', value: 0, min: 0 },
    { id: 'vat', label: 'VAT in your price (%)', help: 'Use 0 for most plain food, or if you aren’t registered', type: 'number', value: 20, min: 0, max: 30, show: v => v.region === 'uk' },
  ] },
  { legend: 'TikTok and creators', fields: [
    { id: 'cat', label: 'What you sell', type: 'select', value: 'std', options: [['std', 'Food, beauty, home and most things (6%)'], ['five', 'Fine jewelry or pre-owned (5%)']], show: v => v.region === 'us' },
    { id: 'offer', label: 'My account has a reduced rate', type: 'check', value: false },
    { id: 'newrate', label: 'Reduced rate (%)', help: 'See Seller Center for your offer', type: 'number', value: 3, min: 0, max: 20, show: v => v.offer },
    { id: 'aff', label: 'Creator commission (%)', type: 'number', value: 20, min: 0, max: 80 },
    { id: 'affshare', label: 'Orders that come from creators (%)', type: 'number', value: 60, min: 0, max: 100 },
    { id: 'ads', label: 'Ad spend (% of sales)', type: 'number', value: 5, min: 0, max: 100 },
  ] },
  { legend: 'Your costs', fields: [
    { id: 'cost', label: 'Cost to make one', type: 'number', value: 5, min: 0 },
    { id: 'shipout', label: 'Postage, box and packing', type: 'number', value: 5, min: 0 },
    { id: 'ret', label: 'Orders returned (%)', type: 'number', value: 4, min: 0, max: 100 },
    { id: 'orders', label: 'Orders a month', type: 'number', value: 300, min: 0 },
  ] },
];
const at = o => compute(defaults(inputs, o), o.region === 'uk' ? UK : US);
export default {
  slug: 'tiktok-shop-fee-calculator', short: 'TikTok Shop fee calculator (US and UK)', card: 'What’s left after TikTok’s cut, creator commission, postage and returns.',
  group: 'market', region: ['us', 'uk'], currency: 'USD', locale: 'en-US', color: 'rose',
  title: 'TikTok Shop Fee Calculator: US 6% and UK 9% Fees',
  desc: 'Work out your TikTok Shop profit in the US or UK. Covers the 6% or 9% commission, creator commission, VAT, postage, returns and the most you can pay creators.',
  h1: ['TikTok Shop', 'fee calculator.'],
  intro: 'TikTok’s own fee is the small part. Add creator commission, postage and returns, then see the highest commission you can offer before an order loses money.',
  inputs, compute,
  tests: [
    { in: { price: 100, coupon: 0, aff: 0, ads: 0, cost: 0, shipout: 0, ret: 0 }, has: ['$94.00', '−$6.00'] },
    { in: { region: 'uk', price: 24, coupon: 0, aff: 0, ads: 0, cost: 5, shipout: 3, ret: 0 }, has: ['−£4.00', '−£2.16', '£9.84'] }, // 24/1.2 = 20; 24 x 9% = 2.16; 20-2.16-8
    { in: { price: 100, coupon: 10, platform: 10, aff: 0, ads: 0, cost: 0, shipout: 0, ret: 10 }, has: ['−$6.00', '$84.48'] }, // base 90+10; .9 x 94 - .1 x 1.20
  ],
  learn: `<h2>How much TikTok Shop takes</h2>
<p>In the US it’s 6% for most categories and 5% for some fine jewelry and pre-owned goods. In the UK it’s 9%, VAT included. In the US the fee is worked out on what the buyer pays plus any discount TikTok funds, less sales tax. Shipping the buyer pays is in there too.</p>
${table('The same product in both countries', ['', 'United States', 'United Kingdom'], (() => { const a = at({}), b = at({ region: 'uk' }), g = (r, s) => r.rows.find(x => x[0].startsWith(s))?.[1].replace('−', '') || 'Not in price'; return [['Price after a 2 discount', '$22.00', '£22.00'], ['VAT inside the price', 'None', g(b, 'VAT')], ['TikTok commission', g(a, 'TikTok'), g(b, 'TikTok')], ['Creator commission, averaged', g(a, 'Creator'), g(b, 'Creator')], ['Profit per order', a.headline[0].value, b.headline[0].value]]; })())}
<p>Same number on the price tag, very different result. A UK price includes VAT, so a straight dollar-to-pound copy of your US pricing usually leaves you short.</p>
<h2>Set creator commission from your margin</h2>
<p>Most brands pick a round number like 20% because everyone else does. Work it out instead. The “highest creator rate” box shows where profit hits zero with your current mix of creator orders. Offer something comfortably below it, then raise it for the two or three creators who actually sell.</p>
<h2>What a return costs you</h2>
<p>We assume a returned order can’t be resold, so you lose the product and the postage. In the US, TikTok also keeps 20% of the referral fee as a refund administration fee, up to $5 per SKU. Food and beauty returns nearly always go in the bin, so this is close to real life.</p>`,
  faqs: [
    ['Is there a separate payment processing fee?', 'We found none on the published US and UK fee tables beyond the commission. If your statement shows another charge, add it to the postage and packing box so the profit stays right.'],
    ['What about the new seller rate?', 'TikTok runs offers for new accounts, and in the US a 3% referral fee for 30 days has been reported. The terms move around, so check Seller Center. If you have an offer, tick the box and type your rate.'],
    ['Do I pay creators on the full price?', 'Here we take commission on the price after your own discount. Shipping isn’t included. If your creators earn on something else, adjust the percentage.'],
    ['Can I use Fulfilled by TikTok costs here?', 'Yes. Put your FBT fee per order in the postage box. The rate card changed on November 1, 2026, so take the number from Seller Center.'],
  ],
  sources: [
    { name: 'Z.Media: US and UK commission policies, checked against TikTok’s tables in November 2026', url: 'https://www.z.media/insights/tiktok-shop-commission-rates-2026' },
    { name: 'ChannelX: UK commission set at 9%', url: 'https://channelx.world/2024/08/uk-tiktok-shop-fees-rise-to-9-from-september/' },
    { name: 'FeeFact: US, UK and EU fees with new seller offer', url: 'https://feefact.com/tiktok-shop-fees/' },
    { name: 'Dropified: US referral fee and holiday changes', url: 'https://www.dropified.com/blog/tiktok-shop-fees/' },
  ], checked: DAY,
  disclaimer: 'TikTok’s own policy pages need a seller login, so these rates come from sites that checked them. Confirm yours in Seller Center before you set prices.',
  related: ['amazon-fba-calculator-us', 'etsy-fee-calculator', 'shopify-plan-calculator', 'thumbnail-test'],
  cta: ['Packs that look good in someone’s hand', 'Creators hold your product up to a phone. We design packs that read in the first second of that shot.'],
};
