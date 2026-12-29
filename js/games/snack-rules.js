/* LETTO, the snack brand simulator, part 1 of 4: the rules. No screen here, so a test can play it thousands of times.
   Kept small on purpose: design a pack, pick how many crates, keep four shelves full, make one move a month. */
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
const SHOPS = [
  { id: 'corner', name: 'Corner shop', n: 23, keep: 0.62, lag: 1, fee: 0, c: 0.52, t: 0.24, tol: 1, trip: 0.85, like: { gloss: 1.05, matte: 1, kraft: 0.92, foil: 1.1 }, sets: ['red yellow orange', 'red red yellow', 'yellow green red', 'orange red pink'] },
  { id: 'app', name: 'Quickit', n: 19, keep: 0.55, lag: 0, fee: 13000, c: 0.3, t: 0.46, tol: 1.05, trip: 1.05, like: { gloss: 1, matte: 1, kraft: 1, foil: 1 }, sets: ['purple navy sky', 'black purple pink', 'sky teal navy', 'purple pink red'] },
  { id: 'super', name: 'Supermarket', n: 32, keep: 0.54, lag: 2, fee: 24000, c: 0.52, t: 0.24, tol: 1.05, trip: 1.2, like: { gloss: 1, matte: 1.06, kraft: 1, foil: 1.12 }, sets: ['red navy green', 'yellow red navy', 'sky red orange', 'green yellow lime'] },
  { id: 'deli', name: 'Fancy deli', n: 15, keep: 0.6, lag: 1, fee: 15000, c: 0.45, t: 0.24, tol: 1.4, trip: 1.35, like: { gloss: 0.88, matte: 1.12, kraft: 1.15, foil: 1 }, sets: ['cream green black', 'cream cream teal', 'black cream orange', 'green lime cream'] },
];
const RIVALS = ['GRIBLY', 'NOMPA', 'KROTI', 'WOTTLE', 'DAPPU', 'TOZZO', 'HAPNU', 'RUKKO', 'BEZZO', 'ZIMPA', 'MIZZU', 'TUPLO', 'KEFTU', 'OZZLE'];
const UPS = {
  van: { name: 'Quicker truck', d: 'Every trip takes a third less time.', cost: 14000 },
  shelf: { name: 'Deeper shelf space', d: 'Each shop holds 9 crates, not 6.', cost: 12000 },
  recipe: { name: 'Better recipe', d: 'More people buy, and more come back.', cost: 17000 },
  machine: { name: 'Filling machine', d: 'Each pack costs ₹1.40 less to make.', cost: 20000, saves: 1.4 },
  sign: { name: 'Painted walls', d: 'More shoppers walk into every shop.', cost: 16000 },
  strip: { name: 'Bright shelf strip', d: 'More people notice your spot.', cost: 13000 },
};
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const BATCH = [10, 20, 35, 55], FOOD = 4.6, LEN = 18;
const ACTS = [{ name: 'Get on the shelf', goal: 55 }, { name: 'Grow the street', goal: 95 }, { name: 'The festive rush', goal: 150 }];
const MODES = { easy: { cash: 105000, bills: 14000 }, normal: { cash: 84000, bills: 16500 }, hard: { cash: 84000, bills: 18000 } };
const STAR = [1.2, 2], SEASON = [1, 1, 1, 1.05, 1.05, 1, 0.95, 1, 1.05, 1.75, 1.25, 1.2]; // October is the festival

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
    S = { m: 0, cash: M.cash, stock: [], owed: Array(18).fill(0), who: {}, shops: SHOPS.map((s, i) => ({ open: i === 0, shelf: 0, fans: 0, lag: s.lag, mood: 1, traffic: [] , riv: s.sets[Math.floor(r() * s.sets.length)].split(' ').map((c, j) => ({ col: c, name: names[(i * 3 + j) % names.length], size: Math.floor(r() * 3), pic: PICS[Math.floor(r() * 4)].id, fin: 'gloss', shape: ['bag', 'pouch', 'bag'][j] })) })),
      up: {}, pk: {}, team: {}, ad: 0, film: 0, cut: 0, reel: 1, rain: 0, sleeve: 0, loan: 0, loaned: false, log: [], over: null, acts: [], used: [], ev: null, evDone: false, design: o.design, designs: 1, asked: 0 };
  }
  const G = { get S() { return S; }, seed, mode: MODES[o.mode] ? o.mode : 'normal', start: M.cash, on: () => {} };
  const D = () => S.design, shape = () => SHAPES[D().shape];
  G.price = () => shape().prices[D().price] - (S.cut > 0 && S.matched ? 4 : 0);
  G.stock = () => S.stock.reduce((a, b) => a + b.q, 0);
  G.owedAll = () => S.owed.slice(S.m).reduce((a, b) => a + b, 0);
  G.life = () => shape().life - (D().pic === 'window' ? 1 : 0);
  G.unit = q => (FOOD - (S.up.machine ? UPS.machine.saves : 0) + (shape().cost + FINS.find(f => f.id === D().fin).cost) * (S.film > 0 ? 1.35 : 1)) * (q <= 10 ? 1.2 : q <= 20 ? 1.05 : q <= 35 ? 0.95 : 0.88);
  G.batchCost = q => Math.round(q * 100 * G.unit(q));
  G.bills = () => M.bills + (S.loan > 0 ? 8000 : 0) + S.shops.filter(s => s.open).length * 900;
  G.lag = i => S.shops[i].lag;
  G.shelfCap = () => S.up.shelf ? 9 : 6;

  // How many of 100 people who look at this shelf notice your pack, and why.
  G.look = (i, d) => {
    d = d || D(); const s = SHOPS[i], riv = S.shops[i].riv, me = seen(d), gs = riv.map(r => gap(me, seen(r)));
    const near = Math.min(...gs), avg = gs.reduce((a, b) => a + b, 0) / gs.length, close = riv[gs.indexOf(near)];
    const stand = clamp((near - 14) / 62) * 0.7 + clamp((avg - 40) / 70) * 0.3;
    const glare = i === 2 ? (d.fin === 'gloss' ? 0.62 : d.fin === 'foil' ? 0.5 : 1) : (d.fin === 'foil' || d.fin === 'gloss') ? 0.94 : 1;
    const con = ratio(me, inkOn(me)), name = [0.25, 0.65, 1][d.size] * (0.72 + 0.28 * clamp((con - 4.5) / 6)) * glare;
    const extra = (d.pic === 'pattern' ? 0.07 : 0) + (S.up.strip ? 0.1 : 0) + (S.sleeve === S.m + 1 ? 0.08 : 0);
    return { notice: clamp(0.07 + s.c * stand + s.t * name + extra, 0.05, 0.95), stand, name, glare, near, close, same: riv.filter((r, j) => gs[j] < 42).length };
  };
  // Of the people who notice, how many put it in the basket.
  G.want = (i, d) => {
    d = d || D(); const s = SHOPS[i], sh = SHAPES[d.shape], f = FINS.find(x => x.id === d.fin);
    const price = sh.prices[d.price] - (S.cut > 0 && S.matched ? 4 : 0), worth = 27 * sh.val * s.like[f.id] * s.tol * (S.up.recipe ? 1.08 : 1) * (S.cut > 0 && !S.matched ? 0.86 : 1);
    const dear = price / worth, money = 1 / (1 + Math.exp((dear - 1.12) * 5.5));
    const food = d.pic === 'food' ? [0.2, 0.18, 0.1][d.size] : d.pic === 'window' ? [0.2, 0.18, 0.12][d.size] * (i === 3 ? 1.3 : 1) : d.pic === 'face' ? 0.05 : -0.04;
    return { p: clamp((0.66 + food + (S.up.recipe ? 0.1 : 0)) * money * 1.14, 0.03, 0.96), dear, food, price };
  };
  // plain words about one shelf, worst problem first
  G.review = (i, d) => {
    d = d || D(); const L = G.look(i, d), W = G.want(i, d), shop = SHOPS[i].name.toLowerCase(), out = [];
    if (L.stand < 0.45) out.push({ bad: 0.45 - L.stand + 0.3, t: L.same > 1 ? `${cap(d.col)} sits next to ${L.same} packs of nearly the same colour, so eyes slide past.` : `${cap(d.col)} is too close to ${L.close.name}’s ${say(L.close.col)}. The two packs read as one block.`, fix: 'Pick a colour nobody else on that shelf is using.' });
    if (L.glare < 0.7) out.push({ bad: 0.3, t: 'Tube lights bounce off the shiny finish and hide the name.', fix: 'Matte or kraft kills the glare.' });
    if (d.size === 0) out.push({ bad: i === 1 ? 0.55 : 0.3, t: i === 1 ? 'On a phone the pack is a thumbnail. A small name disappears.' : 'A small name can’t be read from two steps away.', fix: 'Make the name bigger.' });
    if (W.dear > 1.12) out.push({ bad: W.dear - 0.8, t: 'People pick it up, see the price and put it back.', fix: 'Drop the price, or use a finish that looks worth it.' });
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
    rain: { when: () => S.m === 6, face: 'rain', t: 'The monsoon is here', d: () => 'Roads flood and the truck crawls. Fewer people walk in, more order on Quickit.',
      a: [['Rent a bigger truck', () => `${inr(5000)}, no delay`, () => { S.cash -= 5000; S.rain = 1; }, 5000], ['Drive slowly', 'Every trip takes longer', () => { S.rain = 2; }]] },
    label: { when: () => S.m > 1 && G.stock() > 4, face: 'label', t: 'The allergen line is missing', d: () => 'Somebody left “contains peanuts” off the label. You can’t sell it like this.',
      a: [['Sticker every pack', () => `${inr(7000)} and a long night`, () => { S.cash -= 7000; }, 7000], ['Bin what you have', () => `Lose ${G.stock()} crates`, () => { S.binned = (S.binned || 0) + G.stock(); S.stock = []; }]] },
    bulk: { when: () => S.m > 0 && G.stock() >= 8, face: 'suit', t: 'A wedding wants 8 crates', d: () => `They pay ${inr(8 * 100 * G.price() * 0.45)} today. That’s less than a shop, but it’s cash.`,
      a: [['Sell them', 'Cash now, fewer crates', () => { S.cash += 8 * 100 * G.price() * 0.45; take(8); }], ['Keep the crates', 'Save them for the shops', () => {}]] },
    sleeve: { when: () => S.m === 9, face: 'lamp', t: 'It’s festival month', d: () => 'The streets are packed. Make a big batch. Want a festive sleeve on every pack?',
      a: [['Print the sleeve', () => `${inr(6000)}, more people notice`, () => { S.cash -= 6000; S.sleeve = S.m + 1; }, 6000], ['Skip it', 'Your pack is festive enough', () => {}]] },
  };
  const dueNow = () => S.late || 0, push = (i, k, n) => S.shops[i].traffic.push([k, S.m + n]);
  const openShop = i => { S.shops[i].open = true; S.shops[i].since = S.m; };
  const take = q => { let n = 0; while (q > 0 && S.stock.length) { const b = S.stock[0], x = Math.min(q, b.q); b.q -= x; q -= x; n += x; if (b.q <= 0) S.stock.shift(); } return n; };

  // Start of a month: old invoices get paid, then something happens.
  G.open = () => {
    const got = S.owed[S.m]; S.cash += got; S.owed[S.m] = 0; S.late = S.who[S.m] || 0; S.got = got; S.reel = 1; S.rain = 0; S.redo = false; S.shops.forEach(s => { s.mood = 1; s.traffic = s.traffic.filter(t => t[1] > S.m); });
    const r = R(S.m, 2); let id = null;
    if (S.m === 6) id = 'rain'; else if (S.m === 9) id = 'sleeve';
    else if (S.m > 0 && !(S.m === 1 && r() < 0.3)) { const pool = Object.keys(EV).filter(k => !['rain', 'sleeve'].includes(k) && !S.used.includes(k) && EV[k].when()); if (pool.length && r() < 0.86) id = pool[Math.floor(r() * pool.length)]; }
    if (id) { S.used.push(id); if (EV[id].pre) EV[id].pre(); if (S.used.length > 6) S.used.shift(); }
    S.ev = id; return got;
  };
  G.event = () => { if (!S.ev) return null; const e = EV[S.ev], v = x => typeof x === 'function' ? x() : x; return { id: S.ev, face: e.face, t: e.t, d: v(e.d), a: e.a.map(a => ({ t: a[0], d: v(a[1]), cost: a[3] || 0, off: (a[3] || 0) > S.cash })) }; };
  G.answer = k => { const e = EV[S.ev]; S.ev = null; S.asked++; e.a[k][2](); };

  /* ---------- the month itself, second by second ---------- */
  let T = null;
  G.run = q => {
    const cost = q ? G.batchCost(q) : 0, len = S.m ? LEN : 12; if (cost > S.cash) return false;
    S.cash -= cost; if (q) S.stock.push({ q, age: 0 });
    const list = [];
    S.shops.forEach((s, i) => {
      if (!s.open) return; const r = R(S.m, 20 + i);
      const n = Math.round(SHOPS[i].n * SEASON[S.m] * S.reel * (S.up.sign ? 1.15 : 1) * (S.rain ? (i === 1 ? 1.5 : 0.75) : 1) * s.traffic.reduce((a, t) => a * t[0], 1));
      for (let j = 0; j < n; j++) list.push({ i, at: 1.6 + (j + 0.2 + r() * 0.8) / n * (len - 1.8), a: r(), b: r(), c: r(), look: Math.floor(r() * 1e6), side: r() < 0.5 ? -1 : 1, st: 0 });
    });
    list.sort((a, b) => a.at - b.at);
    T = G.T = { t: 0, list, next: 0, live: [], van: { at: -1, to: -1, t: 0, dur: 0, load: 0, st: 'home', idle: 0 }, queue: [], made: q, makeCost: cost, sold: 0, cash: 0, iou: 0, missed: 0, passed: 0, put: 0, len, orders: orders(), won: 0, by: SHOPS.map(() => ({ n: 0, saw: 0, sold: 0, empty: 0, dear: 0, fan: 0 })), q: S.shops.map((s, i) => ({ look: G.look(i).notice, want: G.want(i) })), auto: true, done: false, id: 0 }; T.vans = [T.van]; // the street can draw more than one van
    return true;
  };
  // party orders: one shop suddenly wants 3 crates, and pays cash if the van gets there in time
  function orders() {
    const r = R(S.m, 40), op = S.shops.map((s, i) => i).filter(i => S.shops[i].open); if (S.m < 1) return [];
    return (S.m >= 8 ? [4, 11.5] : [5.5]).map(at => ({ i: op[Math.floor(r() * op.length)], at: at + r() * 3.5, n: 3, len: 6.5, st: 0 }));
  }
  const tripTime = i => SHOPS[i].trip * (S.up.van ? 0.66 : 1) * (S.rain === 2 ? 1.45 : 1);
  G.send = i => { if (!T || T.done || !S.shops[i] || !S.shops[i].open || T.queue.includes(i) || T.queue.length > 1) return false; T.queue.push(i); return true; };
  // A shelf worth a trip, neediest first
  G.needy = () => S.shops.map((s, i) => ({ i, k: s.open ? s.shelf / (T.q[i].look * SHOPS[i].n + 1) : 9, f: s.shelf })).filter(x => x.k < 9 && x.f <= G.shelfCap() * 0.55).sort((a, b) => a.k - b.k).map(x => x.i)[0];
  function van(dt) {
    const v = T.van; v.t += dt;
    if (v.st === 'home') {
      if (!T.queue.length) { v.idle += dt; if (T.auto && v.idle > (T.wait || 1.5)) { const i = G.needy(); if (i != null && G.stock() > 0) T.queue.push(i); } if (!T.queue.length) return; }
      const i = T.queue[0], room = G.shelfCap() - S.shops[i].shelf + (T.orders.some(o => o.st === 1 && o.i === i) ? 3 : 0), n = Math.min(room, G.stock());
      if (n <= 0) { T.queue.shift(); G.on(G.stock() ? 'full' : 'nostock', { i }); return; }
      T.queue.shift(); v.load = take(n); v.to = i; v.st = 'go'; v.t = 0; v.dur = tripTime(i); v.idle = 0; G.on('go', { i });
    } else if (v.st === 'go' && v.t >= v.dur) { v.st = 'drop'; v.t = 0; v.dur = 0.3; const o = T.orders.find(x => x.st === 1 && x.i === v.to), g = o ? Math.min(o.n, v.load) : 0;
      if (g) { o.st = 2; const pay = g * 100 * G.price() * 0.5; S.cash += pay; T.cash += pay; T.sold += g; T.won++; v.load -= g; G.on('order', { i: v.to, money: pay, n: g }); }
      S.shops[v.to].shelf += v.load; G.on('drop', { i: v.to, n: v.load + g }); v.load = 0; }
    else if (v.st === 'drop' && v.t >= v.dur) { v.st = 'back'; v.t = 0; v.dur = tripTime(v.to) * 0.8; }
    else if (v.st === 'back' && v.t >= v.dur) { v.st = 'home'; v.t = 0; v.to = -1; }
  }
  function decide(p) {
    const s = S.shops[p.i], q = T.q[p.i], b = T.by[p.i], fan = p.c < s.fans; b.n++; if (fan) b.fan++;
    if (p.a > (fan ? Math.max(0.93, q.look) : q.look)) { T.passed++; return 'pass'; }
    b.saw++;
    if (p.b > (fan ? Math.min(0.97, q.want.p + 0.15) : q.want.p)) { T.put++; if (q.want.dear > 1.02) b.dear++; return q.want.dear > 1.02 ? 'dear' : 'meh'; }
    if (s.shelf < 1) { b.empty++; T.missed++; s.fans = Math.max(0, s.fans - 0.012); s.mood = -1; return 'empty'; }
    s.shelf--; b.sold++; T.sold++; const money = 100 * q.want.price * SHOPS[p.i].keep;
    s.fans = Math.min(0.55, s.fans + 0.0065 * (D().pic === 'face' ? 1.7 : 1) * (0.7 + 0.3 * D().size) * (S.up.recipe ? 1.35 : 1)); if (s.shelf > 0) s.mood = 1;
    if (s.lag) { T.iou += money; const k = S.m + s.lag; S.owed[k] += money; if (p.i === 0) S.who[k] = (S.who[k] || 0) + money; } else { T.cash += money; S.cash += money; }
    p.money = money; p.fan = fan; return 'buy';
  }
  G.step = dt => {
    if (!T || T.done) return; T.t += dt; van(dt);
    for (const o of T.orders) { if (!o.st && T.t >= o.at) { o.st = 1; o.t = 0; G.on('ring', o); } else if (o.st === 1 && (o.t += dt) > o.len) { o.st = 3; G.on('late', o); } }
    while (T.next < T.list.length && T.list[T.next].at <= T.t) { const p = T.list[T.next++]; p.st = 'in'; p.t = 0; p.key = ++T.id; T.live.push(p); }
    for (const p of T.live) {
      p.t += dt;
      if (p.st === 'in' && p.t >= 1.15) { p.st = 'look'; p.t = 0; } else if (p.st === 'look' && p.t >= 0.5) { p.res = decide(p); p.st = 'out'; p.t = 0; G.on(p.res, p); } else if (p.st === 'out' && p.t >= 1.5) p.st = 'gone';
    }
    T.live = T.live.filter(p => p.st !== 'gone'); G.T = T;
    if (T.next >= T.list.length && !T.live.length && T.t > T.len && (T.van.st === 'home' || T.van.st === 'back')) { T.done = true; }
  };
  // Month end: bills, stale stock, then the bank balance decides.
  G.close = () => {
    const bills = G.bills(); S.cash -= bills; let stale = 0;
    if (S.loan > 0) S.loan--; if (S.film > 0) S.film--; if (S.cut > 0) S.cut--;
    S.stock.forEach(b => { b.age++; if (b.age >= G.life()) { stale += b.q; b.q = 0; } }); S.stock = S.stock.filter(b => b.q > 0);
    const L = { m: S.m, made: T.made, makeCost: T.makeCost, sold: T.sold, got: S.got, inCash: T.cash, iou: T.iou, missed: T.missed, passed: T.passed, put: T.put, bills, stale, cash: Math.round(S.cash), by: T.by, col: D().col };
    S.log.push(L); S.m++;
    if (S.cash < 0) S.over = 'broke'; else if (S.m >= 12) S.over = 'won';
    if (S.m % 4 === 0 && S.over !== 'broke') { const a = S.m / 4 - 1, sold = S.log.slice(a * 4, a * 4 + 4).reduce((x, l) => x + l.sold, 0); S.acts.push(sold >= ACTS[a].goal); L.act = { a, sold, ok: sold >= ACTS[a].goal }; }
    return L;
  };
  G.canLoan = () => S.over === 'broke' && !S.loaned && G.mode !== 'hard' && S.cash > -38000;
  G.loan = () => { S.cash += 40000; S.loan = 6; S.loaned = true; S.over = S.m >= 12 ? 'won' : null; };
  G.worth = () => Math.round(S.cash + S.owed.reduce((a, b) => a + b, 0) + G.stock() * 100 * 3 - S.loan * 8000);
  G.stars = () => S.over !== 'won' ? 0 : G.worth() >= G.start * STAR[1] ? 3 : G.worth() >= G.start * STAR[0] ? 2 : 1;

  /* ---------- one move between months ---------- */
  G.moves = () => {
    const r = R(S.m, 5), shut = S.shops.map((s, i) => i).filter(i => !S.shops[i].open), ups = Object.keys(UPS).filter(u => !S.up[u]).sort(() => r() - 0.5), out = [];
    if (shut.length) { const i = shut[Math.floor(r() * shut.length)]; out.push({ id: 'shop' + i, kind: 'shop', i, t: SHOPS[i].name, d: ['', 'Pays you the same day.', 'The biggest crowd. Pays after 2 months.', 'Fewer people, happy to pay more.'][i], cost: SHOPS[i].fee }); }
    for (const u of ups) if (out.length < 2) out.push({ id: u, kind: 'up', t: UPS[u].name, d: UPS[u].d, cost: UPS[u].cost });
    out.push({ id: 'design', kind: 'design', t: 'Redesign the pack', d: 'New colour, name, picture or price.', cost: 9000 });
    return out;
  };
  G.perks = () => { const r = R(S.m, 6); return Object.keys(UPS).filter(u => !S.up[u]).sort(() => r() - 0.5).slice(0, 2).map(u => ({ id: u, t: UPS[u].name, d: UPS[u].d })); };
  G.buy = (id, free) => { const c = free ? 0 : id === 'design' ? 9000 : /^shop/.test(id) ? SHOPS[+id[4]].fee : UPS[id].cost; if (c > S.cash) return false; S.cash -= c; if (/^shop/.test(id)) openShop(+id[4]); else if (id !== 'design') S.up[id] = 1; return true; };
  G.redesign = d => { S.design = d; S.designs++; };
  return G;
}
const RULES = { create, STAR, COLS, HEX, SIZES, PICS, FINS, SHAPES, SHOPS, UPS, MONTHS, BATCH, ACTS, MODES, SEASON, LEN, rngOf, mix, seen, inkOn, clamp, gap, lum, ratio };
root.SnackRules = RULES;
})(typeof window === 'undefined' ? globalThis : window);
