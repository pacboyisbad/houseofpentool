import { r2, inject } from './_print-helpers.mjs';

function compute(v, h) {
  const K = 25.4 / 72, [xr, cr] = { sans: [0.52, 0.69], serif: [0.45, 0.65], own: [v.xr, Math.max(v.xr, 0.69)] }[v.font];
  const wrap = v.shape === 'round' ? Math.PI * v.d * v.ht / 100 : v.w * v.ht / 100, pdp = v.shape === 'round' ? wrap * 0.4 : wrap, inch = pdp / 6.4516;
  const pick = (a, t) => t.find(r => a <= r[0])[1], xmm = v.pt * K * xr, cmm = v.pt * K * cr;
  const up = (mm, ratio) => Math.ceil(mm / (K * ratio) * 10 - 1e-9) / 10, F = (n, d) => ({ 1: '1/16', 2: '1/8', 3: '3/16', 4: '1/4', 8: '1/2' })[n];
  const rules = []; // [name, mm, 'x' or 'cap', note]
  if (v.market === 'eu') {
    rules.push(['Ingredients, allergens, dates and other required text', wrap < 80 ? 0.9 : 1.2, 'x']);
    rules.push([`Net quantity figures (${h.num(v.net)} g or ml)`, v.net > 1000 ? 6 : v.net > 200 ? 4 : v.net > 50 ? 3 : 2, 'cap']);
  } else if (v.market === 'in') {
    rules.push(['Ingredients and general label text (FSSAI)', pick(pdp, [[200, 1], [500, 2], [2500, 3], [Infinity, 6]]), 'x']);
    rules.push(['MRP, net quantity, dates, consumer care (Legal Metrology)', pick(pdp, [[50, 1], [100, 1.5], [500, 2.5], [2500, 4], [Infinity, 6]]), 'cap']);
    rules.push(['Special warnings and declarations in Schedule II (FSSAI)', 3, 'cap']);
  } else {
    rules.push(['Ingredients and information panel text', 25.4 / 16, 'x']);
    const n = pick(inch, [[5, 1], [25, 2], [100, 3], [400, 4], [Infinity, 8]]); rules.push([`Net quantity statement (${F(n)} inch)`, n * 25.4 / 16, 'cap']);
  }
  const main = rules[0], need = up(main[1], xr), ok = xmm + 1e-9 >= main[1];
  const veg = v.market === 'in' ? pick(pdp, [[100, 6], [500, 8], [2500, 12], [Infinity, 16]]) : 0;
  return {
    headline: [{ label: `Smallest size for required text`, value: `${need} pt` }, { label: `Your ${v.pt} pt text`, value: ok ? 'Allowed' : 'Too small', bad: !ok }],
    stats: [{ label: `Height of “x” at ${v.pt} pt`, value: `${r2(xmm)} mm` }, { label: 'Height of capitals and digits', value: `${r2(cmm)} mm` }, { label: v.shape === 'round' ? 'Front area (40% of the wrap)' : 'Front area', value: v.market === 'us' ? `${r2(inch)} sq in` : `${h.num(pdp, 1)} cm²` }],
    verdict: ok ? { text: `Your text clears the ${r2(main[1])} mm rule${xmm < main[1] * 1.08 ? ', but only just. Printing can eat the difference, so go up half a point' : ''}.` } : { tone: 'bad', text: `The law asks for letters ${r2(main[1])} mm tall and yours are ${r2(xmm)} mm. Go to ${need} pt or pick a font with taller small letters.` },
    html: `<div class="card"><h2>What each part of the label needs</h2><div class="scroll"><table class="lt" style="margin-bottom:0"><thead><tr><th>Text</th><th>Minimum height</th><th>In your font</th></tr></thead><tbody>${rules.map(r => `<tr><th>${r[0]}</th><td>${r2(r[1])} mm</td><td>${up(r[1], r[2] === 'x' ? xr : cr)} pt</td></tr>`).join('')}${veg ? `<tr><th>Veg or non-veg symbol, outer square</th><td>${veg} mm a side</td><td>Drawn</td></tr>` : ''}</tbody></table></div><p class="note" style="margin-top:12px">General text is measured on the small letter “x”, the strictest reading. Numbers and capital-only lines are measured on their full height.</p></div>`,
  };
}

export default {
  slug: 'packaging-type-size-calculator', short: 'Label font size calculator', card: 'Points to millimetres, plus the smallest legal text size for your pack in India, the EU, UK and US.',
  group: 'law', region: ['any', 'in', 'us', 'uk', 'eu'], color: 'sun', currency: 'USD', locale: 'en-GB',
  title: 'Minimum Font Size on Food Labels: pt to mm Calculator',
  desc: 'Convert points to x-height in mm and see the minimum legal font size for your food label by pack size, under FSSAI, Legal Metrology, EU, UK and US FDA rules.',
  h1: ['Label font size', 'calculator.'],
  intro: 'Label laws talk in millimetres. Design software talks in points. This turns one into the other and tells you the smallest size you’re allowed on your pack.',
  style: `@media(min-width:900px){.tool .out{position:static}.tool>div{position:sticky;top:104px}}.lt{font-size:15px}`,
  inputs: [
    { legend: 'Where it’s sold', fields: [
      { id: 'market', label: 'Market', type: 'select', value: 'eu', options: [['eu', 'European Union and UK'], ['in', 'India'], ['us', 'United States']] },
    ] },
    { legend: 'Your pack', fields: [
      { id: 'shape', label: 'Shape', type: 'select', value: 'flat', options: [['flat', 'Flat front (box, pouch, sachet)'], ['round', 'Round (jar, can, bottle)']] },
      { id: 'w', label: 'Front width (mm)', type: 'number', value: 90, min: 5, max: 2000, show: v => v.shape === 'flat' },
      { id: 'd', label: 'Diameter (mm)', type: 'number', value: 75, min: 5, max: 1000, show: v => v.shape === 'round' },
      { id: 'ht', label: 'Height (mm)', help: 'Leave out lids, shoulders and necks', type: 'number', value: 140, min: 5, max: 2000 },
      { id: 'net', label: 'Net weight or volume (g or ml)', type: 'number', value: 250, min: 1, max: 100000, show: v => v.market === 'eu' },
    ] },
    { legend: 'Your text', fields: [
      { id: 'pt', label: 'Font size you want to use (pt)', type: 'number', value: 6, min: 2, max: 100 },
      { id: 'font', label: 'Font', type: 'select', value: 'sans', options: [['sans', 'Like Arial or Helvetica'], ['serif', 'Like Times (small letters are shorter)'], ['own', 'I know its x-height']] },
      { id: 'xr', label: 'x-height as a share of the size', help: 'Set an “x” at 100 pt, outline it, divide its height in points by 100', type: 'number', value: 0.5, min: 0.3, max: 0.8, step: 0.01, show: v => v.font === 'own' },
    ] },
  ],
  compute: inject(compute, r2),
  tests: [
    { in: {}, has: ['6.6 pt', 'Too small', '1.1 mm'] }, // 126 cm² → 1.2 mm; 1.2 / (0.35278×0.52) = 6.54; 6 pt gives 1.10
    { in: { w: 60, ht: 100, pt: 5 }, has: ['5 pt', 'Allowed', '0.92 mm'] }, // 60 cm² → 0.9 mm; 4.91 pt
    { in: { market: 'in' }, has: ['1 mm', '2.5 mm', '8 mm a side'] }, // 126 cm²
    { in: { market: 'us' }, has: ['19.53 sq in', '3.18 mm', '8.7 pt'] }, // 1/16 in = 1.5875 mm; /0.18344 = 8.65
    { in: { market: 'in', shape: 'round', d: 75, ht: 60 }, has: ['56.5 cm²', '1.5 mm'] }, // π×7.5×6×0.4 = 56.55
  ],
  learn: `<h2>Minimum font sizes at a glance</h2>
<div class="scroll"><table class="lt"><thead><tr><th>Market</th><th>General required text</th><th>Net quantity</th></tr></thead><tbody>
<tr><th>EU and UK</th><td>1.2 mm x-height, or 0.9 mm if the largest side is under 80 cm²</td><td>2, 3, 4 or 6 mm by weight or volume</td></tr>
<tr><th>India</th><td>1 mm up to 200 cm² of front, then 2, 3 and 6 mm</td><td>1, 1.5, 2.5, 4 or 6 mm by front area</td></tr>
<tr><th>United States</th><td>1/16 inch (1.59 mm)</td><td>1/16 to 1/2 inch by front area</td></tr></tbody></table></div>
<h2>Why 6 pt can fail on one pack and pass on another</h2>
<p>A font’s point size measures the box around the letters, not the letters. In an Arial-style font the small “x” is about 52% of the point size. In a Times-style font it’s nearer 45%. So 6 pt Arial gives an x-height of 1.1 mm and 6 pt Times gives 0.95 mm.</p>
<p>Now take a 90 × 140 mm pouch sold in Germany. The front is 126 cm², so the 1.2 mm rule applies and you need 6.6 pt in Arial. Shrink the pack to 60 × 100 mm and the area is 60 cm². The rule relaxes to 0.9 mm, and 5 pt is enough.</p>
<h2>The formula</h2>
<p>x-height in mm = point size × 0.3528 × the font’s x-height ratio. To go the other way, divide the millimetres you need by 0.3528 and then by the ratio. For 1.2 mm in Arial that’s 1.2 ÷ 0.3528 ÷ 0.52 = 6.54, which we round up to 6.6 pt.</p>
<h2>India has two rulebooks on one label</h2>
<p>FSSAI sets the size of general text. The Legal Metrology rules set the size of the price, net quantity, dates and consumer care details, and those come out bigger. On that same 126 cm² front, ingredients can be 1 mm tall but the MRP has to be 2.5 mm, about 10.3 pt in Arial. Plenty of packs get the first right and the second wrong.</p>`,
  faqs: [
    ['What is x-height?', 'The height of a small “x”, without the parts that stick up or hang down on letters like “h” and “p”. EU law measures it because it’s what makes text feel big or small.'],
    ['Which area counts for the 80 cm² rule in the EU?', 'The largest single surface of the pack. The law doesn’t spell out how to treat a round jar, so we use the whole wrap, which is the strict reading. If you’re right on the line, use the bigger text.'],
    ['Do condensed fonts pass?', 'On height, often yes. India also says a letter must be at least a third as wide as it’s tall, and the US caps height at three times the width. Normal condensed fonts are fine, but squeezing a font to 50% by hand is asking for trouble.'],
    ['Does the UAE or Saudi Arabia set a minimum font size?', 'The Gulf labelling standard we checked, GSO 9:2013, asks for clear and easily readable text but gives no number. Arabic is required, and it needs more size than Latin text to read well, so allow for that in the layout.'],
    ['Should I design at the legal minimum?', 'Only as a last resort. The limit is on the printed letter, and flexo plates or rough board can cost you a tenth of a millimetre. Go half a point higher and your approval gets easier too.'],
  ],
  sources: [
    { name: 'EU and UK: Regulation 1169/2011, Article 13', url: 'https://www.legislation.gov.uk/eur/2011/1169/article/13/data.html' },
    { name: 'European Commission: language and presentation of food information', url: 'https://food.ec.europa.eu/food-safety/labelling-and-nutrition/food-information-consumers-legislation/language-and-presentation-food-information_en' },
    { name: 'Directive 76/211/EEC annexes: height of quantity figures', url: 'https://legislation.gov.uk/eudr/1976/211/annexes/data.htm' },
    { name: 'FSSAI: Labelling and Display Regulations, version IX (December 2026)', url: 'https://www.fssai.gov.in/docs/food-law/regulations/Comp_Labelling_Display_Version_IX_04_12_2026.pdf' },
    { name: 'India: Legal Metrology (Packaged Commodities) Rules 2011, Rule 7', url: 'https://www.khaitanco.com/sites/default/files/2026-03/Legal%20Metrology%20%28Packaged%20Commodities%29%20Rules%202011.pdf' },
    { name: 'GSO 9:2013, Gulf labelling standard', url: 'https://servicio.mapama.gob.es/cexgan/DocumentacionPublica/GSO-9-2013-E.pdf' },
    { name: 'US: 21 CFR 101.2, information panel', url: 'https://www.law.cornell.edu/cfr/text/21/101.2' },
    { name: 'US: 21 CFR 101.7, net quantity', url: 'https://www.law.cornell.edu/cfr/text/21/101.7' },
    { name: 'US: 21 CFR 101.1, front panel area', url: 'https://www.law.cornell.edu/cfr/text/21/101.1' },
  ],
  checked: '29 December 2026',
  disclaimer: 'This covers food label text sizes, not every rule. Text blown or moulded into the container needs bigger letters, nutrition tables have their own layout rules, and some products have extra ones. Get your final label checked by someone qualified in that market.',
  related: ['label-requirement-checker', 'pack-colour-contrast-checker', 'best-before-date-calculator', 'label-size-calculator'],
  cta: ['Legal text that doesn’t wreck the design', 'We plan the back panel first, so the small print fits, passes and still leaves room for your story.'],
};
