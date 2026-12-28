import { r2, inject, colCss } from './_print-helpers.mjs';

function compute(v, h) {
  const cm = v.unit === 'cm', D = [v.l, v.w, v.h], C = cm ? D : D.map(x => x * 2.54), I = cm ? D.map(x => x / 2.54) : D, kg = cm ? v.wt : v.wt / 2.2046226, lb = kg * 2.2046226;
  const vol = C[0] * C[1] * C[2], vi = I.map(x => Math.ceil(x - 1e-6)).reduce((a, b) => a * b, 1);
  const met = (n, d) => ({ n, d: `÷ ${d.toLocaleString('en-US')}`, dim: vol / d, kg: 1 }), us = (n, d, min) => ({ n, d: `÷ ${d}`, dim: min && vi <= min ? 0 : Math.ceil(vi / d - 1e-9), skip: min && vi <= min });
  const sets = {
    intl: [met('DHL Express', 5000), met('FedEx, international', 5000), met('Air freight, usual rule', 6000)],
    us: [us('FedEx', 139), us('UPS, daily rates', 139), us('UPS, retail counter rates', 166), us('USPS (over 1 cubic foot)', 139, 1728)],
    in: [met('Delhivery, surface and express', 5000), met('Blue Dart', 5000), met('DTDC air', 5000), met('DTDC surface', 4750)],
    own: [met('Your courier', Math.max(1, v.div))],
  }[v.where];
  const rows = sets.map(s => { const act = s.kg ? kg : Math.ceil(lb - 1e-9), u = s.kg ? 'kg' : 'lb', bill = Math.max(act, s.dim); return { ...s, u, act, bill, over: s.dim > act + 1e-9 }; });
  const a = rows[0], f = (x, u) => `${u === 'lb' ? h.num(x) : r2(x)} ${u}`, pay = a.bill - a.act, extra = a.act ? pay / a.act * 100 : 0;
  // tallest box that still bills on real weight
  const [c0, c1] = a.kg ? C : I.map(x => Math.ceil(x - 1e-6)), t0 = c0 * c1 ? a.act * +a.d.replace(/\D/g, '') / (c0 * c1) : 0, tall = a.kg ? (cm ? r2(t0) + ' cm' : r2(t0 / 2.54) + ' in') : (cm ? r2(Math.floor(t0) * 2.54) + ' cm' : Math.floor(t0) + ' in');
  return {
    headline: [{ label: `You pay for (${a.n})`, value: f(a.bill, a.u) }, { label: 'It really weighs', value: f(a.act, a.u) }],
    stats: [{ label: 'Weight worked out from size', value: a.skip ? 'Not used' : f(a.dim, a.u) }, { label: 'You pay extra for air', value: a.over ? f(pay, a.u) : 'None' }, { label: 'Billed weight in total', value: v.n > 1 ? `${h.num(v.n)} × ${f(a.bill, a.u)} = ${f(a.bill * v.n, a.u)}` : f(a.bill, a.u) }],
    verdict: !vol ? { tone: 'mid', text: 'Type all three box sizes.' } : a.over ? { tone: extra > 50 ? 'bad' : 'mid', text: `The box is bulky for its weight, so the size sets the price. Get the height down to about ${tall} and you’d pay for the real weight only.` } : { text: 'Your box is dense enough. The scale sets the price, not the size.' },
    html: `<div class="card"><h2>Courier by courier</h2><div class="scroll"><table class="lt" style="margin-bottom:0"><thead><tr><th>Courier</th><th>Divide by</th><th>From size</th><th>You pay for</th></tr></thead><tbody>${rows.map(r => `<tr><th>${r.n}</th><td>${r.d.slice(2)}</td><td>${r.skip ? 'Too small to apply' : f(r.dim, r.u)}</td><td><strong>${f(r.bill, r.u)}</strong></td></tr>`).join('')}</tbody></table></div><p class="note" style="margin-top:12px">${rows[0].kg ? 'Couriers usually round the final weight up to their next step, often 0.5 kg. That isn’t added here.' : 'Each side is rounded up to a whole inch and the weight to a whole pound, as these carriers do.'}</p></div>`,
  };
}

export default {
  slug: 'dimensional-weight-calculator', short: 'Volumetric weight calculator', card: 'See what DHL, FedEx, UPS, USPS and Indian couriers will really bill for your box.',
  group: 'ship', region: ['any', 'in', 'us', 'uk', 'eu', 'gulf'], currency: 'USD', locale: 'en-GB',
  title: 'Volumetric Weight Calculator: DHL, FedEx, UPS, Delhivery',
  desc: 'Work out volumetric or dimensional weight in cm or inches for DHL, FedEx, UPS, USPS, Delhivery, Blue Dart and DTDC, and see how small the box must get.',
  h1: ['Volumetric weight', 'calculator.'],
  intro: 'Couriers charge for the space your box takes or for its weight, whichever is higher. Find out which one you’re paying for.',
  style: colCss + '.lt{font-size:15px}',
  inputs: [
    { legend: 'Your box', fields: [
      { id: 'unit', label: 'Units', type: 'select', value: 'cm', options: [['cm', 'Centimetres and kilograms'], ['in', 'Inches and pounds']] },
      { id: 'l', label: 'Length', help: 'Outside, at the widest point', type: 'number', value: 30, min: 0, max: 500 },
      { id: 'w', label: 'Width', type: 'number', value: 25, min: 0, max: 500 },
      { id: 'h', label: 'Height', type: 'number', value: 20, min: 0, max: 500 },
      { id: 'wt', label: 'Weight on the scale', type: 'number', value: 1.8, min: 0, max: 2000 },
      { id: 'n', label: 'Number of parcels', type: 'number', value: 1, min: 1, max: 100000 },
    ] },
    { legend: 'Who carries it', fields: [
      { id: 'where', label: 'Couriers to compare', type: 'select', value: 'intl', options: [['intl', 'International express and air'], ['us', 'Inside the US'], ['in', 'Inside India'], ['own', 'Another courier, I know the divisor']] },
      { id: 'div', label: 'Your courier’s divisor (cm³ per kg)', help: 'It’s in your rate contract', type: 'number', value: 4000, min: 1000, max: 10000, show: v => v.where === 'own' },
    ] },
  ],
  compute: inject(compute, r2),
  tests: [
    { in: {}, has: ['3 kg', '1.8 kg', '1.2 kg', '12 cm', '2.5 kg'] }, // 15000/5000; 15000/6000; 1.8×5000/750
    { in: { where: 'in' }, has: ['3.16 kg'] }, // 15000/4750
    { in: { unit: 'in', where: 'us', l: 12, w: 10, h: 8, wt: 3 }, has: ['7 lb', '6 lb', '3 in and', 'Too small to apply'] }, // 960/139 = 6.9; 960/166 = 5.8
    { in: { unit: 'in', where: 'us', l: 16.2, w: 12, h: 10, wt: 5 }, has: ['15 lb', '13 lb'] }, // 17×12×10 = 2040; /139 = 14.7; /166 = 12.3
    { in: { where: 'own', div: 4000 }, has: ['3.75 kg'] },
  ],
  learn: `<h2>The formula, with real numbers</h2>
<p>Multiply length by width by height in centimetres, then divide by 5,000. A 30 × 25 × 20 cm box is 15,000 cubic centimetres, so it counts as 3 kg. If the scale says 1.8 kg, an express courier bills you for 3 kg. You’ve paid for 1.2 kg of air.</p>
<p>In inches and pounds the usual divisor is 139. A 12 × 10 × 8 inch box is 960 cubic inches, which gives 6.9 and rounds up to 7 lb.</p>
<h2>Which divisor does each courier use?</h2>
<p>A smaller divisor means a bigger bill. DTDC divides surface parcels by 4,750, so that 3 kg box becomes 3.16 kg. UPS uses 166 at its retail counters and 139 on daily account rates. USPS moved from 166 to 139 in July 2026, but it only applies the rule to rectangular parcels bigger than one cubic foot, which is 1,728 cubic inches. Large accounts can often negotiate the divisor, and hardly any small brand thinks to ask.</p>
<h2>What to do about it as a brand</h2>
<ul><li>Shrink the tallest side first. On the box above, going from 20 to 12 cm wipes out the whole surcharge.</li><li>Test your outer box against your best-selling order, not your biggest one.</li><li>Rethink the pack itself. A squat pouch, a shorter carton or a lid that nests can save more over a year than a cheaper courier.</li><li>Under 1 kg, try a flyer bag. Delhivery’s own help page says flyers up to 1 kg are billed on real weight only.</li></ul>`,
  faqs: [
    ['Is volumetric weight the same as dimensional weight?', 'Yes. “Dimensional” or “DIM” weight is the American name. The idea is the same, only the units and the divisor change.'],
    ['Do I measure the product or the shipping box?', 'The outside of the shipping box, including any bulge. Couriers scan it with a laser, so a box that swells 1 cm in the middle is billed at the swollen size.'],
    ['Does it matter which side I call the height?', 'Not for the bill, because all three sides are multiplied together. It matters for handling, so keep the arrows on the box pointing the way your product should stand.'],
    ['How do I argue with a wrong weight charge?', 'Keep a photo of the packed box on a scale with a tape measure against each side, taken for every box size you use. Raise it within the courier’s dispute window, which is often short.'],
  ],
  sources: [
    { name: 'DHL Express: volumetric weight', url: 'https://www.dhl.com/discover/en-sg/ship-with-dhl/start-shipping/how-to-calculate-dhl-volumetric-weight' },
    { name: 'UPS: package dimensions and weight', url: 'https://www.ups.com/us/en/support/shipping-support/shipping-dimensions-weight' },
    { name: 'USPS Domestic Mail Manual 223', url: 'https://pe.usps.com/text/dmm300/223.htm' },
    { name: 'US Federal Register: USPS change of July 2026', url: 'https://www.govinfo.gov/content/pkg/FR-2026-05-15/html/2026-09785.htm' },
    { name: 'Carrier rule tracker, used for FedEx and air freight', url: 'https://boxvolumecalculator.com/dim-weight-rule-changes.html' },
    { name: 'Delhivery: volumetric weight', url: 'https://help.delhivery.com/docs/calculating-volumetric-weight' },
    { name: 'DTDC: volumetric weight', url: 'https://dtdc.in/volumetric-weight.asp' },
    { name: 'ClickPost: Blue Dart charges', url: 'https://www.clickpost.ai/blog/blue-dart-courier-charges' },
  ],
  checked: '29 December 2026',
  disclaimer: 'Your own contract can set a different divisor or rounding step. FedEx and Blue Dart figures come from third-party trackers because their own pages couldn’t be opened when we checked.',
  related: ['carton-and-pallet-calculator', 'container-load-calculator', 'dieline-generator', 'packaging-cost-per-unit-calculator'],
  cta: ['Stop shipping air', 'We design the pack and the shipping box as one job, so your product arrives safe and your courier bill drops.'],
};
