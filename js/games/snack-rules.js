/* Snack brand simulator, part 1 of 4: THE RULES.
   Nothing here touches the screen, so it can be run thousands of times in a test (see src/games/snack-sim.mjs).
   Part 2 snack-art.js draws packs and faces, part 3 snack-3d.js is the three.js street, part 4 snack.js runs the game. */
(function (root) {
'use strict';

// 1 crate = 100 packs, and each shopper on screen stands for 100 people. Money is in rupees.
const COLS = [
  ['red', '#e5383b'], ['orange', '#fb8122'], ['yellow', '#fde047'], ['lime', '#a3e635'], ['green', '#15803d'], ['teal', '#2dd4bf'],
  ['sky', '#38bdf8'], ['navy', '#1e3a8a'], ['purple', '#7c3aed'], ['pink', '#f33fab'], ['cream', '#f8ecd0'], ['black', '#262626'],
];
const HEX = Object.fromEntries(COLS);
const SIZES = ['Small', 'Medium', 'Big'];
const PICS = [
  { id: 'food', name: 'The snack' }, { id: 'face', name: 'A mascot' }, { id: 'pattern', name: 'Bold pattern' }, { id: 'window', name: 'Clear window' },
];
const FINS = [{ id: 'gloss', name: 'Gloss', cost: 0 }, { id: 'matte', name: 'Matte', cost: 0.5 }, { id: 'kraft', name: 'Kraft paper', cost: 0.6 }, { id: 'foil', name: 'Foil', cost: 1.6 }];
const SHAPES = {
  bag: { name: 'Pillow bag', cost: 2, val: 1, life: 3, prices: [20, 25, 32], need: 0 },
  pouch: { name: 'Stand-up pouch', cost: 3.4, val: 1.15, life: 4, prices: [25, 30, 38], need: 2 },
  box: { name: 'Carton', cost: 3.9, val: 1.19, life: 4, prices: [26, 33, 41], need: 5 },
  can: { name: 'Canister', cost: 7, val: 1.5, life: 6, prices: [35, 42, 52], need: 9 },
};
// n: shoppers a month. keep: your share of the shelf price. lag: months until they pay. c, t: how much colour and name matter there.
// Flavours. Every shop has a favourite, and every month the street craves one.
const FLAVS = [{ id: 'salt', name: 'Classic salted', hex: '#38bdf8' }, { id: 'spice', name: 'Hot masala', hex: '#ef4444' }, { id: 'cheese', name: 'Cheesy', hex: '#fbbf24' }, { id: 'lime', name: 'Lime and herb', hex: '#84cc16' }];
const SHOPS = [
  { id: 'corner', fav: 'spice', name: 'Corner shop', n: 23, keep: 0.62, lag: 1, fee: 0, c: 0.52, t: 0.24, tol: 1, trip: 0.85, like: { gloss: 1.05, matte: 1, kraft: 0.92, foil: 1.1 }, sets: ['red yellow orange', 'red red yellow', 'yellow green red', 'orange red pink'] },
  { id: 'app', fav: 'cheese', name: 'Quickit', n: 19, keep: 0.55, lag: 0, fee: 13000, c: 0.3, t: 0.46, tol: 1.05, trip: 1.05, like: { gloss: 1, matte: 1, kraft: 1, foil: 1 }, sets: ['purple navy sky', 'black purple pink', 'sky teal navy', 'purple pink red'] },
  { id: 'super', fav: 'salt', name: 'Supermarket', n: 32, keep: 0.54, lag: 2, fee: 24000, c: 0.52, t: 0.24, tol: 1.05, trip: 1.2, like: { gloss: 1, matte: 1.06, kraft: 1, foil: 1.12 }, sets: ['red navy green', 'yellow red navy', 'sky red orange', 'green yellow lime'] },
  { id: 'deli', fav: 'lime', name: 'Fancy deli', n: 15, keep: 0.6, lag: 1, fee: 15000, c: 0.45, t: 0.24, tol: 1.4, trip: 1.35, like: { gloss: 0.88, matte: 1.12, kraft: 1.15, foil: 1 }, sets: ['cream green black', 'cream cream teal', 'black cream orange', 'green lime cream'] },
];
const RIVALS = ['GRIBLY', 'NOMPA', 'KROTI', 'WOTTLE', 'DAPPU', 'TOZZO', 'HAPNU', 'RUKKO', 'BEZZO', 'ZIMPA', 'MIZZU', 'TUPLO', 'KEFTU', 'OZZLE'];
const UPS = { // things you pay for at the end of a month. max: how many times
  van: { name: 'Quicker van', d: 'Every trip takes a quarter less time.', cost: 13000, max: 2 },
  van2: { name: 'Second van', d: 'Two vans on the road at once.', cost: 26000, max: 1, min: 2 },
  shelf: { name: 'Deeper shelf space', d: 'Each shop holds 3 more crates.', cost: 12000, max: 2 },
  recipe: { name: 'Better recipe', d: 'More people buy, and more come back.', cost: 18000, max: 1 },
  machine: { name: 'Filling machine', d: 'Each pack costs ₹1.40 less to make.', cost: 20000, saves: 1.4, max: 2 },
  sign: { name: 'Rooftop billboard', d: 'More shoppers walk into every shop.', cost: 17000, max: 1 },
  strip: { name: 'Bright shelf strip', d: 'More people notice your spot.', cost: 13000, max: 1 },
  balloon: { name: 'Giant pack balloon', d: 'Your pack floats over the street. Fans come back more.', cost: 15000, max: 1 },
  fresh: { name: 'Fresh-lock seal', d: 'Crates last one more month.', cost: 9000, max: 1 },
};
const PERKS = { // free cards when your brand levels up. r: 0 common, 1 rare, 2 epic
  eye: { name: 'Louder ink', d: '4 more in 100 shoppers notice you.', max: 3, r: 0 },
  taste: { name: 'Secret seasoning', d: '5 more in 100 who notice will buy.', max: 3, r: 0 },
  haggle: { name: 'A supplier friend', d: 'Each pack costs ₹0.60 less.', saves: 0.6, max: 3, r: 0 },
  tips: { name: 'Big smiles', d: 'Streak tips are twice as big.', max: 1, r: 0 },
  quick: { name: 'The shortcut', d: 'Vans go 15% faster.', max: 2, r: 1 },
  charge: { name: 'Loud crowd', d: 'Fever fills a third faster.', max: 2, r: 1 },
  bulk: { name: 'Party planner', d: 'One more party order every month.', max: 1, r: 1 },
  stall: { name: 'Better samples', d: 'The sample stall stays 2 seconds longer.', max: 2, r: 1 },
  loyal: { name: 'Loyalty card', d: 'Buyers turn into regulars twice as fast.', max: 1, r: 2 },
  thrift: { name: 'A good accountant', d: 'Bills are ₹1,800 lower every month.', saves: 1800, max: 2, r: 2 },
  grant: { name: 'Small business grant', d: '₹10,000 in the bank today.', saves: 10000, max: 9, r: 2 },
};
const HIRES = { // people on a monthly wage. You can let them go again
  rep: { name: 'Sales rep', d: 'Talks shops into giving you a bigger cut.', wage: 5000, min: 2 },
  buyer: { name: 'Potato buyer', d: 'Gets potatoes and oil 15% cheaper.', wage: 3500, min: 1 },
  taster: { name: 'Quality checker', d: 'Better crisps, better star rating.', wage: 3000, min: 1 },
  des: { name: 'In-house designer', d: 'A sharper pack, and redesigns for ₹2,000.', wage: 4000, min: 3 },
};
const GRADES = [{ name: 'Budget', k: 0.78, star: 2.6 }, { name: 'Good', k: 1, star: 3.8 }, { name: 'Best', k: 1.32, star: 4.7 }]; // potatoes and oil
const ADS = [{ id: 'none', name: 'No advert', cost: 0 }, { id: 'reel', name: 'Reels', d: 'A third more people come', cost: 5000 }, { id: 'taste', name: 'Tasting table', d: 'More of them buy', cost: 7000 }, { id: 'boards', name: 'Street boards', d: 'More of them notice', cost: 4000 }];
const DEALS = [{ id: 'std', name: 'Plain deal' }, { id: 'eye', name: 'Eye level', d: 'Pay for the best spot' }, { id: 'push', name: 'Bigger cut', d: 'The keeper talks you up' }, { id: 'fast', name: 'Faster pay', d: 'Money a month sooner' }];
const RATE = 0.025; // interest a month on what you borrow
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const BATCH = [10, 20, 35, 55], FOOD = 4.6, LEN = 24;
const ACTS = [{ name: 'Get on the shelf', goal: 60 }, { name: 'Grow the street', goal: 145 }, { name: 'The festive rush', goal: 240 }];
const actOf = a => ACTS[a] || { name: `Year ${Math.floor(a / 3) + 1}, act ${a % 3 + 1}`, goal: Math.round(ACTS[a % 3].goal * (1 + 0.3 * Math.floor(a / 3)) + 60) };
const STAR = [1.4, 2.2]; // brand worth, as a multiple of starting cash, for two and three stars
const xpFor = lv => 130 + 65 * lv, TIERS = [5, 10, 20, 35];
const MODES = { easy: { cash: 105000, bills: 12500 }, normal: { cash: 80000, bills: 16000 }, hard: { cash: 74000, bills: 18000 } };
const SEASON = [1, 1, 1, 1.05, 1.05, 1, 0.95, 1, 1.05, 1.75, 1.25, 1.2]; // October is the festival

const clamp = (x, a, b) => Math.max(a == null ? 0 : a, Math.min(b == null ? 1 : b, x));
const rngOf = s => { let a = s >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hex = a => '#' + a.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * t)); };
const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
const lum = h => { const [r, g, b] = rgb(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const lab = h => { const [r, g, b] = rgb(h).map(lin), f = t => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116; const X = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.9505), Y = f(0.2126 * r + 0.7152 * g + 0.0722 * b), Z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.089); return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)]; };
const gap = (a, b) => { const x = lab(a), y = lab(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };
// the colour you really see once the finish is on
const seen = d => { const c = HEX[d.col]; return d.fin === 'kraft' ? mix(c, '#c39a62', 0.6) : d.fin === 'matte' ? mix(c, '#9a9a9a', 0.08) : c; };
const inkOn = c => ratio(c, '#ffffff') > ratio(c, '#111111') ? '#ffffff' : '#111111';

function create(o) {
  const M = MODES[o.mode] || MODES.normal, seed = o.seed >>> 0;
  const R = (m, tag) => { const r = rngOf(seed * 7 + m * 7919 + tag * 104729); r(); return r; };
  let S = o.state;
  if (!S) {
    const r = R(0, 1), names = RIVALS.slice().sort(() => r() - 0.5);
    S = { m: 0, cash: M.cash, stock: [], owed: Array(240).fill(0), who: {}, shops: SHOPS.map((s, i) => ({ open: i === 0, shelf: 0, fans: 0, lag: s.lag, mood: 1, traffic: [], deal: 0, riv: s.sets[Math.floor(r() * s.sets.length)].split(' ').map((c, j) => ({ col: c, name: names[(i * 3 + j) % names.length], size: Math.floor(r() * 3), pic: PICS[Math.floor(r() * 4)].id, fin: 'gloss', shape: ['bag', 'pouch', 'bag'][j] })) })),
      up: {}, film: 0, cut: 0, reel: 1, rain: 0, sleeve: 0, loan: 0, loaned: false, log: [], over: null, acts: [], used: [], ev: null, evDone: false, design: o.design, designs: 1, asked: 0, xp: 0, lv: 1, pend: 0, pk: {}, mis: null, crave: null, grade: 1, ad: 0, rating: 3.5, team: {}, debt: 0, inv: 0, avg: 0, heat: 0, tot: { shoo: 0, fever: 0, orders: 0, perfect: 0, streak: 0, mis: 0 } };
  }
  const G = { get S() { return S; }, seed, mode: MODES[o.mode] ? o.mode : 'normal', start: M.cash, on: () => {} };
  const D = () => S.design, shape = () => SHAPES[D().shape], up = k => S.up[k] || 0, has = k => !!S.team[k], pk = k => S.pk[k] || 0;
  G.price = () => shape().prices[D().price] - (S.cut > 0 && S.matched ? 4 : 0);
  G.stock = () => S.stock.reduce((a, b) => a + b.q, 0);
  G.owedAll = () => S.owed.slice(S.m).reduce((a, b) => a + b, 0);
  G.life = () => shape().life + up('fresh') - (D().pic === 'window' ? 1 : 0);
  // potatoes and oil get dearer and cheaper through the year; 1 is a normal month
  G.spud = m => m < 1 ? 1 : clamp(1 + [-0.06, -0.08, -0.06, 0, 0.03, 0.06, 0.12, 0.14, 0.1, 0.06, 0, -0.05][m % 12] + (R(m, 12)() - 0.5) * 0.3, 0.78, 1.32);
  const food = g => Math.max(1.3, FOOD * GRADES[g == null ? S.grade : g].k * G.spud(S.m) * (has('buyer') ? 0.85 : 1) - up('machine') * UPS.machine.saves - pk('haggle') * PERKS.haggle.saves);
  G.unit = (q, g) => (food(g) + (shape().cost + FINS.find(f => f.id === D().fin).cost) * (S.film > 0 ? 1.35 : 1)) * (q <= 10 ? 1.2 : q <= 20 ? 1.05 : q <= 35 ? 0.95 : 0.88);
  G.batchCost = q => Math.round(q * 100 * G.unit(q));
  // what every month costs you, whether you sell or not
  G.dealFee = i => 900 + SHOPS[i].n * 70;
  G.billList = () => [['Rent and wages', Math.round(M.bills * (1 + 0.4 * Math.floor(S.m / 12))) - pk('thrift') * PERKS.thrift.saves + 1300 * Math.floor(S.m % 12 / 4) + S.shops.filter(s => s.open).length * 900], ['Your team', Object.keys(HIRES).reduce((a, k) => a + (has(k) ? HIRES[k].wage : 0), 0)], ['Eye-level fees', S.shops.reduce((a, s, i) => a + (s.open && s.deal === 1 ? G.dealFee(i) : 0), 0)], ['Interest', Math.round(S.debt * RATE)], ['Rescue loan', S.loan > 0 ? 8000 : 0]].filter(x => x[1]);
  G.bills = () => G.billList().reduce((a, b) => a + b[1], 0);
  // your part of the shelf price, and how long the shop takes to pay
  G.keep = i => SHOPS[i].keep + (has('rep') ? 0.04 : 0) - (S.shops[i].deal === 2 ? 0.06 : S.shops[i].deal === 3 ? 0.05 : 0);
  G.lag = i => Math.max(0, S.shops[i].lag - (S.shops[i].deal === 3 ? 1 : 0));
  G.shelfCap = () => 6 + 3 * up('shelf');

  // How many of 100 people who look at this shelf notice your pack, and why.
  G.look = (i, d) => {
    d = d || D(); const s = SHOPS[i], riv = S.shops[i].riv, me = seen(d), gs = riv.map(r => gap(me, seen(r)));
    const near = Math.min(...gs), avg = gs.reduce((a, b) => a + b, 0) / gs.length, close = riv[gs.indexOf(near)];
    const stand = clamp((near - 14) / 62) * 0.7 + clamp((avg - 40) / 70) * 0.3;
    const glare = i === 2 ? (d.fin === 'gloss' ? 0.62 : d.fin === 'foil' ? 0.5 : 1) : (d.fin === 'foil' || d.fin === 'gloss') ? 0.94 : 1;
    const con = ratio(me, inkOn(me)), name = [0.25, 0.65, 1][d.size] * (0.72 + 0.28 * clamp((con - 4.5) / 6)) * glare;
    const extra = (d.pic === 'pattern' ? 0.07 : 0) + (S.up.strip ? 0.1 : 0) + (has('des') ? 0.05 : 0) + (S.shops[i].deal === 1 ? 0.12 : 0) + 0.04 * pk('eye') + (S.sleeve === S.m + 1 ? 0.08 : 0);
    return { notice: clamp(0.07 + s.c * stand + s.t * name + extra, 0.05, 0.95), stand, name, glare, near, close, same: riv.filter((r, j) => gs[j] < 42).length };
  };
  // Of the people who notice, how many put it in the basket.
  G.want = (i, d) => {
    d = d || D(); const s = SHOPS[i], sh = SHAPES[d.shape], f = FINS.find(x => x.id === d.fin);
    const price = sh.prices[d.price] - (S.cut > 0 && S.matched ? 4 : 0), worth = 27 * sh.val * s.like[f.id] * s.tol * (S.up.recipe ? 1.08 : 1) * (S.cut > 0 && !S.matched ? 0.86 : 1);
    const dear = price / worth, money = 1 / (1 + Math.exp((dear - 1.12) * 5.5));
    const food = d.pic === 'food' ? [0.2, 0.18, 0.1][d.size] : d.pic === 'window' ? [0.2, 0.18, 0.12][d.size] * (i === 3 ? 1.3 : 1) : d.pic === 'face' ? 0.05 : -0.04;
    const flav = (s.fav === d.flav ? 1.1 : 0.98) * (S.crave ? (S.crave === d.flav ? 1.2 : 0.96) : 1);
    return { p: clamp((0.66 + food + (S.up.recipe ? 0.1 : 0)) * money * 1.1 * flav * (1 + (S.rating - 3.5) * 0.09) + (S.shops[i].deal === 2 ? 0.09 : 0) + 0.05 * pk('taste'), 0.03, 0.96), dear, food, price, flav };
  };
  // plain words about one shelf, worst problem first
  G.review = (i, d) => {
    d = d || D(); const L = G.look(i, d), W = G.want(i, d), shop = SHOPS[i].name.toLowerCase(), out = [];
    if (L.stand < 0.45) out.push({ bad: 0.45 - L.stand + 0.3, t: L.same > 1 ? `${cap(d.col)} sits next to ${L.same} packs of nearly the same colour, so eyes slide past.` : `${cap(d.col)} is too close to ${L.close.name}’s ${say(L.close.col)}. The two packs read as one block.`, fix: 'Pick a colour nobody else on that shelf is using.' });
    if (L.glare < 0.7) out.push({ bad: 0.3, t: 'Tube lights bounce off the shiny finish and hide the name.', fix: 'Matte or kraft kills the glare.' });
    if (d.size === 0) out.push({ bad: i === 1 ? 0.55 : 0.3, t: i === 1 ? 'On a phone the pack is a thumbnail. A small name disappears.' : 'A small name can’t be read from two steps away.', fix: 'Make the name bigger.' });
    if (W.dear > 1.12) out.push({ bad: W.dear - 0.8, t: 'People pick it up, see the price and put it back.', fix: 'Drop the price, or use a finish that looks worth it.' });
    if (S.rating < 3) out.push({ bad: 0.35, t: `People tried it once. ${S.rating.toFixed(1)} stars doesn’t bring them back.`, fix: 'Use better potatoes for a few months.' });
    if (W.food < 0.02) out.push({ bad: 0.16, t: 'A pattern gets looks, but shoppers can’t tell what’s inside.', fix: 'Show the snack.' });
    const good = L.stand > 0.62 ? `Nobody else on that shelf is ${say(d.col)}, so you’re easy to find.` : L.name > 0.8 ? 'The name reads from across the aisle.' : W.food > 0.15 ? 'You can see what you’re buying.' : W.dear < 0.9 ? 'The price feels like a bargain.' : 'Nothing is badly wrong here.';
    out.sort((a, b) => b.bad - a.bad);
    return { i, shop, notice: L.notice, want: W.p, bad: out[0] || null, good, all: out };
  };
  const say = c => ({ sky: 'sky blue', navy: 'navy blue' }[c] || c), cap = s => (s = say(s))[0].toUpperCase() + s.slice(1);

  // the colour that would have been noticed most across every shop you sell in
  G.bestColour = () => { const op = S.shops.map((s, i) => i).filter(i => S.shops[i].open), all = op.reduce((a, i) => a + SHOPS[i].n, 0), score = c => op.reduce((a, i) => a + G.look(i, { ...D(), col: c }).notice * SHOPS[i].n, 0) / all; const top = COLS.map(([c]) => [c, score(c)]).sort((a, b) => b[1] - a[1])[0]; return { col: say(top[0]), n: Math.round(top[1] * 100), mine: Math.round(score(D().col) * 100), same: top[0] === D().col }; };

  /* ---------- events: every one is a choice ---------- */
  const inr = x => G.fmt ? G.fmt(x) : '₹' + Math.round(x).toLocaleString('en-IN');
  const EV = {
    late: { when: () => dueNow() > 3500, face: 'keeper', t: '“I’ll pay you next month, promise.”', d: () => `The shopkeeper owes you ${inr(dueNow())} today.`,
      a: [['Fine, wait a month', 'They like you more', () => { const x = dueNow(); S.cash -= x; S.owed[S.m + 1] += x; S.late = 0; push(0, 1.15, 3); }], ['Pay me now', () => `Get ${inr(dueNow() * 0.75)}, and a sulk`, () => { S.cash -= dueNow() * 0.25; S.late = 0; push(0, 0.85, 2); S.shops[0].mood = -1; }]] },
    reel: { when: () => S.m > 0, face: 'phone', t: 'A reel of your pack is taking off', d: () => 'More people will come looking this month. Make extra.',
      a: [['Pay to push it', () => `${inr(8000)}, twice the crowd`, () => { S.cash -= 8000; S.reel = 2; }, 8000], ['Let it run', 'Half as many again, free', () => { S.reel = 1.5; }]] },
    buyer: { when: () => S.m > 0 && !S.shops[2].open, face: 'suit', t: 'The supermarket buyer wants you', d: () => 'Your pack goes in this month and there’s no entry fee. But they pay after 90 days.',
      a: [['Sign it', 'Big crowd, slow money', () => { openShop(2); S.shops[2].lag = 3; }], ['Not yet', 'Keep your crates for shops that pay', () => {}]] },
    resin: { when: () => S.m > 0, face: 'roll', t: 'Plastic resin just got dearer', d: () => 'Your printed film will cost 35% more for three months.',
      a: [['Buy film ahead', () => `${inr(6000)} now, old price stays`, () => { S.cash -= 6000; }, 6000], ['Take the hit', 'Each pack costs more to make', () => { S.film = 3; }]] },
    cut: { when: () => S.m > 1, face: 'rival', t: 'A rival drops its price', d: () => 'For two months your pack will look expensive beside it.',
      a: [['Match it', '₹4 less for every pack', () => { S.cut = 2; S.matched = true; }], ['Hold your price', 'Lose some shoppers', () => { S.cut = 2; S.matched = false; }]] },
    copy: { when: () => S.m > 2, face: 'rival', t: 'A rival copied your colour', d: () => 'Two shelves now have a pack that looks like yours.', pre: () => { const r = R(S.m, 9); S.shops.forEach((s, i) => { if (s.open && (i === 0 || r() < 0.6)) s.riv[Math.floor(r() * 3)].col = D().col; }); },
      a: [['Redesign now', () => `${inr(9000)}, pick a new look`, () => { S.cash -= 9000; S.redo = true; }, 9000], ['Hold your nerve', 'Fans still find you', () => {}]] },
    rain: { when: () => S.m % 12 === 6, face: 'rain', t: 'The monsoon is here', d: () => 'Roads flood and the van crawls. Fewer people walk in, more order from Quickit.',
      a: [['Rent a bigger truck', () => `${inr(5000)}, no delay`, () => { S.cash -= 5000; S.rain = 1; }, 5000], ['Drive slowly', 'Every trip takes longer', () => { S.rain = 2; }]] },
    label: { when: () => S.m > 1 && G.stock() > 4 && !has('taster'), face: 'label', t: 'The allergen line is missing', d: () => 'Somebody left “contains peanuts” off the label. You can’t sell it like this.',
      a: [['Sticker every pack', () => `${inr(7000)} and a long night`, () => { S.cash -= 7000; }, 7000], ['Bin what you have', () => `Lose ${G.stock()} crates`, () => { S.binned = (S.binned || 0) + G.stock(); S.stock = []; }]] },
    bulk: { when: () => S.m > 0 && G.stock() >= 8, face: 'suit', t: 'A wedding wants 8 crates', d: () => `They pay ${inr(8 * 100 * G.price() * 0.45)} today. That’s less than a shop, but it’s cash.`,
      a: [['Sell them', 'Cash now, fewer crates', () => { S.cash += 8 * 100 * G.price() * 0.45; S.side = (S.side || 0) + 8 * 100 * G.price() * 0.45; S.sideN = 8; take(8); }], ['Keep the crates', 'Save them for the shops', () => {}]] },
    sleeve: { when: () => S.m % 12 === 9, face: 'lamp', t: 'It’s festival month', d: () => 'The streets are packed. Make a big batch. Want a festive sleeve on every pack?',
      a: [['Print the sleeve', () => `${inr(6000)}, more people notice`, () => { S.cash -= 6000; S.sleeve = S.m + 1; }, 6000], ['Skip it', 'Your pack is festive enough', () => {}]] },
  };
  const dueNow = () => S.late || 0, push = (i, k, n) => S.shops[i].traffic.push([k, S.m + n]);
  const openShop = i => { S.shops[i].open = true; S.shops[i].since = S.m; };
  const take = q => { let n = 0; while (q > 0 && S.stock.length) { const b = S.stock[0], x = Math.min(q, b.q); b.q -= x; q -= x; n += x; if (b.q <= 0) S.stock.shift(); } return n; };

  // Start of a month: old invoices get paid, then something happens.
  G.open = () => {
    const got = S.owed[S.m]; S.cash += got; S.owed[S.m] = 0; S.late = S.who[S.m] || 0; S.got = got; S.reel = 1; S.rain = 0; S.redo = false; S.shops.forEach(s => { s.mood = 1; s.traffic = s.traffic.filter(t => t[1] > S.m); });
    const r = R(S.m, 2); let id = null;
    if (S.m % 12 === 6) id = 'rain'; else if (S.m % 12 === 9) id = 'sleeve';
    else if (S.m > 0 && !(S.m === 1 && r() < 0.3)) { const pool = Object.keys(EV).filter(k => !['rain', 'sleeve'].includes(k) && !S.used.includes(k) && EV[k].when()); const hit = S.heat ? ['cut', 'copy'].filter(k => pool.includes(k)) : []; if (hit.length) id = hit[Math.floor(r() * hit.length)]; else if (pool.length && r() < 0.86) id = pool[Math.floor(r() * pool.length)]; }
    if (id) { S.used.push(id); if (EV[id].pre) EV[id].pre(); if (S.used.length > 6) S.used.shift(); }
    S.ev = id; S.crave = G.craveAt(S.m); newMission(); return got;
  };
  G.event = () => { if (!S.ev) return null; const e = EV[S.ev], v = x => typeof x === 'function' ? x() : x; return { id: S.ev, face: e.face, t: e.t, d: v(e.d), a: e.a.map(a => ({ t: a[0], d: v(a[1]), cost: a[3] || 0, off: (a[3] || 0) > S.cash })) }; };
  G.answer = k => { const e = EV[S.ev]; S.ev = null; S.asked++; e.a[k][2](); };

  /* ---------- the month itself, second by second ---------- */
  let T = null;
  G.craveAt = m => m < 1 ? null : FLAVS[Math.floor(R(m, 11)() * 4)].id;
  G.flavCost = () => 1500 + 150 * G.stock(); // new labels for the crates you already have
  G.setFlav = id => { const c = G.flavCost(); if (id === D().flav || c > S.cash) return false; S.cash -= c; S.design = { ...D(), flav: id }; return true; };
  // press: how well the packing press was timed. 0 miss, 1 good (+6% crates), 2 perfect (+15%)
  G.run = (q, press) => {
    const adc = ADS[S.ad].cost, cost = q ? G.batchCost(q) : 0, len = S.m ? LEN : 15, extra = q && press ? Math.max(1, Math.round(q * [0, 0.06, 0.15][press])) : 0; if (cost + adc > S.cash) return false;
    S.cash -= cost + adc; if (q) { const had = G.stock() + S.shops.reduce((a, s) => a + s.shelf, 0); S.avg = (had * S.avg + cost) / (had + q + extra); } if (q) S.stock.push({ q: q + extra, age: 0 });
    const list = [], op = S.shops.map((s, i) => i).filter(i => S.shops[i].open);
    S.shops.forEach((s, i) => {
      if (!s.open) return; const r = R(S.m, 20 + i);
      const n = Math.round(SHOPS[i].n * SEASON[S.m % 12] * S.reel * (S.up.sign ? 1.15 : 1) * (S.rain ? (i === 1 ? 1.5 : 0.75) : 1) * s.traffic.reduce((a, t) => a * t[0], 1));
      for (let j = 0; j < n; j++) list.push({ i, at: 1.6 + (j + 0.2 + r() * 0.8) / n * (len - 1.8), a: r(), b: r(), c: r(), d: r(), look: Math.floor(r() * 1e6), side: r() < 0.5 ? -1 : 1, st: 0 });
      if (S.ad === 1) for (let j = 0, x = Math.round(n * 0.33); j < x; j++) list.push({ i, at: 2 + (j + r()) / x * (len - 2.4), a: r(), b: r(), c: r(), d: r(), look: Math.floor(r() * 1e6), side: r() < 0.5 ? -1 : 1, st: 0, ad: 1 });
    });
    list.sort((a, b) => a.at - b.at);
    const z = R(S.m, 41), at = k => list[Math.floor(list.length * k)]; // special guests
    if (S.m > 0 && list.length > 8) { if (z() < 0.55) at(0.2 + z() * 0.4).sp = 'star'; if (z() < 0.6) at(0.65 + z() * 0.25).sp = 'bulk'; }
    const thief = S.m > 1 && z() < 0.6 ? { i: op[Math.floor(z() * op.length)], at: 6 + z() * 11, st: 0, t: 0, got: 0 } : null;
    T = G.T = { t: 0, list, next: 0, live: [], vans: Array.from({ length: 1 + up('van2') }, () => ({ at: -1, to: -1, t: 0, dur: 0, load: 0, st: 'home', idle: 0, sp: 1 })), queue: [], made: q + extra, extra, press: press || 0, makeCost: cost, adCost: adc, adN: 0, adSold: 0, adCash: 0, rev: 0, sold: 0, cash: 0, iou: 0, missed: 0, passed: 0, put: 0, riv: 0, len, orders: orders(), won: 0,
      by: SHOPS.map(() => ({ n: 0, saw: 0, sold: 0, empty: 0, dear: 0, fan: 0, riv: 0 })), q: S.shops.map((s, i) => ({ look: G.look(i).notice, want: G.want(i) })), auto: true, done: false,
      streak: 0, best: 0, tips: 0, hype: Math.min(60, S.hype || 0), fever: 0, fevers: 0, stall: null, stalls: 0, flash: 0, cd: { stall: 0, flash: 0 }, thief, shooed: 0, stolen: 0, xtra: R(S.m, 60), id: 0 };
    T.van = T.vans[0]; return true;
  };
  // party orders: one shop suddenly wants 3 crates, and pays cash if the van gets there in time
  function orders() {
    const r = R(S.m, 40), op = S.shops.map((s, i) => i).filter(i => S.shops[i].open); if (S.m < 1) return [];
    const at = S.m >= 8 ? [4.5, 14.5] : [6.5]; if (pk('bulk')) at.push(10.5);
    return at.map(a => ({ i: op[Math.floor(r() * op.length)], at: a + r() * 3.5, n: 3, len: 7, st: 0 }));
  }
  const tripTime = i => SHOPS[i].trip * 1.15 * Math.pow(0.75, up('van')) * Math.pow(0.85, pk('quick')) * (S.rain === 2 ? 1.45 : 1);
  G.send = i => { if (!T || T.done || !S.shops[i] || !S.shops[i].open || T.queue.includes(i) || T.queue.length > 2) return false; T.queue.push(i); return true; };
  // A shelf worth a trip, neediest first
  G.needy = () => S.shops.map((s, i) => ({ i, k: s.open ? s.shelf / (T.q[i].look * SHOPS[i].n + 1) : 9, f: s.shelf })).filter(x => x.k < 9 && x.f <= G.shelfCap() * 0.55 && !T.vans.some(v => v.st === 'go' && v.to === x.i)).sort((a, b) => a.k - b.k).map(x => x.i)[0];
  function drive(v, dt) {
    v.t += dt * (v.st === 'drop' ? 1 : v.sp * (T.fever > 0 ? 1.6 : 1));
    if (v.st === 'home') {
      if (!T.queue.length) { v.idle += dt; if (T.auto && v.idle > (T.wait || 1.8)) { const i = G.needy(); if (i != null && G.stock() > 0) T.queue.push(i); } if (!T.queue.length) return; }
      const i = T.queue[0], room = G.shelfCap() - S.shops[i].shelf + (T.orders.some(o => o.st === 1 && o.i === i) ? 3 : 0), n = Math.min(room, G.stock());
      if (n <= 0) { T.queue.shift(); G.on(G.stock() ? 'full' : 'nostock', { i }); return; }
      T.queue.shift(); v.load = take(n); v.to = i; v.st = 'go'; v.t = 0; v.sp = 1; v.dur = tripTime(i); v.idle = 0; G.on('go', { i, v });
    } else if (v.st === 'go' && v.t >= v.dur) { v.st = 'drop'; v.t = 0; v.dur = 0.35; const o = T.orders.find(x => x.st === 1 && x.i === v.to), g = o ? Math.min(o.n, v.load) : 0;
      if (g) { o.st = 2; const pay = g * 100 * G.price() * 0.5; S.cash += pay; T.cash += pay; T.sold += g; T.rev += pay; T.won++; T.by[v.to].sold += g; v.load -= g; hype(14); G.on('order', { i: v.to, money: pay, n: g }); }
      S.shops[v.to].shelf += v.load; G.on('drop', { i: v.to, n: v.load + g, v }); v.load = 0; }
    else if (v.st === 'drop' && v.t >= v.dur) { v.st = 'back'; v.t = 0; v.dur = tripTime(v.to) * 0.75; }
    else if (v.st === 'back' && v.t >= v.dur) { v.st = 'home'; v.t = 0; v.sp = 1; v.to = -1; }
  }
  G.honk = k => { const v = T && T.vans[k]; if (!v || v.sp > 1 || (v.st !== 'go' && v.st !== 'back')) return false; v.sp = 1.7; T.honks = (T.honks || 0) + 1; G.on('honk', { v }); return true; };
  const hype = n => { if (T.fever > 0) return; const was = T.hype; T.hype = clamp(T.hype + n * (1 + pk('charge') / 3), 0, 100); if (was < 100 && T.hype >= 100) G.on('ready', {}); };
  // powers: a sample stall at one shop, a flash offer on the whole street, and fever when the bar is full
  G.power = (k, i) => {
    if (!T || T.done) return false;
    if (k === 'fever') { if (T.hype < 100) return false; T.hype = 0; T.fever = 6; T.fevers++; crowd(null, 7 + 3 * S.shops.filter(s => s.open).length, 4.2); G.on('fever', {}); return true; }
    if (T.cd[k] > 0) return false;
    if (k === 'stall') { if (!S.shops[i] || !S.shops[i].open) return false; T.stall = { i, left: 5 + 2 * pk('stall'), len: 5 + 2 * pk('stall') }; T.stalls++; T.cd.stall = 11; crowd(i, 3, 2.5); G.on('stall', { i }); return true; }
    if (k === 'flash') { T.flash = 4.5; T.cd.flash = 14; G.on('flash', {}); return true; }
    return false;
  };
  // extra people who turn up because of something you did
  function crowd(i, n, over) { const r = T.xtra, op = S.shops.map((s, j) => j).filter(j => S.shops[j].open); for (let j = 0; j < n; j++) T.list.push({ i: i == null ? op[Math.floor(r() * op.length)] : i, at: T.t + 0.1 + r() * over, a: r(), b: r(), c: r(), d: r(), look: Math.floor(r() * 1e6), side: r() < 0.5 ? -1 : 1, st: 0, add: 1 }); const done = T.list.slice(0, T.next), rest = T.list.slice(T.next).sort((a, b) => a.at - b.at); T.list = done.concat(rest); }
  G.shoo = () => { const f = T && T.thief; if (!f || f.st < 1 || f.st > 2) return false; const back = f.got; if (back) { S.shops[f.i].shelf += back; T.stolen -= back; f.got = 0; } f.st = 4; f.t = 0; T.shooed++; S.cash += 600; T.cash += 600; T.rev += 600; hype(10); G.on('shoo', { i: f.i, money: 600, back }); return true; };
  function decide(p) {
    const s = S.shops[p.i], q = T.q[p.i], b = T.by[p.i], fan = p.c < s.fans, st = T.stall && T.stall.i === p.i, hot = T.fever > 0, vip = p.sp ? 0.12 : 0; b.n++; if (fan) b.fan++;
    const look = Math.max(q.look + vip, fan ? 0.93 : 0, st ? 0.9 : 0, hot ? 0.9 : 0); const adL = S.ad === 3 ? 0.13 : 0, adW = S.ad === 2 ? 0.16 : 0; let want = q.want.p + adW + vip + (st ? 0.14 : 0) + (hot ? 0.12 : 0) + (T.flash > 0 ? 0.2 : 0); if (fan) want += 0.15;
    if (p.a > look + adL) { T.passed++; if (p.d < 0.7) { T.riv++; b.riv++; } return 'pass'; }
    b.saw++; if (p.a > look || p.b > want - adW) p.ad = 1; if (p.ad) T.adN++;
    if (p.b > Math.min(0.97, want)) { T.put++; if (q.want.dear > 1.02) b.dear++; if (p.d < 0.45) { T.riv++; b.riv++; } return q.want.dear > 1.02 ? 'dear' : 'meh'; }
    if (s.shelf < 1) { b.empty++; T.missed++; T.streak = 0; T.hype = Math.max(0, T.hype - 8); s.fans = Math.max(0, s.fans - 0.012); s.mood = -1; T.riv++; b.riv++; return 'empty'; }
    const n = p.sp === 'bulk' ? Math.min(3, s.shelf) : 1; s.shelf -= n; b.buy = (b.buy || 0) + 1; b.sold += n; T.sold += n; const money = n * 100 * q.want.price * (T.flash > 0 ? 0.82 : 1) * G.keep(p.i); T.rev += money; if (p.ad) { T.adSold += n; T.adCash += money; }
    s.fans = Math.min(0.55, s.fans + 0.0065 * n * [0.6, 1, 1.4][S.grade] * (1 + pk('loyal')) * (D().pic === 'face' ? 1.7 : 1) * (0.7 + 0.3 * D().size) * (S.up.recipe ? 1.35 : 1) * (S.up.balloon ? 1.5 : 1)); if (s.shelf > 0) s.mood = 1;
    const lag = G.lag(p.i); if (lag) { T.iou += money; const k = S.m + lag; S.owed[k] += money; if (p.i === 0) S.who[k] = (S.who[k] || 0) + money; } else { T.cash += money; S.cash += money; }
    T.streak++; T.best = Math.max(T.best, T.streak); const tier = TIERS.filter(x => T.streak >= x).length; p.tier = TIERS.includes(T.streak) ? tier : 0;
    p.tip = tier ? Math.round(money * 0.04 * tier * (1 + pk('tips'))) : 0; if (p.tip) { S.cash += p.tip; T.cash += p.tip; T.rev += p.tip; T.tips += p.tip; }
    hype(3.4 + Math.min(4, T.streak * 0.2));
    if (p.sp === 'star') { crowd(p.i, 7, 3); s.fans = Math.min(0.55, s.fans + 0.05); }
    p.money = money; p.n = n; p.fan = fan; return 'buy';
  }
  G.step = dt => {
    if (!T || T.done) return; T.t += dt; T.vans.forEach(v => drive(v, dt));
    for (const k in T.cd) T.cd[k] = Math.max(0, T.cd[k] - dt);
    if (T.fever > 0 && (T.fever -= dt) <= 0) { T.fever = 0; G.on('cool', {}); } if (T.flash > 0) T.flash = Math.max(0, T.flash - dt); if (T.stall && (T.stall.left -= dt) <= 0) T.stall = null;
    const f = T.thief; if (f) { f.t += dt; if (!f.st && T.t >= f.at) { f.st = 1; f.t = 0; G.on('thief', f); } else if (f.st === 1 && f.t >= 2.4) { f.st = 2; f.t = 0; f.got = Math.min(2, S.shops[f.i].shelf); S.shops[f.i].shelf -= f.got; T.stolen += f.got; if (f.got) G.on('stole', f); } else if ((f.st === 2 && f.t > 2.2) || (f.st === 4 && f.t > 1.4)) f.st = 3; }
    for (const o of T.orders) { if (!o.st && T.t >= o.at) { o.st = 1; o.t = 0; G.on('ring', o); } else if (o.st === 1 && (o.t += dt) > o.len) { o.st = 3; G.on('late', o); } }
    while (T.next < T.list.length && T.list[T.next].at <= T.t) { const p = T.list[T.next++]; p.st = 'in'; p.t = 0; p.key = ++T.id; T.live.push(p); G.on('enter', p); }
    for (const p of T.live) {
      p.t += dt;
      if (p.st === 'in' && p.t >= 1.15) { p.st = 'look'; p.t = 0; } else if (p.st === 'look' && p.t >= 0.5) { p.res = decide(p); p.st = 'out'; p.t = 0; G.on(p.res, p); } else if (p.st === 'out' && p.t >= 1.5) p.st = 'gone';
    }
    T.live = T.live.filter(p => p.st !== 'gone');
    if (T.next >= T.list.length && !T.live.length && T.t > T.len && T.fever <= 0 && T.vans.every(v => v.st === 'home' || v.st === 'back')) T.done = true;
  };
  /* ---------- a small dare each month ---------- */
  const rateAfter = () => { const goal = Math.min(5, GRADES[S.grade].star + (S.up.recipe ? 0.25 : 0) + (has('taster') ? 0.4 : 0)); return S.rating + (goal - S.rating) * Math.min(0.5, (T ? T.sold : 0) / 70); };
  const MIS = {
    streak: { n: () => 7 + Math.min(14, S.m), t: n => `Sell to ${n} people in a row`, get: () => T.best }, stars: { ok: () => S.m > 1, n: () => 1, t: () => 'Reach a 4 star rating', get: () => rateAfter() >= 4 ? 1 : 0 },
    party: { ok: () => S.m > 0, n: () => 1, t: () => 'Win a party order', get: () => T.won }, full: { ok: () => S.m > 0, n: () => 1, t: () => 'Let nobody find an empty shelf', get: () => T.missed ? 0 : T.t >= T.len ? 1 : 0, fail: () => T.missed > 0 },
    fever: { ok: () => S.m > 1, n: () => 1, t: () => 'Set off fever', get: () => T.fevers }, press: { n: () => 1, t: () => 'Hit a perfect press', get: () => T.press === 2 ? 1 : 0 },
    shop: { ok: () => S.m > 0, n: () => Math.round(7 + S.m * 0.7), t: (n, i) => `Sell ${n} crates at ${SHOPS[i].id === 'app' ? 'Quickit' : 'the ' + SHOPS[i].name.toLowerCase()}`, get: () => T.by[S.mis.i].sold }, honk: { ok: () => S.m < 4, n: () => 3, t: n => `Honk the van ${n} times`, get: () => T.honks || 0 },
  };
  function newMission() { const r = R(S.m, 50), pool = Object.keys(MIS).filter(k => (!MIS[k].ok || MIS[k].ok()) && k !== S.lastMis), id = S.m ? pool[Math.floor(r() * pool.length)] : 'streak', op = S.shops.map((s, i) => i).filter(i => S.shops[i].open), i = op[Math.floor(r() * op.length)]; S.lastMis = id; S.mis = { id, i, n: S.m ? MIS[id].n() : 5, pay: 3500 + 250 * Math.min(12, S.m) }; }
  G.mission = () => { const m = S.mis; if (!m) return null; const x = MIS[m.id], got = T ? Math.min(m.n, x.get()) : 0; return { t: x.t(m.n, m.i), n: m.n, got, done: got >= m.n, fail: !!(T && x.fail && x.fail()), pay: m.pay }; };
  // Month end: bills, stale stock, then the bank balance decides.
  G.close = () => {
    const mis = G.mission(), bills = G.bills(); if (mis && mis.done) { S.cash += mis.pay; S.tot.mis++; } const blist = G.billList(), rate0 = S.rating; S.rating = rateAfter(); S.cash -= bills; let stale = 0;
    if (S.loan > 0) S.loan--; if (S.film > 0) S.film--; if (S.cut > 0) S.cut--;
    S.stock.forEach(b => { b.age++; if (b.age >= G.life()) { stale += b.q; b.q = 0; } }); S.stock = S.stock.filter(b => b.q > 0);
    const L = { m: S.m, made: T.made, makeCost: T.makeCost, sold: T.sold, got: S.got, inCash: T.cash, iou: T.iou, missed: T.missed, passed: T.passed, put: T.put, bills, stale, cash: Math.round(S.cash), by: T.by, col: D().col, extra: T.extra, tips: T.tips, best: T.best, stolen: T.stolen, mis: mis && { t: mis.t, done: mis.done, pay: mis.pay }, share: T.sold / Math.max(1, T.sold + T.riv), blist, rate0, rate: S.rating, ad: S.ad && { id: S.ad, cost: T.adCost, n: T.adN, sold: T.adSold, cash: T.adCash } };
    // profit is what you earned, whoever has paid yet; cash is what is in the bank
    L.rev = T.rev + (S.side || 0); L.cogs = (T.sold + (S.sideN || 0)) * S.avg; L.lost = (stale + T.stolen + (S.binned || 0)) * S.avg; L.profit = L.rev - L.cogs - L.lost - bills - T.adCost + (mis && mis.done ? mis.pay : 0); S.side = S.sideN = S.binned = 0; S.heat = L.share > 0.42 && T.sold > 14 ? 1 : 0; S.ad = 0;
    const X = S.tot; X.shoo += T.shooed; X.fever += T.fevers; X.orders += T.won; X.perfect += T.press === 2 ? 1 : 0; X.streak = Math.max(X.streak, T.best); S.hype = T.hype;
    L.xp = T.sold * 7 + T.won * 25 + T.fevers * 15 + (T.press === 2 ? 20 : 0) + (mis && mis.done ? 50 : 0); L.lv0 = S.lv; L.xp0 = S.xp; S.xp += L.xp; while (S.xp >= xpFor(S.lv)) { S.xp -= xpFor(S.lv); S.lv++; S.pend++; }
    S.log.push(L); S.m++;
    if (S.cash < 0) S.over = 'broke'; else if (S.m === 12 && !S.endless) S.over = 'won';
    if (S.m % 4 === 0 && S.over !== 'broke') { const a = S.m / 4 - 1, sold = S.log.slice(a * 4, a * 4 + 4).reduce((x, l) => x + l.sold, 0); S.acts.push(sold >= actOf(a).goal); L.act = { a, sold, ok: sold >= actOf(a).goal }; }
    return L;
  };
  G.canLoan = () => S.over === 'broke' && !S.loaned && G.mode !== 'hard' && S.cash > -38000;
  G.loan = () => { S.cash += 40000; S.loan = 6; S.loaned = true; S.over = S.m === 12 && !S.endless ? 'won' : null; };
  // money you can raise when you choose to
  G.credit = () => Math.max(0, 60000 + 4000 * (S.lv - 1) - S.debt);
  G.borrow = x => { if (x > G.credit()) return false; S.debt += x; S.cash += x; return true; };
  G.repay = x => { x = Math.min(x, S.debt); if (x > S.cash || !x) return false; S.debt -= x; S.cash -= x; return true; };
  G.later = () => S.owed.slice(S.m + 1).reduce((a, b) => a + b, 0);
  G.sellBills = () => { const x = G.later(); if (!x) return 0; for (let k = S.m + 1; k < S.owed.length; k++) { S.owed[k] = 0; delete S.who[k]; } S.cash += x * 0.9; return x * 0.9; };
  G.canInvest = () => !S.inv && S.m > 2; G.invest = () => { if (!G.canInvest()) return false; S.inv = 1; S.cash += 50000; return true; };
  G.set = (k, v) => { if (k === 'price') S.design = { ...D(), price: v }; else S[k] = v; }; G.deal = (i, v) => { if (v === 3 && !S.shops[i].lag) return false; S.shops[i].deal = v; return true; };

  /* ---------- working it out before you spend ---------- */
  const people = i => SHOPS[i].n * SEASON[S.m % 12] * S.reel * (S.up.sign ? 1.15 : 1) * (S.rain ? (i === 1 ? 1.5 : 0.75) : 1) * (S.ad === 1 ? 1.33 : 1) * S.shops[i].traffic.reduce((a, t) => a * t[0], 1);
  const wanted = i => { const l = Math.min(0.97, G.look(i).notice + (S.ad === 3 ? 0.13 : 0)), w = Math.min(0.97, G.want(i).p + (S.ad === 2 ? 0.16 : 0)), f = S.shops[i].fans; return people(i) * ((1 - f) * l * w + f * Math.max(l, 0.93) * Math.min(0.97, w + 0.15)); };
  const opened = () => S.shops.map((s, i) => i).filter(i => S.shops[i].open);
  G.plan = q => {
    const op = opened(), D_ = op.map(wanted), all = D_.reduce((a, b) => a + b, 0), take_ = op.reduce((a, i, k) => a + D_[k] * G.want(i).price * 100 * G.keep(i), 0) / Math.max(0.01, all), now_ = op.reduce((a, i, k) => a + (G.lag(i) ? 0 : D_[k] * G.want(i).price * 100 * G.keep(i)), 0) / Math.max(0.01, all);
    const have = G.stock() + S.shops.reduce((a, s) => a + s.shelf, 0), cost = q ? G.batchCost(q) : 0, avg = have + q ? (have * S.avg + cost) / (have + q) : G.unit(20) * 100, ad = ADS[S.ad].cost, bills = G.bills(), out = d => { const n = Math.min(have + q, d); return { n: Math.round(n), profit: n * (take_ - avg) - bills - ad, cash: S.cash - cost - ad - bills + n * now_ }; };
    return { want: all, lo: out(all * 0.85), hi: out(all * 1.25), cost, ad, bills, each: take_ / 100, avg: avg / 100, even: take_ > avg ? Math.ceil((bills + ad) / (take_ - avg)) : 0, have };
  };
  // an ordinary month at today's set-up, used to work out what a purchase is worth
  const usual = () => opened().reduce((a, i) => a + wanted(i) * (G.want(i).price * G.keep(i) - G.unit(35)) * 100, 0) - G.bills();
  const facts = () => { const op = opened(), n = op.reduce((a, i) => a + people(i), 0), w = f => op.reduce((a, i) => a + f(i) * people(i), 0) / n; return { people: Math.round(n) * 100, notice: Math.round(w(i => G.look(i).notice) * 100), want: Math.round(w(i => G.want(i).p) * 100), unit: G.unit(35), keep: Math.round(w(G.keep) * 100), cap: G.shelfCap(), trip: +w(tripTime).toFixed(1), vans: 1 + up('van2'), life: G.life(), star: Math.min(5, GRADES[S.grade].star + (S.up.recipe ? 0.25 : 0) + (has('taster') ? 0.4 : 0)), fans: +([0.6, 1, 1.4][S.grade] * (1 + pk('loyal')) * (S.up.recipe ? 1.35 : 1) * (S.up.balloon ? 1.5 : 1)).toFixed(2), bills: G.bills() }; };
  const NAME = { people: 'People walking in', notice: 'Notice your pack', want: 'Of them, buy', unit: 'Cost of one pack', keep: 'Your part of the price', cap: 'Crates a shelf holds', trip: 'Van trip', vans: 'Vans', life: 'Months before stale', star: 'Star rating heads to', fans: 'Buyers who turn regular', bills: 'Monthly bills' };
  // try it on a copy of the game and report what changed. kind: up, shop, hire, perk
  G.effect = (kind, id) => {
    const real = S, a = facts(), u0 = usual(); S = JSON.parse(JSON.stringify(real)); if (kind === 'up') S.up[id] = up(id) + 1; else if (kind === 'shop') { S.shops[id].open = true; } else if (kind === 'hire') S.team[id] = 1; else if (kind === 'perk') S.pk[id] = pk(id) + 1; else if (kind === 'ad') S.ad = id;
    const b = facts(), more = usual() - u0; S = real; const rows = Object.keys(NAME).filter(k => Math.abs(a[k] - b[k]) > 0.001).map(k => ({ k, t: NAME[k], a: a[k], b: b[k], good: (b[k] > a[k]) !== ['unit', 'trip', 'bills'].includes(k) })); return { rows, more: kind === 'ad' ? more : more };
  };
  G.hires = () => Object.keys(HIRES).filter(k => has(k) || S.m >= HIRES[k].min).map(k => ({ id: k, kind: 'hire', t: HIRES[k].name, d: HIRES[k].d, wage: HIRES[k].wage, on: has(k) }));
  G.hire = (k, on) => { if (on) S.team[k] = 1; else delete S.team[k]; };
  G.goOn = () => { S.endless = true; S.over = null; }; // year two and beyond
  G.worth = () => Math.round((S.cash + S.owed.reduce((a, b) => a + b, 0) + G.stock() * 100 * 3 - S.loan * 8000 - S.debt) * (S.inv ? 0.8 : 1));
  G.stars = () => S.over !== 'won' ? 0 : G.worth() >= G.start * STAR[1] ? 3 : G.worth() >= G.start * STAR[0] ? 2 : 1;

  /* ---------- one move between months ---------- */
  // what you can spend money on between months: shops that are still shut, three improvements, a redesign
  const canUp = u => up(u) < UPS[u].max && S.m >= (UPS[u].min || 0);
  G.moves = () => {
    const r = R(S.m, 5), shut = S.shops.map((s, i) => i).filter(i => !S.shops[i].open), out = [];
    shut.forEach(i => out.push({ id: 'shop' + i, kind: 'shop', i, t: SHOPS[i].name, d: ['', 'Pays you the same day.', 'The biggest crowd. Pays after 2 months.', 'Fewer people, happy to pay more.'][i], cost: SHOPS[i].fee }));
    if (!S.offer || S.offer.m !== S.m) S.offer = { m: S.m, l: Object.keys(UPS).filter(canUp).sort(() => r() - 0.5).slice(0, 3) };
    S.offer.l.forEach(u => out.push({ id: u, kind: 'up', t: UPS[u].name + (up(u) ? ' ' + (up(u) + 1) : ''), d: UPS[u].d, cost: G.upCost(u), off: !canUp(u) }));
    out.push({ id: 'design', kind: 'design', t: 'Redesign the pack', d: 'New colour, name, picture or price.', cost: G.newPack() });
    return out;
  };
  G.newPack = () => has('des') ? 2000 : 9000;
  G.upCost = u => Math.round(UPS[u].cost * (1 + 0.5 * up(u)));
  G.perks = () => { const r = R(S.m, 6); return Object.keys(UPS).filter(canUp).sort(() => r() - 0.5).slice(0, 2).map(u => ({ id: u, t: UPS[u].name, d: UPS[u].d })); };
  // three cards for a level: rarer cards turn up less often
  G.cards = () => { const r = R(S.m, 70 + S.lv * 3 - S.pend), pool = Object.keys(PERKS).filter(k => pk(k) < PERKS[k].max), out = []; while (out.length < 3 && pool.length) { const w = pool.map(k => [6, 3.2, 1.5][PERKS[k].r]), all = w.reduce((a, b) => a + b, 0); let x = r() * all, i = 0; while (i < w.length - 1 && (x -= w[i]) > 0) i++; out.push(pool.splice(i, 1)[0]); } return out.map(k => ({ id: k, ...PERKS[k], have: pk(k) })); };
  G.takeCard = k => { S.pk[k] = pk(k) + 1; S.pend = Math.max(0, S.pend - 1); if (k === 'grant') S.cash += PERKS.grant.saves; };
  G.buy = (id, free) => { const c = free ? 0 : id === 'design' ? G.newPack() : /^shop/.test(id) ? SHOPS[+id[4]].fee : G.upCost(id); if (c > S.cash) return false; S.cash -= c; if (/^shop/.test(id)) openShop(+id[4]); else if (id !== 'design') S.up[id] = up(id) + 1; return true; };
  G.redesign = d => { S.design = d; S.designs++; };
  return G;
}
const RULES = { create, HIRES, GRADES, ADS, DEALS, RATE, FLAVS, PERKS, actOf, xpFor, STAR, TIERS, RIVALS, COLS, HEX, SIZES, PICS, FINS, SHAPES, SHOPS, UPS, MONTHS, BATCH, ACTS, MODES, SEASON, LEN, rngOf, mix, seen, inkOn, clamp, gap, lum, ratio };
root.SnackRules = RULES;
})(typeof window === 'undefined' ? globalThis : window);
