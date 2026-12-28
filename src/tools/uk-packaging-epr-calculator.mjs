import { UK, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  // £ per tonne 2026 to 2027: green, amber, red, and the rating most of that material got
  const M = [['plastic', 'Plastic', 467, 505, 606, 'r'], ['paper', 'Paper and card', 199, 215, 258, 'g'], ['glass', 'Glass', 192, 207, 249, 'g'], ['alu', 'Aluminium', 269, 290, 349, 'g'], ['steel', 'Steel', 274, 296, 356, 'g'], ['comp', 'Fibre-based composite', 480, 518, 622, 'a'], ['wood', 'Wood', 538, 581, 697, 'r'], ['oth', 'Other', 214, 232, 278, 'r']];
  const home = M.reduce((a, m) => a + v[m[0]], 0), tot = home + v.trade, col = m => { const c = v.rag === 'typical' ? m[5] : v.rag; return { g: 2, a: 3, r: 4 }[c]; };
  const size = v.charity || v.turn <= 1e6 || tot <= 25 ? 'none' : v.turn > 2e6 && tot > 50 ? 'large' : 'small';
  const lines = M.filter(m => v[m[0]] > 0).map(m => ({ n: m[1], t: v[m[0]], r: m[col(m)], f: v[m[0]] * m[col(m)], g: v[m[0]] * m[2], red: v[m[0]] * m[4] })), S = k => lines.reduce((a, l) => a + l[k], 0), fee = S('f'), green = S('g'), red = S('red');
  const regn = size === 'large' ? (v.scheme ? 1803 : 2842) : size === 'small' ? (v.scheme ? 696 : 1303) : 0, pay = size === 'large' ? fee : 0, per = v.units > 0 ? pay / v.units * 100 : 0;
  const t = x => h.num(x, 1) + ' t';
  return {
    headline: [{ label: 'You are', value: { none: 'Not covered', small: 'Small producer', large: 'Large producer' }[size], bad: size === 'large' }, { label: 'Waste disposal fee', value: h.money(pay, null, 0), bad: pay > 0 }],
    stats: [{ label: 'Packaging in total', value: t(tot) }, { label: 'Registration for 2027', value: regn ? h.money(regn, null, 0) : 'None' }, { label: 'Fee per product sold', value: size === 'large' && v.units > 0 ? h.num(per, 2) + 'p' : '–' }, { label: 'All green against all red', value: h.money(red - green, null, 0) }],
    verdict: size === 'large' ? { tone: 'bad', text: `You report twice a year, pay the fee to PackUK and buy recycling notes (PRNs) on top. Getting every pack to a green rating would bring this down to ${h.money(green, null, 0)}.` } : size === 'small' ? { tone: 'mid', text: 'You register and report once a year, but you don’t pay disposal fees or buy PRNs.' } : { text: v.charity ? 'Charities are exempt, except for trading subsidiaries run for profit.' : v.turn <= 1e6 ? 'Your turnover is £1 million or less, so the scheme doesn’t cover you yet.' : 'You handle 25 tonnes or less, so the scheme doesn’t cover you yet.' },
    html: `<div class="card"><h2>${size === 'large' ? 'Your fee by material' : 'What the fee would be for a large producer'}</h2><table class="rows"><thead><tr><th>Material</th><th>Tonnes</th><th>Rate</th><th style="text-align:right">Fee</th></tr></thead><tbody>${lines.map(l => `<tr><td>${l.n}</td><td>${h.num(l.t, 1)}</td><td>£${l.r}</td><td>${h.money(l.f, null, 0)}</td></tr>`).join('')}<tr class="t"><td>Total</td><td>${h.num(home, 1)}</td><td></td><td>${h.money(fee, null, 0)}</td></tr></tbody></table></div>`,
  };
}
const n = (id, label, value, help) => ({ id, label, type: 'number', value, min: 0, ...(help ? { help } : {}) });
const inputs = [
  { legend: 'Your business', fields: [n('turn', 'Yearly turnover (£)', 3200000, 'The whole group, worldwide'), n('units', 'Products sold in the UK a year', 1200000), { id: 'charity', label: 'It’s a charity', type: 'check', value: false }, { id: 'scheme', label: 'I register through a compliance scheme', type: 'check', value: false }] },
  { legend: 'Household packaging you supply (tonnes a year)', fields: [n('plastic', 'Plastic', 18), n('paper', 'Paper and card', 34), n('glass', 'Glass', 0), n('alu', 'Aluminium', 0), n('steel', 'Steel', 0), n('comp', 'Fibre-based composite', 0, 'Card lined with plastic or foil'), n('wood', 'Wood', 0), n('oth', 'Other', 0)] },
  { legend: 'The rest', fields: [n('trade', 'Trade packaging (tonnes a year)', 9, 'Shipping cases and pallet wrap that shops keep'), { id: 'rag', label: 'Recyclability rating of your packs', type: 'select', value: 'typical', options: [['typical', 'Most common rating for each material'], ['g', 'All green (easy to recycle)'], ['a', 'All amber'], ['r', 'All red (hard to recycle)']] }] },
];
const at = o => compute(defaults(inputs, o), UK);
export default {
  slug: 'uk-packaging-epr-calculator', short: 'UK packaging EPR calculator', card: 'Large, small or not covered, and your 2026 to 2027 pEPR fee by material.',
  group: 'law', region: ['uk'], currency: 'GBP', locale: 'en-GB',
  title: 'Packaging EPR Calculator UK: 2026 to 2027 pEPR Fees',
  desc: 'Check if UK packaging EPR covers you and estimate your fee. Uses the confirmed 2026 to 2027 pEPR rates per tonne for red, amber and green packaging.',
  h1: ['UK packaging EPR', 'calculator.'],
  intro: 'Two numbers decide if you’re in: turnover and tonnes. After that, what your packs are made of and how easily they recycle sets the bill.',
  style: '.out .rows td+td,.out .rows th+th{padding-left:12px}',
  inputs, compute,
  tests: [
    { in: { plastic: 20, paper: 30, glass: 40, trade: 0, rag: 'a' }, has: ['Large producer', '£24,830', '£2,842'] }, // 10,100 + 6,450 + 8,280
    { in: {}, has: ['£17,674', '61 t'] }, // 18 x 606 + 34 x 199
    { in: { turn: 1500000, plastic: 40, paper: 30 }, has: ['Small producer', '£1,303', '"£0"'] },
    { in: { turn: 5e6, plastic: 10, paper: 10, trade: 2 }, has: ['Not covered', '25 tonnes or less'] },
  ],
  learn: `<h2>Are you a large producer, a small one or neither?</h2>
${table('Turnover against packaging supplied', ['Packaging a year', 'Up to £1m', '£1m to £2m', 'Over £2m'], [['Up to 25 tonnes', 'Not covered', 'Not covered', 'Not covered'], ['25 to 50 tonnes', 'Not covered', 'Small', 'Small'], ['Over 50 tonnes', 'Not covered', 'Small', 'Large']], false)}
<p>Turnover is worldwide and covers the whole group. Tonnage includes every kind of packaging you supply or import, and that means shipping cases as well as the pack on the shelf.</p>
<h2>Confirmed fees per tonne, 2026 to 2027</h2>
${table('PackUK waste disposal fees', ['Material', 'Green', 'Amber', 'Red'], [['Plastic', 467, 505, 606], ['Paper and card', 199, 215, 258], ['Glass', 192, 207, 249], ['Aluminium', 269, 290, 349], ['Steel', 274, 296, 356], ['Fibre-based composite', 480, 518, 622], ['Wood', 538, 581, 697], ['Other', 214, 232, 278]].map(r => [r[0], ...r.slice(1).map(x => '£' + x)]))}
<p>Red costs 20% more than amber, and green is 7.5% less. PackUK says most plastic was rated red this year, while most paper, glass and metal came out green.</p>
<h2>What it means for a design brief</h2>
<p>Take the starting numbers: 18 tonnes of plastic and 34 tonnes of card. At the usual ratings the fee is ${at({}).headline[1].value}, and the plastic is most of it even though the card weighs nearly twice as much. If the same plastic were rated green it would cost ${UK.money(18 * 467)} instead of ${UK.money(18 * 606)}. Things a designer controls can move that rating, like a full-body sleeve, a dark colour or a foil layer nobody needed.</p>`,
  faqs: [
    ['Do small producers pay anything?', 'Registration only: £1,303 for 2027 if you go direct, or £696 through a compliance scheme plus whatever the scheme charges. There’s a £386 late fee. The 2027 deadline is 1 April 2027.'],
    ['When do large producers pay?', 'PackUK sends a notice of liability towards the end of the calendar year through the online reporting service. It shows your instalments and the due dates.'],
    ['Does shipping packaging attract the fee?', 'The fee covers household packaging, packs that often end up in street bins and glass household drinks containers. Trade packaging doesn’t pay it but does count towards your size, and it still creates a recycling obligation.'],
    ['I sell in the UK from India. Is that my job or my importer’s?', 'It depends on who brings the goods in and whose brand is on them. A UK importer of goods from an overseas brand is often the one responsible. Settle it in the contract, with who pays.'],
  ],
  sources: [
    { name: 'GOV.UK: confirmed packaging EPR fees, 2026 to 2027', url: 'https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027' },
    { name: 'GOV.UK: who is affected and what to do', url: 'https://www.gov.uk/guidance/extended-producer-responsibility-for-packaging-who-is-affected-and-what-to-do' },
    { name: 'GOV.UK: what small producers must do', url: 'https://www.gov.uk/guidance/epr-for-packaging-what-you-must-do-as-a-small-producer' },
    { name: 'GOV.UK: registration fees for large producers', url: 'https://www.gov.uk/guidance/register-with-the-environmental-regulator-extended-producer-responsibility-for-packaging' },
    { name: 'GOV.UK: waste disposal fees', url: 'https://www.gov.uk/guidance/waste-disposal-fees-for-large-producers-under-epr-for-packaging' },
  ], checked: DAY,
  disclaimer: 'An estimate for planning. PRN costs, compliance scheme charges and the extra online marketplace fee aren’t included.',
  related: ['uk-plastic-packaging-tax-calculator', 'us-packaging-epr-checker', 'eu-food-label-checklist', 'dieline-generator'],
  cta: ['Design the red rating out', 'Send us your pack spec. We’ll show you which parts are likely to cost you a red, and what to use instead.'],
};
