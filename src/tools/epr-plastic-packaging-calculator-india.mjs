import { n, s, c, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'epr-plastic-packaging-calculator-india', short: 'Plastic EPR calculator (India)',
  card: 'Turn packs sold into tonnes of plastic, then see your recycling, recycled content and reuse targets.',
  group: 'law', region: ['in'], currency: 'INR', locale: 'en-IN', color: 'lime',
  title: 'Plastic EPR Calculator India: Targets by Category, 2026-27',
  desc: 'Work out your plastic packaging EPR target in India. Covers categories I to IV, recycling and recycled content by year, reuse, and who has to register.',
  h1: ['Plastic packaging', 'EPR calculator.'],
  intro: 'Enter the packs you sell and the plastic in each one. You’ll see your EPR tonnage for the year, how much must be recycled, and how much recycled plastic your packs need.',
  inputs: [
    { legend: 'You', fields: [
      s('role', 'You are the', 'brand', [['brand', 'Brand owner'], ['prod', 'Producer (you make the packaging)'], ['imp', 'Importer of packaging or packed goods']]),
      s('msme', 'Your Udyam size', 'med', [['small', 'Micro or small'], ['med', 'Medium, large or not registered']]),
      s('yr', 'Financial year', '26', [['25', '2025-26'], ['26', '2026-27'], ['27', '2027-28'], ['28', '2028-29 onwards']]),
    ] },
    { legend: 'Your packs', fields: [
      n('packs', 'Packs a year', 1500000, { help: 'Average of the last two financial years' }),
      n('g1', 'Cat I: rigid plastic per pack (g)', 12, { help: 'Bottles, jars, tubs, caps' }), n('g2', 'Cat II: flexible plastic per pack (g)', 4, { help: 'Pouches, sachets, shrink film, carry bags' }), n('g3', 'Cat III: plastic mixed with foil or paper (g)', 0, { help: 'Weigh the whole laminate' }), n('g4', 'Cat IV: compostable plastic per pack (g)', 0),
      n('pre', 'Packaging wasted in your factory (tonnes)', 0.5), n('sup', 'Already covered: sold to registered brand owners (tonnes)', 0, { show: v => v.role !== 'brand' }),
    ] },
    { legend: 'Recycled content and reuse', fields: [
      c('ban', 'A law or Indian Standard bars recycled plastic in my pack', false),
      s('reuse', 'Rigid pack size', 'none', [['none', 'Under 0.9 litre or kg'], ['A', '0.9 to under 4.9 litre or kg'], ['B', '4.9 or more, drinking water'], ['C', '4.9 or more, other products']], { show: v => v.role === 'brand' }),
      n('ec', 'Compensation rate for a shortfall (₹ per tonne)', 5000),
    ] },
  ],
  compute(v, h) {
    const i = { 25: 0, 26: 1, 27: 2, 28: 3 }[v.yr], R = [[60, 70, 80, 80], [40, 50, 60, 60], [40, 50, 60, 60], [60, 70, 80, 80]], K = [[30, 40, 50, 60], [10, 10, 20, 20], [5, 5, 10, 10], [0, 0, 0, 0]], U = { none: [0, 0, 0, 0], A: [10, 15, 20, 25], B: [70, 75, 80, 85], C: [10, 10, 15, 15] };
    const T = [v.g1, v.g2, v.g3, v.g4].map(g => g * v.packs / 1e6), sold = T.reduce((a, b) => a + b, 0), out = v.role === 'brand' ? 0 : v.sup, Q = Math.max(0, sold + v.pre - out);
    const E = T.map(x => sold ? Q * x / sold : 0), rec = E.map((x, k) => x * R[k][i] / 100), con = T.map((x, k) => v.ban ? 0 : x * K[k][i] / 100);
    const sum = a => a.reduce((x, y) => x + y, 0), sr = sum(rec), sc = sum(con), kg = x => h.num(x, 2) + ' t', free = v.msme === 'small' && v.role === 'brand', half = v.msme === 'small' && v.role === 'prod';
    const nm = ['I, rigid', 'II, flexible', 'III, mixed layers', 'IV, compostable'], ru = v.role === 'brand' ? U[v.reuse][i] : 0;
    return {
      raw: { Q, sr, sc, sold },
      headline: [{ label: 'Your EPR quantity', value: free ? 'Likely none' : kg(Q) }, { label: 'Of that, must be recycled', value: free ? '0 t' : kg(sr) }],
      stats: [{ label: 'Plastic in packs sold', value: kg(sold) }, { label: 'Recycled plastic needed', value: free ? 'n/a' : v.ban ? 'Claim the exemption' : kg(sc) }, { label: 'Other disposal allowed', value: free ? 'n/a' : kg(Q - sr) }, { label: 'Reusable packs', value: free || !ru ? 'n/a' : h.pct(ru, 0) + ' of sales' }, { label: 'If you miss it all, first time', value: free ? 'n/a' : h.money(Q * v.ec, 'INR') }],
      verdict: free ? { text: 'Micro and small brand owners are left out of the obligation in the guidance we read. Keep your Udyam certificate handy, because buyers and marketplaces may ask for it.' } : { tone: 'mid', text: (half ? 'Micro and small producers are generally left out of the target but still register. ' : '') + 'Register on the CPCB portal as a ' + { brand: 'brand owner', prod: 'producer', imp: 'importer' }[v.role] + '. If you can’t recycle ' + kg(Q) + ' yourself, you buy certificates for each category separately.' },
      bars: { title: 'Your plastic by category', items: nm.map((l, k) => ({ label: 'Category ' + l, value: T[k] })) },
      html: free ? '' : '<div class="card"><h2>By category</h2><div class="scroll"><table class="rows"><tbody><tr class="t"><td>Category</td><td>EPR</td><td>Recycle</td><td style="text-align:right">Recycled content</td></tr>' + nm.map((l, k) => T[k] ? '<tr><td>' + l + '</td><td>' + kg(E[k]) + '</td><td style="text-align:right;">' + kg(rec[k]) + ' (' + R[k][i] + '%)</td><td style="text-align:right;">' + (k === 3 ? 'n/a' : v.ban ? 'Exempt' : kg(con[k]) + ' (' + K[k][i] + '%)') + '</td></tr>' : '').join('') + '</tbody></table></div>' + (v.role === 'imp' ? '<p class="note" style="margin-top:12px">Recycled plastic inside imported packaging doesn’t count for importers. You meet that part with certificates.</p>' : '') + '</div>',
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['24.5 t', '15.93 t', '7.8 t', '₹1,22,500'] },
    { in: { packs: 1000000, g1: 0, g2: 0, g3: 10, pre: 0, yr: '27', role: 'prod', sup: 4 }, has: ['6 t', '3.6 t', '1 t (10%)'] },
    { in: { msme: 'small' }, has: ['Likely none'] },
  ],
  faqs: [
    ['My packaging supplier says they’ve registered. Am I covered?', 'Their registration covers what they owe as a producer. As the brand owner you have your own line for the packaging you put on the market. Ask for their registration number and the tonnes they supplied you, since both of you report it.'],
    ['Is a laminated pouch category II or III?', 'It depends on what’s in the layers. Plastic stuck to plastic is category II. Plastic with foil or paper is category III. Your converter’s spec sheet will list the layers. Moving a pouch to an all-plastic structure shifts it from III to II.'],
    ['Does recycled content apply to food packs?', 'It does unless a law or a compulsory Indian Standard bars recycled plastic for your pack, and you claim that in the annual return. Unmet 2025-26 targets for food-contact packs can be carried forward for up to three years, with at least a third done each year.'],
    ['Can I use rigid certificates to cover pouches?', 'No. CPCB said in January 2026 that certificates can’t be swapped between categories.'],
  ],
  sources: [
    { name: 'Gazette Tracker: Plastic Waste Management (Amendment) Rules 2026, G.S.R. 237(E), 31 March 2026', url: 'https://gazettetracker.com/g/CG-DL-E-31032026-271465' },
    { name: 'Press Information Bureau: categories and minimum recycling by year', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1884758' },
    { name: 'IndusDesk: who is covered, small-enterprise exclusion and 2026 changes', url: 'https://indusdesk.com/moefcc/plastic-packaging-epr/' },
    { name: 'Afleo: eligible quantity formulas for producers, importers and brand owners', url: 'https://afleo.com/epr-targets-producers-importers-brand-owners-plastic-waste-rules/' },
    { name: 'CPCB filing at the National Green Tribunal: compensation of ₹5,000 a tonne, higher for repeats', url: 'https://www.greentribunal.gov.in/sites/default/files/news_updates/912024.pdf' },
  ], checked: CHECKED,
  disclaimer: 'Your registration on the CPCB portal decides the final figures. We split factory waste across categories in proportion to sales. For category III, recycled content applies to the plastic layers only, so our figure is on the high side.',
  related: ['label-requirement-checker', 'fssai-licence-finder', 'dieline-generator', 'legal-metrology-font-size-calculator'],
  cta: ['Use less plastic to begin with', 'A lighter jar or an all-plastic pouch cuts your target every year. We look at that before we draw anything.'],
};
const r = sim(t);
const P = [['I, rigid', 'Jars, bottles, tubs, caps', '70%', '40%'], ['II, flexible', 'Pouches, sachets, films, carry bags', '50%', '10%'], ['III, mixed layers', 'Plastic with foil or paper', '50%', '5%'], ['IV, compostable', 'Compostable sheets and carry bags', '70%', 'None set']];
t.learn = `<h2>Who has to register for plastic EPR?</h2>
<p>Producers, importers and brand owners that put plastic packaging on the Indian market. Brand owners include online marketplaces and supermarket chains. Guides to the rules say micro and small brand owners are left out. Importers aren’t, whatever their size.</p>
<h2>Targets for 2026-27</h2>
${table(['Category', 'What it covers', 'Must be recycled', 'Recycled plastic in new packs'], P, 1)}
<p>The recycling share is a slice of your EPR quantity. The rest can go to other approved uses, such as energy recovery or road building. In 2027-28 rigid packs rise to 80% recycling and 50% recycled content.</p>
<h2>A quick example</h2>
<p>A brand sells 15 lakh jars a year. Each has 12 g of rigid plastic and a 4 g shrink sleeve. That’s 18 tonnes of rigid and 6 tonnes of flexible. Add half a tonne wasted on the filling line and the EPR quantity is ${r.h.num(r({}).raw.Q, 1)} tonnes.</p>
<p>Now make the jar 10 g instead of 12 g. You’d drop 3 tonnes a year from the target, and save the cost of the plastic as well.</p>`;
export default t;
