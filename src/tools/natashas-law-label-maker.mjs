import { DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  const K = { 'Gluten': 'wheat|rye|barley|oats?|spelt|kamut|khorasan|semolina|durum|couscous|bulgur|malt', 'Crustaceans': 'prawns?|shrimps?|crabs?|lobsters?|crayfish|langoustines?|scampi', 'Eggs': 'eggs?|albumen|mayonnaise|meringue', 'Fish': 'fish|anchov(?:y|ies)|cod|salmon|tuna|haddock|mackerel|sardines?|trout|sea bass', 'Peanuts': 'peanuts?|groundnuts?', 'Soya': 'soya|soy|soybeans?|soyabeans?|tofu|edamame|miso|tempeh', 'Milk': 'milk|butter|cream|cheese|yoghurt|yogurt|whey|casein(?:ate)?|lactose|ghee|cheddar|mozzarella|parmesan|feta|paneer|mascarpone|buttermilk', 'Nuts': 'almonds?|hazelnuts?|walnuts?|cashews?|pecans?|brazil nuts?|pistachios?|macadamias?|marzipan|praline', 'Celery': 'celery|celeriac', 'Mustard': 'mustard', 'Sesame': 'sesame|tahini', 'Sulphites': 'sulphites?|sulfites?|sulphur dioxide|e22[0-8]|metabisulphite', 'Lupin': 'lupin', 'Molluscs': 'mussels?|oysters?|squid|calamari|scallops?|clams?|octopus|whelks?|snails?' };
  const FREE = /\b(?:peanut butter|cocoa butter|shea butter|almond milk|oat milk|soya milk|soy milk|coconut milk|coconut cream|cashew milk|cream of tartar|butter ?beans?|butternut|buckwheat|coconut yoghurt)\b/gi;
  const extra = v.extra.split(',').map(x => x.trim()).filter(Boolean), rx = s => new RegExp('\\b(?:' + s + ')\\b', 'gi'), found = [], hits = [];
  // words that look like milk or wheat but aren’t: hide them from those two groups only
  const text = v.ing.replace(/\s+/g, ' ').trim(), safe = text.replace(FREE, m => m.replace(/butter(?=\b| ?bean)|milk|cream|wheat|yoghurt/gi, w => '~'.repeat(w.length)));
  Object.entries(K).forEach(([n, s]) => { const src = n === 'Milk' || n === 'Gluten' ? safe : text; let m, r = rx(s); while (m = r.exec(src)) { hits.push([m.index, m.index + m[0].length]); if (!found.includes(n)) found.push(n); } });
  extra.forEach(x => { let m, r = new RegExp(x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'); while (m = r.exec(text)) hits.push([m.index, m.index + m[0].length]); });
  const on = i => hits.some(a => i >= a[0] && i < a[1]), e = h.esc;
  // wrap text for the label, 1 unit = 0.1 mm
  const W = +v.size.split('x')[0] * 10, pad = 25, fs = v.fs / 2.8346 * 10, big = Math.min(46, W / 14), F = 'font-family="Helvetica Neue,Helvetica,Arial,sans-serif"', cw = (c, b) => (/[ilj.,;:'’|()\[\]]/.test(c) ? .29 : /[mwMW%]/.test(c) ? .86 : /[A-Z]/.test(c) ? .69 : c === ' ' ? .28 : .555) * fs * (b ? 1.08 : 1);
  const src = 'Ingredients: ' + text, off = 13, fmt = i => i >= off && on(i - off), words = []; let i = 0; src.split(' ').forEach(w => { words.push([i, w]); i += w.length + 1; });
  const lines = []; let L = [], x = 0; words.forEach(([s, w]) => { const ww = [...w].reduce((a, c, k) => a + cw(v.caps && fmt(s + k) ? c.toUpperCase() : c, fmt(s + k)), 0); if (x + ww > W - pad * 2 && L.length) { lines.push(L); L = []; x = 0; } L.push([s, w]); x += ww + .28 * fs; }); if (L.length) lines.push(L);
  let y = pad + big, svg = `<text x="${pad}" y="${y.toFixed(1)}" font-size="${big.toFixed(1)}" font-weight="800">${e(v.name)}</text>`; y += fs * 1.6;
  lines.forEach(ln => { let out = '', cur = null; ln.forEach(([s, w], k) => { [...(k ? ' ' + w : w)].forEach((c, q) => { const p = s + q - (k ? 1 : 0), b = fmt(p) || p < off - 1, t = b ? 'b' : 'n'; if (t !== cur) { if (cur) out += '</tspan>'; out += `<tspan font-weight="${b ? 800 : 400}">`; cur = t; } out += e(v.caps && fmt(p) ? c.toUpperCase() : c); }); }); svg += `<text x="${pad}" y="${y.toFixed(1)}" font-size="${fs.toFixed(1)}" xml:space="preserve">${out}</tspan></text>`; y += fs * 1.22; });
  const foot = [v.may && 'May also contain: ' + v.may, [v.date && 'Use by ' + v.date.split('-').reverse().join('/'), v.biz].filter(Boolean).join('  |  ')].filter(Boolean); if (foot.length) y += fs * .3; foot.forEach(t => { svg += `<text x="${pad}" y="${y.toFixed(1)}" font-size="${fs.toFixed(1)}">${e(t)}</text>`; y += fs * 1.25; });
  const H = +v.size.split('x')[1] * 10, need = y - fs * .8 + pad, over = need > H, out = `<svg xmlns="http://www.w3.org/2000/svg" width="${W / 10}mm" height="${(over ? Math.ceil(need) : H) / 10}mm" viewBox="0 0 ${W} ${over ? Math.ceil(need) : H}" role="img" aria-label="Food label" ${F}><rect x="1" y="1" width="${W - 2}" height="${(over ? Math.ceil(need) : H) - 2}" fill="#fff" stroke="#000" stroke-width="2"/><g fill="#000">${svg}</g></svg>`, xh = v.fs * .352778 * .52;
  return {
    html: `<div class="card nl"><h2>Your label</h2>${out}<div class="acts"><button type="button" class="btn" id="svg">Download SVG</button><button type="button" class="btn w" id="print">Print it</button></div><p class="verdict ${over || xh < 1.2 ? 'bad' : found.length ? '' : 'mid'}">${over ? `The text doesn’t fit ${v.size.replace('x', ' × ')} mm. Pick a bigger label.` : xh < 1.2 ? 'That type is too small. Use 6.6 pt or more so the small letters reach 1.2 mm.' : found.length ? `Marked: ${found.join(', ')}. Read the list yourself too, because a word matcher can miss things.` : 'No allergens spotted. Check every ingredient’s own label before you rely on that.'}</p></div>`,
    after(o, h2) {
      o.querySelector('#svg').onclick = () => h2.save('ppds-label.svg', out, 'image/svg+xml');
      o.querySelector('#print').onclick = () => { const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'; document.body.appendChild(f); f.contentDocument.write(`<style>@page{margin:8mm}body{margin:0}</style>${out}`); f.contentDocument.close(); f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 60000); };
    },
  };
}
export default {
  slug: 'natashas-law-label-maker', short: 'Natasha’s Law label maker', card: 'Paste your ingredients, get a PPDS label with the 14 allergens picked out. Print or download.',
  group: 'law', region: ['uk'], currency: 'GBP', locale: 'en-GB', color: 'rose', copy: false,
  title: 'Natasha’s Law Label Maker: Free PPDS Labels',
  desc: 'Paste your ingredients and get a Natasha’s Law label with allergens in bold. Made for cafés, bakeries and delis packing food on site. Print or save as SVG.',
  h1: ['Natasha’s Law', 'label maker.'],
  intro: 'For sandwiches, salads and cakes you pack on site before anyone orders them. Paste the full ingredient list and the 14 allergens are picked out for you.',
  style: '#mbar{display:none}.nl svg{width:100%;max-width:460px;height:auto;margin:14px 0 20px}',
  inputs: [
    { legend: 'The food', fields: [
      { id: 'name', label: 'Name of the food', type: 'text', value: 'Egg mayonnaise sandwich' },
      { id: 'ing', label: 'Full ingredient list', help: 'Heaviest first. Put what’s inside each bought-in item in brackets', type: 'textarea', full: true, value: 'Malted brown bread (wheat flour, water, malted barley, yeast, salt, soya flour), egg (35%), mayonnaise (rapeseed oil, water, pasteurised egg yolk, spirit vinegar, salt, mustard), butter (milk), cress, black pepper' },
      { id: 'extra', label: 'Other words to pick out', help: 'Separate with commas', type: 'text', value: '' },
      { id: 'caps', label: 'Use capitals as well as bold', type: 'check', value: true },
    ] },
    { legend: 'The label', fields: [
      { id: 'size', label: 'Label size', type: 'select', value: '100x60', options: [['70x50', '70 × 50 mm'], ['100x60', '100 × 60 mm'], ['100x75', '100 × 75 mm'], ['105x148', 'A6, 105 × 148 mm']] },
      { id: 'fs', label: 'Type size (pt)', help: '6.6 pt is the least for a Helvetica-style font', type: 'number', value: 8, min: 4, max: 16, step: .5 },
      { id: 'may', label: 'May also contain (optional)', help: 'Only for a real cross-contact risk', type: 'text', value: '' },
      { id: 'date', label: 'Use by (optional)', type: 'date', value: '' }, { id: 'biz', label: 'Your business name (optional)', type: 'text', value: '' },
    ] },
  ],
  compute,
  // typing already redraws on "input". Skipping the later "change" keeps buttons in the result clickable on the first press
  mount() { document.getElementById('form').addEventListener('change', e => { if (e.target.matches('input:not([type=checkbox]),textarea')) e.stopPropagation(); }, true); },
  tests: [
    { in: {}, has: ['Marked: Gluten, Eggs, Soya, Milk, Mustard', 'WHEAT', 'Egg mayonnaise sandwich'] },
    { in: { ing: 'Coconut milk, butternut squash, buckwheat, peanut butter, prawns' }, has: ['Marked: Crustaceans, Peanuts'] }, // no milk, no gluten
    { in: { fs: 5 }, has: ['too small'] },
    { in: { ing: '' }, has: ['No allergens spotted'] },
  ],
  learn: `<h2>What the label has to say</h2>
<p>Three things: the name of the food, a full ingredient list, and any of the 14 allergens picked out within that list. Bold, capitals, underlining or a contrasting colour all count. That’s it. Price, business name and use-by date can go on too, but Natasha’s Law isn’t what asks for them.</p>
<h2>Is your food “prepacked for direct sale”?</h2>
<ul><li><b>Yes:</b> a sandwich you wrap in the morning and put in the chiller, a boxed salad on a shelf, cookies bagged before the customer picks them.</li><li><b>No:</b> a sandwich made and wrapped after someone orders it. You still have to give allergen information, but not on a full label.</li><li><b>Different rules:</b> food packed by another business, or packed by you and sold through someone else’s shop. That needs full prepacked labelling.</li></ul>
<h2>Get the ingredients inside the ingredients</h2>
<p>Most mistakes happen here. “Bread” isn’t enough. You need what’s in the bread, straight after the word, in brackets. Take it from your supplier’s label or spec sheet each time they change the recipe. In the example above, the mustard is hiding inside the mayonnaise and the soya inside the bread. Neither would show up if you only wrote “egg mayo sandwich”.</p>`,
  faqs: [
    ['Can I just write “contains milk, wheat, egg”?', 'No. For this kind of food you need the whole ingredient list with the allergens picked out inside it. A separate summary on its own isn’t enough.'],
    ['Should I add “may contain nuts” to be safe?', 'Only after a proper risk check shows cross-contact you can’t remove by cleaning or keeping things apart. A blanket warning on every label can mislead people, and the guidance advises against it.'],
    ['Will this catch every allergen?', 'It matches common words, so treat it as a second pair of eyes. It won’t know that a spice mix has celery in it unless you type celery. Add any word it missed in the extra box.'],
    ['Does coconut count as a nut?', 'It isn’t in the list of 14, so we don’t mark it. Some people are allergic to it, and it will still be there in your ingredient list.'],
  ],
  sources: [
    { name: 'GOV.UK: labelling guidance for prepacked for direct sale food', url: 'https://www.gov.uk/government/publications/labelling-guidance-for-prepacked-for-direct-sale-ppds-food-products/labelling-guidance-for-prepacked-for-direct-sale-ppds-food-products' },
    { name: 'GOV.UK: PPDS rules for restaurants, cafés and pubs, with examples', url: 'https://www.gov.uk/government/publications/prepacked-for-direct-sale-ppds-allergen-labelling-changes-for-restaurants-cafes-and-pubs/prepacked-for-direct-sale-ppds-allergen-labelling-changes-for-restaurants-cafes-and-pubs' },
  ], checked: DAY,
  disclaimer: 'You’re responsible for what’s on the label. Check it against your suppliers’ ingredient lists every time, because a missed allergen can kill someone.',
  related: ['uk-front-of-pack-label-generator', 'eu-food-label-checklist', 'barcode-generator', 'uk-packaging-epr-calculator'],
  cta: ['From café fridge to supermarket shelf', 'If your sandwiches or sauces are outgrowing the counter, we’ll design the pack that gets them stocked.'],
};
