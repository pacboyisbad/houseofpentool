import { US, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  const k = v.basis === '100' ? v.grams / 100 : 1, g = id => v[id] * k;
  const cal = x => x < 5 ? 0 : x <= 50 ? Math.round(x / 5) * 5 : Math.round(x / 10) * 10;
  const fat = x => x < .5 ? 0 : x < 5 ? Math.round(x * 2) / 2 : Math.round(x), one = x => x < .5 ? '0g' : x < 1 ? 'less than 1g' : Math.round(x) + 'g';
  const chol = x => x < 2 ? '0mg' : x < 5 ? 'less than 5mg' : Math.round(x / 5) * 5 + 'mg', na = x => x < 5 ? 0 : x <= 140 ? Math.round(x / 5) * 5 : Math.round(x / 10) * 10;
  const dv = (x, ref) => Math.round(x / ref * 100 + 1e-9), mdv = (x, ref) => { const p = x / ref * 100; return p < 2 ? 0 : p <= 10 ? Math.round(p / 2) * 2 : p <= 50 ? Math.round(p / 5) * 5 : Math.round(p / 10) * 10; };
  const t1 = x => +x.toFixed(1), n = { cal: cal(g('cal')), fat: fat(g('fat')), sat: fat(g('sat')), trans: fat(g('trans')), chol: chol(g('chol')), na: na(g('na')), carb: one(g('carb')), fib: one(g('fib')), sug: one(g('sug')), add: one(g('add')), pro: one(g('pro')) };
  const lines = [['b', 'Total Fat', n.fat + 'g', dv(g('fat'), 78)], ['i', 'Saturated Fat', n.sat + 'g', dv(g('sat'), 20)], ['i', 'Trans', n.trans + 'g', null], ['b', 'Cholesterol', n.chol, dv(g('chol'), 300)], ['b', 'Sodium', n.na + 'mg', dv(g('na'), 2300)], ['b', 'Total Carbohydrate', n.carb, dv(g('carb'), 275)], ['i', 'Dietary Fiber', n.fib, dv(g('fib'), 28)], ['i', 'Total Sugars', n.sug, null], ['j', 'Includes ' + n.add + ' Added Sugars', '', dv(g('add'), 50)], ['b', 'Protein', n.pro, null]];
  const vit = [['Vitamin D', 'vd', 20, 'mcg'], ['Calcium', 'ca', 1300, 'mg'], ['Iron', 'fe', 18, 'mg'], ['Potassium', 'k', 4700, 'mg']].map(m => { const x = g(m[1]), p = mdv(x, m[2]); return [m[0] + ' ' + (p === 0 ? 0 : m[3] === 'mcg' || m[1] === 'fe' ? t1(x) : Math.round(x)) + m[3], p]; });
  // drawn in points: 1 unit = 1/72 inch, label is 3 inches wide
  const W = 216, L = 7, R = W - 7, F = 'font-family="Helvetica Neue,Helvetica,Arial,sans-serif"', e = h.esc; let y = 0, s = '';
  const tx = (x, yy, size, wt, str, o) => `<text x="${x}" y="${yy.toFixed(1)}" font-size="${size}" font-weight="${wt}"${o || ''}>${str}</text>`, bar = (yy, ht) => `<rect x="${L}" y="${yy.toFixed(1)}" width="${R - L}" height="${ht}"/>`, end = ' text-anchor="end"';
  y = 30; s += tx(L, y, 32, 900, 'Nutrition Facts', ` textLength="${R - L}" lengthAdjust="spacingAndGlyphs"`); y += 6; s += bar(y, .5); y += 13;
  const srv = v.servings > 0 ? (v.about ? 'About ' : '') + h.num(v.servings, 1) + (v.servings === 1 ? ' serving' : ' servings') + ' per container' : ''; s += tx(L, y, 10.5, 400, e(srv)); y += 13;
  const size = e(v.size) + ' (' + h.num(v.grams, v.grams < 5 ? 1 : 0) + v.gu + ')', long = size.length > 21; s += tx(L, y, 10.5, 900, 'Serving size') + tx(R, y, 10.5, 900, size, end + (long ? ` textLength="${R - L - 70}" lengthAdjust="spacingAndGlyphs"` : '')); y += 5; s += bar(y, 7); y += 17;
  s += tx(L, y, 8, 900, 'Amount per serving'); y += 20; s += tx(L, y, 20, 900, 'Calories') + tx(R, y + 1, 30, 900, h.num(n.cal), end); y += 6; s += bar(y, 4); y += 13; s += tx(R, y, 8, 900, '% Daily Value*', end); y += 4;
  lines.forEach(a => { const x = a[0] === 'b' ? L : a[0] === 'i' ? L + 10 : L + 22; s += a[0] === 'j' ? `<rect x="${x}" y="${y.toFixed(1)}" width="${R - x}" height=".5"/>` : bar(y, .5); y += 10.8;
    s += a[0] === 'b' ? `<text x="${x}" y="${y.toFixed(1)}" font-size="9"><tspan font-weight="900">${a[1]}</tspan> ${a[2]}</text>` : a[1] === 'Trans' ? `<text x="${x}" y="${y.toFixed(1)}" font-size="9"><tspan font-style="italic">Trans</tspan> Fat ${a[2]}</text>` : tx(x, y, 9, 400, a[1] + (a[2] ? ' ' + a[2] : ''));
    if (a[3] != null) s += tx(R, y, 9, 900, a[3] + '%', end); y += 3.7; });
  s += bar(y, 7); y += 7; vit.forEach((m, i) => { if (i) s += bar(y, .5); y += 11; s += tx(L, y, 9, 400, m[0]) + tx(R, y, 9, 400, m[1] + '%', end); y += 3.7; });
  s += bar(y, 4); y += 13; ['* The % Daily Value (DV) tells you how much a nutrient in', 'a serving of food contributes to a daily diet. 2,000 calories', 'a day is used for general nutrition advice.'].forEach(l => { s += tx(L, y, 7, 400, l); y += 8.4; });
  const H = Math.ceil(y + 1), svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}pt" height="${H}pt" viewBox="0 0 ${W} ${H}" role="img" aria-label="Nutrition Facts label" ${F}><rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="#fff" stroke="#000" stroke-width="1.5"/><g fill="#000">${s}</g></svg>`;
  const est = g('fat') * 9 + g('carb') * 4 + g('pro') * 4, off = est > 40 && Math.abs(est - g('cal')) / est > .2, warn = [];
  if (g('add') > g('sug') + .01) warn.push('Added sugars can’t be higher than total sugars.'); if (g('sug') + g('fib') > g('carb') + .5) warn.push('Sugars and fiber together are more than total carbohydrate.'); if (g('sat') + g('trans') > g('fat') + .5) warn.push('Saturated and trans fat together are more than total fat.'); if (off) warn.push(`Your fat, carbs and protein add up to about ${h.num(est)} calories, not ${h.num(g('cal'))}. Check the lab sheet.`);
  return {
    html: `<div class="card nf"><h2>Your label</h2>${svg}<div class="acts"><button type="button" class="btn" id="svg">Download SVG</button><button type="button" class="btn w" id="png">Download PNG</button></div><p class="verdict ${warn.length ? 'mid' : ''}">${warn.length ? warn.map(h.esc).join(' ') : 'The numbers fit together. Get the values from a lab or a trusted database before you print.'}</p></div>`,
    after(out, h2) {
      out.querySelector('#svg').onclick = () => h2.save('nutrition-facts.svg', svg, 'image/svg+xml');
      out.querySelector('#png').onclick = () => { const im = new Image(), z = 1200 / W; im.onload = () => { const c = document.createElement('canvas'); c.width = 1200; c.height = Math.round(H * z); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); c.toBlob(b => h2.save('nutrition-facts.png', b), 'image/png'); }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); };
    },
  };
}
const num = (id, label, value, help) => ({ id, label, type: 'number', value, min: 0, ...(help ? { help } : {}) });
const inputs = [
  { legend: 'Serving', fields: [
    { id: 'size', label: 'Serving size in household units', help: 'Such as 2/3 cup, 1 bar or 12 crackers', type: 'text', value: '2/3 cup' },
    { ...num('grams', 'Weight or volume of that serving', 55), min: .1 },
    { id: 'gu', label: 'Measured in', type: 'select', value: 'g', options: [['g', 'Grams'], ['mL', 'Milliliters']] },
    num('servings', 'Servings per container', 8), { id: 'about', label: 'Put “About” in front', help: 'Needed when you rounded the count', type: 'check', value: false },
    { id: 'basis', label: 'The values below are', type: 'select', value: 'serving', options: [['serving', 'Per serving'], ['100', 'Per 100 g or 100 mL (lab report)']] },
  ] },
  { legend: 'Main nutrients', fields: [num('cal', 'Calories', 230), num('fat', 'Total fat (g)', 8), num('sat', 'Saturated fat (g)', 1), num('trans', 'Trans fat (g)', 0), num('chol', 'Cholesterol (mg)', 0), num('na', 'Sodium (mg)', 160), num('carb', 'Total carbohydrate (g)', 37), num('fib', 'Dietary fiber (g)', 4), num('sug', 'Total sugars (g)', 12), num('add', 'Added sugars (g)', 10), num('pro', 'Protein (g)', 3)] },
  { legend: 'Vitamins and minerals', fields: [num('vd', 'Vitamin D (mcg)', 2), num('ca', 'Calcium (mg)', 260), num('fe', 'Iron (mg)', 8), num('k', 'Potassium (mg)', 235)] },
];
export default {
  slug: 'nutrition-facts-label-generator', short: 'Nutrition Facts label generator', card: 'Type your values, get an FDA-style label with the rounding and %DV done. SVG and PNG.',
  group: 'law', region: ['us'], currency: 'USD', locale: 'en-US', color: 'lime', copy: false,
  title: 'Nutrition Facts Label Generator (Free SVG and PNG)',
  desc: 'Make an FDA-format Nutrition Facts label for free. It applies the rounding rules and % Daily Values for you, then downloads as print-ready SVG or PNG.',
  h1: ['Nutrition Facts', 'label generator.'],
  intro: 'Paste in your lab values per serving or per 100 g. The label rounds each number the way FDA asks, works out the % Daily Values and downloads as a file your printer can use.',
  style: '#mbar{display:none}.nf svg{width:100%;max-width:330px;height:auto;margin:14px 0 20px}',
  inputs, compute,
  // typing already redraws on "input". Skipping the later "change" keeps buttons in the result clickable on the first press
  mount() { document.getElementById('form').addEventListener('change', e => { if (e.target.matches('input:not([type=checkbox]),textarea')) e.stopPropagation(); }, true); },
  tests: [
    // FDA’s own sample label: every % Daily Value on it
    { in: {}, has: ['>10%<', '>5%<', '>7%<', '>13%<', '>14%<', '>20%<', '>45%<', '>6%<', '8 servings per container', '>230<'] },
    { in: { basis: '100', grams: 30, cal: 500, fat: 15, sat: 1, trans: 0, chol: 10, na: 450, carb: 60, fib: 2, sug: 2, add: 1, pro: 10 }, has: ['>150<', '4.5g', 'Saturated Fat 0g', 'less than 5mg', '135mg', 'less than 1g', '</tspan> 18g'] },
  ],
  learn: `<h2>FDA rounding rules this label follows</h2>
${table('How each value is rounded', ['Nutrient', 'Rule', 'Shows as zero'], [['Calories', 'Nearest 5 up to 50, nearest 10 above', 'Under 5'], ['All fats', 'Nearest 0.5 g under 5 g, nearest 1 g above', 'Under 0.5 g'], ['Cholesterol', 'Nearest 5 mg. From 2 to 5 mg says “less than 5mg”', 'Under 2 mg'], ['Sodium', 'Nearest 5 mg up to 140 mg, nearest 10 mg above', 'Under 5 mg'], ['Carbs, fiber, sugars, protein', 'Nearest 1 g. From 0.5 to 1 g says “less than 1g”', 'Under 0.5 g'], ['Vitamin and mineral %DV', 'Nearest 2% up to 10%, 5% up to 50%, then 10%', 'Under 2%']], false)}
<h2>How the % Daily Value is worked out</h2>
<p>Divide the amount in one serving by the daily value, then round to a whole percent. Take 37 g of carbohydrate. The daily value is 275 g, so 37 ÷ 275 is 13.45%, which prints as 13%. FDA lets you use either the rounded or the unrounded amount. We use the unrounded one because it’s closer to the truth.</p>
<p>The defaults on this page are the numbers from FDA’s own teaching label, so you can hold our result next to theirs.</p>
<h2>How big it has to be on pack</h2>
<p>The file is 3 inches wide, with “Calories” at 20 point and the number at 30. FDA’s minimums on a standard label are 16 and 22 point, and 10 point for the serving lines. Shrinking this label to 96% keeps the serving lines at 10 point. If the pack has 40 square inches or less of label space, a tabular or linear layout may be allowed instead. This tool draws the standard vertical one.</p>`,
  faqs: [
    ['Do I need a lab test?', 'FDA doesn’t tell you where your numbers must come from, but it does hold you to them. Many small brands calculate from a database and test once the recipe settles. Fried, fermented or roasted food is worth testing early because cooking changes it.'],
    ['Is my small business exempt?', 'Possibly. The low-volume exemption covers firms under 100 full-time staff selling fewer than 100,000 units of that product a year, and you file a notice with FDA every year. One nutrition claim on the pack, even “low sodium”, and the exemption is gone.'],
    ['When do I need two columns?', 'When the whole pack holds between 200% and 300% of FDA’s reference amount for that food. A 75 g bag of chips is the classic case. Our serving size calculator checks it for you.'],
    ['Why does potassium show 0%?', 'Under 2% of the daily value, the label can say zero. Potassium has a daily value of 4,700 mg, so anything below 94 mg a serving falls in that group.'],
  ],
  sources: [
    { name: '21 CFR 101.9, nutrition labeling of food (govinfo.gov)', url: 'https://www.govinfo.gov/content/pkg/CFR-2022-title21-vol2/pdf/CFR-2022-title21-vol2-sec101-9.pdf' },
    { name: 'FDA: reference guide to daily values', url: 'https://fda.gov/media/134505/download' },
    { name: 'FDA: Understanding and Using the Nutrition Facts Label (sample label)', url: 'https://www.fda.gov/media/135623/download' },
    { name: 'FDA: small business nutrition labeling exemption', url: 'https://www.fda.gov/food/labeling-nutrition-guidance-documents-regulatory-information/small-business-nutrition-labeling-exemption' },
  ], checked: DAY,
  disclaimer: 'You’re responsible for the lab values and for a compliance check before you print. This tool formats numbers. It doesn’t approve labels, and it doesn’t cover supplements, infant food or meat and poultry under USDA.',
  related: ['fda-serving-size-calculator', 'us-food-label-checklist', 'barcode-generator', 'dieline-generator'],
  cta: ['The label is done. Now the other five sides', 'We design the whole pack around the panel, so the legal text fits and the front still sells.'],
};
