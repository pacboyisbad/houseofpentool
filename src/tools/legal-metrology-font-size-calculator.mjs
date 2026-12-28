import { n, s, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'legal-metrology-font-size-calculator', short: 'Label font size calculator (India)',
  card: 'Minimum text height for MRP, net quantity and dates, in mm and in points you can type into Illustrator.',
  group: 'law', region: ['in'], currency: 'INR', locale: 'en-IN',
  title: 'Legal Metrology Font Size Calculator for Labels (mm, pt)',
  desc: 'Find the minimum height for net quantity, MRP and dates on an Indian pack from its panel size, in mm and points. Covers FSSAI text and the veg logo too.',
  h1: ['Label font size', 'calculator.'],
  intro: 'Measure your pack. You’ll get the smallest text the law allows for MRP, net quantity and dates, converted to the point size your design software wants.',
  inputs: [
    { legend: 'Your pack', fields: [
      s('shape', 'Shape', 'box', [['box', 'Box, pouch or flat label'], ['round', 'Bottle, jar, can or tube'], ['odd', 'Odd shape']]),
      n('hgt', 'Height of the panel (mm)', 180, { help: 'Leave out the neck, shoulder, lid and base', show: v => v.shape !== 'odd' }),
      n('w', 'Width of the panel (mm)', 130, { show: v => v.shape === 'box' }),
      n('dia', 'Diameter (mm)', 70, { show: v => v.shape === 'round' }),
      n('area', 'Total outside surface (sq cm)', 400, { show: v => v.shape === 'odd' }),
    ] },
    { legend: 'How it’s made', fields: [
      s('how', 'The text is', 'print', [['print', 'Printed on the pack or label'], ['mould', 'Blown, formed or moulded into the container']]),
      s('food', 'What’s inside', 'yes', [['yes', 'Food or drink (FSSAI rules apply too)'], ['no', 'Something else']]),
      n('cap', 'Digit height of your font (% of point size)', 71, { min: 40, max: 100, help: 'About 70% to 73% for most plain fonts' }),
    ] },
  ],
  compute(v, h) {
    const A = v.shape === 'box' ? v.hgt * v.w / 100 : v.shape === 'round' ? .4 * v.hgt * Math.PI * v.dia / 100 : .4 * v.area, md = v.how === 'mould' ? 1 : 0;
    const pick = (T, a) => T.find(r => a <= r[0]) || T[T.length - 1];
    const LM = [[50, 1, 2], [100, 1.5, 3], [500, 2.5, 4], [2500, 4, 6], [Infinity, 6, 6]], FS = [[200, 1, 2], [500, 2, 4], [2500, 3, 5], [Infinity, 6, 8]], VG = [[100, 6, 3, 2.5], [500, 8, 4, 3.5], [2500, 12, 6, 5], [Infinity, 16, 8, 7]];
    const lm = pick(LM, A)[1 + md], fs = pick(FS, A)[1 + md], vg = pick(VG, A), food = v.food === 'yes';
    const pt = mm => Math.ceil(mm * 72 / 25.4 / (v.cap / 100) * 10 - 1e-6) / 10, mm = x => h.num(x, 2) + ' mm';
    const next = LM.find(r => r[0] > A && r[0] !== Infinity), near = next && A > next[0] * .9 && A > 0;
    const line = (txt, x) => '<div style="font-weight:700;color:#000;line-height:1.35;white-space:nowrap;font-size:' + (x / (v.cap / 100)).toFixed(2) + 'mm">' + txt + '</div>';
    return {
      raw: { A, lm, fs, pt: pt(lm) },
      headline: [{ label: 'MRP, net quantity, dates', value: mm(lm) }, { label: 'Set your type to at least', value: h.num(pt(lm), 1) + ' pt' }],
      stats: [{ label: 'Main panel area', value: h.num(A, 1) + ' sq cm' }, { label: 'Narrowest letter allowed', value: mm(Math.round(lm / 3 * 100) / 100) }].concat(food ? [{ label: 'Other FSSAI text', value: mm(fs) + ' (' + h.num(pt(fs), 1) + ' pt)' }, { label: 'Veg or non-veg square', value: mm(vg[1]) + ' a side' }] : []),
      verdict: near ? { tone: 'mid', text: 'You’re just under the ' + h.num(next[0]) + ' sq cm step. If the pack grows a little, the text has to grow too, so design for the next size now.' } : { text: 'Your panel is ' + h.num(A, 1) + ' sq cm. Anything smaller than ' + mm(lm) + ' for the price or net quantity breaks the rule.' },
      rowsTitle: 'Your sizes',
      rows: [['Net quantity, MRP, dates, consumer care', mm(lm) + ' / ' + h.num(pt(lm), 1) + ' pt']].concat(food ? [['Ingredients, nutrition, licence number', mm(fs) + ' / ' + h.num(pt(fs), 1) + ' pt'], ['Veg symbol: circle inside the square', mm(vg[2]) + ' across'], ['Non-veg symbol: triangle side', mm(vg[3])]] : [], [['Letter width', 'At least one third of its height']]),
      html: '<div class="card"><h2>Roughly what that looks like</h2><div style="border:3px solid #000;background:#fff;padding:14px;margin-top:12px;overflow:hidden">' + line('Net Qty: 250 g', lm) + line('MRP ₹120.00', lm) + (food ? line('Ingredients: rice flour, edible oil, salt', fs) : '') + '</div><p class="note" style="margin-top:12px">Screens don’t show true millimetres. Print a proof at 100% and measure a digit with a ruler.</p></div>',
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['2.5 mm', '10 pt', '234 sq cm', '8 mm a side'] }, // 18×13=234 ; 2.5×2.8346/.71=9.98
    { in: { shape: 'round', hgt: 100, dia: 70 }, has: ['88 sq cm', '1.5 mm', '6 pt'] }, // .4×10×21.99=87.96
    { in: { shape: 'box', hgt: 80, w: 60, how: 'mould', food: 'no' }, has: ['48 sq cm', '2 mm'] },
  ],
  faqs: [
    ['Is the height of the letters the same as the point size?', 'No, and this is where most labels go wrong. A 7 pt digit is only about 1.75 mm tall, because point size includes space above and below. Measure the digit itself.'],
    ['Does the whole MRP line have to be this tall?', 'The Consumer Affairs FAQs say the size rule applies to the MRP figure, not to “MRP Rs.” or “inclusive of all taxes”. Those can be smaller, though they still have to be readable.'],
    ['Which panel do I measure on a pouch with a front and a back?', 'Use the panel that carries the declarations. For a rectangular pack that’s height times width of the side you’re using. If the information sits on the back, measure the back.'],
    ['Can I use a condensed font to fit more?', 'Up to a point. Each letter and digit has to be at least a third as wide as it is tall. The number 1 and the letters i, I and l are let off.'],
  ],
  sources: [
    { name: 'Legal Metrology (Packaged Commodities) Rules 2011, rule 7 (Khaitan & Co copy, to February 2026)', url: 'https://www.khaitanco.com/sites/default/files/2026-03/Legal%20Metrology%20%28Packaged%20Commodities%29%20Rules%202011.pdf' },
    { name: 'FSSAI: Labelling and Display Regulations compendium, 4 December 2026', url: 'https://www.fssai.gov.in/docs/food-law/regulations/Comp_Labelling_Display_Version_IX_04_12_2026.pdf' },
    { name: 'TaxGuru: rule 7 sizes and panel area explained', url: 'https://taxguru.in/company-law/lmpc-labelling-rule-7-font-size-pdp-calculation-compliance.html' },
    { name: 'Consumer Affairs FAQs, reproduced by TaxGuru', url: 'https://taxguru.in/corporate-law/faqs-legal-metrology-packaged-commodities-rules-2011.html' },
  ], checked: CHECKED,
  disclaimer: 'Medical devices follow their own rules. Some FSSAI declarations need larger text, usually 3 mm. The FSSAI compendium marks many amendments as effective from 1 July 2027.',
  related: ['unit-sale-price-calculator', 'label-requirement-checker', 'barcode-generator', 'dieline-generator'],
  cta: ['Small text that still looks good', 'We lay out the legal panel first, then design around it. That’s how a label passes and still looks calm.'],
};
const r = sim(t);
t.learn = `<h2>Minimum font size for labels in India</h2>
<p>The size depends on the area of your main panel, not on the weight of the pack. Plenty of older guides still show a table by grams. The rules now go by area:</p>
${table(['Main panel area', 'Printed text', 'Moulded text', 'Point size, printed'], [[50, 'Up to 50 sq cm'], [100, 'Over 50, up to 100'], [500, 'Over 100, up to 500'], [2500, 'Over 500, up to 2,500'], [2600, 'Over 2,500']].map(([a, l]) => { const x = r({ shape: 'odd', area: a / .4 }), y = r({ shape: 'odd', area: a / .4, how: 'mould' }); return [l, x.raw.lm + ' mm', y.raw.lm + ' mm', x.raw.pt + ' pt']; }))}
<p>The last column assumes digits that are 71% of the point size, which suits most plain fonts.</p>
<h2>How to measure the panel</h2>
<ul class="dots"><li>Box or pouch: height × width of the panel you’re using.</li><li>Bottle, jar or can: 40% of height × circumference.</li><li>Anything else: 40% of the total surface.</li></ul>
<p>A jar 100 mm tall and 70 mm across has a circumference of 219.9 mm. That’s 219.9 sq cm of wall, and 40% of it is 88 sq cm. So the price and net quantity need 1.5 mm digits.</p>
<h2>Food packs have a second table</h2>
<p>FSSAI sets its own heights for text it asks for, like ingredients and nutrition. For net quantity, price, dates and consumer care it sends you back to Legal Metrology. On a 234 sq cm pouch that means 2.5 mm for the price and 2 mm for the ingredients.</p>`;
export default t;
