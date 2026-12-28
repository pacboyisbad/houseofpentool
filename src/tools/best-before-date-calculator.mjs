import { inject, colCss } from './_print-helpers.mjs';

function compute(v, h) {
  const p = String(v.made || '').split('-').map(Number), ok = p.length === 3 && p[0] > 1990 && p[0] < 2100, D = 864e5, p2 = n => String(n).padStart(2, '0'), M = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  if (!ok) return { headline: [{ label: 'Date', value: 'Pick a date' }], verdict: { tone: 'mid', text: 'Choose the day you packed the product.' } };
  const a = Date.UTC(p[0], p[1] - 1, p[2]), n = Math.round(v.life); let e;
  if (v.per === 'd') e = a + n * D; else if (v.per === 'w') e = a + n * 7 * D;
  else { const k = p[1] - 1 + n * (v.per === 'y' ? 12 : 1), y = p[0] + Math.floor(k / 12), m = ((k % 12) + 12) % 12, last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); e = Date.UTC(y, m, Math.min(p[2], last)); }
  if (v.incl && n > 0) e -= D;
  const E = new Date(e), days = Math.round((e - a) / D), dd = p2(E.getUTCDate()), mm = p2(E.getUTCMonth() + 1), Y = E.getUTCFullYear(), yy = p2(Y % 100), mn = M[E.getUTCMonth()];
  const eom = new Date(Date.UTC(Y, E.getUTCMonth() + 1, 0)).getUTCDate() === E.getUTCDate(), prev = new Date(Date.UTC(Y, E.getUTCMonth(), 0)), L = eom ? E : prev, lmn = M[L.getUTCMonth()], ly = L.getUTCFullYear(), endY = E.getUTCMonth() === 11 && E.getUTCDate() === 31 ? Y : Y - 1;
  const three = Date.UTC(p[0], p[1] + 2, Math.min(p[2], new Date(Date.UTC(p[0], p[1] + 3, 0)).getUTCDate())), y18 = Date.UTC(p[0], p[1] - 1 + 18, Math.min(p[2], new Date(Date.UTC(p[0], p[1] - 1 + 19, 0)).getUTCDate())), short = e <= three;
  const mk = `${p2(p[2])}/${p2(p[1])}/${p2(p[0] % 100)}`, doy = Math.round((a - Date.UTC(p[0], 0, 0)) / D), lot = `L${p2(p[0] % 100)}${String(doy).padStart(3, '0')}${(v.line || '').replace(/[^\w-]/g, '').slice(0, 6).toUpperCase()}`;
  const F = {
    in: { lines: [`PKD ${mk}`, `USE BY ${dd}/${mm}/${yy}`, `BATCH ${lot}`], why: short ? 'India: up to three months of life needs day, month and year.' : `India: over three months, month and year is enough (${mn} ${Y}), but the full date is allowed and clearer. The packing date and the use by date must sit together.` },
    eu: { lines: [e <= three ? `BEST BEFORE ${dd} ${mn}` : e <= y18 ? `BEST BEFORE END ${lmn} ${ly}` : `BEST BEFORE END ${endY}`, lot], why: e <= three ? 'EU and UK: under three months, day and month is enough.' : `EU and UK: ${e <= y18 ? 'from 3 to 18 months, month and year is enough' : 'over 18 months, the year alone is enough'}. Printing “${dd} ${mn} ${Y}” with “Best before” is fine too${e <= y18 ? eom ? '' : `, and saves you the ${E.getUTCDate()} days we had to round down` : ''}.` },
    us: { lines: [`BEST IF USED BY ${mn} ${dd} ${Y}`, `LOT ${lot.slice(1)}`], why: 'US: federal law doesn’t require a date except on infant formula. If you print one, USDA suggests this wording. Spell the month so nobody mixes up day and month.' },
    gulf: { lines: short ? [`PRO ${p2(p[2])}/${p2(p[1])}/${p[0]}`, `EXP ${dd}/${mm}/${Y}`, lot] : [`PRO ${p2(p[2])}/${p2(p[1])}/${p[0]}`, `EXP ${L === E ? mm : p2(L.getUTCMonth() + 1)}/${ly}`, lot], why: short ? 'Gulf: under three months, use day, month, year. A production date is required, and the wording must appear in Arabic too.' : 'Gulf: over three months, month and year, counted to the end of that month. A production date is required, and the wording must appear in Arabic too.' },
  }[v.mkt];
  const shop = Math.max(0, days - v.trip), left = days > 0 ? shop / days * 100 : 0, long = E.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return {
    headline: [{ label: 'Last date', value: long }, { label: 'Life left when it reaches the shop', value: `${h.num(shop)} days` }],
    stats: [{ label: 'Total life', value: `${h.num(days)} days` }, { label: 'Share left for shop and shopper', value: h.pct(left, 0) }, { label: 'Batch code', value: lot }],
    verdict: days <= 0 ? { tone: 'bad', text: 'Give the product at least a day of life.' } : left < 66 ? { tone: 'mid', text: 'A third or more of its life is gone before the shop gets it. Many buyers will push back, so ship sooner or ask what they accept.' } : { text: 'Plenty of life left for the shop to sell it.' },
    html: `<div class="card"><h2>What to print on the pack</h2><div class="stamp">${F.lines.map(l => `<div>${h.esc(l)}</div>`).join('')}</div><p class="note" style="margin-top:14px">${F.why}</p></div>`,
  };
}

export default {
  slug: 'best-before-date-calculator', short: 'Best before date calculator', card: 'Work out the date, the right format for each country and a batch code for your pack.',
  group: 'law', region: ['any', 'in', 'us', 'uk', 'eu', 'gulf'], currency: 'USD', locale: 'en-GB',
  title: 'Best Before Date Calculator with Batch Code and Format',
  desc: 'Add shelf life to your packing date and get the last date, the correct date format for India, EU, UK, US and Gulf labels, and a batch code you can trace.',
  h1: ['Best before date', 'calculator.'],
  intro: 'Pick the packing date and the shelf life. You’ll get the last date, the exact lines to stamp on the pack for your market, and a batch code.',
  style: colCss + '#made{font-size:13.5px;padding:8px 6px}.heads b{font-size:clamp(19px,2vw,28px)}.stamp{margin-top:14px;border:3px solid #000;background:#fef9c3;padding:18px 20px;font:700 19px/1.5 "Courier New",monospace;color:#000;overflow-wrap:anywhere}',
  inputs: [
    { legend: 'Your batch', fields: [
      { id: 'made', label: 'Packed on', type: 'date', value: '2026-12-29' },
      { id: 'life', label: 'Shelf life', help: 'From your lab test, not a guess', type: 'number', value: 6, min: 0, max: 3650, step: 1 },
      { id: 'per', label: 'Counted in', type: 'select', value: 'm', options: [['d', 'Days'], ['w', 'Weeks'], ['m', 'Months'], ['y', 'Years']] },
      { id: 'incl', label: 'Packing day counts as day one', help: 'Makes the last date one day earlier', type: 'check', value: false },
      { id: 'line', label: 'Line, shift or machine (optional)', help: 'Goes on the end of the batch code', type: 'text', value: 'A' },
    ] },
    { legend: 'Where it’s sold', fields: [
      { id: 'mkt', label: 'Market', type: 'select', value: 'in', options: [['in', 'India'], ['eu', 'EU or UK'], ['us', 'United States'], ['gulf', 'UAE, Saudi and Gulf']] },
      { id: 'trip', label: 'Days before it reaches the shop', help: 'Your warehouse, transport and the distributor’s', type: 'number', value: 30, min: 0, max: 2000, step: 1 },
    ] },
  ],
  compute,
  mount(out, h, run) { const e = document.getElementById('made'), d = new Date(); if (e) { e.defaultValue = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; } },
  tests: [
    { in: {}, has: ['29 June 2027', '182 days', '152 days', 'L26363A', 'USE BY 29/06/27', 'PKD 29/12/26'] }, // 29 Dec is day 363
    { in: { made: '2027-01-31', life: 1 }, has: ['28 February 2027'] },
    { in: { made: '2028-01-31', life: 1, incl: true }, has: ['28 February 2028'] }, // leap year: 29 Feb, less a day
    { in: { mkt: 'eu' }, has: ['BEST BEFORE END MAY 2027'] }, // 29 June isn’t month end, so round down
    { in: { mkt: 'eu', life: 60, per: 'd' }, has: ['BEST BEFORE 27 FEB'] },
    { in: { mkt: 'eu', life: 2, per: 'y' }, has: ['BEST BEFORE END 2027'] },
    { in: { mkt: 'us' }, has: ['BEST IF USED BY JUN 29 2027'] },
    { in: { mkt: 'gulf' }, has: ['EXP 05/2027', 'PRO 29/12/2026'] },
  ],
  learn: `<h2>Date formats, country by country</h2>
<div class="scroll"><table class="lt"><thead><tr><th>Market</th><th>Short life</th><th>Longer life</th></tr></thead><tbody>
<tr><th>India (FSSAI)</th><td>Up to 3 months: DD/MM/YY</td><td>Month and year, or the full date. Packing date and use by date are both required</td></tr>
<tr><th>EU and UK</th><td>Under 3 months: day and month</td><td>3 to 18 months: “Best before end” month and year. Over 18 months: year is enough</td></tr>
<tr><th>United States</th><td colspan="2">No federal rule except for infant formula. USDA suggests “Best if used by”</td></tr>
<tr><th>Gulf (GSO 9)</th><td>Under 3 months: day, month, year</td><td>Month and year, up to the end of that month. Production date required</td></tr></tbody></table></div>
<h2>The rounding trap</h2>
<p>Pack on 29 December 2026 with six months of life and the last safe date is 29 June 2027. If your EU label says “Best before end June 2027”, you’ve promised one extra day. With other dates it could be 30. When you print only the month, round down to the last full month, so here it’s May 2027. Or print the full date and lose nothing.</p>
<h2>Best before or use by?</h2>
<p>“Best before” is about quality. After it, the biscuit may be a bit soft. In the EU and UK, “use by” is about safety and belongs on food that can make someone ill, such as fresh meat or chilled ready meals. India works differently: the expiry or use by date is the one you must print, and “best before” is an optional extra.</p>
<h2>A batch code you can read back</h2>
<p>We build it from the year and the day number. L26363A means 2026, day 363, line A. When someone complains, you know the day and the line in five seconds and can pull that batch only. Keep a sample from each batch until its date has passed.</p>`,
  faqs: [
    ['Can I decide the shelf life myself?', 'You can pick a number, but you need proof behind it. Ask a food lab for a shelf-life study on the finished product in its final pack. The same recipe can last much longer or shorter in a different film.'],
    ['Which foods don’t need a date?', 'The lists overlap across the EU, UK and India: fresh unpeeled fruit and vegetables, wine, drinks with 10% alcohol or more, vinegar, salt, solid sugar and chewing gum. Check the exact wording for yours, because each list has its own limits.'],
    ['Where should the date go on the pack?', 'Leave a clear, unvarnished, light-coloured box for it, away from seals and folds. Inkjet won’t stick to gloss varnish, and black code vanishes on a dark pack.'],
    ['What about 12/06/27?', 'An American reads that as 6 December, everyone else as 12 June. If the pack travels, write the month in letters.'],
  ],
  sources: [
    { name: 'FSSAI: Labelling and Display Regulations, version IX (December 2026)', url: 'https://www.fssai.gov.in/docs/food-law/regulations/Comp_Labelling_Display_Version_IX_04_12_2026.pdf' },
    { name: 'EU and UK: Regulation 1169/2011, Annex X on dates', url: 'https://legislation.gov.uk/eur/2011/1169/annex/X/division/1' },
    { name: 'EU and UK: Regulation 1169/2011, Article 24 on use by dates', url: 'https://legislation.gov.uk/eur/2011/1169/article/24/data.pdf' },
    { name: 'USDA FSIS: food product dating', url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/food-product-dating' },
    { name: 'GSO 9:2013, Gulf labelling standard', url: 'https://servicio.mapama.gob.es/cexgan/DocumentacionPublica/GSO-9-2013-E.pdf' },
  ],
  checked: '29 December 2026',
  disclaimer: 'This does the date sums and shows common formats. It can’t tell you if your food is safe for that long. Some products have extra rules, so confirm the label with someone qualified in your market.',
  related: ['packaging-type-size-calculator', 'gulf-shelf-life-checker', 'label-requirement-checker', 'reorder-point-calculator'],
  cta: ['Space for the boring bits', 'We leave a proper home for dates, batch codes and barcodes, so nothing gets stamped over your design.'],
};
