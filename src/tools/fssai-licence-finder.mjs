import { n, s, c, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'fssai-licence-finder', short: 'FSSAI licence finder',
  card: 'Registration, State or Central: find which FSSAI licence you need under the April 2026 limits.',
  group: 'law', region: ['in'], currency: 'INR', locale: 'en-IN', color: 'lime',
  title: 'Which FSSAI Licence Do I Need? 2026 Limits and Fees',
  desc: 'Answer a few questions to see if you need FSSAI registration, a State licence or a Central licence under the April 2026 turnover limits, with yearly fees.',
  h1: ['FSSAI licence', 'finder.'],
  intro: 'The turnover limits went up a lot in April 2026. Tell us what you do and how much you sell, and you’ll see which licence fits and what it costs.',
  inputs: [
    { legend: 'Your business', fields: [
      s('biz', 'What you do', 'make', [['make', 'Make, pack or repack food'], ['store', 'Store, distribute or wholesale food'], ['shop', 'Run a shop that sells food'], ['rest', 'Restaurant, café or cloud kitchen'], ['home', 'Home kitchen or tiffin service'], ['cater', 'Catering'], ['hawk', 'Hawker or street food cart'], ['move', 'Transport food'], ['site', 'Run an online store or app selling food'], ['hotel5', 'Hotel with 5 stars or more']]),
      n('turn', 'Yearly turnover (₹ lakh)', 60, { help: '100 lakh is 1 crore' }),
    ] },
    { legend: 'Tick what applies', fields: [
      c('imp', 'I import food', false), c('exp', 'I export food', false), c('supp', 'Health supplements, protein powders or nutraceuticals', false), c('prop', 'Proprietary food, or an ingredient without an FSSAI standard', false), c('ayur', 'Ayurveda Aahara', false), c('port', 'My unit is in an airport, seaport or Central Government premises', false), c('multi', 'I work from two or more states', false),
    ] },
    { legend: 'Paying ahead', fields: [ n('years', 'Years to pay for now', 1, { min: 1, max: 20 }) ] },
  ],
  compute(v, h) {
    const cr = v.turn / 100, why = [], m = x => h.money(x, 'INR', 0);
    if (v.imp) why.push('importers'); if (v.exp) why.push('exporters'); if (v.supp) why.push('makers of health supplements and nutraceuticals'); if (v.prop) why.push('proprietary and non-specified food'); if (v.ayur) why.push('Ayurveda Aahara'); if (v.port) why.push('units at airports, seaports or Central Government premises'); if (v.biz === 'site') why.push('e-commerce food businesses'); if (v.biz === 'hotel5') why.push('hotels with 5 stars or more');
    let L, reason;
    if (why.length) { L = 'Central'; reason = 'FSSAI puts ' + why.join(', and ') + ' under a Central licence at any turnover.'; }
    else if (v.biz === 'hawk') { L = 'Registration'; reason = 'Hawkers register and the fee is waived.'; }
    else if (v.biz === 'home') { L = cr > 1.5 ? 'State' : 'Registration'; reason = 'Home-based canteens and tiffin services register up to ₹1.5 crore and take a State licence above it.'; }
    else if (v.biz === 'cater') { L = cr > 50 ? 'Central' : 'State'; reason = 'Caterers have no registration option. They start at a State licence even when small.'; }
    else { L = cr > 50 ? 'Central' : cr > 1.5 ? 'State' : 'Registration'; reason = cr > 50 ? 'You’re over ₹50 crore a year.' : cr > 1.5 ? 'You’re between ₹1.5 crore and ₹50 crore a year.' : 'You’re at or under ₹1.5 crore a year.'; }
    const fee = v.biz === 'hawk' && L === 'Registration' ? 0 : { Registration: 100, State: 5000, Central: 7500 }[L], ho = v.multi, tot = (fee + (ho ? 7500 : 0)) * v.years;
    const gap = L === 'Registration' && v.biz !== 'hawk' && v.turn ? 150 - v.turn : L === 'State' && cr <= 50 ? 5000 - v.turn : 0;
    const old = why.length ? 'Central' : cr > 20 ? 'Central' : v.turn > 12 || v.biz === 'cater' ? 'State' : 'Registration';
    const docs = L === 'Registration' ? ['Form A', 'Photo ID, such as a voter card, passport or driving licence', 'A signed self-declaration in FSSAI’s format'] : ['Form B and a signed self-declaration', 'Layout plan of the unit with sizes', 'List of equipment with capacity', 'Food categories you’ll make', 'Photo ID and address proof of owners or directors', 'Water test report', 'Proof you can use the premises', 'Partnership deed or company papers', 'NOC from the manufacturer, if you relabel', 'Food safety plan, if you have one'];
    return {
      raw: { L, tot },
      headline: [{ label: 'You need', value: L === 'Registration' ? 'Registration' : L + ' licence' }, { label: 'Government fee for ' + v.years + (v.years === 1 ? ' year' : ' years'), value: m(tot) }],
      stats: [{ label: 'Fee per year', value: m(fee) }, { label: 'Before April 2026, by turnover', value: old }, { label: 'Room before the next level', value: gap > 0 ? (gap >= 100 ? '₹' + h.num(gap / 100, 2) + ' crore' : '₹' + h.num(gap, 1) + ' lakh') : 'n/a' }, { label: 'Expiry', value: 'None, pay yearly' }],
      verdict: { tone: L === 'Central' ? 'mid' : '', text: reason + (ho ? ' Because you work in two or more states, your head office also needs its own Central licence at ₹7,500 a year.' : '') },
      html: '<div class="card"><h2>Keep these ready</h2><ul class="dots" style="margin-top:12px">' + docs.map(d => '<li>' + d + '</li>').join('') + '</ul><p class="note">The main items from FSSAI’s regulations. Dairy, meat and packaged water units need more. FoSCoS shows the exact list for your business.</p></div>',
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['Registration', '₹100', '₹90 lakh'] },
    { in: { turn: 400 }, has: ['State licence', '₹5,000', '₹46 crore'] },
    { in: { turn: 10, supp: true, multi: true, years: 2 }, has: ['Central licence', '₹30,000'] },
    { in: { biz: 'cater', turn: 20 }, has: ['State licence'] }, { in: { biz: 'hawk' }, has: ['₹0'] }, { in: { turn: 6000 }, has: ['Central licence', '₹7,500'] },
  ],
  faqs: [
    ['I sell on Blinkit and Amazon. Am I an e-commerce food business?', 'The platform is. If your brand sells through someone else’s app, choose the box for what you actually do, usually making or storing. A brand with its own website sits in a grey area, so ask on FoSCoS before you pay.'],
    ['My food is made by a contract factory. Who needs the licence?', 'The factory needs one for making it. FSSAI also licenses storing, distributing, wholesaling, packing and relabelling, so if your brand does any of those, you need your own. The regulations don’t spell out a brand that touches no stock at all, so ask FSSAI in writing before you print.'],
    ['I hold a State licence but now fall under ₹1.5 crore. What happens?', 'FSSAI’s March 2026 FAQs say the system will move existing businesses across, your number stays the same, and there’s no migration fee. Any State fee you’ve paid is adjusted against the registration fee.'],
    ['Is it true that licences no longer expire?', 'Yes, for those issued on or after 1 April 2026. You still pay the yearly fee and file your returns. Miss either and the licence is treated as suspended. You can pay for several years in one go.'],
  ],
  sources: [
    { name: 'FSSAI order of 13 March 2026: revised turnover limits', url: 'https://fssai.gov.in/upload/advisories/2026/03/69b4054bb6cd6Order%20dated%2013thMarch2026_Revised%20Turnover%20threshold.pdf' },
    { name: 'FoSCoS: kind of business, eligibility and yearly fees, updated April 2026', url: 'https://foscos.fssai.gov.in/assets/docs/Revised_2ndApril2026KindofBusinessEligibility.pdf' },
    { name: 'FSSAI order and FAQs of 27 March 2026: validity, fees, migration', url: 'https://fssai.gov.in/upload/advisories/2026/03/69c6a23234827order_27032026.pdf' },
    { name: 'FSSAI: Licensing and Registration Regulations compendium, 4 December 2026', url: 'https://www.fssai.gov.in/docs/food-law/regulations/Comp_Licensing_Registration_Version_III_04_12_2026.pdf' },
  ], checked: CHECKED,
  disclaimer: 'The compendium still lists State fees of ₹2,000 to ₹5,000 by category, while FoSCoS shows ₹5,000. We use FoSCoS. Railway premises, departmental canteens and a few other cases have their own fees and aren’t covered here. Confirm on FoSCoS before you apply.',
  related: ['label-requirement-checker', 'fssai-front-of-pack-label-planner', 'legal-metrology-font-size-calculator', 'trademark-class-finder-india'],
  cta: ['Licence sorted, label next', 'Send us your FSSAI number and recipe. We’ll design a pack that has room for everything the law wants.'],
};
const r = sim(t);
t.learn = `<h2>FSSAI limits from 1 April 2026</h2>
${table(['Yearly turnover', 'What you need', 'Yearly fee'], [[150, 'Up to ₹1.5 crore'], [5000, 'Over ₹1.5 crore, up to ₹50 crore'], [6000, 'Over ₹50 crore']].map(([a, l]) => { const x = r({ turn: a }); return [l, x.headline[0].value, x.stats[0].value]; }))}
<p>The old limits were ₹12 lakh and ₹20 crore, and many websites still show them. A small brand doing ₹60 lakh a year used to need a State licence. Now it can register for ₹100.</p>
<h2>Who needs a Central licence at any size</h2>
<ul class="dots"><li>Importers and exporters.</li><li>Online food stores and apps.</li><li>Health supplements, nutraceuticals, proprietary food and Ayurveda Aahara.</li><li>Units at airports, seaports or on Central Government premises.</li><li>The head office of a business that runs in two or more states.</li></ul>
<p>So a protein powder brand selling ₹10 lakh a year goes to Central, while a namkeen maker selling ten times that only registers.</p>
<h2>What it costs</h2>
<p>₹100 a year to register, ₹5,000 for a State licence and ₹7,500 for Central. Agents often quote one lump sum, so ask how much of it is the government fee.</p>`;
export default t;
