import { inject, cash, curField, colCss } from './_print-helpers.mjs';

function compute(v, h) {
  const $ = (x, d) => cash(x, v.cur, d == null ? 0 : d), k = { label: 1, pouch: 1.2, carton: 1.4, set: 1.8 }[v.type], half = x => Math.round(x * 2) / 2;
  const parts = [
    ['Research and direction', v.plan], [`Design routes to choose from (${v.routes})`, v.routes * v.rh], ['Final artwork for the first pack', half(v.art * k)],
    [`Other flavours and sizes (${Math.max(0, v.packs - 1)})`, half(Math.max(0, v.packs - 1) * v.adapt * k)], [`Rounds of changes (${v.rounds})`, v.rounds * v.rr], [`3D pictures (${v.mock})`, v.mock * v.mh], ['Print files and proof checks', v.print],
  ];
  const hrs = parts.reduce((s, p) => s + p[1], 0), mid = hrs * v.rate, lo = mid * 0.85, hi = mid * 1.25, packs = Math.max(1, v.packs), weeks = v.week ? hrs / v.week : 0, per = v.units ? mid / v.units : 0;
  return {
    headline: [{ label: 'Rough design cost', value: $(mid) }, { label: 'Hours of work', value: h.num(hrs, 1) }],
    stats: [{ label: 'Likely range of quotes', value: `${$(lo)} to ${$(hi)}` }, { label: 'Per pack design', value: $(mid / packs) }, { label: 'Working time', value: weeks ? `about ${h.num(Math.ceil(weeks - 1e-9))} week${Math.ceil(weeks - 1e-9) > 1 ? 's' : ''}` : '–' }, { label: 'Added to each pack you sell in year one', value: v.units ? $(per, 2) : '–' }],
    verdict: { tone: 'mid', text: 'This is a planning estimate from the hours and rate you typed. It isn’t a quote from us or anyone else.' },
    rowsTitle: 'Hour by hour', rows: parts.filter(p => p[1] > 0).map(p => [p[0], `${h.num(p[1], 1)} h, ${$(p[1] * v.rate)}`]).concat([['Total', `${h.num(hrs, 1)} h, ${$(mid)}`, 1]]),
  };
}

export default {
  slug: 'packaging-design-cost-estimator', short: 'Packaging design cost estimator', card: 'Build a packaging design budget from hours, flavours and rounds, with the working shown.',
  group: 'brand', region: ['any'], color: 'rose', currency: 'USD', locale: 'en-GB',
  title: 'Packaging Design Cost Estimator: Budget by Hours',
  desc: 'Estimate what packaging design costs from hours, hourly rate, flavours, design routes and changes. Every line is shown, so you can check any quote against it.',
  h1: ['Packaging design', 'cost estimator.'],
  intro: 'Design quotes run from the price of dinner to the price of a car. This breaks the job into hours so you can see what you’re paying for.',
  style: colCss,
  inputs: [
    { legend: 'The job', fields: [
      curField('USD', 'This changes the symbol only, so set the rate too'),
      { id: 'type', label: 'What’s being designed', help: 'More panels take more artwork time', type: 'select', value: 'pouch', options: [['label', 'Label or sticker (time × 1)'], ['pouch', 'Pouch, can or tube (time × 1.2)'], ['carton', 'Folding carton (time × 1.4)'], ['set', 'Jar label with carton, or gift box (time × 1.8)']] },
      { id: 'packs', label: 'Flavours and sizes in total', type: 'number', value: 4, min: 1, max: 200, step: 1 },
      { id: 'routes', label: 'Design routes to pick from', type: 'number', value: 2, min: 1, max: 10, step: 1 },
      { id: 'rounds', label: 'Rounds of changes', type: 'number', value: 2, min: 0, max: 20, step: 1 },
      { id: 'mock', label: '3D pictures for listings', type: 'number', value: 4, min: 0, max: 100, step: 1 },
    ] },
    { legend: 'Rate', fields: [
      { id: 'rate', label: 'Price per hour', help: 'Ask the designer. This is only a starting example', type: 'number', value: 50, min: 0 },
      { id: 'week', label: 'Hours they’ll give you each week', type: 'number', value: 20, min: 1, max: 200 },
      { id: 'units', label: 'Packs you expect to sell in year one', type: 'number', value: 20000, min: 0 },
    ] },
    { legend: 'Hours (change any of these)', fields: [
      { id: 'plan', label: 'Research, shelf check, brief', type: 'number', value: 10, min: 0 },
      { id: 'rh', label: 'Each design route', type: 'number', value: 10, min: 0 },
      { id: 'art', label: 'Final artwork, first pack', type: 'number', value: 10, min: 0 },
      { id: 'adapt', label: 'Each extra flavour or size', type: 'number', value: 3, min: 0 },
      { id: 'rr', label: 'Each round of changes', type: 'number', value: 4, min: 0 },
      { id: 'mh', label: 'Each 3D picture', type: 'number', value: 2.5, min: 0 },
      { id: 'print', label: 'Print files and proof checks', type: 'number', value: 5, min: 0 },
    ] },
  ],
  compute: inject(compute, cash),
  tests: [
    { in: {}, has: ['$3,790', '"76"', '4 week', '$3,222 to $4,738'] }, // see hours below
    { in: { type: 'label', packs: 1, routes: 1, rounds: 0, mock: 0, rate: 100 }, has: ['$3,500', '"35"'] }, // 10+10+10+5
  ],
  learn: 'TBD', faqs: [],
  sources: [], checked: '29 December 2026',
  disclaimer: 'All hours and multipliers here are our own starting guesses and you can change them. They aren’t market data and they aren’t House of Pentool’s prices.',
  related: ['product-launch-budget-calculator', 'packaging-cost-per-unit-calculator', 'thumbnail-test', 'dieline-generator'],
  cta: ['Want a real quote instead', 'Tell us what you’re selling and how many packs you need. We’ll give you a fixed price and a plan.'],
};
