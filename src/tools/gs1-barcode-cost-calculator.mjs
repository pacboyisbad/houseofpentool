import { inject, cash, colCss } from './_print-helpers.mjs';

function compute(v, h) {
  const n = Math.max(1, Math.round(v.n)), y = Math.max(1, Math.round(v.y)), rows = []; let first, total, per, tier, c, note, verdict, alt = '';
  if (v.where === 'in') {
    c = 'INR'; const R = { 100: [[27000, 13000], [29000, 13260], [31500, 13425], [34000, 13590], [36500, 13755], [40000, 15250], [42500, 15580], [46500, 16910], [49000, 17240], [53500, 19900]], 1000: [[30500, 14000], [32500, 14340], [35000, 14513], [37500, 14685], [40000, 14858], [43500, 16375], [46000, 16720], [51000, 18065], [53500, 18410], [58000, 21100]], 10000: [[35000, 16000], [37500, 16255], [40000, 16431], [42500, 16608], [45000, 16784], [49500, 18313], [52000, 18665], [58500, 20018], [61000, 20370], [67500, 23075]], 100000: [[43500, 17750], [46000, 17920], [48500, 18100], [51000, 18280], [53500, 18460], [58000, 20000], [60500, 20360], [68000, 21720], [70500, 22080], [77000, 24800]] }, N = { 100: 13250, 1000: 14500, 10000: 17000, 100000: 19000 };
    tier = [100, 1000, 10000, 100000].find(t => n <= t) || 100000; const [reg, sub] = R[tier][v.tin], gst = Math.round((reg + sub) * 0.18), ren = Math.round(N[tier] * 1.18), dep = 3000;
    first = reg + sub + gst + dep; total = first + ren * (y - 1);
    rows.push(['Registration fee, once', cash(reg, c)], ['First year’s subscription', cash(sub, c)], ['GST at 18%', cash(gst, c)], ['Security deposit, refundable', cash(dep, c)], ['First year', cash(first, c), 1]); if (y > 1) rows.push([`${y - 1} yearly renewal${y > 2 ? 's' : ''} at ${cash(ren, c)} with GST`, cash(ren * (y - 1), c)], [`Total over ${y} years`, cash(total, c), 1]);
    verdict = { tone: 'mid', text: `The smallest plan covers 100 numbers, so ${n < 100 ? `you’d have ${100 - n} spare for new flavours and sizes` : 'check that you’ve counted every size and flavour'}. If you’re GST registered you can normally claim the GST back.` };
  } else if (v.where === 'us') {
    c = 'USD'; const P = [[10, 250, 50], [100, 750, 150], [1000, 2500, 500], [10000, 6500, 1300], [100000, 10500, 2100]].find(p => n <= p[0]) || [100000, 10500, 2100], one = 30 * n, pre = P[1] + P[2] * (y - 1), single = one <= pre;
    tier = single ? n : P[0]; first = single ? one : P[1]; total = Math.min(one, pre);
    rows.push([`${n} single number${n > 1 ? 's' : ''} at $30, no renewal`, cash(one, c), single ? 1 : 0], [`Company prefix for ${h.num(P[0])}: ${cash(P[1], c)} plus ${cash(P[2], c)} a year`, cash(pre, c), single ? 0 : 1]);
    verdict = { text: single ? `Buy singles. Over ${y} year${y > 1 ? 's' : ''} they cost ${cash(pre - one, c)} less than a prefix, and there’s nothing to renew.` : `Take the prefix. It’s ${cash(one - pre, c)} cheaper over ${y} year${y > 1 ? 's' : ''} and leaves room to grow.` };
  } else {
    c = 'GBP'; const B = [[10, 50], [100, 100], [1000, 130], [1000, 200], [10000, 450], [10000, 1750], [100000, 3250], [100000, 4250]]; let i = v.tuk; while (i < 7 && B[i][0] < n) i++;
    tier = B[i][0]; first = B[i][1]; total = first * y; rows.push([`Yearly licence for ${h.num(tier)} numbers`, cash(first, c)], [`Total over ${y} year${y > 1 ? 's' : ''}, before VAT`, cash(total, c), 1]);
    verdict = { text: i > v.tuk ? 'You need more numbers than your turnover band includes, so the fee moves up to the band that has enough.' : `Your fee is set by turnover. The plan already includes ${h.num(tier)} numbers.` };
  }
  per = total / n / y;
  return {
    headline: [{ label: 'First year', value: cash(first, c) }, { label: `Over ${y} year${y > 1 ? 's' : ''}`, value: cash(total, c) }],
    stats: [{ label: 'Per product, per year', value: cash(per, c) }, { label: 'Numbers you get', value: h.num(tier) }, { label: 'Prices are', value: v.where === 'in' ? 'With GST' : v.where === 'uk' ? 'Before VAT' : 'As listed' }],
    verdict, rowsTitle: 'What you pay', rows,
  };
}

export default {
  slug: 'gs1-barcode-cost-calculator', short: 'GS1 barcode cost calculator', card: 'What official barcode numbers cost in India, the US and the UK, first year and after.',
  group: 'brand', region: ['any', 'in', 'us', 'uk'], color: 'sun', currency: 'INR', locale: 'en-IN',
  title: 'GS1 Barcode Cost Calculator: India, US and UK Fees',
  desc: 'See what GS1 barcodes cost in India, the US and the UK by number of products and turnover: registration, yearly renewal, GST and cost per product.',
  h1: ['GS1 barcode', 'cost calculator.'],
  intro: 'Count your products, pick your country, and see what real barcode numbers cost in year one and every year after. All from the published GS1 fee lists.',
  style: colCss,
  inputs: [
    { legend: 'Your company', fields: [
      { id: 'where', label: 'Where is your company?', type: 'select', value: 'in', options: [['in', 'India'], ['us', 'United States'], ['uk', 'United Kingdom']] },
      { id: 'tin', label: 'Yearly sales (₹ crore)', type: 'select', numeric: true, value: 0, options: [[0, 'Up to 5'], [1, 'Above 5 to 10'], [2, 'Above 10 to 25'], [3, 'Above 25 to 50'], [4, 'Above 50 to 100'], [5, 'Above 100 to 250'], [6, 'Above 250 to 500'], [7, 'Above 500 to 750'], [8, 'Above 750 to 1,000'], [9, 'Above 1,000']], show: v => v.where === 'in' },
      { id: 'tuk', label: 'Yearly turnover', type: 'select', numeric: true, value: 0, options: [[0, 'Up to £99,999'], [1, '£100,000 to £499,999'], [2, '£500,000 to £999,999'], [3, '£1 million to £9.9 million'], [4, '£10 million to £49.9 million'], [5, '£50 million to £249.9 million'], [6, '£250 million to £999.9 million'], [7, '£1 billion or more']], show: v => v.where === 'uk' },
    ] },
    { legend: 'Your products', fields: [
      { id: 'n', label: 'How many barcodes?', help: 'One for each flavour, size and multipack', type: 'number', value: 6, min: 1, max: 100000, step: 1 },
      { id: 'y', label: 'Years to plan for', type: 'number', value: 3, min: 1, max: 10, step: 1 },
    ] },
  ],
  compute: inject(compute, cash),
  tests: [
    { in: {}, has: ['₹50,200', '₹81,470'] }, // published first-year total 50,200 + 2 × 15,635
    { in: { tin: 9, n: 150, y: 1 }, has: ['₹96,338'] }, // published total, 1,000 numbers, above 1,000 crore
    { in: { where: 'us' }, has: ['$180.00', '$350.00', 'Buy singles'] }, // 6×30; 250+2×50
    { in: { where: 'us', n: 14, y: 1 }, has: ['$420.00', '$750.00'] },
    { in: { where: 'us', n: 60, y: 3 }, has: ['$1,050', 'Take the prefix'] }, // 750+300 v 1800
    { in: { where: 'uk', n: 25 }, has: ['£100.00', '£300.00', 'moves up'] },
  ],
  learn: `<h2>What does a GS1 barcode cost?</h2>
<div class="scroll"><table class="lt"><thead><tr><th>Country</th><th>Smallest plan</th><th>First year</th><th>After that</th></tr></thead><tbody>
<tr><th>India</th><td>100 numbers, sales up to ₹5 crore</td><td>₹50,200 with GST and a ₹3,000 refundable deposit</td><td>₹15,635 a year with GST</td></tr>
<tr><th>United States</th><td>1 number</td><td>$30</td><td>Nothing</td></tr>
<tr><th>United Kingdom</th><td>10 numbers, turnover under £100,000</td><td>£50 before VAT</td><td>£50 a year before VAT</td></tr></tbody></table></div>
<p>India’s fees went up on 1 October 2026, so many pages still show the old figures. Six products over three years now come to ₹81,470. That’s about ₹4,526 a product each year, which sounds steep until you add ten more flavours and pay nothing extra.</p>
<h2>Singles or a prefix in the US?</h2>
<p>A single number costs $30 and never renews. A prefix for ten costs $250 and then $50 a year. For nine products you’d pay $270 for singles and $250 for the prefix in year one, but by year two the prefix has cost $300. Singles stay cheaper for a long while, unless you’re sure you’ll keep launching.</p>
<h2>Why not buy the ₹200 ones online?</h2>
<p>Those numbers were first given to some other company. Marketplaces and big retailers check who owns a number in GS1’s records. If your brand name doesn’t match, the listing can be refused, and by then the code is already printed on your packs.</p>
<h2>Count your barcodes properly</h2>
<p>Two flavours in three sizes is six. Add a gift box and a pack of three and you’re at eight, since each is sold as its own item. Shipping cartons carry their own number too, but it’s built from the unit’s number, so it doesn’t use up another one.</p>`,
  faqs: [
    ['Can I pay for more years in India at once?', 'Yes. GS1 India also sells 2, 3, 5 and 10 year plans. We show the one-year plan plus yearly renewals because it needs the least cash up front. Compare the multi-year total in their fee list before you pay.'],
    ['Is there a discount for renewing on time in India?', 'GS1 India’s renewal sheet mentions a 10% lower fee and three extra months if you renew before the date passes. We’ve left that out, so your renewals could cost a little less than shown.'],
    ['Can I use an Indian or UK number to sell in the US?', 'Yes. The numbers work worldwide. Join GS1 in the country where your company is registered and use the same number everywhere.'],
    ['Does the fee include the barcode picture?', 'You mainly pay for the number. You can turn it into print-ready artwork for free with our barcode generator.'],
  ],
  sources: [
    { name: 'GS1 India: fee list from 1 October 2026', url: 'https://admin.gs1india.org/uploads/GCP_Fees_e3ed978cac.pdf' },
    { name: 'GS1 India: renewal fees', url: 'https://admin.gs1india.org/uploads/GCP_renewal_fees_effective_from_1st_Oct_2026_d5b6528d33.pdf' },
    { name: 'GS1 US: how to get a UPC barcode', url: 'https://www.gs1us.org/upcs-barcodes-prefixes/how-to-get-a-upc-barcode' },
    { name: 'GS1 UK: membership cost', url: 'https://www.gs1uk.org/knowledge-hub/membership/how-much-does-gs1-uk-membership-cost' },
  ],
  checked: '29 December 2026',
  disclaimer: 'We’re not part of GS1. Confirm the fee on the official site before you pay.',
  related: ['barcode-generator', 'product-launch-budget-calculator', 'qr-code-for-packaging', 'label-requirement-checker'],
  cta: ['Launching a new range', 'We design the packs, place the barcodes and hand your printer files they won’t send back.'],
};
