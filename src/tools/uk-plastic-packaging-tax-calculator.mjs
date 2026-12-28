import { UK, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  const rate = { '2026': 228.82, '2027': 236.56 }[v.year], pl = v.virgin + v.rec, share = pl ? v.rec / pl * 100 : 0, comp = pl + v.other1 + v.other2, isP = pl > 0 && pl > v.other1 && pl > v.other2;
  const t = comp * v.units / 1e6, tot = t * (isP ? 1 : 0) + v.elsewhere, reg = tot >= 10, exempt = share >= 30 - 1e-9, due = isP && !exempt, tax = due ? t * rate : 0, payer = v.who !== 'buy';
  const need = Math.max(0, .3 * pl - v.rec);
  return {
    headline: [{ label: payer ? 'Tax for the year' : 'Tax inside your supplier’s price', value: h.money(reg || !payer ? tax : 0, null, tax >= 1000 ? 0 : 2), bad: due && (reg || !payer) }, { label: 'Register with HMRC?', value: !payer ? 'Not you' : reg ? 'Yes' : 'Not yet', bad: payer && reg }],
    stats: [{ label: 'Recycled share of the plastic', value: h.pct(share) }, { label: 'Tonnes this year', value: h.num(tot, 2) + ' t' }, { label: 'Tax per 1,000 packs', value: h.money(due ? comp / 1000 * rate : 0) }],
    verdict: !isP ? { text: 'Plastic isn’t the heaviest material here, so this piece doesn’t count as plastic packaging.' } : exempt ? (reg && payer ? { tone: 'mid', text: 'No tax, because it’s at least 30% recycled. You still have to register and keep records, since these tonnes count towards the 10.' } : { text: 'No tax, because it’s at least 30% recycled. Keep the supplier’s proof.' }) : !payer ? { tone: 'mid', text: `Your supplier should be paying this. Swapping ${h.num(need, 2)} g of new plastic for recycled in each pack removes it.` } : reg ? { tone: 'bad', text: `Swap ${h.num(need, 2)} g of new plastic for recycled in each pack and the ${h.money(tax, null, 0)} goes away.` } : { tone: 'mid', text: `You’re under 10 tonnes, so nothing is due yet. You reach the limit with ${h.num(10 - tot, 2)} more tonnes in 12 months.` },
    rows: [['Weight of one finished piece', h.num(comp, 2) + ' g'], ['Plastic in it', h.num(pl, 2) + ' g'], ['Counts as plastic packaging', isP ? 'Yes' : 'No'], ['This item, whole year', h.num(t, 3) + ' t'], ['Other plastic you make or import', h.num(v.elsewhere, 2) + ' t'], ['Rate per tonne', h.money(rate, null, 2)], ['Tax if you’re registered', h.money(tax, null, 2), 1]],
  };
}
const n = (id, label, value, help) => ({ id, label, type: 'number', value, min: 0, ...(help ? { help } : {}) });
const inputs = [
  { legend: 'One piece of packaging', fields: [n('virgin', 'New plastic (g)', 16, 'Include additives and inks'), n('rec', 'Recycled plastic (g)', 4), n('other1', 'Card or paper (g)', 0), n('other2', 'Metal, glass or other (g)', 0)] },
  { legend: 'Your year', fields: [
    { id: 'who', label: 'What do you do?', type: 'select', value: 'import', options: [['import', 'Import the packaging, or goods packed in it, into the UK'], ['make', 'Make the packaging in the UK'], ['buy', 'Buy it from a UK supplier']] },
    n('units', 'Pieces a year', 750000), n('elsewhere', 'Your other plastic packaging (tonnes a year)', 0),
    { id: 'year', label: 'Tax year', type: 'select', value: '2026', options: [['2026', '1 April 2026 to 31 March 2027 (£228.82)'], ['2027', 'From 1 April 2027 (£236.56)']] },
  ] },
];
const at = o => compute(defaults(inputs, o), UK);
export default {
  slug: 'uk-plastic-packaging-tax-calculator', short: 'UK Plastic Packaging Tax calculator', card: 'Is your pack taxed, do you need to register, and what would 30% recycled save?',
  group: 'law', region: ['uk'], currency: 'GBP', locale: 'en-GB', color: 'sun',
  title: 'Plastic Packaging Tax Calculator UK (2026 and 2027)',
  desc: 'Work out UK Plastic Packaging Tax at £228.82 or £236.56 a tonne. Checks the 30% recycled rule, the 10 tonne limit and whether you or your supplier pays.',
  h1: ['Plastic Packaging Tax', 'calculator.'],
  intro: 'Weigh one empty pack, type how much of the plastic is recycled, and see if it’s taxed, if you have to register, and how many grams would take the bill to zero.',
  inputs, compute,
  tests: [
    { in: {}, has: ['£3,432', '20.0%', '"Yes"', 'Swap 2 g'] }, // 20 g x 750,000 = 15 t x 228.82 = 3,432.30
    { in: { virgin: 4, rec: 1, other1: 3, other2: 2, units: 2000000, year: '2027' }, has: ['20 t', '£4,731'] }, // whole 10 g piece taxed, as in HMRC’s example
    { in: { virgin: 2, rec: 2, units: 5000000 }, has: ['50.0%', 'No tax', 'still have to register'] },
    { in: { virgin: 5, rec: 0, other1: 5 }, has: ['isn’t the heaviest'] }, // HMRC: 5 g plastic and 5 g card is not taxable
    { in: { units: 100000 }, has: ['Not yet', '£0.00', '8 more tonnes'] },
  ],
  learn: `<h2>The rate and the 30% rule</h2>
<p>The tax is £228.82 a tonne from 1 April 2026 and £236.56 from 1 April 2027. It applies to finished plastic packaging where less than 30% of the plastic is recycled. There’s no sliding scale. At 29% you pay on the full weight. At 30% you pay nothing.</p>
${table('What it adds per 1,000 packs, 2026 rate', ['Pack', 'Weight', 'Tax'], [['Snack pouch', 6], ['Sauce bottle', 28], ['Cosmetic tub', 45], ['5 litre bottle', 140]].map(([a, g]) => [a, g + ' g', at({ virgin: g, rec: 0 }).stats[2].value]))}
<p>The weights are examples. On one pouch the tax is a fraction of a penny. On heavy rigid packs at volume it pays for a new spec.</p>
<h2>Mixed materials: the heaviest one wins</h2>
<p>If plastic weighs more than any other single material in the piece, the whole piece is treated as plastic. HMRC’s example is a 10 g carton with 4 g of plastic, 3 g of aluminium and 3 g of card. It’s taxed on all 10 g. With 5 g of plastic and 5 g of card it isn’t, because plastic isn’t the heaviest.</p>
<h2>Who has to register</h2>
<p>You do if you made or imported 10 tonnes or more of plastic packaging in the last 12 months, or expect to in the next 30 days. Filled packs count, so a brand importing sauce in bottles from India is an importer of bottles too. Packs with enough recycled content still count towards the 10 tonnes.</p>`,
  faqs: [
    ['Do I pay this and the packaging EPR fee?', 'You can. They’re separate. This tax is paid to HMRC by whoever makes or imports the pack. EPR fees go to PackUK and fall mostly on brand owners. A plastic tub can be hit by both.'],
    ['What proof do I need for recycled content?', 'Get a written statement from your supplier with the recycled percentage and how it was measured, for each item and each batch or period. A line in a sales email won’t do much for you in an HMRC check.'],
    ['Can I use recycled plastic for food?', 'Only where food contact rules allow it. That limits your choices for flexible packs, where approved material is harder to find. Ask your supplier for food contact paperwork before you change the spec.'],
    ['Is each cap and label counted separately?', 'Tax applies to each finished component. A bottle and its cap are usually different components, so run them one at a time.'],
  ],
  sources: [
    { name: 'GOV.UK: Budget 2026, rates and allowances', url: 'https://www.gov.uk/government/publications/budget-2026-overview-of-tax-legislation-and-rates-ootlar/annex-a-rates-and-allowances' },
    { name: 'GOV.UK: check if you need to register', url: 'https://www.gov.uk/guidance/check-if-you-need-to-register-for-plastic-packaging-tax' },
    { name: 'GOV.UK: which packaging is taxed', url: 'https://www.gov.uk/guidance/work-out-which-packaging-is-subject-to-plastic-packaging-tax' },
  ], checked: DAY,
  disclaimer: 'Some plastic packaging is exempt. Check GOV.UK’s exemptions page before you rely on this figure.',
  related: ['uk-packaging-epr-calculator', 'us-packaging-epr-checker', 'dieline-generator', 'eu-food-label-checklist'],
  cta: ['Spend it on a better pack, not on tax', 'We can help you move to a lighter or recycled spec and redesign the artwork to suit it.'],
};
