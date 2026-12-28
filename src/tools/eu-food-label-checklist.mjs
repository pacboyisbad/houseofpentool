import { EU, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  const LG = { at: ['Austria', 'German'], be: ['Belgium', 'Dutch, French and German, depending on the region. Most national packs carry at least Dutch and French'], bg: ['Bulgaria', 'Bulgarian'], hr: ['Croatia', 'Croatian'], cy: ['Cyprus', 'Greek'], cz: ['Czechia', 'Czech'], dk: ['Denmark', 'Danish'], ee: ['Estonia', 'Estonian'], fi: ['Finland', 'Finnish and Swedish'], fr: ['France', 'French'], de: ['Germany', 'German'], gr: ['Greece', 'Greek'], hu: ['Hungary', 'Hungarian'], ie: ['Ireland', 'English'], it: ['Italy', 'Italian'], lv: ['Latvia', 'Latvian'], lt: ['Lithuania', 'Lithuanian'], lu: ['Luxembourg', 'French or German'], mt: ['Malta', 'English or Maltese'], nl: ['Netherlands', 'Dutch'], pl: ['Poland', 'Polish'], pt: ['Portugal', 'Portuguese'], ro: ['Romania', 'Romanian'], sk: ['Slovakia', 'Slovak'], si: ['Slovenia', 'Slovene'], es: ['Spain', 'Spanish'], se: ['Sweden', 'Swedish'] };
  const area = v.shape === 'round' ? Math.PI * v.wd * v.ht : v.wd * v.ht, x = area < 80 ? .9 : 1.2, pt = x / (v.ratio / 100) / .352778, q = v.net <= 50 ? 2 : v.net <= 200 ? 3 : v.net <= 1000 ? 4 : 6, tiny = area < 10, alc = v.kind === 'alc', land = LG[v.land];
  const A = [['gl', 'cereals with gluten (name them, such as wheat)'], ['cr', 'crustaceans'], ['eg', 'egg'], ['fi', 'fish'], ['pe', 'peanuts'], ['so', 'soya'], ['mi', 'milk'], ['nu', 'nuts (name them, such as almonds)'], ['ce', 'celery'], ['mu', 'mustard'], ['se', 'sesame'], ['su', 'sulphites'], ['lu', 'lupin'], ['mo', 'molluscs']].filter(a => v['a_' + a[0]]).map(a => a[1]);
  const front = [['Name of the food', 'Say what it is. A brand or fancy name doesn’t count. Keep it in the same field of vision as the net quantity' + (alc ? ' and the alcohol strength' : '') + '.'], ['Net quantity', `Figures at least ${q} mm tall for ${h.num(v.net)} ${v.unit}.${v.emark ? ' The ℮ mark is at least 3 mm.' : ''}`]];
  if (alc) front.push(['Alcohol by volume', 'Needed above 1.2%.']);
  const back = [];
  if (tiny) back.push(['Ingredients', 'Your pack is under 10 cm², so the list can sit elsewhere, such as online, or be given on request.']); else if (!alc) back.push(['Ingredients', 'Heaviest first, with a heading that includes the word “ingredients”.']);
  back.push(['Allergens', A.length ? `Make these stand out every time they appear, in bold for example: ${A.join('; ')}.` : 'None ticked. Check supplier specs before you rely on that.']);
  if (v.hero && !tiny) back.push(['Quantity of the star ingredient', 'If you name or picture an ingredient on the pack, give its percentage.']);
  back.push(['Date', v.fresh ? '“Use by”, because it spoils quickly.' : '“Best before”.']);
  if (!tiny) { back.push(['Storage and use', 'Any special conditions, and instructions if people would need them.'], ['Company name and address', v.noneu ? 'The EU importer’s name and address, because your company is outside the EU.' : 'The business whose name the food is sold under.']);
    if (v.origin) back.push(['Country of origin', 'Needed when leaving it out could mislead, for example an Italian flag on pasta made elsewhere. Some foods always need it.']);
    if (alc) back.push(['Ingredients and nutrition', 'This regulation doesn’t ask for them above 1.2% alcohol. Wine has separate rules, so check those.']); else back.push(['Nutrition table', area < 25 ? 'Not required, because your largest surface is under 25 cm².' : 'Energy, fat, saturates, carbohydrate, sugars, protein and salt per 100 g or 100 ml.']); }
  const list = (t, a) => `<div class="card ck"><h2>${t}</h2>${a.map(y => `<label><input type="checkbox"><span><b>${h.esc(y[0])}</b>${h.esc(y[1])}</span></label>`).join('')}</div>`;
  return {
    headline: [{ label: 'Smallest x-height', value: x + ' mm' }, { label: 'About this size in your font', value: h.num(Math.ceil(pt * 10 - 1e-6) / 10, 1) + ' pt' }],
    stats: [{ label: 'Largest surface', value: h.num(area) + ' cm²' }, { label: 'Net quantity figures', value: q + ' mm tall' }, { label: 'Language for ' + land[0], value: land[1].split(',')[0].split('.')[0] + (land[0] === 'Belgium' ? ' and French' : '') }],
    verdict: tiny ? { tone: 'mid', text: 'Under 10 cm² you only need the name, allergens, net quantity and date on the pack itself.' } : area >= 80 && area < 90 ? { tone: 'mid', text: 'You’re just over 80 cm². A slightly smaller surface would let you use 0.9 mm type.' } : { text: `${front.length + back.length} things to check. Tick them off against your artwork.` },
    html: list('Seen together', front) + list('Anywhere easy to find', back) + `<div class="card"><h2>Language in ${land[0]}</h2><p>${land[1]}. Extra languages are fine, as long as everything required appears in the one shoppers there understand.</p></div>`,
  };
}
const ck = (id, label, value = false) => ({ id, label, type: 'check', value });
const C = [['at', 'Austria'], ['be', 'Belgium'], ['bg', 'Bulgaria'], ['hr', 'Croatia'], ['cy', 'Cyprus'], ['cz', 'Czechia'], ['dk', 'Denmark'], ['ee', 'Estonia'], ['fi', 'Finland'], ['fr', 'France'], ['de', 'Germany'], ['gr', 'Greece'], ['hu', 'Hungary'], ['ie', 'Ireland'], ['it', 'Italy'], ['lv', 'Latvia'], ['lt', 'Lithuania'], ['lu', 'Luxembourg'], ['mt', 'Malta'], ['nl', 'Netherlands'], ['pl', 'Poland'], ['pt', 'Portugal'], ['ro', 'Romania'], ['sk', 'Slovakia'], ['si', 'Slovenia'], ['es', 'Spain'], ['se', 'Sweden']];
const inputs = [
  { legend: 'Your pack', fields: [
    { id: 'land', label: 'Where you’ll sell it', type: 'select', value: 'de', options: C },
    { id: 'shape', label: 'Largest side', type: 'select', value: 'flat', options: [['flat', 'Flat (box, pouch, sachet)'], ['round', 'Wraps around (jar, can, bottle)']] },
    { id: 'wd', label: 'Width, or diameter if round (cm)', type: 'number', value: 14, min: .1 }, { id: 'ht', label: 'Height (cm)', type: 'number', value: 20, min: .1 },
    { id: 'net', label: 'Net quantity', type: 'number', value: 250, min: 0 }, { id: 'unit', label: 'Unit', type: 'select', value: 'g', options: ['g', 'ml'] },
    { id: 'ratio', label: 'x-height of your font (% of type size)', help: 'About 52 for Helvetica or Arial. Serif fonts are often nearer 45', type: 'number', value: 52, min: 30, max: 70 },
    { id: 'kind', label: 'Type', type: 'select', value: 'food', options: [['food', 'Food or soft drink'], ['alc', 'Drink over 1.2% alcohol']] },
  ] },
  { legend: 'Tick every allergen in the recipe', fields: [ck('a_gl', 'Cereals with gluten', true), ck('a_cr', 'Crustaceans'), ck('a_eg', 'Eggs'), ck('a_fi', 'Fish'), ck('a_pe', 'Peanuts'), ck('a_so', 'Soya'), ck('a_mi', 'Milk', true), ck('a_nu', 'Tree nuts'), ck('a_ce', 'Celery'), ck('a_mu', 'Mustard'), ck('a_se', 'Sesame'), ck('a_su', 'Sulphites over 10 mg/kg'), ck('a_lu', 'Lupin'), ck('a_mo', 'Molluscs')] },
  { legend: 'About the product', fields: [ck('hero', 'The name or picture shows an ingredient', true), ck('fresh', 'It spoils quickly'), ck('noneu', 'My company is outside the EU', true), ck('origin', 'The pack hints at a country (flag, map, place name)'), ck('emark', 'It carries the ℮ mark')] },
];
export default {
  slug: 'eu-food-label-checklist', short: 'EU food label checklist', card: 'Smallest legal type, the 14 allergens, language by country and what your pack must say.',
  group: 'law', region: ['eu'], currency: 'EUR', locale: 'en-IE', color: 'sun',
  title: 'EU Food Label Checklist: Regulation 1169/2011',
  desc: 'Build an EU food label checklist for your pack: the 1.2 mm or 0.9 mm x-height rule in points, 14 allergens, language for each country and what goes where.',
  h1: ['EU food label', 'checklist.'],
  intro: 'Pick the country, type your pack size and tick your allergens. You’ll get the smallest type size in points for your font, the language you need and a list to tick off.',
  style: '.ck label{display:grid;grid-template-columns:24px minmax(0,1fr);gap:12px;padding:12px 0;border-bottom:2px solid #e2e8f0;cursor:pointer}.ck label:last-child{border:0;padding-bottom:0}.ck input{width:22px;height:22px;accent-color:#000;margin:2px 0 0}.ck b{display:block;color:#000}.ck span{font-size:15.5px;line-height:1.45}',
  inputs, compute,
  // typing already redraws on "input". Skipping the later "change" keeps buttons in the result clickable on the first press
  mount() { document.getElementById('form').addEventListener('change', e => { if (e.target.matches('input:not([type=checkbox]),textarea')) e.stopPropagation(); }, true); },
  tests: [
    { in: {}, has: ['1.2 mm', '6.6 pt', '280 cm²', '4 mm tall', 'German', 'importer'] }, // 1.2 / .52 / .3528 = 6.54, rounded up
    { in: { wd: 7, ht: 10, net: 45, land: 'fi' }, has: ['0.9 mm', '5 pt', '2 mm tall', 'Finnish and Swedish'] },
    { in: { wd: 3, ht: 3 }, has: ['Under 10 cm²'] },
    { in: { wd: 4, ht: 6 }, has: ['under 25 cm²'] },
  ],
  learn: `<h2>What 1.2 mm really means in points</h2>
<p>The law measures the x-height, which is the height of a small “x”. Capitals and the type size in your design file don’t matter. Fonts differ, so the same 6 pt can pass in one typeface and fail in another.</p>
${table('Smallest type size for each x-height', ['x-height of the font', '1.2 mm rule', '0.9 mm rule (largest side under 80 cm²)'], [[45, 'Many serifs, 45%'], [48, 'Compact sans, 48%'], [52, 'Helvetica style, 52%'], [55, 'Wide screen fonts, 55%']].map(([r, n]) => [n, ...[1.2, .9].map(x => (Math.ceil(x / (r / 100) / .352778 * 10 - 1e-6) / 10).toFixed(1) + ' pt')]))}
<p>Condensed fonts save width, not height. They still have to reach the same x-height. To check yours, type a large “x” in your design software, outline it and measure it against the type size.</p>
<h2>Net quantity has its own rule</h2>
${table('Smallest height of the figures', ['Net quantity', 'Height'], [['Up to 50 g or 50 ml', '2 mm'], ['Over 50 to 200', '3 mm'], ['Over 200 to 1,000', '4 mm'], ['Over 1,000', '6 mm']])}
<h2>One pack for several countries</h2>
<p>Each country decides which language its shoppers must get. Several languages on one pack are allowed. The trap is space: four languages mean four ingredient lists, each with its allergens picked out and each at full x-height. Three is usually the most a 250 g pouch can carry before it looks like a leaflet.</p>`,
  faqs: [
    ['Can I put a sticker over my existing label?', 'Often yes, if it carries everything required, stays put and doesn’t hide other required text. Your importer has to be happy to stand behind it, since their name goes on.'],
    ['Do allergens have to be bold?', 'They have to stand out from the rest of the list. Bold is common, but a different style or background colour works too. Repeat it each time the allergen appears, so “wheat flour, barley malt” needs both picked out.'],
    ['Does a QR code replace any of this?', 'Not for normal food packs. The required details have to be on the pack or a label attached to it. A QR code is useful for recipes and stories, not for the legal text.'],
    ['Is this the same as the UK rules?', 'They share a root, so most of the list matches. A pack for Great Britain needs a UK address, or the importer’s, and English. Don’t assume one address works for both.'],
  ],
  sources: [
    { name: 'EUR-Lex: Regulation (EU) No 1169/2011, version of 1 April 2025', url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A02011R1169-20250401' },
    { name: 'European Commission: language and presentation of food information', url: 'https://food.ec.europa.eu/food-safety/labelling-and-nutrition/food-information-consumers-legislation/language-and-presentation-food-information_en' },
    { name: 'Directive 76/211/EEC annexes: size of quantity figures', url: 'https://legislation.gov.uk/eudr/1976/211/annexes/data.htm' },
    { name: 'Wine Origin Board: allergen label languages by EU country', url: 'https://wineauthority.org/wp-content/uploads/2024/10/EU_allergens_labelling_languages.pdf' },
  ], checked: DAY,
  disclaimer: 'The country language is the usual safe choice, not a legal ruling. Some countries accept others, so confirm with the national food authority or your importer. Meat, wine, organic and other products have extra rules.',
  related: ['nutri-score-calculator', 'uk-front-of-pack-label-generator', 'natashas-law-label-maker', 'dieline-generator'],
  cta: ['Four languages, one good-looking pack', 'We plan multi-language packs for brands selling into Europe, so the legal text fits and the front stays clean.'],
};
