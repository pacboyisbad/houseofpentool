import { inject, cash, curField, drawCss } from './_print-helpers.mjs';

function compute(v, h) {
  const z = { 90: 1.2816, 95: 1.6449, 98: 2.0537, 99: 2.3263 }[v.svc], day = v.month / 30, sd = day * v.swing / 100, L = v.lead, sL = v.late / 2;
  // demand and delivery both wobble
  const safe = Math.ceil(z * Math.sqrt(L * sd * sd + day * day * sL * sL) - 1e-9), during = Math.ceil(day * L - 1e-9), rop = during + safe, have = v.stock + v.due, left = day ? v.stock / day : Infinity, wait = day ? (have - rop) / day : Infinity;
  const q = Math.max(v.moq, 0), months = v.month ? q / v.month : 0, cash_ = q * v.cost, now = have <= rop, out = v.due <= 0 && left < L;
  const T = Math.max(L * 2, 30), top = Math.max(rop + q, have, 1) * 1.08, X = d => 56 + d / T * 560, Y = s => 246 - Math.max(0, s) / top * 215, f = x => x.toFixed(1), at = Math.min(T, Math.max(0, isFinite(wait) ? wait : T)), lvl = Math.max(0, have - day * at), arr = Math.min(T, at + L), low = Math.max(0, lvl - day * (arr - at));
  const svg = `<svg viewBox="0 0 640 280" role="img" aria-label="Stock falling, reorder point and delivery" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="13" font-weight="700" fill="#0f172a"><rect x="56" y="${f(Y(safe))}" width="560" height="${f(246 - Y(safe))}" fill="#fecdd3"/><path d="M56 20V246H616" fill="none" stroke="#000" stroke-width="2"/><path d="M56 ${f(Y(rop))}H616" stroke="#d61f8d" stroke-width="2" stroke-dasharray="6 4"/><path d="M${f(X(0))} ${f(Y(have))}L${f(X(arr))} ${f(Y(low))}${arr < T ? `V${f(Y(low + q))}L616 ${f(Y(low + q - day * (T - arr)))}` : ''}" fill="none" stroke="#0369a1" stroke-width="4"/><text x="610" y="${f(Y(rop) - 7)}" text-anchor="end" fill="#a3125f">Order again at ${h.num(rop)}</text>${safe ? `<text x="64" y="${f(Math.min(240, (Y(safe) + 246) / 2 + 5))}">Safety stock ${h.num(safe)}</text>` : ''}<text x="56" y="266">Today</text><text x="616" y="266" text-anchor="end">Day ${h.num(T)}</text></svg>`;
  return {
    headline: [{ label: 'Order again when you’re down to', value: `${h.num(rop)} packs` }, { label: 'That’s', value: !day ? '–' : now ? 'Now' : `in ${h.num(Math.floor(wait))} days`, bad: now && !!day }],
    stats: [{ label: 'You use each day', value: h.num(day, 1) }, { label: 'Used while you wait', value: h.num(during) }, { label: 'Safety stock', value: h.num(safe) }, { label: 'Stock lasts', value: isFinite(left) ? `${h.num(Math.floor(left))} days` : '–' }, { label: 'One order lasts', value: months ? `${h.num(months, 1)} months` : '–' }, { label: 'Cash tied up in one order', value: cash(cash_, v.cur) }],
    verdict: !day ? { tone: 'mid', text: 'Type how many you use in a month.' } : out ? { tone: 'bad', text: `You’ll run out about ${h.num(Math.ceil(L - left))} days before a new order lands. Order today and ask for a part delivery.` } : now ? { tone: 'mid', text: 'You’re at or below the reorder point. Place the order today.' } : months > 6 ? { tone: 'mid', text: `One order is ${h.num(months, 1)} months of packs. If your label, price or recipe might change before then, ask for a smaller run.` } : { text: 'You’ve got time. Put the reorder date in your calendar now.' },
    html: `<div class="card dg"><h2>What happens to your stock</h2><div>${svg}</div></div>`,
  };
}

export default {
  slug: 'reorder-point-calculator', short: 'Packaging reorder point calculator', card: 'Know when to order the next lot of pouches, boxes or stock before you run out.',
  group: 'ship', region: ['any'], color: 'sun', currency: 'INR', locale: 'en-IN',
  title: 'Reorder Point Calculator for Packaging and Stock',
  desc: 'Find when to reorder pouches, boxes or finished stock. Uses monthly use, printer lead time and delays to set safety stock and show the days you have left.',
  h1: ['Reorder point', 'calculator.'],
  intro: 'A brand can stop selling because it ran out of empty pouches. Put in how fast you use them and how long the printer takes, and you’ll know when to call.',
  style: drawCss,
  inputs: [
    { legend: 'How fast it goes', fields: [
      { id: 'month', label: 'Packs you use in a month', type: 'number', value: 3000, min: 0 },
      { id: 'swing', label: 'How much daily use jumps around (%)', help: '20 for steady sales, 50 or more if you run offers', type: 'number', value: 40, min: 0, max: 300 },
    ] },
    { legend: 'How long it takes', fields: [
      { id: 'lead', label: 'Days from order to delivery', help: 'Artwork check, printing and transport', type: 'number', value: 25, min: 0, max: 365 },
      { id: 'late', label: 'Days late when it goes wrong', type: 'number', value: 7, min: 0, max: 200 },
      { id: 'svc', label: 'How sure do you want to be?', type: 'select', numeric: true, value: 95, options: [[90, '90% of the time'], [95, '95% of the time'], [98, '98% of the time'], [99, '99% of the time']] },
    ] },
    { legend: 'Where you are now', fields: [
      { id: 'stock', label: 'Packs in stock', type: 'number', value: 4200, min: 0 },
      { id: 'due', label: 'Already on order', type: 'number', value: 0, min: 0 },
      { id: 'moq', label: 'Packs you order each time', type: 'number', value: 10000, min: 0 },
      { id: 'cost', label: 'Cost per pack', type: 'number', value: 6, min: 0 },
      curField('INR'),
    ] },
  ],
  compute: inject(compute, cash),
  tests: [
    { in: {}, has: ['3,164 packs', 'in 10 days', '"664"', '42 days', '₹60,000'] }, // 100 a day × 25 + 1.6449 × √(25×40² + 100²×3.5²) = 2500 + 663.1, rounded up
    { in: { stock: 1500 }, has: ['run out about 10 days'] },
    { in: { swing: 0, late: 0 }, has: ['2,500 packs'] },
  ],
  learn: `<h2>The formula in plain words</h2>
<p>Reorder point = what you’ll use while you wait + a cushion for bad luck.</p>
<p>In the example you use 3,000 pouches a month, so 100 a day. The printer takes 25 days, and you’ll go through 2,500 in that time. The cushion comes to 664. Order again when 3,164 are left. With 4,200 in the room today, that’s about ten days away.</p>
<h2>Where the cushion comes from</h2>
<p>Two things can go wrong: you sell faster than usual, or the delivery is late. Safety stock covers both together. We treat your “days late” figure as a bad case that happens about one time in twenty, and combine it with how much your daily sales jump around. Asking for 99% certainty instead of 95% raises the cushion by roughly 40%, so pick it only for packs you truly can’t run short of.</p>
<h2>Count the hidden days in printing</h2>
<p>Printers quote press time. Your real wait is longer. Add the days for artwork checks, proof approval, plates, film or board delivery, finishing, curing and the truck. For a first order with a new printer, add a week and see how they do. A reprint with no changes goes faster, and that’s one more reason to stop fiddling with the artwork.</p>
<h2>Before you order a year’s worth</h2>
<p>A bigger run costs less per pouch, but look at how many months it lasts. Label rules change, prices change, and a pouch with last year’s address is scrap. Past about six months of stock, a cheaper unit price often isn’t cheaper.</p>`,
  faqs: [
    ['How do I work out how much my sales jump around?', 'Write down daily use for a month. If the average is 100 and most days fall between 60 and 140, that’s 40%. If you only sell to a few shops in big lots, use 80% or more.'],
    ['Does this work for finished goods too?', 'Yes. Put in your production lead time and the cost of a finished pack. For food, make sure one order doesn’t last longer than its shelf life allows.'],
    ['What about flavours?', 'Run each flavour on its own. The slow one is usually the problem, since the printer’s minimum could be a year of stock for it.'],
    ['I’m about to run out. What now?', 'Ask the printer to ship the first part of the run early. Or buy plain stock pouches and print labels locally for a few days. It’s not pretty, but an empty shelf spot is hard to win back.'],
  ],
  sources: [], checked: '29 December 2026',
  disclaimer: 'Safety stock uses the usual textbook formula and assumes ups and downs are roughly even. Festivals and big listings aren’t, so add those by hand.',
  related: ['digital-vs-offset-calculator', 'packaging-cost-per-unit-calculator', 'best-before-date-calculator', 'carton-and-pallet-calculator'],
  cta: ['Changing the pack soon', 'Tell us before you reorder. We’ll plan the new design around the stock you still have to use up.'],
};
