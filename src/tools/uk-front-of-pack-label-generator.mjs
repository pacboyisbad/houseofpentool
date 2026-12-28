import { UK, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  const dr = v.type === 'drink', p = v.portion, k = p / 100, u = dr ? 'ml' : 'g';
  // green up to, amber up to (per 100), red above per portion
  const T = dr ? { fat: [1.5, 8.75, 10.5], sat: [.75, 2.5, 3], sug: [2.5, 11.25, 13.5], salt: [.3, .75, .9] } : { fat: [3, 17.5, 21], sat: [1.5, 5, 6], sug: [5, 22.5, 27], salt: [.3, 1.5, 1.8] };
  const RI = { fat: 70, sat: 20, sug: 90, salt: 6 }, big = p > (dr ? 150 : 100), E = 1e-9;
  const col = n => { const x = v[n], t = T[n]; return big && x * k > t[2] + E ? 'red' : x > t[1] + E ? 'red' : x > t[0] + E ? 'amber' : 'green'; };
  const amt = (n, x) => n === 'salt' ? (x >= 1 ? h.num(x, 1) : h.num(x, 2)) : x >= 10 ? h.num(x) : (n !== 'sat' && x < .5 && x > 0) ? '<0.5' : h.num(x, 1);
  const N = [['fat', 'Fat'], ['sat', 'Saturates'], ['sug', 'Sugars'], ['salt', 'Salt']].map(([id, name]) => ({ id, name, a: amt(id, v[id] * k), ri: Math.round(v[id] * k / RI[id] * 100), c: col(id), by: big && v[id] * k > T[id][2] + E && v[id] <= T[id][1] + E }));
  const H = { green: '#97d700', amber: '#f1b434', red: '#ef3340' }, W = { green: 'LOW', amber: 'MED', red: 'HIGH' }, kj = v.kj * k, kc = v.kcal * k, e = h.esc, F = 'font-family="Helvetica Neue,Helvetica,Arial,sans-serif"';
  const cell = (i, name, l1, l2, ri, fill, word) => { const x = 6 + i * 98, c = x + 46; return `<g><rect x="${x}" y="34" width="92" height="126" rx="40" fill="${fill}" stroke="#111" stroke-width="2"/><text x="${c}" y="62" font-size="14" font-weight="700">${name}</text><text x="${c}" y="${l2 ? 83 : 92}" font-size="${l2 ? 16 : 21}" font-weight="800">${l1}</text>${l2 ? `<text x="${c}" y="101" font-size="16" font-weight="800">${l2}</text>` : ''}${word ? `<text x="${c}" y="110" font-size="11" font-weight="800">${word}</text>` : ''}<rect x="${x + 1}" y="118" width="90" height="1.5" fill="#111"/><text x="${c}" y="140" font-size="17" font-weight="800">${ri}%</text></g>`; };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 494 208" width="494" height="208" role="img" aria-label="Front of pack nutrition label" ${F}><rect width="494" height="208" fill="#fff"/><g fill="#111" text-anchor="middle"><text x="247" y="22" font-size="15" font-weight="700">Each ${e(v.name)} (${h.num(p, 1)}${u}) contains</text>${cell(0, 'Energy', h.num(kj) + 'kJ', h.num(kc) + 'kcal', Math.round(v.kj * k / 8400 * 100), '#fff', '')}${N.map((n, i) => cell(i + 1, n.name, n.a + 'g', '', n.ri, H[n.c], v.words ? W[n.c] : '')).join('')}<text x="247" y="180" font-size="13">of an adult’s reference intake</text><text x="247" y="199" font-size="13">Typical values per 100${u}: Energy ${h.num(v.kj)}kJ/${h.num(v.kcal)}kcal</text></g></svg>`;
  const reds = N.filter(n => n.c === 'red'), by = N.filter(n => n.by), warn = v.sat > v.fat ? 'Saturates can’t be higher than fat.' : Math.abs(v.kcal * 4.184 - v.kj) > Math.max(12, v.kj * .05) ? 'Your kJ and kcal don’t match. 1 kcal is about 4.184 kJ.' : '';
  return {
    html: `<div class="card fp"><h2>Your label</h2>${svg}<div class="acts"><button type="button" class="btn" id="svg">Download SVG</button><button type="button" class="btn w" id="png">Download PNG</button></div><p class="verdict ${warn || by.length ? 'mid' : reds.length ? 'bad' : ''}">${warn || (by.length ? `${by.map(n => n.name).join(' and ')} turned red because of your portion size. Per 100${u} it would be amber or green.` : reds.length ? `Red for ${reds.map(n => n.name.toLowerCase()).join(' and ')}.` : 'No reds on this label.')}</p></div><div class="card"><h2>Colour and share of daily intake</h2><table class="rows"><tbody>${N.map(n => `<tr><td>${n.name}, ${n.a}g a portion</td><td>${n.c[0].toUpperCase() + n.c.slice(1)}, ${n.ri}%</td></tr>`).join('')}</tbody></table></div>`,
    after(out, h2) {
      out.querySelector('#svg').onclick = () => h2.save('front-of-pack-label.svg', svg, 'image/svg+xml');
      out.querySelector('#png').onclick = () => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = 1976; c.height = 832; c.getContext('2d').drawImage(im, 0, 0, 1976, 832); c.toBlob(b => h2.save('front-of-pack-label.png', b), 'image/png'); }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); };
    },
  };
}
const n = (id, label, value) => ({ id, label, type: 'number', value, min: 0 });
const inputs = [
  { legend: 'Your product', fields: [
    { id: 'type', label: 'Type', type: 'select', value: 'food', options: [['food', 'Food'], ['drink', 'Drink']] },
    { id: 'name', label: 'What one portion is called', help: 'Such as pack, bar or 1/2 pot', type: 'text', value: 'pack' },
    { id: 'portion', label: 'Portion size (g or ml)', type: 'number', value: 400, min: 1 },
    { id: 'words', label: 'Print Low, Med or High as well', help: 'Helps shoppers who can’t tell the colours apart', type: 'check', value: true },
  ] },
  { legend: 'Values per 100 g or 100 ml', fields: [n('kj', 'Energy (kJ)', 353), n('kcal', 'Energy (kcal)', 84), n('fat', 'Fat (g)', 2.2), n('sat', 'Saturates (g)', .4), n('sug', 'Sugars (g)', 1.5), n('salt', 'Salt (g)', .35)] },
];
export default {
  slug: 'uk-front-of-pack-label-generator', short: 'UK traffic light label maker', card: 'Make the red, amber and green front-of-pack label from your nutrition table. SVG and PNG.',
  group: 'law', region: ['uk'], currency: 'GBP', locale: 'en-GB', color: 'lime', copy: false,
  title: 'UK Traffic Light Label Generator (Front of Pack)',
  desc: 'Make a UK front-of-pack traffic light label for free. Works out the red, amber and green colours, portion values and %RI, then downloads as SVG or PNG.',
  h1: ['UK traffic light', 'label generator.'],
  intro: 'Copy the per 100 g numbers from your back-of-pack table. You’ll get the front-of-pack label with the right colours, rounded amounts and reference intakes.',
  style: '#mbar{display:none}.fp svg{width:100%;height:auto;margin:14px 0 20px}',
  inputs, compute,
  // typing already redraws on "input". Skipping the later "change" keeps buttons in the result clickable on the first press
  mount() { document.getElementById('form').addEventListener('change', e => { if (e.target.matches('input:not([type=checkbox]),textarea')) e.stopPropagation(); }, true); },
  tests: [
    // Official worked example A: 400 g ready meal. Green, green, green, amber
    { in: {}, has: ['Fat, 8.8g a portion</td><td>Green, 13%', 'Saturates, 1.6g a portion</td><td>Green, 8%', 'Sugars, 6g a portion</td><td>Green, 7%', 'Salt, 1.4g a portion</td><td>Amber, 23%', '336kcal'] },
    // Official worked example B: 200 ml smoothie. Sugars red
    { in: { type: 'drink', portion: 200, kj: 260, kcal: 62, fat: .2, sat: .1, sug: 12, salt: 0 }, has: ['Sugars, 24g a portion</td><td>Red, 27%', 'Fat, <0.5g a portion</td><td>Green'] },
    { in: { portion: 250, fat: 10, kj: 700, kcal: 167 }, has: ['turned red because of your portion size'] }, // 25 g > 21 g, but 10 g/100 g is amber
  ],
  learn: `<h2>The colour cut-offs</h2>
${table('Food, per 100 g', ['Nutrient', 'Green up to', 'Amber up to', 'Red above', 'Red above, per portion*'], [['Fat', '3 g', '17.5 g', '17.5 g', '21 g'], ['Saturates', '1.5 g', '5 g', '5 g', '6 g'], ['Sugars', '5 g', '22.5 g', '22.5 g', '27 g'], ['Salt', '0.3 g', '1.5 g', '1.5 g', '1.8 g']])}
${table('Drinks, per 100 ml', ['Nutrient', 'Green up to', 'Amber up to', 'Red above', 'Red above, per portion*'], [['Fat', '1.5 g', '8.75 g', '8.75 g', '10.5 g'], ['Saturates', '0.75 g', '2.5 g', '2.5 g', '3 g'], ['Sugars', '2.5 g', '11.25 g', '11.25 g', '13.5 g'], ['Salt', '0.3 g', '0.75 g', '0.75 g', '0.9 g']])}
<p>*The portion test only applies to food portions over 100 g and drink portions over 150 ml. It’s there so a big serving can’t hide behind a modest per 100 g number.</p>
<h2>A worked example</h2>
<p>A 400 g ready meal has 0.35 g of salt per 100 g. That’s just over 0.3 g, so salt is amber. The whole meal holds 1.4 g, under the 1.8 g portion limit, so it stays amber. As a share of the 6 g adult reference intake it’s 23%.</p>
<h2>Designing with it</h2>
<p>Energy never gets a colour. The energy per 100 g has to be there in both kJ and kcal. It goes on the side shoppers see first, with an x-height of at least 1.2 mm. For print, the guidance targets PMS 375 green, PMS 143 amber and Red 032, and it asks you to avoid pastels. So don’t tint the colours to match your brand.</p>`,
  faqs: [
    ['Is a traffic light label compulsory in the UK?', 'No, it’s voluntary for most food. Big supermarkets usually ask for it on their own label products. If you do use one, follow the government format, because a made-up version can mislead people.'],
    ['Can I show only calories on the front?', 'Yes. The guidance allows energy alone, or energy with fat, saturates, sugars and salt. You can’t pick only the ones that look good.'],
    ['Can I choose a small portion to avoid red?', 'It wouldn’t help much. The per 100 g test applies whatever portion you print, and a portion nobody would recognise invites complaints.'],
    ['Does red mean the product counts as HFSS?', 'They’re different tests. HFSS uses a points score that gives credit for protein, fibre and fruit. A product can have a red light and still pass. Check yours with our HFSS calculator.'],
  ],
  sources: [{ name: 'UK Government: guide to creating a front of pack nutrition label (PDF)', url: 'https://assets.publishing.service.gov.uk/media/5a80cd03ed915d74e33fc7c5/FoP_Nutrition_labelling_UK_guidance.pdf' }, { name: 'GOV.UK: nutrition labelling', url: 'https://www.gov.uk/government/publications/nutrition-labelling/nutrition-labelling' }], checked: DAY,
  disclaimer: 'You’re responsible for the nutrition values and for a compliance check before printing. The layout is ours and follows the content the guidance asks for. It isn’t an official template.',
  related: ['uk-hfss-calculator', 'nutri-score-calculator', 'eu-food-label-checklist', 'dieline-generator'],
  cta: ['Traffic lights and a good-looking front', 'We design fronts where the label has its own place, so it doesn’t get dropped on top at the end.'],
};
