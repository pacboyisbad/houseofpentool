import { n, s, c, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'food-export-price-calculator', short: 'Food export price calculator (EXW, FOB, CIF)',
  card: 'Go from factory cost to EXW, FOB and CIF, then see the price on a shelf in Dubai.',
  group: 'ship', region: ['in', 'gulf'], currency: 'INR', locale: 'en-IN', color: 'lime',
  title: 'Export Price Calculator: EXW, FOB, CIF from India',
  desc: 'Work out EXW, FOB and CIF prices for food exports from India, per pack and per shipment, plus duty, VAT and the likely shelf price in the UAE.',
  h1: ['Food export', 'price calculator.'],
  intro: 'Fill in one shipment. You’ll get the EXW, FOB and CIF price to quote per pack, and what your buyer’s shelf price could end up at.',
  inputs: [
    { legend: 'Your product', fields: [ n('qty', 'Packs in the shipment', 12000, { min: 1 }), n('cost', 'Cost per pack (₹)', 48), n('pk', 'Export carton and label cost per pack (₹)', 4), n('mar', 'Profit you want (% of EXW price)', 20, { max: 90 }) ] },
    { legend: 'Getting it on the ship (₹, whole shipment)', fields: [ n('inl', 'Truck to the port', 22000), n('doc', 'Customs clearance and paperwork', 9000), n('port', 'Port handling and loading', 14000), n('cert', 'Tests and certificates', 8000), n('inc', 'Export incentives you’ll pass on (₹)', 0, { help: 'Leave 0 to keep them as a cushion' }) ] },
    { legend: 'Freight and insurance', fields: [ n('usd', '₹ for 1 US dollar', 92, { help: 'Type today’s rate' }), n('fr', 'Sea freight (US$)', 450), n('ins', 'Insurance rate (%)', 0.3, { max: 20 }) ] },
    { legend: 'On the shelf in the UAE', fields: [ n('aed', '₹ for 1 dirham', 25, { help: 'Type today’s rate' }), n('duty', 'Import duty (% of CIF)', 5, { max: 200, help: 'Can be lower with an India-UAE trade deal certificate' }), n('land', 'Clearance and delivery there (AED)', 1500), n('imp', 'Importer’s margin (% of their price)', 25, { max: 90 }), n('ret', 'Retailer’s margin (% of their price)', 30, { max: 90 }) ] },
  ],
  compute(v, h) {
    const R = (x, d) => h.money(x, 'INR', d == null ? 2 : d), D = x => h.money(x, 'USD', 3), A = x => h.money(x, 'AED', 2), q = v.qty, usd = v.usd || 1, aed = v.aed || 1;
    const exw = (v.cost + v.pk) / (1 - v.mar / 100) * q, add = v.inl + v.doc + v.port + v.cert - v.inc, fob = exw + add, fr = v.fr * usd, cfr = fob + fr, cif = cfr / (1 - 1.1 * v.ins / 100), ins = cif - cfr;
    const du = cif * v.duty / 100, landed = (cif + du) / aed + v.land, ip = landed / (1 - v.imp / 100), rp = ip / (1 - v.ret / 100), shelf = rp * 1.05, prof = (v.cost + v.pk) * q * (v.mar / (100 - v.mar));
    const row = (l, x) => '<tr><td>' + l + '</td><td>' + R(x / q) + '</td><td style="text-align:right">' + D(x / usd / q) + '</td><td style="text-align:right">$' + h.num(x / usd) + '</td></tr>';
    return {
      raw: { exw, fob, cif, shelf: shelf / q, prof },
      headline: [{ label: 'FOB price per pack', value: D(fob / usd / q) }, { label: 'CIF price per pack', value: D(cif / usd / q) }],
      stats: [{ label: 'EXW per pack', value: D(exw / usd / q) }, { label: 'Your profit on the shipment', value: R(prof, 0) }, { label: 'UAE shelf price, VAT in', value: A(shelf / q) }, { label: 'Shelf price vs your EXW', value: (exw ? h.num(shelf * aed / exw, 1) : '0') + '×' }, { label: 'Insurance for the shipment', value: '$' + h.num(ins / usd) }, { label: 'Freight as % of CIF', value: h.pct(cif ? fr / cif * 100 : 0) }],
      verdict: cif && fr / cif > .15 ? { tone: 'mid', text: 'Freight is ' + h.pct(fr / cif * 100, 0) + ' of your CIF price. A fuller load, or a lighter pack, will move your price more than haggling over your margin.' } : { text: 'Quote FOB and CIF side by side, name the port, and put a date on the freight rate. It’s the part that moves.' },
      bars: { title: 'What makes up the UAE shelf price', items: [{ label: 'Your cost and profit (EXW)', value: exw / aed, keep: true }, { label: 'To the ship', value: Math.max(0, add) / aed }, { label: 'Freight and insurance', value: (cif - fob) / aed }, { label: 'Duty and clearance', value: landed - cif / aed }, { label: 'Importer', value: ip - landed }, { label: 'Retailer', value: rp - ip }, { label: 'VAT', value: shelf - rp }] },
      html: '<div class="card"><h2>Your quote</h2><div class="scroll"><table class="rows"><tbody><tr class="t"><td></td><td>₹ a pack</td><td style="text-align:right">US$ a pack</td><td style="text-align:right">Shipment</td></tr>' + row('EXW (your factory)', exw) + row('FOB (on the ship)', fob) + row('CFR (freight paid)', cfr) + row('CIF (freight and insurance)', cif) + '</tbody></table></div></div>',
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['$0.755', '$0.795', '₹1,56,000', '6.39'] },
    { in: { qty: 100, cost: 80, pk: 0, mar: 20, inl: 1000, doc: 0, port: 0, cert: 0, usd: 100, fr: 10, ins: 0 }, has: ['$1.000', '$1.100', '$1.200'] }, // 100, 110, 120 rupees
  ],
  faqs: [
    ['Which price should I quote a new buyer?', 'FOB is a good start. You control everything up to the port and the buyer picks the shipping. Small buyers often ask for CIF because it’s one number. If you quote CIF, add an expiry date, since you carry the risk of freight going up.'],
    ['Why is insurance worked out on 110%?', 'Under CIF the seller has to insure at least 110% of the invoice value, on basic cover known as Clauses C. The extra 10% covers the buyer’s costs if goods are lost. Glass jars usually need wider cover, so ask for it.'],
    ['Who takes the loss if the goods are damaged at sea under CIF?', 'The buyer. Risk passes when goods are loaded in India, even though you paid the freight. They claim on the policy you bought, so send them the certificate.'],
    ['Will the UAE charge duty on Indian food?', 'The standard duty is 5% of CIF. The India-UAE trade deal brings it down for most goods if they meet its origin rules and carry the right certificate. Ask your clearing agent for the rate on your HS code, then change the duty box.'],
  ],
  sources: [
    { name: 'UAE Government portal: 5% customs duty on CIF value', url: 'https://u.ae/en/information-and-services/finance-and-investment/clearing-the-customs-and-paying-customs-duty/rate-of-customs-duty-' },
    { name: 'NSEZ, Government of India: India-UAE CEPA questions and answers', url: 'https://www.nsez.gov.in/Resources/Trade/FAQs%20on%20CEPA.pdf' },
    { name: 'ICC Academy: insurance cover under CIF and CIP', url: 'https://academy.iccwbo.org/incoterms/article/incoterms-2020-cip-or-cif/' },
    { name: 'Trade Finance Global: CIF, 110% cover and where risk passes', url: 'https://www.tradefinanceglobal.com/freight-forwarding/incoterms/cif-price-cost-insurance-and-freight/' },
    { name: 'Asia Pro: importer margins of 20% to 35% and retailer margins of 25% to 40% in the UAE', url: 'https://asiapro-distribution.com/supermarkets-in-dubai-and-the-uae-chains-buyers-and-how-imported-brands-get-listed/' },
    { name: 'News On AIR: RoDTEP extended to 31 December 2026', url: 'https://newsonair.gov.in/government-extends-rodtep-scheme-upto-31st-december-2026/' },
  ], checked: CHECKED,
  disclaimer: 'Freight, handling, insurance and exchange rates are examples, not live rates. Get quotes and type them in.',
  related: ['gulf-shelf-life-checker', 'uae-food-label-checklist', 'noon-profit-calculator-uae', 'amazon-ae-profit-calculator'],
  cta: ['Export packs need their own artwork', 'Arabic text, different claims, a new barcode panel. We’ll adapt your Indian pack so it’s ready before the buyer asks.'],
};
const r = sim(t), k = r({}), D = x => r.h.money(x, 'USD', 3);
t.learn = `<h2>EXW, FOB and CIF in plain words</h2>
<ul class="dots"><li><b>EXW:</b> the buyer collects from your factory. Your cost, export carton and profit.</li><li><b>FOB:</b> EXW plus the truck, customs papers, tests and loading. The goods are on the ship.</li><li><b>CIF:</b> FOB plus sea freight and insurance to the buyer’s port.</li></ul>
<h2>Working out the example</h2>
<ol><li>₹48 to make and ₹4 for the export carton is ₹52. For a 20% profit on the selling price, divide by 0.80. EXW is ₹65.</li><li>12,000 packs share ₹53,000 of truck, papers, port and tests, which is ₹4.42 each. FOB is ₹69.42.</li><li>Freight of US$450 at ₹92 is ₹41,400, or ₹3.45 a pack.</li><li>Insurance is charged on 110% of CIF, so divide by 1 − (1.1 × 0.3%). CIF comes to ₹${r.h.num(k.raw.cif / 12000, 2)}, about ${D(k.raw.cif / 12000 / 92)}.</li></ol>
<h2>Shipment size changes your price</h2>
<p>Same costs, same freight bill, different number of packs:</p>
${table(['Packs shipped', 'FOB', 'CIF', 'UAE shelf price'], [3000, 6000, 12000, 24000].map(q => { const x = r({ qty: q }); return [r.h.num(q), D(x.raw.fob / 92 / q), D(x.raw.cif / 92 / q), r.h.money(x.raw.shelf, 'AED', 2)]; }))}
<p>Buyers check the last column first. If your pack lands at AED 9 beside one at AED 6, no FOB discount will rescue it.</p>
<h2>Export incentives</h2>
<p>RoDTEP refunds a small share of export value, with the rate set by HS code. The last extension we found runs only to 31 December 2026, so check whether it’s been renewed. We leave it out unless you add it, and your quote shouldn’t rely on it.</p>`;
export default t;
