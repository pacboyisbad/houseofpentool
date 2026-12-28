import { US, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  const area = v.shape === 'round' ? .4 * v.ht * Math.PI * v.wd : v.shape === 'other' ? .4 * v.surf : v.ht * v.wd;
  const [f, mm] = area <= 5 ? ['1/16', 1.6] : area <= 25 ? ['1/8', 3.2] : area <= 100 ? ['3/16', 4.8] : area <= 400 ? ['1/4', 6.4] : ['1/2', 12.7];
  const liq = v.kind === 'mL', oz = v.net / (liq ? 29.5735 : 28.3495), ozs = h.num(oz, oz < 10 ? 2 : 1), lb = Math.floor(oz / 16), rest = oz - lb * 16;
  const net = liq ? `${ozs} fl oz (${h.num(v.net)} mL)` : `Net Wt ${ozs} oz${oz >= 16 ? ` (${lb} lb${rest > .05 ? ' ' + h.num(rest, 1) + ' oz' : ''})` : ''} (${h.num(v.net)} g)`;
  const A = [['milk', 'milk'], ['egg', 'eggs'], ['fish', 'fish (name the species, such as cod)'], ['shell', 'crustacean shellfish (name it, such as shrimp)'], ['nut', 'tree nuts (name them, such as almonds)'], ['wheat', 'wheat'], ['peanut', 'peanuts'], ['soy', 'soy'], ['sesame', 'sesame']].filter(a => v['a_' + a[0]]).map(a => a[1]);
  const says = A.length ? 'Contains: ' + A.join(', ') + '.' : 'None of the nine ticked';
  const front = [['Name of the food', 'Bold, and about half the size of the largest print on the front or bigger.'], ['Net quantity', `${net}. Numbers and letters at least ${f} inch tall (${mm} mm)${v.molded ? ', plus 1/16 inch because it’s molded or embossed' : ''}. ${area > 5 ? 'Sit it in the bottom 30% of the front panel.' : 'Your front is 5 square inches or less, so it doesn’t have to be in the bottom 30%.'}`]];
  const back = [['Ingredients', 'Listed by weight, heaviest first. Lowercase “o” at least 1/16 inch tall (1.6 mm).'], ['Allergens', A.length ? `${says} Put it right after or beside the ingredient list, or name each source in brackets inside the list.` : 'None of the nine ticked. Check your suppliers’ specs before you rely on that.'], ['Nutrition Facts', v.small ? 'You may qualify for the low-volume exemption. File the notice with FDA every year and make no nutrition claims.' : 'Use the current format with added sugars, vitamin D and potassium.'], ['Company name and address', 'City, state and ZIP code. Add the street unless it’s in a public directory. Say “Distributed by” or “Manufactured for” if you don’t make it yourself.']];
  if (v.juice) back.push(['Percent juice', 'Near the top of the information panel, in bold.']); if (v.imp) back.push(['Country of origin', 'Easy to see, near your US address, and at least about the same size as it.']); if (v.lang) back.push(['Second language', 'If any required text appears in another language, all of it must be in English too.']);
  const list = (t, a) => `<div class="card ck"><h2>${t}</h2>${a.map(x => `<label><input type="checkbox"><span><b>${h.esc(x[0])}</b>${h.esc(x[1])}</span></label>`).join('')}</div>`;
  return {
    headline: [{ label: 'Smallest net weight type', value: f + ' inch' }, { label: 'Front panel area', value: h.num(area, 1) + ' sq in' }],
    stats: [{ label: 'Your net quantity line', value: net }],
    verdict: area > 3 && area <= 5.5 || area > 22 && area <= 25 || area > 92 && area <= 100 ? { tone: 'mid', text: 'You’re close to the next size band. A slightly bigger front panel would need larger net weight type.' } : { text: `${front.length + back.length} things to put on this pack. Tick them off against your artwork.` },
    html: list('On the front', front) + list('On the information panel', back),
  };
}
const ck = (id, label, value = false, help) => ({ id, label, type: 'check', value, ...(help ? { help } : {}) });
const inputs = [
  { legend: 'Your pack', fields: [
    { id: 'shape', label: 'Shape', type: 'select', value: 'flat', options: [['flat', 'Box, pouch or anything with a flat front'], ['round', 'Jar, can or bottle'], ['other', 'Odd shape with no clear front']] },
    { id: 'ht', label: 'Height of front or label area (in)', help: 'Leave out necks, shoulders and lids', type: 'number', value: 8, min: 0, show: v => v.shape !== 'other' },
    { id: 'wd', label: 'Width of front, or diameter if round (in)', type: 'number', value: 5.5, min: 0, show: v => v.shape !== 'other' },
    { id: 'surf', label: 'Total surface (sq in)', type: 'number', value: 60, min: 0, show: v => v.shape === 'other' },
    { id: 'net', label: 'Net contents (g or mL)', type: 'number', value: 340, min: 0 },
    { id: 'kind', label: 'Sold by', type: 'select', value: 'g', options: [['g', 'Weight'], ['mL', 'Volume (liquids)']] },
    ck('molded', 'Net weight is molded or embossed, not printed'),
  ] },
  { legend: 'Tick every allergen in the recipe', fields: [ck('a_milk', 'Milk', true), ck('a_egg', 'Eggs'), ck('a_fish', 'Fish'), ck('a_shell', 'Crustacean shellfish'), ck('a_nut', 'Tree nuts', true), ck('a_wheat', 'Wheat'), ck('a_peanut', 'Peanuts'), ck('a_soy', 'Soybeans'), ck('a_sesame', 'Sesame')] },
  { legend: 'Anything special', fields: [ck('juice', 'It’s a drink that contains or claims juice'), ck('imp', 'It’s made outside the US'), ck('lang', 'The label uses a second language'), ck('small', 'Under 100 staff and under 100,000 units a year')] },
];
export default {
  slug: 'us-food-label-checklist', short: 'US food label checklist (FDA)', card: 'What your pack must say, the smallest legal net weight type and your allergen line.',
  group: 'law', region: ['us'], currency: 'USD', locale: 'en-US', color: 'rose',
  title: 'US Food Label Checklist: FDA Rules for Your Pack',
  desc: 'Get an FDA food label checklist built for your pack: minimum net weight type size, dual ounce and gram statement, the nine allergens and what goes where.',
  h1: ['US food label', 'checklist.'],
  intro: 'Type your pack size and tick what’s in it. You’ll get the net weight line, the allergen line, the smallest type FDA allows and a list to check your artwork against.',
  style: '.ck label{display:grid;grid-template-columns:24px minmax(0,1fr);gap:12px;padding:12px 0;border-bottom:2px solid #e2e8f0;cursor:pointer}.ck label:last-child{border:0;padding-bottom:0}.ck input{width:22px;height:22px;accent-color:#000;margin:2px 0 0}.ck b{display:block;color:#000}.ck span{font-size:15.5px;line-height:1.45}',
  inputs, compute,
  // typing already redraws on "input". Skipping the later "change" keeps buttons in the result clickable on the first press
  mount() { document.getElementById('form').addEventListener('change', e => { if (e.target.matches('input:not([type=checkbox]),textarea')) e.stopPropagation(); }, true); },
  tests: [
    { in: {}, has: ['3/16 inch', '44 sq in', 'Net Wt 12 oz (340 g)', 'Contains: milk, tree nuts'] }, // 8 x 5.5
    { in: { shape: 'round', ht: 4, wd: 3 }, has: ['1/8 inch', '15.1 sq in'] }, // .4 x 4 x 9.425
    { in: { net: 680, ht: 12, wd: 9 }, has: ['1/4 inch', '(1 lb 8 oz) (680 g)'] }, // FDA example: 1 lb 8 oz (680g)
    { in: { ht: 22, wd: 20, a_milk: false, a_nut: false }, has: ['1/2 inch', 'None of the nine ticked'] },
  ],
  learn: `<h2>How big the net weight has to be</h2>
<p>It depends on the area of the front panel, not on how much is inside. Multiply height by width for a flat front. For a jar or can, take 40% of height times circumference. Leave out lids, shoulders and necks.</p>
${table('Minimum height for the net quantity statement', ['Front panel area', 'Printed', 'Molded or embossed'], [['5 sq in or less', '1/16 in', '1/8 in'], ['Over 5 to 25 sq in', '1/8 in', '3/16 in'], ['Over 25 to 100 sq in', '3/16 in', '1/4 in'], ['Over 100 to 400 sq in', '1/4 in', '5/16 in'], ['Over 400 sq in', '1/2 in', '9/16 in']], false)}
<p>An 8 × 5.5 inch pouch front is 44 square inches, so the net weight needs 3/16 inch type. A 4 inch tall jar label on a 3 inch wide jar comes to 15.1 square inches, so 1/8 inch is enough.</p>
<h2>Nine allergens, two ways to show them</h2>
<p>Milk, eggs, fish, crustacean shellfish, tree nuts, wheat, peanuts, soybeans and sesame. Sesame joined on January 1, 2023, so an older label template won’t have it. You can name the source in brackets inside the ingredient list, or add a “Contains” line next to it. Tree nuts and fish need the actual type, so write “almonds”, not “tree nuts”.</p>
<h2>Where the back panel goes</h2>
<p>The information panel is the one just to the right of the front as you look at it. Ingredients, Nutrition Facts, allergens and your address belong together there. Designers often move the address to the bottom of the pack to save room, and that’s one of the easier mistakes to catch before print.</p>`,
  faqs: [
    ['Do I need both ounces and grams?', 'Yes, both US and metric units go on the front. Either can come first. The gram figure should be the real fill weight, not a rounded conversion.'],
    ['Is a “may contain” line required?', 'No. FDA’s allergen law covers ingredients. Lines about shared equipment are voluntary, and they don’t replace good cleaning. If an allergen is in the recipe, it has to be declared properly.'],
    ['Is the front-of-pack nutrition box mandatory yet?', 'Not that we could find. FDA proposed a “Low, Med, High” box for saturated fat, sodium and added sugars, and comments closed in May 2025. As proposed, large companies would get three years after the rule takes effect and small ones four. Leave space in a redesign, but don’t print it as a legal box yet.'],
    ['Does this cover meat, alcohol or supplements?', 'No. USDA handles most meat and poultry, TTB handles most alcohol, and supplements have their own Supplement Facts rules.'],
  ],
  sources: [
    { name: '21 CFR 101.7, net quantity type sizes (Cornell LII)', url: 'https://www.law.cornell.edu/cfr/text/21/101.7' },
    { name: '21 CFR 101.1, principal display panel (Cornell LII)', url: 'https://www.law.cornell.edu/cfr/text/21/101.1' },
    { name: 'FDA: Food Labeling Guide (PDF)', url: 'https://www.fda.gov/files/food/published/Food-Labeling-Guide-(PDF).pdf' },
    { name: 'FDA: sesame is the ninth major allergen', url: 'https://www.fda.gov/food/food-allergies/faster-act-sesame-ninth-major-food-allergen' },
    { name: 'FDA: front-of-package nutrition proposal', url: 'https://www.fda.gov/news-events/press-announcements/fda-proposes-requiring-glance-nutrition-information-front-packaged-foods' },
  ], checked: DAY,
  disclaimer: 'A guide for FDA-regulated food, not legal advice. You’re responsible for the final label. Some states add their own rules on top.',
  related: ['nutrition-facts-label-generator', 'fda-serving-size-calculator', 'us-packaging-epr-checker', 'barcode-generator'],
  cta: ['We design US packs from India', 'Send your recipe sheet and we’ll build a pack where every required line has a place from day one.'],
};
