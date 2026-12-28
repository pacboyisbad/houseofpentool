import { n, s, c, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'unit-sale-price-calculator', short: 'Unit sale price (USP) calculator',
  card: 'Type MRP and net quantity. Get the exact USP line to print, or find out you don’t need one.',
  group: 'law', region: ['in'], currency: 'INR', locale: 'en-IN', color: 'lime', copy: true,
  title: 'Unit Sale Price Calculator: USP on MRP Labels in India',
  desc: 'Get the unit sale price for your label under Legal Metrology rules: per g or kg, ml or litre, cm or metre, or per piece. Shows rounding and who is exempt.',
  h1: ['Unit sale price', 'calculator for labels.'],
  intro: 'Enter your MRP and net quantity. You’ll get the line to print beside the MRP, in the unit the rules ask for.',
  inputs: [
    { legend: 'Your pack', fields: [
      n('mrp', 'MRP (₹)', 120, { help: 'All taxes included' }), n('qty', 'Net quantity', 250),
      s('u', 'Unit on your pack', 'g', [['g', 'Grams (g)'], ['kg', 'Kilograms (kg)'], ['ml', 'Millilitres (ml)'], ['l', 'Litres (l)'], ['cm', 'Centimetres (cm)'], ['m', 'Metres (m)'], ['n', 'Pieces (N or U)']]),
      n('free', 'Extra free quantity inside, same unit', 0, { help: 'Say 50 for “50 g extra free”. Net quantity above should include it' }),
      s('kind', 'Type of pack', 'one', [['one', 'One product, one pack'], ['multi', 'Combo, group or multi-piece pack'], ['whole', 'Wholesale carton'], ['alc', 'Alcoholic drink']]),
    ] },
    { legend: 'Compare with another size (optional)', fields: [ n('mrp2', 'Other pack’s MRP (₹)', 225), n('qty2', 'Other pack’s quantity, same unit', 500) ] },
  ],
  compute(v, h) {
    const F = { g: [1000, 'g', 'kg', 1], kg: [1000, 'g', 'kg', 1000], ml: [1000, 'ml', 'l', 1], l: [1000, 'ml', 'l', 1000], cm: [100, 'cm', 'm', 1], m: [100, 'cm', 'm', 100], n: [Infinity, 'piece', 'piece', 1] }[v.u];
    const paid = Math.max(0, v.qty - v.free) * F[3], all = v.qty * F[3], big = all >= F[0]; // size of pack in small units decides the unit
    const unit = big ? F[2] : F[1], per = q => q ? (big ? q / F[0] : q) : 0, raw = per(paid) ? v.mrp / per(paid) : 0, two = Math.round((raw + 1e-9) * 100) / 100;
    const f = x => '₹' + (Number.isInteger(x) ? x.toLocaleString('en-IN') : x.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
    const line = 'USP ' + f(two) + ' per ' + unit, tiny = (v.u === 'g' || v.u === 'ml' || v.u === 'kg' || v.u === 'l') && all <= 10;
    const why = !paid || !v.mrp ? 'Enter an MRP and a quantity.' : tiny ? 'Packs of 10 g or 10 ml and under are exempt.' : v.kind === 'multi' ? 'Combo, group and multi-piece packs don’t need one, going by the Consumer Affairs FAQs of November 2025.' : v.kind === 'whole' ? 'Wholesale packages don’t need one.' : v.kind === 'alc' ? 'Alcohol follows your state’s excise law instead.' : Math.abs(raw - v.mrp) < .005 ? 'The unit price is the same as the MRP, so you can leave it out.' : '';
    const p2 = v.qty2 ? v.mrp2 / per(v.qty2 * F[3]) : 0, gap = raw && p2 ? (1 - p2 / raw) * 100 : 0;
    return {
      raw: { two, unit, need: !why },
      headline: [{ label: why ? 'Do you need it?' : 'Print beside the MRP', value: why ? 'Not needed' : f(two) + ' per ' + unit }, { label: 'Exact figure', value: raw ? '₹' + raw.toFixed(4) : '₹0' }],
      stats: [{ label: 'Quantity it’s worked out on', value: h.num(per(paid), 3) + ' ' + unit + (per(paid) === 1 || unit !== 'piece' ? '' : 's') }, { label: 'Other pack, same unit', value: p2 ? f(Math.round(p2 * 100) / 100) + ' per ' + unit : 'None entered' }, { label: 'Other pack is', value: p2 && raw ? h.pct(Math.abs(gap)) + (gap >= 0 ? ' cheaper' : ' dearer') : 'n/a' }],
      verdict: why ? { tone: !paid || !v.mrp ? 'mid' : '', text: why } : { text: v.u === 'n' ? 'Sold by number, so the price goes per piece.' : 'This pack is ' + (big ? 'at or over' : 'under') + ' 1 ' + F[2] + ', so the price goes per ' + unit + '.' },
      html: why ? '' : '<div class="card"><h2>How the line looks on the pack</h2><div style="border:3px solid #000;padding:16px 18px;margin-top:12px;background:#fff;color:#000;font-weight:700;line-height:1.5">MRP ' + f(v.mrp) + ' (incl. of all taxes)<br>' + h.esc(line) + '<br>Net qty: ' + h.num(v.qty, 3) + ' ' + ({ n: 'N' }[v.u] || v.u) + '</div><p class="note" style="margin-top:12px">Text size has its own minimum. Use the font size calculator linked below.</p></div>',
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['₹0.48 per g', '₹0.45 per g'] }, // 120/250 ; 225/500=.45
    { in: { mrp: 499, qty: 2, u: 'l' }, has: ['₹249.50 per l'] },
    { in: { mrp: 60, qty: 300, free: 50 }, has: ['₹0.24 per g'] }, // 60/250
    { in: { mrp: 300, qty: 1, u: 'kg' }, has: ['Not needed'] },
    { in: { mrp: 90, qty: 30, u: 'n' }, has: ['₹3 per piece', 'Sold by number'] },
    { in: { mrp: 10, qty: 8 }, has: ['exempt'] },
  ],
  faqs: [
    ['My 1 kg pack costs ₹300. What do I print?', 'Nothing extra. ₹300 per kg is the same as the MRP, and the rule drops the unit price when the two match. The same goes for a pack with one piece in it.'],
    ['Does “20% extra free” change the unit price?', 'The free grams don’t count. A ₹60 pack with 250 g plus 50 g free is worked out on 250 g, so it’s ₹0.24 per g. Printing ₹0.20 would make it look cheaper than the rules allow.'],
    ['Do I need the unit price on my website too?', 'The Consumer Affairs FAQs say it isn’t required on e-commerce listings or in advertisements. The other pack declarations are a separate matter.'],
    ['Can I write per 100 g instead?', 'The rule names grams for packs under 1 kg and kilograms above that. It has no per 100 g option, even though per 100 g is easier to compare.'],
  ],
  sources: [
    { name: 'Legal Metrology (Packaged Commodities) Rules 2011, amended to February 2026 (Khaitan & Co copy)', url: 'https://www.khaitanco.com/sites/default/files/2026-03/Legal%20Metrology%20%28Packaged%20Commodities%29%20Rules%202011.pdf' },
    { name: 'Consumer Affairs FAQs on the rules, reproduced by TaxGuru', url: 'https://taxguru.in/corporate-law/faqs-legal-metrology-packaged-commodities-rules-2011.html' },
    { name: 'Legal 500: what the November 2025 FAQs say about combo and multi-piece packs', url: 'https://www.legal500.com/intelligence/india/consumer-protection/the-fine-print-explained-legal-metrology-faqs-and-what-they-mean-for-you' },
  ], checked: CHECKED,
  disclaimer: 'The rule says under 1 kg and over 1 kg, and doesn’t name exactly 1 kg. This is a design aid, not legal advice.',
  related: ['legal-metrology-font-size-calculator', 'mrp-calculator', 'label-requirement-checker', 'barcode-generator'],
  cta: ['Get the back panel right first time', 'MRP, unit price, dates and batch all need a clean spot your coder can hit. We plan that into the artwork.'],
};
const r = sim(t);
t.learn = `<h2>What is unit sale price on a label?</h2>
<p>It’s the price per gram, millilitre, centimetre or piece, tax included, printed on the main panel so shoppers can compare sizes. The formula is MRP divided by net quantity. A ₹120 pack of 250 g works out to ₹0.48 per g.</p>
<h2>Which unit do you use?</h2>
<ul class="dots"><li>Under 1 kg, use per g. Over 1 kg, use per kg.</li><li>Under 1 litre, use per ml. Over 1 litre, use per litre.</li><li>Under 1 metre, use per cm. Over 1 metre, use per metre.</li><li>Sold by count, use per piece.</li></ul>
<p>Round to two decimals. If it comes to a whole number, print it without the zeros.</p>
<h2>Worked examples</h2>
${table(['Pack', 'What goes on the label'], [['₹10, 32 g chips', { mrp: 10, qty: 32 }], ['₹85, 200 ml shampoo', { mrp: 85, qty: 200, u: 'ml' }], ['₹1,150, 5 kg atta', { mrp: 1150, qty: 5, u: 'kg' }], ['₹150, 25 tea bags', { mrp: 150, qty: 25, u: 'n' }], ['₹300, 1 kg dal', { mrp: 300, qty: 1, u: 'kg' }], ['₹5, 8 g masala sachet', { mrp: 5, qty: 8 }]].map(([l, o]) => [l, r(o).headline[0].value]))}
<h2>Who can skip it</h2>
<p>Packs of 10 g or 10 ml and under, wholesale cartons, alcohol, combos and multi-piece packs, and any pack where the unit price equals the MRP.</p>`;
export default t;
