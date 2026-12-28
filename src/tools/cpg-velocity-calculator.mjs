import { US, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  const sw = v.stores * v.weeks, usw = sw ? v.sold / sw : 0, gap = v.hurdle - usw, gp = v.sell - v.cost, week = usw * gp, free = v.free * v.cost, entry = v.slot + free, pay = week > 0 ? entry / week : 0;
  const need = gp > 0 && v.payin > 0 ? entry / gp / v.payin : 0, total = entry * v.stores, extra = Math.max(0, gap) * v.stores * v.weeks;
  const demo = v.demo > 0 && gp > 0 ? v.demo / gp : 0;
  return {
    headline: [{ label: 'Units per store per week', value: h.num(usw, 2), bad: usw < v.hurdle }, { label: 'Weeks to earn back entry cost', value: gp <= 0 ? 'Never' : pay ? h.num(pay, 1) : '0' , bad: gp <= 0 || pay > v.payin }],
    stats: [{ label: 'Sales per store per week', value: h.money(usw * v.srp) }, { label: 'Your gross profit per store per week', value: h.money(week) }, { label: 'Velocity you need to pay back in time', value: h.num(need, 2) }, { label: 'Cash tied up at launch', value: h.money(total, null, 0) }],
    verdict: gp <= 0 ? { tone: 'bad', text: 'You make nothing on a unit, so no velocity will save this. Fix the price or the cost first.' } : usw < v.hurdle ? { tone: 'mid', text: `You’re ${h.num(gap, 2)} short of the buyer’s number. That was ${h.num(Math.ceil(extra - 1e-9))} more units over these ${h.num(v.weeks)} weeks.` } : pay > v.payin ? { tone: 'mid', text: `The buyer is happy, but you aren’t paid back in ${h.num(v.payin)} weeks. Ask for lower slotting or fewer free units.` } : { text: 'You beat the buyer’s number and get your entry cost back in time. That’s a pitch for more stores.' },
    rows: [['Store-weeks', h.num(sw)], ['Gross profit per unit', h.money(gp)], ['Slotting per store', h.money(v.slot)], ['Free fill per store, at cost', h.money(free)], ['Entry cost per store', h.money(entry)], ['Units one store must sell to pay that back', gp > 0 ? h.num(Math.ceil(entry / gp - 1e-9)) : '–'], ...(demo ? [['Extra units a demo day must sell', h.num(Math.ceil(demo - 1e-9))]] : []), ['Yearly run rate, all stores', h.money(usw * 52 * v.stores * v.srp, null, 0), 1]],
  };
}
const inputs = [
  { legend: 'What sold', fields: [
    { id: 'sold', label: 'Units sold at the register', help: 'Use scan data, not what you shipped', type: 'number', value: 5760, min: 0 },
    { id: 'stores', label: 'Stores selling it', type: 'number', value: 120, min: 1 },
    { id: 'weeks', label: 'Weeks', type: 'number', value: 12, min: 1 },
    { id: 'srp', label: 'Shelf price ($)', type: 'number', value: 5.99, min: 0 },
    { id: 'hurdle', label: 'Velocity the buyer wants', help: 'Ask your buyer. It varies by category', type: 'number', value: 5, min: 0 },
  ] },
  { legend: 'Your money', fields: [
    { id: 'sell', label: 'What you’re paid per unit ($)', help: 'After distributor and promo deductions', type: 'number', value: 3.1, min: 0 },
    { id: 'cost', label: 'Cost to make one ($)', type: 'number', value: 1.75, min: 0 },
  ] },
  { legend: 'Cost of getting on shelf', fields: [
    { id: 'slot', label: 'Slotting per item per store ($)', type: 'number', value: 70, min: 0 },
    { id: 'free', label: 'Free units per store', help: 'Free fill, usually one case', type: 'number', value: 12, min: 0 },
    { id: 'payin', label: 'You want it back within (weeks)', type: 'number', value: 26, min: 1 },
    { id: 'demo', label: 'Cost of one demo day ($)', type: 'number', value: 150, min: 0 },
  ] },
];
const at = o => compute(defaults(inputs, o), US);
export default {
  slug: 'cpg-velocity-calculator', short: 'CPG velocity calculator', card: 'Units per store per week, and how long slotting and free fill take to pay back.',
  group: 'price', region: ['us'], currency: 'USD', locale: 'en-US', color: 'rose',
  title: 'CPG Velocity Calculator: Units per Store per Week',
  desc: 'Calculate units per store per week, compare it with your buyer’s hurdle, and see how many weeks slotting fees and free fill take to pay back in each store.',
  h1: ['CPG velocity', 'calculator.'],
  intro: 'Velocity decides if you stay on shelf. Type your scan sales to get units per store per week, then see if the slotting money ever comes back.',
  inputs, compute,
  tests: [
    { in: {}, has: ['"4"', '"16.9"', '$5.40', '1 short of'] }, // 5760 / 1440 = 4; (70 + 21) / 5.40 = 16.85
    { in: { sold: 9000, stores: 100, weeks: 10, slot: 0, free: 0 }, has: ['"9"', '"0"'] },
    { in: { sell: 1.5 }, has: ['Never'] },
  ],
  learn: `<h2>The formula</h2>
<p>Units sold, divided by stores, divided by weeks. If 120 stores sold 5,760 units in 12 weeks, that’s 5,760 ÷ 1,440 store-weeks, or 4 units per store per week. Buyers write it as U/S/W or UPSPW.</p>
<p>Count only stores that really had you on shelf. If you’re authorized in 200 stores and 120 have the product out, divide by 120 when you’re judging the product and by 200 when you’re judging your sales team.</p>
<h2>What velocity does to payback</h2>
${table('Weeks to earn back $70 slotting and 12 free units, with $1.35 gross profit a unit', ['Units per store per week', 'Weeks to break even'], [2, 4, 6, 10].map(u => [u, at({ sold: u * 1440 }).headline[1].value]))}
<p>Going from 2 to 4 a week halves the wait. Going from 6 to 10 saves only a few weeks. So the money is in rescuing slow stores, not in polishing your best ones.</p>
<h2>Where the $70 comes from</h2>
<p>An early-2000s FTC staff study, as reported by consultancy Eightx, put average slotting near $69 per item per store, with ice cream higher and pasta lower. It’s old and it’s an average. The same source lists current conventional grocery at roughly $250 to $1,000 per item per store. Some natural chains ask for free fill and no cash. Use the number in your own new-item form.</p>`,
  faqs: [
    ['What’s a good velocity?', 'There isn’t one number. A $4 drink has to move far more units than a $15 olive oil. Ask your buyer for the category average and the level at which items get cut, then aim for the top half.'],
    ['Why not use the units I shipped?', 'Shipments include warehouse stock and the first shelf fill, so a launch always looks great for eight weeks. Scan data shows whether shoppers came back.'],
    ['Can packaging change velocity?', 'It changes whether someone picks you up the first time. The product decides whether they buy again. If trial is low and repeat is good, look at the front of the pack. If trial is fine and repeat is weak, a redesign won’t help.'],
    ['Should I count promo weeks?', 'Run it twice. Total velocity is what the buyer sees. Velocity without promo weeks tells you what happens when the discount stops.'],
  ],
  sources: [
    { name: 'Eightx: slotting fee ranges and the FTC study averages', url: 'https://eightx.co/blog/cpg-slotting-fees-cost' },
    { name: 'FTC: grocery slotting allowance report (2003)', url: 'https://www.ftc.gov/news-events/news/press-releases/2003/11/ftc-releases-grocery-industry-slotting-allowance-report' },
  ], checked: DAY,
  disclaimer: 'The buyer hurdle, slotting and demo costs in the form are examples. Replace them with yours.',
  related: ['cpg-trade-spend-calculator', 'faire-wholesale-calculator', 'margin-chain-calculator', 'thumbnail-test'],
  cta: ['Slow in some stores? Start with the front', 'Send a photo of your pack on a real shelf. We’ll tell you what a shopper sees from six feet away.'],
};
