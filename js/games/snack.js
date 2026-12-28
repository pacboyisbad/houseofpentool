/* Snack brand simulator: a small game about standing out on a shelf and not running out of cash.
   Part 1 is the rules (no screen, so it can be run thousands of times in a test).
   Part 2 draws the street and runs the turns. No libraries, nothing loaded from anywhere else. */
(function (root) {
'use strict';

/* ==================== PART 1: THE RULES ==================== */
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
  { id: 'app', name: '10-minute app', n: 19, keep: 0.55, lag: 0, fee: 13000, c: 0.3, t: 0.46, tol: 1.05, trip: 1.05, like: { gloss: 1, matte: 1, kraft: 1, foil: 1 }, sets: ['purple navy sky', 'black purple pink', 'sky teal navy', 'purple pink red'] },
  { id: 'super', name: 'Supermarket', n: 32, keep: 0.54, lag: 2, fee: 24000, c: 0.52, t: 0.24, tol: 1.05, trip: 1.2, like: { gloss: 1, matte: 1.06, kraft: 1, foil: 1.12 }, sets: ['red navy green', 'yellow red navy', 'sky red orange', 'green yellow lime'] },
  { id: 'deli', name: 'Fancy deli', n: 15, keep: 0.6, lag: 1, fee: 15000, c: 0.45, t: 0.24, tol: 1.4, trip: 1.35, like: { gloss: 0.88, matte: 1.12, kraft: 1.15, foil: 1 }, sets: ['cream green black', 'cream cream teal', 'black cream orange', 'green lime cream'] },
];
const RIVALS = ['GRIBLY', 'NOMPA', 'KROTI', 'WOTTLE', 'DAPPU', 'TOZZO', 'HAPNU', 'RUKKO', 'BEZZO', 'ZIMPA', 'MIZZU', 'TUPLO', 'KEFTU', 'OZZLE'];
const UPS = {
  van: { name: 'Quicker van', d: 'Every trip takes a third less time.', cost: 14000 },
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
    S = { m: 0, cash: M.cash, stock: [], owed: Array(18).fill(0), who: {}, shops: SHOPS.map((s, i) => ({ open: i === 0, shelf: 0, fans: 0, lag: s.lag, mood: 1, traffic: [] , riv: s.sets[Math.floor(r() * s.sets.length)].split(' ').map((c, j) => ({ col: c, name: names[(i * 3 + j) % names.length], size: Math.floor(r() * 3), pic: PICS[Math.floor(r() * 4)].id, fin: 'gloss', shape: ['bag', 'pouch', 'bag'][j] })) })),
      up: {}, film: 0, cut: 0, reel: 1, rain: 0, sleeve: 0, loan: 0, loaned: false, log: [], over: null, acts: [], used: [], ev: null, evDone: false, design: o.design, designs: 1, asked: 0 };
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
    rain: { when: () => S.m === 6, face: 'rain', t: 'The monsoon is here', d: () => 'Roads flood and the van crawls. Fewer people walk in, more order on the app.',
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
    T = G.T = { t: 0, list, next: 0, live: [], van: { at: -1, to: -1, t: 0, dur: 0, load: 0, st: 'home', idle: 0 }, queue: [], made: q, makeCost: cost, sold: 0, cash: 0, iou: 0, missed: 0, passed: 0, put: 0, len, orders: orders(), won: 0, by: SHOPS.map(() => ({ n: 0, saw: 0, sold: 0, empty: 0, dear: 0, fan: 0 })), q: S.shops.map((s, i) => ({ look: G.look(i).notice, want: G.want(i) })), auto: true, done: false };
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
    while (T.next < T.list.length && T.list[T.next].at <= T.t) { const p = T.list[T.next++]; p.st = 'in'; p.t = 0; T.live.push(p); }
    for (const p of T.live) {
      p.t += dt;
      if (p.st === 'in' && p.t >= 0.95) { p.st = 'look'; p.t = 0; } else if (p.st === 'look' && p.t >= 0.5) { p.res = decide(p); p.st = 'out'; p.t = 0; G.on(p.res, p); } else if (p.st === 'out' && p.t >= 1.05) p.st = 'gone';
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
  G.stars = () => S.over !== 'won' ? 0 : G.worth() >= G.start * 2 ? 3 : G.worth() >= G.start * 1.2 ? 2 : 1;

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
const RULES = { create, COLS, HEX, SIZES, PICS, FINS, SHAPES, SHOPS, UPS, MONTHS, BATCH, ACTS, MODES, SEASON, LEN, rngOf, mix, seen, inkOn, clamp, gap, lum, ratio };
root.SnackRules = RULES;
if (typeof document === 'undefined') return;
/* ==================== PART 2: THE STREET ==================== */
const SLUG = 'snack-brand-simulator', URL_ = 'https://mrpentool.com/tools/' + SLUG;
const FONT = '"Plus Jakarta Sans",Arial,sans-serif', INK = '#111';
const FEE = { INR: 1, USD: 0.08, GBP: 0.05 }, LOC = { INR: 'en-IN', USD: 'en-US', GBP: 'en-GB' };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = {
  get(k, d) { try { const x = localStorage.getItem('hop-snack2-' + k); return x == null ? d : JSON.parse(x); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('hop-snack2-' + k, JSON.stringify(v)); } catch (e) { /* private window: play on without saving */ } },
};
const ease = { out: t => 1 - Math.pow(1 - t, 3), io: t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, back: t => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); } };

/* ---------- drawing helpers ---------- */
function rr(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function box(c, x, y, w, h, r, fill, lw) { rr(c, x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.lineWidth = lw; c.strokeStyle = INK; c.stroke(); } }
function dot(c, x, y, r, fill, lw) { c.beginPath(); c.arc(x, y, r, 0, 7); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.lineWidth = lw; c.strokeStyle = INK; c.stroke(); } }
function poly(c, pts, fill, lw) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.lineWidth = lw; c.lineJoin = 'round'; c.strokeStyle = INK; c.stroke(); } }
function text(c, s, x, y, size, fill, align, weight) { c.font = `${weight || 800} ${size}px ${FONT}`; c.textAlign = align || 'center'; c.textBaseline = 'middle'; c.fillStyle = fill || INK; c.fillText(s, x, y); }
function starPath(c, x, y, r) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.46 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); }

/* One pack on a 60 x 80 grid, feet at (0,0), centred. */
function outline(c, sh) {
  c.beginPath();
  if (sh === 'bag') { c.moveTo(-27, -78); for (let i = 0; i < 9; i++) { c.lineTo(-24 + i * 6, i % 2 ? -78 : -80); } c.lineTo(27, -78); c.quadraticCurveTo(23, -40, 27, -2); for (let i = 8; i >= 0; i--) c.lineTo(-24 + i * 6, i % 2 ? -2 : 0); c.lineTo(-27, -2); c.quadraticCurveTo(-23, -40, -27, -78); }
  else if (sh === 'pouch') { c.moveTo(-23, -80); c.lineTo(23, -80); c.lineTo(28, -8); c.quadraticCurveTo(0, 5, -28, -8); }
  else if (sh === 'can') { c.moveTo(-21, -74); c.quadraticCurveTo(0, -82, 21, -74); c.lineTo(21, -4); c.quadraticCurveTo(0, 4, -21, -4); }
  else { c.moveTo(-25, -76); c.lineTo(25, -76); c.lineTo(25, 0); c.lineTo(-25, 0); }
  c.closePath();
}
function chip(c, x, y, r, a) { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.ellipse(0, 0, r, r * 0.72, 0, 0, 7); c.fillStyle = '#fbbf24'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.arc(-r * 0.1, r * 0.2, r * 0.62, 3.6, 5.6); c.strokeStyle = '#b45309'; c.lineWidth = 1.3; c.stroke(); c.restore(); }
function pic(c, id, y, k, ink, body) {
  c.save(); c.translate(0, y); c.scale(k, k);
  if (id === 'food') { chip(c, -9, 3, 9, -0.5); chip(c, 9, 4, 9, 0.6); chip(c, 0, -3, 10, 0.1); }
  else if (id === 'face') { box(c, -13, -11, 26, 22, 10, '#fff', 2); dot(c, -5, -2, 2.4, INK); dot(c, 5, -2, 2.4, INK); c.beginPath(); c.arc(0, 1, 5, 0.2, 2.9); c.closePath(); c.fillStyle = '#e11d48'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.moveTo(-8, -10); c.lineTo(-11, -17); c.lineTo(-3, -11); c.moveTo(8, -10); c.lineTo(11, -17); c.lineTo(3, -11); c.fillStyle = '#fff'; c.fill(); c.stroke(); }
  else if (id === 'window') { c.beginPath(); c.ellipse(0, 0, 15, 11, 0, 0, 7); c.fillStyle = '#fff7e0'; c.fill(); c.save(); c.clip(); chip(c, -8, 4, 8, -0.4); chip(c, 7, 5, 8, 0.7); chip(c, 0, -3, 8, 0); c.restore(); c.beginPath(); c.ellipse(0, 0, 15, 11, 0, 0, 7); c.lineWidth = 2.2; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.arc(-3, -1, 9, 3.6, 4.5); c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke(); }
  c.restore();
}
function rawPack(c, d) {
  const body = seen(d), ink = inkOn(body), sh = d.shape || 'bag', tw = sh === 'can' ? 34 : sh === 'pouch' ? 38 : 40;
  outline(c, sh); c.fillStyle = body; c.fill(); c.save(); outline(c, sh); c.clip();
  if (d.pic === 'pattern') { c.fillStyle = mix(body, ink === '#ffffff' ? '#ffffff' : '#000000', 0.2); for (let i = -4; i < 6; i++) { c.beginPath(); c.moveTo(-34, i * 18 - 40); c.lineTo(34, i * 18 - 62); c.lineTo(34, i * 18 - 53); c.lineTo(-34, i * 18 - 31); c.fill(); } }
  if (d.fin === 'kraft') { c.fillStyle = 'rgba(80,50,20,.22)'; for (let i = 0; i < 26; i++) c.fillRect(-28 + i * 23 % 56, -78 + i * 31 % 76, 3, 1); }
  if (d.fin === 'foil') { const g = c.createLinearGradient(-28, -80, 28, 0); [[0, 0.55], [0.25, 0], [0.42, 0.65], [0.6, 0.05], [0.8, 0.5], [1, 0]].forEach(s => g.addColorStop(s[0], `rgba(255,255,255,${s[1]})`)); c.fillStyle = g; c.fillRect(-30, -82, 60, 86); }
  if (sh === 'can') { const g = c.createLinearGradient(-21, 0, 21, 0); g.addColorStop(0, 'rgba(0,0,0,.22)'); g.addColorStop(0.35, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(0,0,0,.25)'); c.fillStyle = g; c.fillRect(-30, -82, 60, 86); c.fillStyle = '#fff'; c.fillRect(-30, -84, 60, 14); c.fillStyle = INK; c.fillRect(-30, -71, 60, 2); }
  if (sh === 'box') { c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(17, -80, 10, 84); }
  if (sh === 'bag') { c.fillStyle = 'rgba(0,0,0,.13)'; c.fillRect(-30, -80, 60, 7); c.fillRect(-30, -7, 60, 8); }
  if (sh === 'pouch') { c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(-30, -80, 60, 5); c.beginPath(); c.moveTo(-30, -14); c.quadraticCurveTo(0, 0, 30, -14); c.lineTo(30, 6); c.lineTo(-30, 6); c.fill(); }
  // name: big ones split over two lines and push the picture down
  const n = (d.name || '').toUpperCase(), top = sh === 'can' ? -64 : -68, fit = (s, mx) => { c.font = `800 10px ${FONT}`; return Math.min(mx, tw / c.measureText(s).width * 10); };
  let py;
  if (d.size === 2 && n.length > 3) { const h = Math.ceil(n.length / 2), a = n.slice(0, h), b = n.slice(h), f = Math.min(fit(a, 27), fit(b, 27)); text(c, a, sh === 'box' ? -4 : 0, top + f * 0.55, f, ink); text(c, b, sh === 'box' ? -4 : 0, top + f * 1.45, f, ink); py = -15; }
  else { const f = fit(n, d.size === 0 ? 6.2 : d.size === 1 ? 13 : 24); text(c, n, sh === 'box' ? -4 : 0, top + 7, f, ink); py = d.size === 2 ? -22 : -28; }
  if (d.pic !== 'pattern') pic(c, d.pic, py, d.size === 2 ? 0.86 : 1.25, ink, body);
  if (d.fin === 'gloss') { c.fillStyle = 'rgba(255,255,255,.42)'; c.beginPath(); c.moveTo(-23, -74); c.lineTo(-15, -74); c.lineTo(-19, -8); c.lineTo(-24, -8); c.fill(); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(17, -70, 3, 30); }
  if (d.fest) { c.fillStyle = '#7f1d1d'; c.fillRect(-30, -13, 60, 9); for (let i = -2; i < 3; i++) dot(c, i * 11, -8.5, 2.2, '#fde047'); }
  c.restore(); outline(c, sh); c.lineWidth = 2.6; c.lineJoin = 'round'; c.strokeStyle = INK; c.stroke();
}
// packs are drawn once, then stamped
const sprites = new Map();
function pack(c, d, x, y, k, sx, sy) {
  const res = c.getTransform().a * k, q = Math.max(1, Math.ceil(res * 2) / 2), key = [d.shape, d.col, d.name, d.size, d.pic, d.fin, d.fest ? 1 : 0, q].join();
  let s = sprites.get(key); if (!s) { if (sprites.size > 90) sprites.clear(); s = document.createElement('canvas'); s.width = 66 * q; s.height = 90 * q; const z = s.getContext('2d'); z.scale(q, q); z.translate(33, 84); rawPack(z, d); sprites.set(key, s); }
  const w = 66 * k * (sx || 1), h = 90 * k * (sy || 1); c.drawImage(s, x - w / 2, y - h * 84 / 90, w, h);
}

const SKIN = ['#f2c79f', '#d99a6c', '#b5764a', '#8d5633', '#6b3f25'], WEAR = ['#38bdf8', '#fb7185', '#fde047', '#a3e635', '#c4b5fd', '#fdba74', '#5eead4', '#f9a8d4', '#fff'];
// A shopper, feet at (0,0), about 44 tall
function person(c, p, walk, still) {
  const L = p.look, skin = SKIN[L % 5], top = WEAR[L % 9], leg = ['#1f2937', '#1e3a8a', '#7c2d12', '#334155'][(L >> 4) % 4], kind = (L >> 7) % 6, sw = Math.sin(walk) * (still ? 0 : 5), bob = still ? 0 : Math.abs(Math.sin(walk)) * 1.8;
  c.lineWidth = 2; c.strokeStyle = INK; c.lineJoin = c.lineCap = 'round';
  c.fillStyle = 'rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(0, 0, 11, 3, 0, 0, 7); c.fill();
  c.save(); c.translate(0, -bob);
  if (kind === 1 && !p.rider) { poly(c, [[-9, -1], [9, -1], [7, -22], [-7, -22]], top, 2); c.beginPath(); c.moveTo(-8, -4); c.lineTo(8, -4); c.stroke(); } // sari or long kurta
  else { c.lineWidth = 6.5; c.strokeStyle = INK; c.beginPath(); c.moveTo(-3, -13); c.lineTo(-3 + sw, -1); c.moveTo(3, -13); c.lineTo(3 - sw, -1); c.stroke(); c.lineWidth = 3.4; c.strokeStyle = leg; c.stroke(); }
  if (p.rider) box(c, -14, -29, 9, 14, 2, '#bef264', 2);
  box(c, -8, -28, 16, kind === 1 ? 12 : 17, 6, p.rider ? '#f33fab' : top, 2);
  if (kind === 1 && !p.rider) { c.beginPath(); c.moveTo(-6, -27); c.lineTo(7, -14); c.lineWidth = 4; c.strokeStyle = WEAR[(L + 3) % 9]; c.stroke(); }
  // arm, raised when holding a pack
  const up = p.arm || 0; c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.moveTo(5, -23); c.lineTo(9 + up * 2, -14 - up * 14); c.stroke(); c.lineWidth = 3; c.strokeStyle = skin; c.stroke();
  // head
  c.save(); c.translate(0, -35); if (p.tilt) c.rotate(p.tilt);
  if (!p.rider && (kind === 2 || kind === 1)) { dot(c, -7, -2, 5, '#1c1917', 2); }
  if (!p.rider && kind === 4) box(c, -9, -7, 18, 17, 7, '#1c1917', 2);
  dot(c, 0, 0, 8, skin, 2);
  if (p.rider) { c.beginPath(); c.arc(0, -1, 9, Math.PI, 0); c.lineTo(9, 1); c.lineTo(-9, 1); c.closePath(); c.fillStyle = '#fde047'; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
  else if (kind === 3) { c.beginPath(); c.ellipse(0, -6, 10, 6, 0, 0, 7); c.fillStyle = WEAR[(L + 5) % 9]; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.moveTo(-6, -9); c.lineTo(5, -4); c.lineWidth = 1.4; c.stroke(); }
  else if (kind === 5) { c.beginPath(); c.arc(0, -2, 8.4, Math.PI, 0); c.lineTo(14, -2); c.closePath(); c.fillStyle = WEAR[(L + 2) % 9]; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
  else { c.beginPath(); c.arc(0, 0, 8, Math.PI * 0.98, Math.PI * 0.02 + Math.PI * 2 * 0); c.quadraticCurveTo(3, -4, -8, -1); c.closePath(); c.fillStyle = L % 11 === 3 ? '#d1d5db' : '#1c1917'; c.fill(); }
  // face turns towards what it looks at
  const ex = p.gx == null ? 2 : p.gx, ey = p.gy || 0; if (!p.back) { dot(c, ex - 2.6, 0.6 + ey, 1.25, INK); dot(c, ex + 2.6, 0.6 + ey, 1.25, INK); c.beginPath(); c.lineWidth = 1.4; c.strokeStyle = INK; if (p.res === 'buy') c.arc(ex, 3, 2.6, 0.2, 2.9); else if (p.res === 'empty') c.arc(ex, 6.4, 2.4, 3.5, 5.9); else { c.moveTo(ex - 1.6, 4.4); c.lineTo(ex + 1.6, 4.4); } c.stroke(); }
  c.restore(); c.restore();
}
function keeper(c, i, mood, t, still) {
  const y = still ? 0 : Math.sin(t * 2.2 + i) * 0.8; c.save(); c.translate(0, y);
  box(c, -13, 4, 26, 30, 9, ['#fff', '#f33fab', '#38bdf8', '#92400e'][i], 2); if (i === 3) box(c, -8, 12, 16, 22, 3, '#fde68a', 1.6);
  dot(c, 0, -4, 10.5, SKIN[(i * 2 + 1) % 5], 2);
  if (i === 0) { c.fillStyle = '#e5e7eb'; c.beginPath(); c.arc(0, -5, 10.5, Math.PI * 1.02, -0.06); c.quadraticCurveTo(0, -12, -10, -5); c.fill(); c.stroke(); box(c, -6.5, 0.5, 13, 3.4, 1.7, '#e5e7eb', 1.4); }
  if (i === 1) { c.lineWidth = 2.6; c.strokeStyle = INK; c.beginPath(); c.arc(0, -4, 12.4, 3.3, 6.1); c.stroke(); box(c, -14.5, -6, 5, 9, 2, '#a3e635', 1.6); box(c, 9.5, -6, 5, 9, 2, '#a3e635', 1.6); }
  if (i === 2) { c.fillStyle = '#1c1917'; c.beginPath(); c.arc(0, -5, 10.5, Math.PI, 0); c.quadraticCurveTo(4, -10, -10, -5); c.fill(); dot(c, 0, -15, 4.4, '#1c1917', 1.6); }
  if (i === 3) { c.fillStyle = '#7c2d12'; c.beginPath(); c.ellipse(0, -13, 13, 4.6, -0.12, 0, 7); c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); c.lineWidth = 1.6; c.beginPath(); c.arc(-3.6, -3, 3, 0, 7); c.moveTo(6.6, -3); c.arc(3.6, -3, 3, 0, 7); c.stroke(); }
  dot(c, -3.6, -3, 1.4, INK); dot(c, 3.6, -3, 1.4, INK); c.lineWidth = 1.8; c.strokeStyle = INK; c.beginPath(); if (mood < 0) { c.arc(0, 5.6, 3.2, 3.7, 5.7); c.moveTo(-7, -8); c.lineTo(-2, -6); c.moveTo(7, -8); c.lineTo(2, -6); } else c.arc(0, 0.6, 3.4, 0.3, 2.8); c.stroke(); c.restore();
}
function vanArt(c, dir, load, d, bounce, front) {
  c.save(); c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(0, 1, front ? 14 : 27, 3.4, 0, 0, 7); c.fill(); c.translate(0, -bounce); const col = HEX[d.col];
  if (front) { box(c, -12, -31, 24, 28, 4, col, 2.4); box(c, -9, -27, 18, 9, 2, '#dbeafe', 2); dot(c, -7, -9, 2.4, '#fde047', 1.4); dot(c, 7, -9, 2.4, '#fde047', 1.4); box(c, -11, -4, 5, 5, 1, INK); box(c, 6, -4, 5, 5, 1, INK); }
  else { c.scale(dir, 1); box(c, -26, -31, 35, 26, 3, '#fff', 2.4); c.fillStyle = col; c.fillRect(-24.8, -15, 32.6, 8.6); poly(c, [[9, -25], [18, -25], [25, -15], [25, -5], [9, -5]], col, 2.4); poly(c, [[12, -22], [17, -22], [21.5, -15], [12, -15]], '#dbeafe', 1.6); c.save(); c.scale(dir, 1); text(c, d.name.toUpperCase().slice(0, 9), -8.5 * dir, -21.5, Math.min(9, 52 / Math.max(4, d.name.length)), INK); c.restore();
    for (const x of [-16, 16]) { dot(c, x, -4, 5.4, INK); dot(c, x, -4, 2.2, '#cbd5e1'); } }
  c.restore();
}
function crate(c, x, y, k, col, a) { c.save(); c.translate(x, y); c.rotate(a || 0); c.scale(k, k); box(c, -9, -8, 18, 16, 2, '#d6a567', 2); c.fillStyle = col; c.fillRect(-8, -3, 16, 6); c.restore(); }

/* ---------- the four shop fronts, 172 wide and 158 tall ---------- */
const SW = 172, SH = 158, SLOT = [24, 65.5, 107, 148.5], MINE = [1, 2, 1, 2], BASE = 112;
const LOOKS = [{ wall: '#fde9c8', aw: ['#e5383b', '#fff'], low: '#c98d4e' }, { wall: '#ede9fe', aw: ['#7c3aed', '#c4b5fd'], low: '#5b21b6' }, { wall: '#e0f2fe', aw: ['#0369a1', '#fff'], low: '#94a3b8' }, { wall: '#ecfccb', aw: ['#3f6212', '#d9f99d'], low: '#92643a' }];
function shopBack(c, i, s, up) {
  const L = LOOKS[i]; box(c, 0, 8, SW, SH - 8, 3, L.wall, 0);
  if (i === 0) { c.fillStyle = '#f7d9a4'; for (let x = 8; x < SW; x += 22) c.fillRect(x, 28, 9, 34); for (let k = 0; k < 7; k++) { c.fillStyle = ['#ef4444', '#22c55e', '#3b82f6'][k % 3]; rr(c, 6 + k * 9, 30, 7, 17, 1); c.fill(); } }
  if (i === 1) { c.strokeStyle = '#c4b5fd'; c.lineWidth = 2; for (let y = 36; y < 62; y += 11) { c.beginPath(); c.moveTo(4, y); c.lineTo(SW - 4, y); c.stroke(); } c.fillStyle = '#d8b4fe'; for (let k = 0; k < 9; k++) c.fillRect(8 + k * 18, 38 + (k % 2) * 11, 11, 8); }
  if (i === 2) { c.fillStyle = '#fff'; for (const x of [12, 66, 120]) { rr(c, x, 31, 40, 4, 2); c.fill(); } c.fillStyle = 'rgba(255,255,255,.5)'; for (const x of [12, 66, 120]) poly(c, [[x, 35], [x + 40, 35], [x + 54, 112], [x - 14, 112]], 'rgba(255,255,255,.33)'); }
  if (i === 3) { c.strokeStyle = '#a16207'; c.lineWidth = 1.5; for (const x of [18, 60, 154]) { c.beginPath(); c.moveTo(x, 26); c.lineTo(x, 36); c.stroke(); dot(c, x, 41, 6, '#4d7c0f'); dot(c, x - 5, 46, 5, '#65a30d'); dot(c, x + 5, 47, 5, '#4d7c0f'); } }
  // counter
  c.fillStyle = L.low; c.fillRect(0, BASE + 8, SW, SH - BASE - 8); c.fillStyle = 'rgba(0,0,0,.1)'; for (let x = 0; x < SW; x += 29) c.fillRect(x, BASE + 8, 2, SH - BASE - 8);
}
function shopFront(c, i, s, up, lit) {
  const L = LOOKS[i]; c.lineWidth = 3; c.strokeStyle = INK; rr(c, 0, 8, SW, SH - 8, 3); c.stroke();
  for (let k = 0; k < 8; k++) { const w = (SW + 8) / 8, x = -4 + k * w; c.beginPath(); c.moveTo(x, 10); c.lineTo(x + w, 10); c.lineTo(x + w, 24); c.arc(x + w / 2, 24, w / 2, 0, Math.PI); c.closePath(); c.fillStyle = L.aw[k % 2]; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
  const nm = SHOPS[i].name.toUpperCase(); box(c, 22, -4, SW - 44, 19, 3, s.open ? '#fff' : '#d4d4d8', 2.4); text(c, nm, SW / 2, 6.4, 10.5, INK);
  if (up) { box(c, SW - 19, 126, 14, 20, 2, '#f33fab', 1.8); }
}
function shutter(c, k, i, riv) { // k: 1 closed, 0 fully open
  if (k <= 0) return; const h = (SH - 34) * k; c.save(); c.beginPath(); c.rect(2, 30, SW - 4, h); c.clip(); const tint = mix(LOOKS[i].aw[0], '#dbe2ea', 0.62); c.fillStyle = tint; c.fillRect(0, 28, SW, SH); c.strokeStyle = mix(tint, '#1e293b', 0.22); c.lineWidth = 2; for (let y = 36 - (1 - k) * 30; y < SH; y += 9) { c.beginPath(); c.moveTo(0, y); c.lineTo(SW, y); c.stroke(); } c.restore(); c.fillStyle = INK; c.fillRect(2, 28 + h, SW - 4, 4);
  if (k > 0.95) { // a poster for a rival, and something asleep on the step
    c.save(); c.translate(i % 2 ? 132 : 38, 100); c.rotate(i % 2 ? 0.07 : -0.06); box(c, -17, -31, 34, 46, 1, '#fff', 2); c.fillStyle = mix(HEX[riv.col], '#ffffff', 0.6); c.fillRect(-15, -29, 30, 42); pack(c, riv, 0, 10, 0.42); c.restore();
    if (i === 2) { c.save(); c.translate(128, 151); c.lineWidth = 2; c.strokeStyle = INK; c.beginPath(); c.ellipse(0, 0, 17, 9, 0, Math.PI, 0); c.lineTo(17, 4); c.lineTo(-17, 4); c.closePath(); c.fillStyle = '#fb923c'; c.fill(); c.stroke(); poly(c, [[-22, -9], [-20, -14], [-16, -10], [-13, -14], [-11, -8]], '#fb923c', 2); dot(c, -16, -3, 7, '#fb923c', 2); c.beginPath(); c.arc(-19, -3, 1.6, 0, 3.1); c.moveTo(-11.4, -3); c.arc(-13, -3, 1.6, 0, 3.1); c.moveTo(16, 2); c.quadraticCurveTo(24, 0, 20, -8); c.lineWidth = 1.7; c.stroke(); text(c, 'z z', -10, -23, 9, INK); c.restore(); }
    else { const X = i === 1 ? 26 : 30; box(c, X - 9, 136, 18, 18, 2, '#c2410c', 2); for (const a of [-7, 0, 7]) { c.beginPath(); c.ellipse(X + a, 128 - (a ? 0 : 5), 4, 9, a / 12, 0, 7); c.fillStyle = '#4d7c0f'; c.fill(); c.lineWidth = 1.8; c.strokeStyle = INK; c.stroke(); } }
    const x = SW / 2, y = 88; c.lineWidth = 4; c.strokeStyle = INK; c.beginPath(); c.arc(x, y - 8, 8, Math.PI, 0); c.lineTo(x + 8, y); c.moveTo(x - 8, y - 8); c.lineTo(x - 8, y); c.stroke(); box(c, x - 13, y - 2, 26, 20, 3, '#fde047', 2.6); dot(c, x, y + 7, 2.6, INK); }
}

/* ---------- sounds, made in code ---------- */
function sounds() {
  let ac = null, on = store.get('sound', true), mg;
  const note = (f, t0, dur, type, vol, to) => { if (!ac || !on) return; const t = ac.currentTime + (t0 || 0), o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'square'; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.05, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g).connect(mg); o.start(t); o.stop(t + dur + 0.02); };
  const thud = (vol, f, dur) => { if (!ac || !on) return; const n = ac.sampleRate * dur | 0, b = ac.createBuffer(1, n, ac.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2); const s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(); l.type = 'lowpass'; l.frequency.value = f; g.gain.value = vol; s.buffer = b; s.connect(l).connect(g).connect(mg); s.start(); };
  let run = 0;
  return {
    get on() { return on; },
    wake() { if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { ac = new A(); mg = ac.createGain(); mg.gain.value = 0.9; mg.connect(ac.destination); } catch (e) { ac = null; } } else if (ac.state === 'suspended') ac.resume(); },
    sleep() { if (ac && ac.state === 'running') ac.suspend(); },
    toggle() { on = !on; store.set('sound', on); return on; },
    coin() { run = Math.min(run + 1, 14); const f = 620 * Math.pow(1.045, run); note(f, 0, 0.07, 'square', 0.035); note(f * 1.5, 0.05, 0.13, 'square', 0.035); }, iou() { note(330, 0, 0.09, 'triangle', 0.07, 440); }, miss() { run = 0; note(190, 0, 0.2, 'sawtooth', 0.045, 95); },
    ring() { [0, 0.12, 0.36, 0.48].forEach(t => note(1180, t, 0.09, 'square', 0.03, 1320)); }, tap() { note(480, 0, 0.05, 'triangle', 0.09, 640); }, drop() { thud(0.3, 420, 0.16); note(120, 0, 0.12, 'sine', 0.16, 60); }, go() { note(294, 0, 0.07, 'square', 0.028); note(294, 0.1, 0.09, 'square', 0.028); }, make() { for (let i = 0; i < 4; i++) setTimeout(() => thud(0.16, 900, 0.07), i * 90); },
    till() { [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.07, 0.16, 'triangle', 0.09)); }, bad() { [392, 330, 262].forEach((f, i) => note(f, i * 0.13, 0.22, 'sawtooth', 0.04)); }, fan() { [523, 523, 784, 1047, 784, 1047].forEach((f, i) => note(f, i * 0.11, 0.2, 'square', 0.045)); }, star(k) { note(700 + k * 180, 0, 0.3, 'triangle', 0.13, 1400 + k * 200); }, lose() { [330, 262, 208, 165].forEach((f, i) => note(f, i * 0.2, 0.34, 'triangle', 0.1)); },
  };
}

/* ==================== THE GAME ON THE PAGE ==================== */
function SnackGame(out) {
  const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches, snd = sounds();
  out.innerHTML = `<div class="sg" tabindex="-1"><div class="sg-hud"><div class="sg-mo"><b data-mo></b><i><u data-bar></u></i></div><div class="sg-n cash"><small>Cash</small><b data-cash></b></div><div class="sg-n owed"><small>Owed</small><b data-owed></b></div><div class="sg-bt"><button type="button" data-mute></button><button type="button" data-pause aria-label="Pause">${icon('pause')}</button><button type="button" data-quit aria-label="Leave the game">${icon('x')}</button></div></div>
<div class="sg-stage"><canvas aria-label="A street with your factory, a delivery van and four shops. Your pack stands beside three rivals on each shelf." role="img"></canvas><div class="sg-over" hidden></div></div><div class="sg-panel"></div><div class="sr" role="status" aria-live="polite"></div></div>`;
  function icon(k) { return `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${{ pause: '<path d="M8 5v14M16 5v14"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', on: '<path d="M4 9v6h4l5 4V5L8 9ZM17 9q2 3 0 6M20 6.500q4 5.500 0 11"/>', off: '<path d="M4 9v6h4l5 4V5L8 9ZM17 9.500l5 5M22 9.500l-5 5"/>', eye: '<path d="M2 12q10-12 20 0-10 12-20 0Z"/><circle cx="12" cy="12" r="2.500"/>', next: '<path d="M9 5l7 7-7 7"/>' }[k]}</svg>`; }
  const el = out.firstChild, $ = q => el.querySelector(q), $$ = q => [...el.querySelectorAll(q)], panel = $('.sg-panel'), stage = $('.sg-stage'), over = $('.sg-over'), cv = $('canvas'), ctx = cv.getContext('2d'), live = $('[role=status]');
  let G = null, cfg, view = 'title', cur = 'INR', W = 0, H = 0, dpr = 1, geo = null, bg = null, bgKey = '', now = 0, acc = 0, paused = false, speed = 1, shake = 0, cashShown = 0, owedShown = 0, fx = [], keepers = [0, 0, 0, 0], squash = [0, 0, 0, 0], shutters = [1, 1, 1, 1], des = null, desShop = 0, desPop = 0, squint = 0, squintOn = false, stock = 0, attract = null, sky = 0.35, skyT = 0.35, hint = null, helped = store.get('helped', 0), starFx = null, conveyor = 0;
  const say = t => { live.textContent = ''; setTimeout(() => { live.textContent = t; }, 60); };
  const cash = x => { const v = x * FEE[cur], r = Math.round(v); return (r < 0 ? '−' : '') + Math.abs(r).toLocaleString(LOC[cur], { style: 'currency', currency: cur, maximumFractionDigits: 0 }); };
  const small = x => { const v = x * FEE[cur]; return v.toLocaleString(LOC[cur], { style: 'currency', currency: cur, minimumFractionDigits: cur === 'INR' && Math.abs(v - Math.round(v)) < 0.05 ? 0 : cur === 'INR' ? 1 : 2, maximumFractionDigits: cur === 'INR' ? 1 : 2 }); };
  const mute = () => { const b = $('[data-mute]'); b.innerHTML = icon(snd.on ? 'on' : 'off'); b.setAttribute('aria-label', snd.on ? 'Turn sound off' : 'Turn sound on'); b.setAttribute('aria-pressed', String(!snd.on)); };
  const E = () => G || attract;

  /* ---------- where things stand ---------- */
  function resize() {
    const r = stage.getBoundingClientRect(); if (!r.width || !r.height) return; W = r.width; H = r.height; dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); bgKey = '';
    if (Math.min(W / 390, H / 456) > Math.min(W / 940, H / 330) * 1.25) { const need = 456, s = Math.min(W / 390, H / need), uw = W / s, uh = H / s, x0 = (uw - 390) / 2, pav = 17, road = 38, sky = uh - (SH * 2 + pav * 2 + road + 6);
      const y1 = sky, y2 = sky + SH + pav + road + 6; geo = { tall: true, s, uw, uh, shops: [[x0 + 5, y1], [x0 + 213, y1], [x0 + 5, y2], [x0 + 213, y2]], fac: [uw / 2, sky], roadY: y1 + SH + pav + road - 9, pav, road: [y1 + SH + pav, road], midX: uw / 2, ground: sky }; }
    else { const s = Math.min(W / 940, H / 330), uw = W / s, uh = H / s, pav = 20, road = 44, y = uh - road - pav - SH, x0 = (uw - 910) / 2; geo = { tall: false, s, uw, uh, shops: [0, 1, 2, 3].map(i => [x0 + 184 + i * 184, y]), fac: [x0 + 84, y + SH], roadY: uh - 12, pav, road: [uh - road, road], midX: x0 + 84, ground: y + SH - 26 }; }
  }
  const vanPos = v => { // van position in street units
    const g = geo, home = g.tall ? [g.midX, g.fac[1] + 22] : [g.midX + 10, g.roadY]; if (v.st === 'home' || v.to < 0) return { x: home[0], y: home[1], dir: 1, front: g.tall };
    const sh = g.shops[v.to], tx = sh[0] + SW / 2, k = v.st === 'drop' ? 1 : v.st === 'go' ? ease.io(Math.min(1, v.t / v.dur)) : 1 - ease.io(Math.min(1, v.t / v.dur)), out_ = v.st !== 'back';
    if (!g.tall) return { x: home[0] + (tx - home[0]) * k, y: g.roadY, dir: out_ ? 1 : -1 };
    const a = g.roadY - home[1], b = Math.abs(tx - g.midX), d = k * (a + b); if (d < a) return { x: g.midX, y: home[1] + d, front: true, dir: 1 }; const s = Math.sign(tx - g.midX); return { x: g.midX + s * (d - a), y: g.roadY, dir: out_ ? s : -s };
  };
  const skyCol = t => { const K = [[0, '#fbcfe8', '#fde68a'], [0.2, '#7dd3fc', '#e0f2fe'], [0.65, '#38bdf8', '#dbeafe'], [0.85, '#fb923c', '#fde68a'], [1, '#312e81', '#a78bfa']]; let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const k = clamp((t - K[i][0]) / (K[i + 1][0] - K[i][0])); return [mix(K[i][1], K[i + 1][1], k), mix(K[i][2], K[i + 1][2], k)]; };

  // things that don't move are drawn once per month
  function paintBg() {
    const S = E().S, g = geo, key = [W, H, S.m, view === 'title', S.design.col, JSON.stringify(S.up), S.shops.map(s => s.open + s.riv.map(r => r.col).join()).join('|')].join(); if (key === bgKey) return; bgKey = key;
    bg = bg || document.createElement('canvas'); bg.width = cv.width; bg.height = cv.height; const c = bg.getContext('2d'); c.scale(dpr * g.s, dpr * g.s);
    // town behind
    const base = g.tall ? g.ground : g.ground + 26, r = rngOf(7); c.fillStyle = 'rgba(255,255,255,.55)'; for (let x = -10; x < g.uw; x += 34) { const h = 22 + r() * (g.tall ? Math.min(46, g.ground * 0.5) : 90); c.fillRect(x, base - h, 30, h); } c.fillStyle = 'rgba(30,41,59,.13)'; for (let x = -24; x < g.uw; x += 27) { const h = 14 + r() * (g.tall ? 26 : 60); c.fillRect(x, base - h, 25, h); }
    if (!g.tall) { c.fillStyle = '#bbf7d0'; c.fillRect(0, base - 8, g.uw, 10); }
    c.fillStyle = '#e7d8bd'; c.fillRect(0, base, g.uw, g.uh - base);
    if (g.tall) { c.fillStyle = '#4b5563'; c.fillRect(g.midX - 17, base, 34, g.road[0] - base + 6); }
    c.fillStyle = '#d6c6a5'; c.fillRect(0, g.road[0] - g.pav, g.uw, g.pav); if (g.tall) { c.fillStyle = '#d6c6a5'; c.fillRect(0, g.uh - g.pav, g.uw, g.pav); c.fillStyle = '#4b5563'; c.fillRect(g.midX - 17, g.road[0] - g.pav - 2, 34, g.pav + 4); }
    c.fillStyle = '#4b5563'; c.fillRect(0, g.road[0], g.uw, g.road[1]); c.fillStyle = '#111'; c.fillRect(0, g.road[0] - 2, g.uw, 2.4); c.fillStyle = '#fde047'; for (let x = 6; x < g.uw; x += 34) c.fillRect(x, g.road[0] + g.road[1] / 2 - 1.5, 17, 3);
    if (!g.tall) S.shops.forEach((s, i) => flats(c, i, g.shops[i][0], g.shops[i][1] + 14, floors()));
    factory(c, S);
    S.shops.forEach((s, i) => { c.save(); c.translate(...g.shops[i]); shopBack(c, i, s, S.up.sign); c.restore(); });
  }
  // homes above the shops, when there's room for them
  const floors = () => geo.tall ? 0 : Math.max(0, Math.min(2, Math.floor((geo.shops[0][1] - 34) / 52)));
  const winAt = (i, f, k) => [20 + k * 48, -(f + 1) * 52 + 10];
  function flats(c, i, x, y, n) {
    n -= n > 1 && (i === 1 || i === 3) ? 1 : 0; if (n < 1) return; const h = n * 52, col = ['#fecaca', '#fef3c7', '#bfdbfe', '#fed7aa'][i]; c.save(); c.translate(x, y); box(c, 4, -h, SW - 8, h + 4, 0, col, 3); box(c, -1, -h - 6, SW + 2, 9, 1, '#fff', 2.6);
    for (let f = 0; f < n; f++) for (let k = 0; k < 3; k++) { const [wx, wy] = winAt(i, f, k); box(c, wx, wy, 30, 27, 2, '#93c5fd', 2.4); c.fillStyle = '#fff'; c.fillRect(wx + 14, wy + 1, 2, 25); if ((i + f + k) % 3 === 0) { box(c, wx - 3, wy + 24, 36, 8, 1, '#c2410c', 2); for (let q = 0; q < 4; q++) dot(c, wx + 3 + q * 8, wy + 23, 4.4, q % 2 ? '#65a30d' : '#4d7c0f', 1.4); } }
    if (i === 0) { box(c, 116, -h - 34, 32, 26, 3, '#1f2937', 2.4); box(c, 113, -h - 38, 38, 6, 2, '#374151', 2); } // water tank
    if (i === 2) { c.lineWidth = 2; c.strokeStyle = INK; c.beginPath(); c.moveTo(40, -h - 6); c.lineTo(40, -h - 34); c.moveTo(28, -h - 32); c.lineTo(52, -h - 32); c.moveTo(31, -h - 25); c.lineTo(49, -h - 25); c.stroke(); }
    c.restore();
  }
  function homes(c) { // lights at dusk, washing in the wind
    const n0 = floors(); if (!n0) return; const lit = clamp((sky - 0.74) * 8);
    geo.shops.forEach(([x, y], i) => { const n = n0 - (n0 > 1 && (i === 1 || i === 3) ? 1 : 0); c.save(); c.translate(x, y + 14); if (lit) { c.globalAlpha = lit; c.fillStyle = '#fde047'; for (let f = 0; f < n; f++) for (let k = 0; k < 3; k++) if ((i * 5 + f * 3 + k * 7) % 4) { const [wx, wy] = winAt(i, f, k); c.fillRect(wx + 1.6, wy + 1.6, 12, 23.6); c.fillRect(wx + 16.4, wy + 1.6, 12, 23.6); } c.globalAlpha = 1; }
      if (i % 2) { const ty = -n * 52 - 26; c.lineWidth = 2; c.strokeStyle = INK; c.beginPath(); c.moveTo(18, ty + 20); c.lineTo(18, ty); c.quadraticCurveTo(80, ty + 7, 146, ty); c.lineTo(146, ty + 20); c.stroke(); ['#f33fab', '#fff', '#38bdf8', '#fde047'].forEach((q, k) => { const w = STILL ? 0 : Math.sin(now * 2 + k) * 2.4, a = 34 + k * 27, b = ty + 4; poly(c, [[a, b], [a + 17, b], [a + 17 + w, b + 15], [a + w, b + 15]], q, 1.8); }); } c.restore(); });
  }
  function factory(c, S) {
    const g = geo, k = g.tall ? clamp(g.fac[1] / 96, 0.62, 1.05) : 1.12; c.save(); c.translate(g.fac[0], g.fac[1]); c.scale(k, k);
    c.fillStyle = '#9ca3af'; c.strokeStyle = INK; box(c, 34, -92, 15, 50, 2, '#fb7185', 2.6); c.fillStyle = '#fff'; c.fillRect(35.4, -82, 12.4, 6);
    poly(c, [[-62, 0], [-62, -46], [-40, -64], [-40, -46], [-18, -64], [-18, -46], [4, -64], [4, -46], [62, -46], [62, 0]], '#fff', 3); c.fillStyle = HEX[S.design.col]; c.fillRect(-60.5, -45, 121, 9);
    for (const x of [-54, 38]) box(c, x, -31, 17, 13, 2, '#bae6fd', 2); box(c, -30, -30, 60, 30, 2, '#334155', 2.4); c.restore();
  }

  /* ---------- one frame of the street ---------- */
  function street(dt) {
    const e = E(), S = e.S, T = e.T, g = geo, c = ctx, run = T && !T.done; paintBg();
    skyT = view === 'run' && T ? clamp(T.t / T.len) * 0.98 : view === 'title' ? 0.4 : view === 'end' ? 1 : 0.28; sky += (skyT - sky) * (view === 'run' ? 1 : Math.min(1, dt * 3));
    c.setTransform(dpr, 0, 0, dpr, 0, 0); const [a, b] = S.rain && view === 'run' ? ['#64748b', '#cbd5e1'] : skyCol(sky), gr = c.createLinearGradient(0, 0, 0, g.ground * g.s + 30); gr.addColorStop(0, a); gr.addColorStop(1, b); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    if (shake > 0 && !STILL) { c.translate((Math.random() - 0.5) * shake * 7, (Math.random() - 0.5) * shake * 7); shake = Math.max(0, shake - dt * 3); }
    c.scale(g.s, g.s);
    { const sx = 24 + sky * (g.uw - 48), hh = g.tall ? g.ground : g.ground * 0.8, sy = hh * 0.95 - Math.sin(clamp(sky, 0.03, 0.97) * Math.PI) * hh * 0.7; if (!S.rain || view !== 'run') dot(c, sx, sy, 13, sky > 0.93 ? '#fef9c3' : '#fde047', 2.4); }
    if (!STILL) { c.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 3; i++) { const x = (now * (5 + i * 2) + i * 170) % (g.uw + 80) - 40, y = 12 + i * 13; c.beginPath(); c.ellipse(x, y, 17, 6, 0, 0, 7); c.ellipse(x + 9, y - 4, 10, 6, 0, 0, 7); c.fill(); } }
    c.save(); c.scale(1 / g.s / dpr, 1 / g.s / dpr); c.drawImage(bg, 0, 0); c.restore();
    homes(c);
    // factory life: smoke, crates in the window
    { const k = g.tall ? clamp(g.fac[1] / 96, 0.62, 1.05) : 1.12, n = Math.round(stock); c.save(); c.translate(g.fac[0], g.fac[1]); c.scale(k, k);
      if (!STILL) for (let i = 0; i < 4; i++) { const t = (now * 0.45 + i / 4) % 1; c.globalAlpha = (1 - t) * (conveyor > 0 ? 0.95 : 0.5); dot(c, 41.5 + Math.sin(t * 5 + i) * 4 + t * 14, -95 - t * 26, 4 + t * 7, '#fff'); } c.globalAlpha = 1;
      for (let i = 0; i < Math.min(n, 15); i++) crate(c, -22 + (i % 5) * 11, -5 - Math.floor(i / 5) * 9.4, 0.56, HEX[S.design.col], 0);
      if (conveyor > 0) { conveyor -= dt; box(c, -58, -9, 24, 4, 2, '#111'); for (let i = 0; i < 3; i++) { const x = -56 + (now * 26 + i * 9) % 24; pack(c, S.design, x, -9, 0.17); } }
      box(c, -19, -79, 38, 17, 8, n ? '#bef264' : '#fb7185', 2.4); text(c, String(n), 0, -70, 12.5, INK); c.restore(); }
    // shops
    S.shops.forEach((s, i) => {
      const [x, y] = g.shops[i], sq = squash[i] = Math.max(0, squash[i] - dt * 3.4); shutters[i] += ((s.open && !(view === 'end' && S.over === 'broke') ? 0 : 1) - shutters[i]) * Math.min(1, dt * 5); c.save(); c.translate(x + SW / 2, y + SH); if (sq && !STILL) c.scale(1 + Math.sin(sq * 9) * sq * 0.03, 1 - Math.sin(sq * 9) * sq * 0.05); c.translate(-SW / 2, -SH);
      if (shutters[i] < 0.98) shelf(c, i, s, S);
      shopFront(c, i, s, S.up.sign && s.open); shutter(c, shutters[i] < 0.02 ? 0 : shutters[i], i, s.riv[1]); if (shutters[i] > 0.02) { c.save(); c.beginPath(); c.rect(-10, -10, SW + 20, 44); c.clip(); shopFront(c, i, s); c.restore(); }
      if (view === 'run' && s.open && T.queue.includes(i)) { const k = Math.sin(now * 8) * (STILL ? 0 : 2); poly(c, [[SW / 2 - 9, -26 + k], [SW / 2 + 9, -26 + k], [SW / 2, -14 + k]], '#f33fab', 2.4); }
      const od = view === 'run' && T.orders.find(o => o.st === 1 && o.i === i); if (od) { const w = STILL ? 0 : Math.sin(now * 22) * 0.05, left = 1 - od.t / od.len; c.save(); c.translate(SW / 2, 44); c.rotate(w); box(c, -62, -15, 124, 31, 6, '#f33fab', 2.8); c.fillStyle = '#fff'; c.fillRect(-57, 7, 114, 5); c.fillStyle = INK; c.fillRect(-57, 7, 114 * left, 5); text(c, 'Party! 3 crates, cash', 0, -4, 10.6, INK); c.restore(); }
      c.restore();
      if (S.m === 9 || S.sleeve === S.m + 1) for (let k = 0; k < 9; k++) { const lx = x + 6 + k * 20, ly = y + 34 + Math.sin(k * 0.8) * 3; dot(c, lx, ly, 2.8, ['#fde047', '#f33fab', '#bef264'][(k + (STILL ? 0 : Math.floor(now * 3))) % 3], 1.2); }
    });
    // shoppers and van, back to front
    const T2 = T && (view === 'run' || view === 'title') ? T : null;
    if (T2) { const v = vanPos(T2.van); drawVan(c, v, T2); T2.live.forEach(p => shopper(c, p, g, S)); } else drawVan(c, vanPos({ st: 'home', to: -1 }), { van: { st: 'home' } });
    if (S.rain && view === 'run' && !STILL) { c.strokeStyle = 'rgba(224,242,254,.65)'; c.lineWidth = 1.4; c.beginPath(); for (let i = 0; i < 70; i++) { const x = (i * 61.7 + now * 70) % (g.uw + 40) - 20, y = (i * 97.3 + now * 520) % g.uh; c.moveTo(x, y); c.lineTo(x - 3, y + 12); } c.stroke(); }
    effects(c, dt, g);
    if (hint && view === 'run') { const [x, y] = g.shops[hint.i], k = STILL ? 0 : Math.sin(now * 6) * 3, bx = x + SW / 2, by = y + 62 + k; const s = hint.t; c.font = `800 12.5px ${FONT}`; const w = c.measureText(s).width + 22; const hx = clamp(bx, w / 2 + 4, g.uw - w / 2 - 4); poly(c, [[bx - 8, by + 12], [bx + 8, by + 12], [bx, by + 25]], '#f33fab', 2.6); box(c, hx - w / 2, by - 13, w, 27, 5, '#f33fab', 2.6); text(c, s, hx, by + 1, 12.5, INK); }
  }
  function shelf(c, i, s, S) {
    const L = LOOKS[i], cap = E().shelfCap(), n = view === 'title' || view === 'run' ? s.shelf : s.shelf, low = view === 'run' && n <= 1; c.save(); c.translate(i % 2 ? 44 : 128, 47); keeper(c, i, n < 1 && view === 'run' ? -1 : s.mood, now, STILL); c.restore();
    box(c, 2, BASE, SW - 4, 9, 0, '#fff', 2.4);
    let r = 0; for (let k = 0; k < 4; k++) {
      const x = SLOT[k]; if (i === 1) box(c, x - 18.5, 62, 37, 49, 4, '#fff', 1.6); const sz = i === 1 ? 0.5 : 0.62;
      if (k !== MINE[i]) { const d = s.riv[r++]; if (i !== 1) pack(c, d, x + 3, BASE - 3, sz * 0.97); pack(c, d, x, BASE, sz); continue; }
      const me = S.sleeve === S.m + 1 ? { ...S.design, fest: 1 } : S.design;
      if (n < 1) { c.save(); c.setLineDash([5, 4]); c.lineWidth = 2.4; c.strokeStyle = low && !STILL && Math.sin(now * 9) > 0 ? '#e11d48' : '#111'; rr(c, x - 16, BASE - 47, 32, 46, 4); c.stroke(); c.restore(); if (view === 'run') text(c, 'EMPTY', x, BASE - 24, 8.6, '#be123c'); }
      else { const pop = squash[i]; if (n > 2 && i !== 1) pack(c, me, x + 5, BASE - 4, sz * 0.94); if (n > 1 && i !== 1) pack(c, me, x + 2.5, BASE - 2, sz * 0.97); pack(c, me, x, BASE, sz, 1 + pop * 0.12, 1 - pop * 0.1); }
      for (let q = 0; q < cap; q++) { const w = 34 / cap; c.fillStyle = q < n ? (n <= 1 ? '#e11d48' : HEX[S.design.col]) : '#e5e7eb'; c.fillRect(x - 17 + q * w, BASE + 2.4, w - 1, 4.4); } c.lineWidth = 1; c.strokeStyle = INK; c.strokeRect(x - 17, BASE + 2.4, 33.4, 4.4);
    }
  }
  function drawVan(c, v, T) { c.save(); c.translate(v.x, v.y); c.scale(geo.tall ? 0.94 : 1.12, geo.tall ? 0.94 : 1.12); vanArt(c, v.dir, T.van.load, E().S.design, STILL || T.van.st === 'home' || T.van.st === 'drop' ? 0 : Math.abs(Math.sin(now * 17)) * 1.7, v.front); c.restore(); }
  function shopper(c, p, g, S) {
    const [x, y] = g.shops[p.i], my = MINE[p.i], fy = y + SH + (p.look % 10) + 3, from = p.side < 0 ? x + (p.i % 2 && g.tall ? 6 : -8) : x + SW + (p.i % 2 === 0 && g.tall ? -8 : 8);
    // people who passed you by stop at a rival instead
    const slot = SLOT[my] + (p.look % 41 - 20), riv = SLOT[(my + (p.look % 2 ? 1 : 3)) % 4]; let px, walk = 0, dir = -p.side, arm = 0, gx = 2, k = p.t;
    if (p.st === 'in') { const t = clamp(k / 0.95); px = from + (x + slot - from) * ease.out(t); walk = t < 0.95 ? p.t * 15 : 0; }
    else if (p.st === 'look') { px = x + slot; gx = Math.sin(k * 12) * 3; }
    else { const t = clamp((k - 0.34) / 0.7), far = from === x - 8 || p.side < 0 ? x + SW + (p.i % 2 === 0 && g.tall ? -8 : 8) : x + (p.i % 2 && g.tall ? 6 : -8), at = p.res === 'pass' ? x + riv : x + slot; const t0 = clamp(k / 0.34); px = p.res === 'pass' ? x + slot + (at - x - slot) * t0 : x + slot; if (t > 0) { px = at + (far - at) * t * t; walk = p.t * 15; } arm = p.res === 'buy' ? 1 : p.res === 'dear' || p.res === 'meh' ? Math.max(0, 1 - k * 3) : 0; }
    c.save(); c.globalAlpha = p.st === 'in' ? clamp(k * 6) : p.st === 'out' ? clamp((1.05 - k) * 6) : 1; c.translate(px, fy); c.scale(dir * 1.1, 1.1);
    person(c, { look: p.look, rider: p.i === 1, arm, res: p.res, gx, gy: p.st === 'look' ? -2.4 : 0 }, walk, STILL);
    if (p.res === 'buy') { c.save(); c.scale(dir, 1); pack(c, S.design, dir * 13, -22, 0.3); c.restore(); }
    if (p.res === 'pass' && k > 0.2) { c.save(); c.scale(dir, 1); const d = S.shops[p.i].riv[p.look % 3]; pack(c, d, dir * 12, -12, 0.24); c.restore(); }
    c.restore();
    // what they think, in one small bubble
    if (p.st === 'out' && k < 0.85 && p.res !== 'buy' && p.res !== 'pass') { const b = clamp(k * 7), by = fy - 56; c.save(); c.translate(px, by); c.scale(b, b); if (p.res === 'empty') { box(c, -22, -10, 44, 19, 6, '#fb7185', 2); text(c, 'None left', 0, 0, 8.6, INK); } else if (p.res === 'dear') { box(c, -20, -10, 40, 19, 6, '#fde047', 2); text(c, 'Too dear', 0, 0, 8.6, INK); } else { box(c, -15, -10, 30, 19, 6, '#fff', 2); text(c, 'Hmm', 0, 0, 8.6, INK); } c.restore(); }
    if (p.st === 'look' && k > 0.12) { const see = p.a <= (p.c < S.shops[p.i].fans ? 0.93 : E().T.q[p.i].look); if (see) { const b = clamp((k - 0.12) * 9), h = p.c < S.shops[p.i].fans; c.save(); c.translate(px + 11, fy - 50); c.scale(b, b); dot(c, 0, 0, 7.4, h ? '#fb7185' : '#bef264', 2); if (h) { c.beginPath(); c.moveTo(0, 3.6); c.bezierCurveTo(-6, -1, -3, -5, 0, -2); c.bezierCurveTo(3, -5, 6, -1, 0, 3.6); c.fillStyle = '#fff'; c.fill(); } else text(c, '!', 0, 0.5, 11, INK); c.restore(); } }
  }
  /* ---------- particles, coins, slips ---------- */
  function effects(c, dt, g) {
    if (fx.length > 160) fx.splice(0, fx.length - 160);
    for (const f of fx) { f.t += dt / f.d; if (f.t < 0) continue; const t = Math.min(1, f.t);
      if (f.k === 'coin' || f.k === 'iou') { const e = ease.io(t), x = f.x + (f.tx - f.x) * e, y = f.y + (f.ty - f.y) * e - Math.sin(t * Math.PI) * 26; if (f.k === 'coin') { const w = STILL ? 1 : Math.abs(Math.cos(f.t * 12)); c.save(); c.translate(x, y); c.scale(Math.max(0.2, w), 1); dot(c, 0, 0, 6.4, '#fde047', 2); dot(c, 0, 0, 3, '#f59e0b'); c.restore(); } else { c.save(); c.translate(x, y); c.rotate(Math.sin(t * 9) * 0.25); box(c, -9, -6, 18, 12, 1.5, '#fff', 1.8); text(c, 'IOU', 0, 0.5, 7.4, INK); c.restore(); } if (t >= 1 && f.end) f.end(); }
      else if (f.k === 'txt') { c.globalAlpha = clamp((1 - t) * 2.4); text(c, f.s, f.x, f.y - ease.out(t) * 22, f.z || 11, f.c || INK); c.globalAlpha = 1; }
      else if (f.k === 'crate') { const x = f.x + (f.tx - f.x) * t, y = f.y + (f.ty - f.y) * t - Math.sin(t * Math.PI) * 30; crate(c, x, y, 0.7, f.c, STILL ? 0 : t * 5); if (t >= 1 && f.end) f.end(); }
      else if (f.k === 'bit') { const s = f.t * f.d; c.save(); c.globalAlpha = clamp((1 - t) * 2); c.translate(f.x + f.vx * s, f.y + f.vy * s + 130 * s * s); c.rotate(s * f.r); c.fillStyle = f.c; c.fillRect(-2.5, -2.5, 5, 5); c.restore(); }
    }
    fx = fx.filter(f => f.t < 1);
  }
  const bits = (x, y, n, cols, v) => { if (STILL) return; for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, s = (0.4 + Math.random()) * (v || 60); fx.push({ k: 'bit', t: 0, d: 0.5 + Math.random() * 0.5, x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 50, r: Math.random() * 12 - 6, c: cols[i % cols.length] }); } };
  const hudX = q => { const a = $(q).getBoundingClientRect(), b = stage.getBoundingClientRect(); return [(a.left + a.width / 2 - b.left) / geo.s, -4]; };
  const slotAt = i => [geo.shops[i][0] + SLOT[MINE[i]], geo.shops[i][1] + BASE - 24];
  const pulse = q => { const n = $(q); n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop'); };
  function hear(e) { // what the rules tell the screen
    e.on = (k, p) => { const quiet = view === 'title'; const i = p.i;
      if (k === 'buy') { const [x, y] = slotAt(i); squash[i] = Math.max(squash[i], 0.5); if (quiet) return bits(x, y, 3, ['#fde047', '#fff'], 40); const to = hudX(SHOPS[i].lag ? '.owed' : '.cash'); fx.push({ k: SHOPS[i].lag ? 'iou' : 'coin', t: 0, d: 0.62, x, y, tx: to[0], ty: to[1], end: () => pulse(SHOPS[i].lag ? '.owed' : '.cash') }); fx.push({ k: 'txt', t: 0, d: 0.9, x, y: y - 28, s: '+' + cash(p.money), c: SHOPS[i].lag ? '#475569' : INK }); bits(x, y, 4, ['#fde047', HEX[e.S.design.col], '#fff'], 45); if (SHOPS[i].lag) snd.iou(); else snd.coin(); if (hint && hint.i === i && e.S.shops[i].shelf > 3) hint = null; }
      else if (k === 'empty') { if (quiet) return; shake = 0.5; snd.miss(); squash[i] = 0.4; if (!helped) hint = { i, t: 'Tap here to send the van' }; }
      else if (k === 'drop') { const [x, y] = slotAt(i), v = vanPos(e.T.van); for (let n = 0; n < Math.min(p.n, 4); n++) fx.push({ k: 'crate', t: -n * 0.3, d: 0.3, x: v.x, y: v.y - 20, tx: x, ty: y, c: HEX[e.S.design.col], end: n ? null : () => { squash[i] = 1; bits(x, y + 14, 8, ['#d6a567', '#fff', HEX[e.S.design.col]], 70); if (!quiet) snd.drop(); } }); if (hint && hint.i === i) hint = null; }
      else if (k === 'ring') { if (!quiet) { snd.ring(); say(`Party order at the ${SHOPS[i].name}. Three crates, cash.`); } }
      else if (k === 'late') { if (!quiet) { snd.miss(); fx.push({ k: 'txt', t: 0, d: 1.1, x: geo.shops[i][0] + SW / 2, y: geo.shops[i][1] + 44, s: 'Too late', z: 14, c: '#be123c' }); } }
      else if (k === 'order') { const [x, y] = slotAt(i); bits(x, y - 10, 26, ['#fde047', '#f33fab', '#bef264', '#fff'], 130); if (quiet) return; const to = hudX('.cash'); for (let n = 0; n < 7; n++) fx.push({ k: 'coin', t: -n * 0.12, d: 0.6, x: x + n * 4 - 12, y, tx: to[0], ty: to[1], end: () => { pulse('.cash'); snd.coin(); } }); fx.push({ k: 'txt', t: 0, d: 1.3, x: geo.shops[i][0] + SW / 2, y: y - 34, s: 'Party! +' + cash(p.money), z: 15 }); }
      else if (k === 'go') { if (!quiet) snd.go(); } else if (k === 'nostock' && !quiet) { toast('No crates left in the factory'); }
      if (view === 'run') dayButtons(); };
  }
  let toastT = 0; const toast = t => { over.hidden = false; over.className = 'sg-over toast'; over.innerHTML = `<span>${esc(t)}</span>`; clearTimeout(toastT); toastT = setTimeout(() => { if (over.classList.contains('toast')) over.hidden = true; }, 1500); };

  /* ---------- the shelf up close, for the pack designer ---------- */
  function closeup(c, w, h, i, d, S, o) {
    const L = LOOKS[i], sy = h * (o && o.sy || 0.84), k = Math.min(w / 4.5 / 56, (sy - 30) / 92), gapx = Math.min(w / 4.25, k * 74), x0 = w / 2 - gapx * 1.5; c.fillStyle = L.wall; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(0,0,0,.05)'; for (let x = 0; x < w; x += 40) c.fillRect(x, 0, 18, sy);
    if (i === 2) for (let x = -20; x < w; x += w / 3) { c.fillStyle = '#fff'; c.fillRect(x + 30, 0, w / 5, 7); poly(c, [[x + 30, 7], [x + 30 + w / 5, 7], [x + 60 + w / 5, sy], [x, sy]], 'rgba(255,255,255,.4)'); }
    const ph = 92 * k; if (sy - ph > 74 && !(o && o.plain)) { const ty = sy - ph - 14, z = Math.min(1.25, k * 0.62); for (let x = 16, n = 0; x < w; n++) { const q = n * 7 % 5, bw = [26, 20, 34, 22, 30][q] * z, bh = [30, 40, 24, 36, 28][q] * z; box(c, x, ty - bh, bw, bh, q === 1 || q === 3 ? 6 : 2, mix(L.wall, '#64748b', 0.2 + q * 0.05), 1.6); box(c, x + 3, ty - bh * 0.66, bw - 6, bh * 0.3, 1, 'rgba(255,255,255,.7)'); x += bw + (n % 4 === 3 ? 18 : 5) * z; } box(c, -5, ty, w + 10, 9, 0, '#fff', 2.4); }
    const popo = STILL ? 0 : desPop; let r = 0;
    for (let q = 0; q < 4; q++) { const x = x0 + q * gapx, mine = q === MINE[i]; const p = mine ? d : S.shops[i].riv[r++], kk = (i === 1 ? 0.8 : 1) * k;
      if (i === 1) box(c, x - gapx * 0.46, sy - k * 92, gapx * 0.92, k * 90, 10, '#fff', 2.4); const by = i === 1 ? sy - k * 9 : sy;
      if (i !== 1) { c.globalAlpha = 1; pack(c, p, x + 7 * k, by - 3 * k, kk * 0.95); } pack(c, p, x, by, kk, mine ? 1 + Math.sin(popo * 9) * popo * 0.12 : 1, mine ? 1 - Math.sin(popo * 9) * popo * 0.14 : 1);
      if (i === 2 && (p.fin === 'gloss' || p.fin === 'foil')) { const gr = c.createLinearGradient(x - 26 * k, sy - 80 * k, x + 20 * k, sy - 30 * k); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, `rgba(255,255,255,${p.fin === 'foil' ? 0.85 : 0.72})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.save(); c.translate(x, by); c.scale(kk, kk); outline(c, p.shape); c.clip(); c.fillStyle = gr; c.setTransform(1, 0, 0, 1, 0, 0); c.restore(); c.save(); c.translate(x, by); c.scale(kk, kk); outline(c, p.shape); c.clip(); const g2 = c.createLinearGradient(-26, -76, 22, -34); g2.addColorStop(0, 'rgba(255,255,255,0)'); g2.addColorStop(0.45, `rgba(255,255,255,${p.fin === 'foil' ? 0.9 : 0.75})`); g2.addColorStop(0.62, 'rgba(255,255,255,.2)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g2; c.fillRect(-30, -84, 60, 90); c.restore(); }
    }
    box(c, -5, sy, w + 10, Math.max(12, h * 0.06), 0, '#fff', 3); r = 0; if (!(o && o.plain)) for (let q = 0; q < 4; q++) { const x = x0 + q * gapx, mine = q === MINE[i], pr = mine ? SHAPES[d.shape].prices[d.price] : SHAPES[S.shops[i].riv[r].shape].prices[S.shops[i].riv[r].size % 2]; if (!mine) r++; const s = small(pr), z = clamp(h * 0.045, 11, 17); c.font = `800 ${z}px ${FONT}`; const tw = c.measureText(s).width + 14; box(c, x - tw / 2, sy + 5, tw, z + 9, 3, mine ? '#bef264' : '#f1f5f9', 2.2); text(c, s, x, sy + 5 + (z + 9) / 2 + 0.5, z, INK); }
    c.fillStyle = L.low; c.fillRect(0, sy + Math.max(34, h * 0.06), w, h); if (o && o.folk) o.folk(sy);
  }
  let tiny = null;
  function drawDesign(dt) {
    const c = ctx; desPop = Math.max(0, desPop - dt * 2.6); squint += ((squintOn ? 1 : 0) - squint) * Math.min(1, dt * 9); c.setTransform(dpr, 0, 0, dpr, 0, 0); const tall = H > W * 0.75, fz = Math.min(2.3, H / 190); closeup(c, W, H, desShop, des, E().S, { sy: tall ? 0.66 : 0.8, folk: () => { // three shoppers looking up at the shelf
      for (let i = 0; i < 3; i++) { const t = now * 0.7 + i * 2.1, x = W * (0.2 + i * 0.3) + (STILL ? 0 : Math.sin(t) * W * 0.05); c.save(); c.translate(x, H + (tall ? 6 : 48) * fz / 2); c.scale(fz * (Math.cos(t) > 0 ? 1 : -1), fz); person(c, { look: [1207, 389, 2570][i], rider: desShop === 1, gx: STILL ? 0 : Math.sin(t * 2.3) * 3, gy: -2.6 }, 0, true); c.restore(); } } });
    if (squint > 0.02) { // a blur made by shrinking the picture, which every browser can do
      const n = 1 + squint * 21; tiny = tiny || document.createElement('canvas'); tiny.width = Math.max(8, W / n); tiny.height = Math.max(8, H / n); const z = tiny.getContext('2d'); z.imageSmoothingQuality = 'high'; z.drawImage(cv, 0, 0, tiny.width, tiny.height); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(tiny, 0, 0, W, H); c.fillStyle = INK; const lid = H * 0.13 * squint; c.fillRect(0, 0, W, lid); c.fillRect(0, H - lid, W, lid);
    }
  }

  /* ---------- the clock ---------- */
  let last = 0, seenIt = true;
  function frame(ts) {
    requestAnimationFrame(frame); const dt = Math.min(0.05, (ts - last) / 1000 || 0); last = ts; if (document.hidden || paused || !W || !(seenIt || el.classList.contains('full'))) return; now += dt; const e = E(); if (!e) return;
    if (view === 'run' || view === 'title') { acc += dt * (view === 'run' ? speed : 1); while (acc >= 0.02) { acc -= 0.02; e.step(0.02); } if (view === 'run') { $('[data-bar]').style.width = clamp(e.T.t / e.T.len) * 100 + '%'; if (e.T.done) return tally(); if (!helped && e.S.m === 0 && e.T.t > 0.7 && e.T.t < 1.4 && !e.T.queue.length && e.T.van.st === 'home') hint = { i: 0, t: 'Tap the shop to fill the shelf' }; } else if (e.T.done) demo(); }
    if (view === 'design') drawDesign(dt); else street(dt);
    stock += (e.stock() - stock) * Math.min(1, dt * 7); if (Math.abs(e.stock() - stock) < 0.6) stock = e.stock();
    if (G) { const ow = G.owedAll(); cashShown += (G.S.cash - cashShown) * Math.min(1, dt * 7); owedShown += (ow - owedShown) * Math.min(1, dt * 7); $('[data-cash]').textContent = cash(Math.abs(G.S.cash - cashShown) < 30 ? G.S.cash : cashShown); $('[data-owed]').textContent = cash(Math.abs(ow - owedShown) < 30 ? ow : owedShown); $('.cash').classList.toggle('low', G.S.cash < G.bills()); }
  }
  function demo() { attract = create({ seed: 11 + Math.floor(Math.random() * 50), mode: 'easy', design: { ...cfg.design, name: cfg.name } }); const S = attract.S; S.shops.forEach(s => { s.open = true; s.shelf = 5; }); S.up = { shelf: 0 }; S.cash = 1e6; S.m = Math.floor(Math.random() * 5); attract.run(55); attract.T.wait = 0.3; stock = 15; hear(attract); }

  /* ---------- panels ---------- */
  const put = (html, cls, focus) => { panel.className = 'sg-panel ' + (cls || ''); panel.innerHTML = html; panel.scrollTop = 0; const f = panel.querySelector('[data-f]'); if (f && focus !== false) f.focus({ preventScroll: true }); const h0 = H; requestAnimationFrame(() => { const r = stage.getBoundingClientRect(); if (Math.abs(r.height - h0) > 1) resize(); }); };
  const head = () => { const S = G.S; $('[data-mo]').textContent = MONTHS[Math.min(11, S.m)]; $('[data-bar]').style.width = '0'; };
  const go = v => { view = v; el.dataset.view = v; over.hidden = true; hint = null; resize(); };
  const full = on => { el.classList.toggle('full', on && innerWidth < 760); document.documentElement.style.overflow = el.classList.contains('full') ? 'hidden' : ''; if (on && innerWidth >= 760) { const y = el.getBoundingClientRect().top; if (y < 70 || y > 130) scrollTo({ top: Math.max(0, scrollY + y - 92), behavior: STILL ? 'auto' : 'smooth' }); } resize(); };
  const save = () => { if (G && (!G.S.over || (G.S.at === 'tally' && G.S.over === 'broke' && G.canLoan()))) store.set('run', { seed: G.seed, mode: G.mode, daily: cfg.daily || 0, dare: cfg.dare || null, S: G.S, name: cfg.name }); else store.set('run', null); };
  const today = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
  const link = () => { const m = /^#c=(\d{1,9})-(\d{1,7})-([enh])([0-3])$/.exec(location.hash); return m ? { seed: +m[1], score: +m[2], mode: { e: 'easy', n: 'normal', h: 'hard' }[m[3]], shape: Object.keys(SHAPES)[+m[4]] } : null; };

  function title() {
    full(false); G = null; paused = false; const dare = link(), run = store.get('run', null), total = Object.values(store.get('stars', {})).reduce((a, b) => a + b, 0), dd = store.get('daily', {}), done = dd.day === today();
    cfg = store.get('cfg', { name: 'Munjo', shape: 'bag', mode: 'normal', cur: /India|Calcutta|Kolkata/.test(Intl.DateTimeFormat().resolvedOptions().timeZone || '') ? 'INR' : 'USD' }); cfg.daily = 0; cfg.dare = null; if (total < SHAPES[cfg.shape].need) cfg.shape = 'bag'; cur = cfg.cur; cfg.design = store.get('design', { col: 'pink', size: 2, pic: 'food', fin: 'gloss', price: 1 }); cfg.design.shape = cfg.shape; attract = null; demo(); go('title'); mute();
    put(`${dare ? `<p class="sg-dare">Your friend scored ${dare.score}. Same street, same luck. Beat it.</p>` : ''}<div class="sg-t"><div><h2>Get your snack noticed. Don’t run out of cash.</h2><div class="sg-row"><label class="sg-name"><span>Your brand</span><input maxlength="9" value="${esc(cfg.name)}" autocomplete="off" spellcheck="false"></label><button type="button" class="btn sg-go" data-go>${dare ? 'Take the dare' : run ? 'New game' : 'Play'}</button></div>
<div class="sg-row two">${run && !dare ? `<button type="button" class="btn sg-res" data-res>Carry on: ${MONTHS[Math.min(11, run.S.m)]}</button>` : ''}<button type="button" class="btn w" data-day>${done ? `Today’s street: ${dd.stars} star${dd.stars === 1 ? '' : 's'}` : 'Today’s street'}</button><label class="sg-set"><span class="sr">Level</span><select data-mode>${[['easy', 'Easy'], ['normal', 'Normal'], ['hard', 'Hard']].map(m => `<option value="${m[0]}"${m[0] === cfg.mode ? ' selected' : ''}>${m[1]}</option>`).join('')}</select></label><label class="sg-set"><span class="sr">Money</span><select data-cur>${[['INR', '₹ INR'], ['USD', '$ USD'], ['GBP', '£ GBP']].map(m => `<option value="${m[0]}"${m[0] === cur ? ' selected' : ''}>${m[1]}</option>`).join('')}</select></label></div></div>
<div><fieldset class="sg-packs"><legend>Pack <small>${total} star${total === 1 ? '' : 's'} earned</small></legend>${Object.keys(SHAPES).map(k => `<label class="${total < SHAPES[k].need ? 'no' : ''}"><input type="radio" name="sg-shape" value="${k}"${k === cfg.shape ? ' checked' : ''}${total < SHAPES[k].need ? ' disabled' : ''}><span><canvas width="120" height="150" data-pk="${k}"></canvas><b>${total < SHAPES[k].need ? SHAPES[k].need + ' stars' : SHAPES[k].name}</b></span></label>`).join('')}</fieldset></div></div>`, 'title', false);
    const thumbs = () => $$('[data-pk]').forEach(k => { const c = k.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 120, 150); c.translate(60, 142); c.scale(1.62, 1.62); rawPack(c, { ...cfg.design, shape: k.dataset.pk, name: cfg.name, fin: 'gloss' }); }); thumbs(); if (document.fonts && document.fonts.load) document.fonts.load('800 20px "Plus Jakarta Sans"').then(() => { sprites.clear(); if (view === 'title') thumbs(); }, () => {});
    const read = () => { cfg.name = $('.sg-name input').value.replace(/[<>&"]/g, '').trim().slice(0, 9) || 'Munjo'; const s = $('[name=sg-shape]:checked'); if (s) cfg.shape = s.value; cfg.mode = $('[data-mode]').value; cur = cfg.cur = $('[data-cur]').value; cfg.design.shape = cfg.shape; attract.S.design = { ...cfg.design, name: cfg.name }; bgKey = ''; thumbs(); };
    panel.oninput = read; const begin = f => { read(); panel.oninput = null; store.set('cfg', { name: cfg.name, shape: cfg.shape, mode: cfg.mode, cur: cfg.cur }); snd.wake(); snd.tap(); f(); };
    $('[data-go]').onclick = () => begin(() => { if (dare) { cfg.dare = dare; start(dare.seed, dare.mode, dare.shape); } else start(Math.floor(Math.random() * 1e6), cfg.mode, cfg.shape); });
    $('[data-day]').onclick = () => begin(() => { cfg.daily = today(); start(cfg.daily, 'normal', 'bag'); });
    if ($('[data-res]')) $('[data-res]').onclick = () => begin(() => { cfg.daily = run.daily; cfg.dare = run.dare; cfg.name = run.name; G = create({ seed: run.seed, mode: run.mode, state: run.S }); ready(); });
  }
  function ready() { G.fmt = cash; hear(G); cashShown = G.S.cash; owedShown = G.owedAll(); stock = G.stock(); shutters = G.S.shops.map(s => s.open ? 0 : 1); full(true); head(); if (G.S.at === 'tally') afterTally(); else if (G.S.at === 'move') move(); else if (G.S.evDone) batch(); else month(); }
  function start(seed, mode, shape) {
    // the first pack blends in on purpose: it takes the colour of a rival
    G = create({ seed, mode, design: { shape, col: 'red', size: 0, pic: 'food', fin: 'gloss', price: 1, name: cfg.name } }); G.S.design.col = G.S.shops[0].riv[0].col; G.fmt = cash; hear(G); cashShown = G.S.cash; owedShown = 0; stock = 0; shutters = [1, 1, 1, 1]; fx = []; full(true); head(); designer(() => month(), true);
  }
  /* ---------- pack designer: five small questions ---------- */
  function designer(next, first) {
    des = { ...G.S.design }; let step = 0; const open = G.S.shops.map((s, i) => i).filter(i => G.S.shops[i].open); desShop = open[0]; squintOn = false; go('design'); head();
    const STEPS = ['Colour', 'Name', 'Picture', 'Finish', 'Price'], ASK = ['Which colour does nobody else have?', 'How big is your name?', 'What’s on the front?', 'What does it feel like?', 'What’s printed as the price?'];
    const opts = () => step === 0 ? COLS.map(([n, h]) => ({ v: n, on: des.col === n, html: `<i style="background:${h}"></i>`, label: n })) : step === 1 ? SIZES.map((n, v) => ({ v, on: des.size === v, t: n, d: ['Neat, and hard to read', 'Easy to read up close', 'Read it from the door'][v] })) : step === 2 ? PICS.map(p => ({ v: p.id, on: des.pic === p.id, t: p.name, d: { food: 'They know what’s inside', face: 'Brings people back', pattern: 'Loud, but what is it?', window: 'Honest. Goes stale sooner' }[p.id] })) : step === 3 ? FINS.map(f => ({ v: f.id, on: des.fin === f.id, t: f.name, d: { gloss: 'Bright. Glares under tube lights', matte: `Soft, no glare. +${small(0.5)}`, kraft: `Earthy, dulls colour. +${small(0.6)}`, foil: `Fancy and shiny. +${small(1.6)}` }[f.id] })) : SHAPES[des.shape].prices.map((p, v) => ({ v, on: des.price === v, t: small(p), d: ['Easy yes, thin profit', 'What people expect', 'Needs a pack that looks worth it'][v] }));
    const key = ['col', 'size', 'pic', 'fin', 'price'];
    const show = foc => {
      put(`<div class="sg-tabs" role="tablist">${STEPS.map((s, i) => `<button type="button" role="tab" aria-selected="${i === step}" data-tab="${i}">${s}</button>`).join('')}</div><h2 tabindex="-1" ${foc ? '' : 'data-f'}>${ASK[step]}</h2><div class="sg-op ${step ? '' : 'cols'}">${opts().map((x, i) => `<button type="button" data-v="${x.v}" aria-pressed="${x.on}"${x.label ? ` aria-label="${x.label}"` : ''}>${x.html || `<b>${x.t}</b><small>${x.d}</small>`}</button>`).join('')}</div><button type="button" class="btn sg-next" data-next>${step < 4 ? 'Next' : first ? 'Start selling' : 'Print the new pack'}</button>`, 'design');
      over.hidden = false; over.className = 'sg-over tools'; if (!over.querySelector('[data-sq]') || over.dataset.at !== open.join()) { over.dataset.at = open.join(); over.innerHTML = `<div class="sg-sh">${open.length > 1 ? open.map(i => `<button type="button" data-sh="${i}">${SHOPS[i].name}</button>`).join('') : `<span>${SHOPS[open[0]].name}</span>`}</div><button type="button" class="sq" data-sq>${icon('eye')}Squint</button>`; }
      over.querySelectorAll('[data-sh]').forEach(b => { b.setAttribute('aria-pressed', String(+b.dataset.sh === desShop)); b.onclick = () => { desShop = +b.dataset.sh; snd.tap(); show(true); }; }); const sq = over.querySelector('[data-sq]'); const lbl = () => { sq.setAttribute('aria-pressed', String(squintOn)); sq.innerHTML = icon('eye') + (squintOn ? 'Open eyes' : 'Squint'); }; lbl(); sq.onclick = () => { squintOn = !squintOn; lbl(); snd.tap(); };
      $$('.sg-op button').forEach(b => b.onclick = () => { const v = b.dataset.v; des[key[step]] = step === 1 || step === 4 ? +v : v; desPop = 1; snd.tap(); $$('.sg-op button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
      $$('[data-tab]').forEach(b => b.onclick = () => { step = +b.dataset.tab; snd.tap(); show(); });
      $('[data-next]').onclick = () => { snd.tap(); if (step < 4) { step++; return show(); } G.redesign(des); store.set('design', { col: des.col, size: des.size, pic: des.pic, fin: des.fin, price: des.price }); next(); };
      if (foc) { const b = $(`.sg-op [aria-pressed=true]`); if (b) b.focus({ preventScroll: true }); }
    }; show();
  }
  /* ---------- a month ---------- */
  function month() {
    head(); go('plan'); const got = G.open(), S = G.S; S.evDone = false; S.at = null;
    if (got > 0) { const [tx, ty] = hudX('.cash'), [x] = hudX('.owed'); for (let i = 0; i < 9; i++) fx.push({ k: 'coin', t: -i * 0.12, d: 0.55, x, y: 14, tx, ty, end: () => { pulse('.cash'); snd.coin(); } }); setTimeout(() => toast(`${cash(got)} of old bills got paid`), 200); }
    const e = G.event(); if (!e) return batch();
    put(`<div class="sg-ev"><canvas width="150" height="150" data-face></canvas><div><h2 tabindex="-1" data-f>${esc(e.t)}</h2><p>${esc(e.d)}</p></div></div><div class="sg-op big">${e.a.map((a, i) => `<button type="button" data-a="${i}"${a.off ? ' disabled' : ''}><b>${esc(a.t)}</b><small>${esc(a.d)}</small></button>`).join('')}</div>`, 'event'); face($('[data-face]'), e.face); snd.till();
    $$('[data-a]').forEach(b => b.onclick = () => { snd.tap(); const n = S.shops.map(s => s.open); G.answer(+b.dataset.a); S.shops.forEach((s, i) => { if (s.open && !n[i]) snd.fan(); }); if (S.redo) designer(() => batch()); else batch(); });
  }
  function face(cv2, k) {
    const c = cv2.getContext('2d'); c.scale(150 / 50, 150 / 50); c.translate(25, 25); const S = G.S; box(c, -23.5, -23.5, 47, 47, 3, { keeper: '#fde9c8', phone: '#fbcfe8', suit: '#e0f2fe', roll: '#e2e8f0', rival: '#fecaca', rain: '#94a3b8', label: '#fef9c3', lamp: '#4c1d95', bank: '#d9f99d' }[k], 2);
    if (k === 'keeper') { c.save(); c.translate(0, 4); c.scale(1.35, 1.35); keeper(c, 0, 1, 0, true); c.restore(); } else if (k === 'suit') { c.save(); c.translate(0, 4); c.scale(1.35, 1.35); keeper(c, 2, 1, 0, true); c.restore(); box(c, 8, 4, 12, 15, 1.5, '#fff', 1.6); }
    else if (k === 'phone') { box(c, -11, -20, 22, 40, 4, '#111', 2); c.fillStyle = '#f9a8d4'; c.fillRect(-9, -16, 18, 31); pack(c, S.design, 0, 11, 0.3); dot(c, 13, -12, 6, '#fb7185', 1.8); text(c, '9k', 13, -11.6, 6.4, INK); }
    else if (k === 'roll') { box(c, -16, -10, 30, 22, 3, HEX[S.design.col], 2); c.beginPath(); c.ellipse(14, 1, 5, 11, 0, 0, 7); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); dot(c, 14, 1, 2, INK); poly(c, [[-14, -20], [-6, -13], [-22, -13]], '#e11d48'); }
    else if (k === 'rival') { pack(c, { ...S.shops[0].riv[0], name: S.shops[0].riv[0].name }, -9, 18, 0.42); pack(c, S.design, 10, 18, 0.42); }
    else if (k === 'rain') { dot(c, -7, -6, 8, '#f1f5f9'); dot(c, 6, -8, 10, '#f1f5f9'); c.fillStyle = '#f1f5f9'; c.fillRect(-10, -6, 20, 8); c.strokeStyle = '#1e3a8a'; c.lineWidth = 2; for (let i = -2; i < 3; i++) { c.beginPath(); c.moveTo(i * 6, 6); c.lineTo(i * 6 - 3, 14); c.stroke(); } }
    else if (k === 'label') { box(c, -15, -17, 30, 34, 2, '#fff', 2); c.fillStyle = '#94a3b8'; for (let i = 0; i < 4; i++) c.fillRect(-11, -12 + i * 6, 22 - i * 3, 2.4); box(c, -11, 9, 22, 5, 1, '#fb7185', 1.4); }
    else { dot(c, 0, -6, 13, 'rgba(253,224,71,.35)'); c.beginPath(); c.ellipse(0, -7, 4, 9, 0, 0, 7); c.fillStyle = '#fde047'; c.fill(); c.beginPath(); c.moveTo(-16, 3); c.quadraticCurveTo(0, 20, 16, 3); c.closePath(); c.fillStyle = '#f97316'; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
  }
  function batch() {
    const S = G.S, L = S.log[S.log.length - 1], have = G.stock(), onShelf = S.shops.reduce((a, s) => a + s.shelf, 0); go('plan'); S.evDone = true; save();
    const tip = !L ? 'Nobody knows you yet. Most first months sell 5 to 15 crates.' : S.m === 9 ? `Festival month. Last month ${L.sold + L.missed} crates were wanted, and this one is far busier.` : `Last month people wanted ${L.sold + L.missed} crates.${S.reel > 1 ? ' The reel will bring more.' : ''}${S.m === 8 ? ' The festival is next month.' : ''}`;
    put(`<h2 tabindex="-1" data-f>How many crates will you make?</h2><p>${tip}${have + onShelf ? ` You have ${have} left, plus ${onShelf} on shelves.` : ''}</p><div class="sg-op four">${BATCH.map((q, i) => { const c = G.batchCost(q); return `<button type="button" data-q="${q}"${c > S.cash ? ' disabled' : ''}><b>${q}</b><small>${cash(c)}</small><small>${small(G.unit(q))} each</small></button>`; }).join('')}</div><div class="sg-foot"><button type="button" class="lnk" data-q="0">Make none</button><span>${cash(G.bills())} of bills at month end</span></div>`, 'batch');
    $$('[data-q]').forEach(b => b.onclick = () => { const q = +b.dataset.q; if (!q && !have && !onShelf && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Sure? You have nothing to sell'; return; } if (!G.run(q)) return; if (q) { snd.make(); conveyor = 1.6; } day(); });
  }
  function day() {
    acc = 0; const S = G.S, op = S.shops.map((s, i) => i).filter(i => S.shops[i].open); go('run'); G.T.wait = S.m === 0 ? 2.6 : 1.5;
    put(`<div class="sg-day n${op.length}">${op.map((i, k) => `<button type="button" data-send="${i}"><b>${SHOPS[i].name}</b><span class="pips"></span><kbd>${k + 1}</kbd></button>`).join('')}${S.shops.map((s, i) => s.open ? '' : `<div class="sg-shut"><b>${SHOPS[i].name}</b>Not selling here yet</div>`).join('')}</div><div class="sg-foot"><span data-live></span><button type="button" class="lnk" data-speed>${speed === 1 ? 'Faster' : 'Normal speed'}</button></div>`, 'day', false);
    $$('[data-send]').forEach(b => b.onclick = () => send(+b.dataset.send)); $('[data-speed]').onclick = e => { speed = speed === 1 ? 2 : 1; e.currentTarget.textContent = speed === 1 ? 'Faster' : 'Normal speed'; }; dayButtons(); el.focus({ preventScroll: true });
    if (S.m === 9) toast('Festival rush!');
  }
  function dayButtons() {
    const S = G.S, T = G.T; if (!T || view !== 'run') return; const cap_ = G.shelfCap(); $$('[data-send]').forEach(b => { const i = +b.dataset.send, n = S.shops[i].shelf; b.classList.toggle('low', n < 2); b.classList.toggle('ring', T.orders.some(o => o.st === 1 && o.i === i)); b.classList.toggle('on', T.queue.includes(i) || (T.van.to === i && T.van.st === 'go')); b.querySelector('.pips').innerHTML = Array.from({ length: cap_ }, (_, k) => `<i${k < n ? ' class="y"' : ''}></i>`).join(''); b.setAttribute('aria-label', `Send the van to the ${SHOPS[i].name}. ${n} crates on the shelf.`); });
    const l = $('[data-live]'); if (l) l.innerHTML = `Sold <b>${T.sold}</b>${T.missed ? ` &nbsp;Missed <b class="r">${T.missed}</b>` : ''}`;
  }
  function send(i) { if (view !== 'run' || paused) return; if (!G.S.shops[i].open) return toast('You don’t sell there yet'); if (G.send(i)) { snd.tap(); squash[i] = Math.max(squash[i], 0.35); if (!helped) { helped = 1; store.set('helped', 1); } hint = null; } dayButtons(); }

  /* ---------- month end ---------- */
  function tally() {
    const T = G.T, L = G.close(), S = G.S; go('tally'); const rv = S.shops.map((s, i) => ({ i, s })).filter(x => x.s.open && T.by[x.i].n).map(x => ({ ...G.review(x.i), i: x.i, by: T.by[x.i] })), worst = rv.slice().sort((a, b) => (b.bad ? b.bad.bad : 0) - (a.bad ? a.bad.bad : 0))[0];
    const at = i => SHOPS[i].name, notes = []; // a different note each month, starting with whatever cost the most
    if (L.missed > 5) notes.push(G.stock() ? `<b>${L.missed} people found an empty shelf while crates sat in the factory.</b> Send the van before the last pack goes.` : `<b>${L.missed} people wanted your pack and there was none left.</b> Make a bigger batch.`);
    rv.forEach(x => x.all.forEach(y => notes.push([y.bad, `<b>${at(x.i)}: ${y.t[0].toLowerCase() === y.t[0] ? y.t : y.t}</b> ${y.fix}`]))); const lead = typeof notes[0] === 'string' ? notes.shift() : '', rest = notes.sort((a, b) => b[0] - a[0]).map(n => n[1]);
    const line = lead && L.m % 2 ? lead : rest.length ? rest[Math.floor(L.m / 2) % rest.length] : lead || (worst ? `<b>${at(worst.i)}: ${worst.good}</b>` : '');
    if (L.cash >= 0) snd.till(); else snd.bad(); S.evDone = false; S.at = 'tally'; save();
    put(`<h2 tabindex="-1" data-f>${MONTHS[L.m]}: ${L.sold} crates sold</h2><div class="sg-tal"><dl><div><dt>Cash in</dt><dd class="g">${cash(L.got + L.inCash)}</dd></div>${L.makeCost ? `<div><dt>Making packs</dt><dd>${cash(-L.makeCost)}</dd></div>` : ''}<div><dt>Rent, wages, bills</dt><dd>${cash(-L.bills)}</dd></div>${L.iou ? `<div class="i"><dt>Still to be paid</dt><dd>${cash(L.iou)}</dd></div>` : ''}${L.stale ? `<div class="r"><dt>Went stale</dt><dd>${L.stale} crates</dd></div>` : ''}</dl>
<div class="sg-look">${rv.map(r => { const k = Math.round(r.by.saw / r.by.n * 10); return `<div><span>${SHOPS[r.i].name}</span><em aria-label="${k} in 10 shoppers noticed your pack">${Array.from({ length: 10 }, (_, j) => `<i${j < k ? ' class="y"' : ''}></i>`).join('')}</em></div>`; }).join('')}<small>Shoppers who noticed your pack</small></div></div><p class="sg-why">${line}</p><button type="button" class="btn sg-next" data-n>Next</button>`, 'tally');
    say(`${MONTHS[L.m]}. ${L.sold} crates sold. Cash ${cash(S.cash)}.`);
    $('[data-n]').onclick = () => { snd.tap(); afterTally(); };
  }
  function bank() {
    go('plan'); snd.bad(); put(`<div class="sg-ev"><canvas width="150" height="150" data-face></canvas><div><h2 tabindex="-1" data-f>You’re ${cash(-G.S.cash)} short</h2><p>The bank will lend ${cash(40000)} once. You pay back ${cash(8000)} a month for six months. ${G.owedAll() > -G.S.cash ? `Shops owe you ${cash(G.owedAll())}, but not today.` : ''}</p></div></div><div class="sg-op big"><button type="button" data-l="1"><b>Take the loan</b><small>One more chance</small></button><button type="button" data-l="0"><b>Close the shop</b><small>See what went wrong</small></button></div>`, 'event'); face($('[data-face]'), 'suit');
    $$('[data-l]').forEach(b => b.onclick = () => { snd.tap(); if (b.dataset.l === '1') { G.loan(); const a = G.S.m % 4 === 0 && G.S.m < 12; if (G.S.over) return end(); if (a && G.S.acts.length < G.S.m / 4) G.S.acts.push(false); move(); } else end(); });
  }
  // what comes after the month-end screen; also where a saved game picks up if the page was closed there
  function afterTally() { const S = G.S, L = S.log[S.log.length - 1]; if (S.over === 'broke') return G.canLoan() ? bank() : end(); if (L.act) return curtain(L.act); move(); }
  function curtain(a) {
    const last_ = a.a === 2; go('plan'); if (a.ok) { snd.fan(); for (let i = 0; i < 5; i++) setTimeout(() => bits(geo.uw * (0.15 + Math.random() * 0.7), geo.uh * 0.3, 16, ['#f33fab', '#bef264', '#fde047', '#38bdf8'], 130), i * 180); } const pk = a.ok && !last_ ? G.perks() : [], nx = ACTS[a.a + 1];
    if (last_) return end();
    put(`<h2 tabindex="-1" data-f>${a.ok ? `Act ${a.a + 1} done: ${a.sold} crates` : `Act ${a.a + 1}: ${a.sold} of ${ACTS[a.a].goal} crates`}</h2><p>${pk.length ? 'You beat the goal. Take one of these for free.' : a.ok ? 'You beat the goal.' : 'You missed the goal, so no gift this time. You’re still open.'}</p>${pk.length ? `<div class="sg-op big">${pk.map(p => `<button type="button" data-p="${p.id}"><b>${p.t}</b><small>${esc(p.id === 'machine' ? `Each pack costs ${small(1.4)} less to make.` : p.d)}</small></button>`).join('')}</div>` : ''}<p class="sg-act"><b>Act ${a.a + 2}: ${nx.name}.</b> Sell ${nx.goal} crates by the end of ${MONTHS[a.a * 4 + 7]}.</p>${pk.length ? '' : '<button type="button" class="btn sg-next" data-n>Next</button>'}`, 'event');
    $$('[data-p]').forEach(b => b.onclick = () => { snd.till(); G.buy(b.dataset.p, true); move(); }); if ($('[data-n]')) $('[data-n]').onclick = () => { snd.tap(); move(); };
  }
  function move() {
    const S = G.S; head(); go('plan'); S.evDone = false; S.at = 'move'; const mv = G.moves(), a = Math.floor(S.m / 4), sold = S.log.slice(a * 4).reduce((x, l) => x + l.sold, 0); save();
    put(`<h2 tabindex="-1" data-f>One move before ${MONTHS[S.m]}</h2><div class="sg-op moves">${mv.map((m, i) => `<button type="button" data-m="${m.id}"${m.cost > S.cash ? ' disabled' : ''} class="k-${m.kind}"><em>${cash(m.cost)}</em><b>${m.kind === 'shop' ? 'Sell at the ' + m.t.toLowerCase() : m.t}</b><small>${esc(m.id === 'machine' ? `Each pack costs ${small(1.4)} less to make.` : m.d)}</small></button>`).join('')}<button type="button" data-m="none"><em>${cash(0)}</em><b>Keep the cash</b><small>You have ${cash(S.cash)}. Bills are ${cash(G.bills())}.</small></button></div><p class="sg-goal"><span style="width:${clamp(sold / ACTS[a].goal) * 100}%"></span><b>Act ${a + 1} goal: ${sold} of ${ACTS[a].goal} crates</b></p>`, 'move');
    $$('[data-m]').forEach(b => b.onclick = () => { const id = b.dataset.m; snd.tap(); if (id !== 'none') { if (!G.buy(id)) return; snd.till(); } if (id === 'design') return designer(() => month()); if (/^shop/.test(id)) { snd.fan(); const i = +id[4]; go('plan'); toast(SHOPS[i].name + ' is open'); bits(geo.shops[i][0] + SW / 2, geo.shops[i][1] + 40, 24, ['#f33fab', '#bef264', '#fde047'], 120); put('<p></p>', 'wait'); return setTimeout(month, STILL ? 100 : 1100); } month(); });
  }

  /* ---------- the ending ---------- */
  function end() {
    const S = G.S, won = S.over === 'won', st = G.stars(), w = G.worth(), score = Math.max(0, Math.round(won ? w / 1000 : S.m * 3)), code = { easy: 'e', normal: 'n', hard: 'h' }[G.mode], all = store.get('stars', {}), k0 = Object.values(all).reduce((a, b) => a + b, 0), sk = cfg.daily ? 'd' + cfg.daily : G.mode + S.design.shape; store.set('run', null);
    if (st > (all[sk] || 0)) { all[sk] = st; store.set('stars', all); } const k1 = Object.values(all).reduce((a, b) => a + b, 0), fresh = Object.keys(SHAPES).filter(k => SHAPES[k].need > k0 && SHAPES[k].need <= k1);
    if (cfg.daily) { const d = store.get('daily', {}); if (d.day !== cfg.daily || d.stars < st) store.set('daily', { day: cfg.daily, stars: st }); } const bk = 'best' + sk, best = store.get(bk, null); if (won && (best == null || score > best)) store.set(bk, score);
    go('end'); if (won) { snd.fan(); [0, 1, 2].forEach(i => { if (i < st) setTimeout(() => { snd.star(i); bits(geo.uw * (0.25 + i * 0.25), geo.uh * 0.2, 26, ['#fde047', '#f33fab', '#bef264', '#38bdf8'], 150); }, 500 + i * 420); }); } else snd.lose();
    const by = SHOPS.map((s, i) => S.log.reduce((a, l) => { a.n += l.by[i].n; a.saw += l.by[i].saw; a.empty += l.by[i].empty; return a; }, { i, n: 0, saw: 0, empty: 0 })).filter(b => b.n), tot = by.reduce((a, b) => a + b.n, 0), saw = by.reduce((a, b) => a + b.saw, 0), nt = Math.round(saw / Math.max(1, tot) * 100), sold = S.log.reduce((a, l) => a + l.sold, 0), missed = S.log.reduce((a, l) => a + l.missed, 0), owed = G.owedAll(), stale = S.log.reduce((a, l) => a + l.stale, 0);
    const why = won ? (st === 3 ? `Your brand is worth ${cash(w)}. You started with ${cash(G.start)}.` : `Your brand is worth ${cash(w)}. ${cash(G.start * (st === 2 ? 2 : 1.2))} gets you ${st === 2 ? 'three' : 'two'} stars.`) : owed > -S.cash ? `You were ${cash(-S.cash)} short while shops owed you ${cash(owed)}. You ran out of cash, not customers.` : stale + G.stock() > 15 ? `${stale + G.stock()} crates never got sold. Your cash was sitting in boxes.` : nt < 45 ? `Only ${nt} in 100 shoppers noticed your pack. You can’t sell what nobody sees.` : 'The bills came to more than your sales. You needed another shop, or a dearer pack.';
    const rev = by.map(b => G.review(b.i)), clash = rev.filter(r => r.bad && /too close|sits next/.test(r.bad.t)), nm = r => SHOPS[r.i].name.toLowerCase(), bc = G.bestColour(), li = (t, ok) => `<li class="${ok ? 'ok' : ''}">${t}</li>`;
    let notes = clash.length > 1 ? li(`<b>${S.design.col === 'sky' ? 'Sky blue' : S.design.col[0].toUpperCase() + S.design.col.slice(1)} was already taken</b> at the ${clash.slice(0, -1).map(nm).join(', ')} and the ${nm(clash[clash.length - 1])}. Two packs in one colour read as one block.`) : '';
    const told = {}; rev.forEach(r => { if (clash.length > 1 && clash.includes(r)) { r = { ...r, bad: r.all.filter(x => !/too close|sits next/.test(x.t))[0] }; if (!r.bad) return; } const t = r.bad ? r.bad.t + ' ' + r.bad.fix : r.good; if (told[t]) return; told[t] = 1; notes += li(`<b>${SHOPS[r.i].name}.</b> ${t}`, !r.bad); });
    notes += bc.same || bc.n - bc.mine < 4 ? li(`<b>Your colour was right for this street.</b> About ${bc.mine} in 100 strangers would spot it.`, true) : li(`<b>Try ${bc.col} on this street.</b> About ${bc.n} in 100 strangers would spot it. Yours gets ${bc.mine}.`, true);
    const dare = cfg.dare ? (score > cfg.dare.score ? 'You beat your friend. ' : score === cfg.dare.score ? 'Level with your friend. ' : `Your friend still leads with ${cfg.dare.score}. `) : '';
    put(`<div class="sg-end"><div><div class="sg-stars" role="img" aria-label="${st} of 3 stars">${[0, 1, 2].map(i => `<svg viewBox="0 0 40 40" class="${i < st ? 'y' : ''}" style="animation-delay:${0.5 + i * 0.42}s"><path d="M20 3l5 11 12 1.500-9 8 2.500 12L20 29.500 9.500 35.500 12 23.500 3 15.500 15 14Z"/></svg>`).join('')}</div><h2 tabindex="-1" data-f>${won ? ['', 'You stayed open', 'A proper brand', 'King of the street'][st] : `Shut in ${MONTHS[S.m - 1]}`}</h2><p>${dare}${why}</p><p class="sg-sc"><b>${score}</b> points <b>${sold}</b> crates <b>${nt}%</b> noticed you${missed ? ` <b>${missed}</b> found it empty` : ''}</p>${fresh.length ? `<p class="sg-dare">New pack ready: ${SHAPES[fresh[0]].name}</p>` : ''}
<div class="sg-row"><button type="button" class="btn" data-again>Play again</button><button type="button" class="btn w" data-same>Same street</button><button type="button" class="btn w" data-copy>Copy dare</button><button type="button" class="btn w" data-img>Save picture</button></div><div class="sg-msg" role="status"></div></div><div><h3>Your pack, looked at by a designer</h3><ul>${notes}</ul></div></div>`, 'end');
    const url = `${URL_}#c=${G.seed}-${score}-${code}${Object.keys(SHAPES).indexOf(S.design.shape)}`, share = `${cfg.daily ? 'Today’s snack street' : 'Snack brand simulator'}: ${'★'.repeat(st)}${'☆'.repeat(3 - st)} ${won ? `${S.design.name} is worth ${cash(w)}` : `${S.design.name} went bust in ${MONTHS[S.m - 1]}`}. ${nt}% of shoppers noticed my pack.\nSame street, your turn: ${url}`, msg = $('.sg-msg'), seed = G.seed, mode = G.mode, shp = S.design.shape;
    $('[data-again]').onclick = () => { if (location.hash) history.replaceState(null, '', location.pathname + location.search); snd.tap(); title(); }; $('[data-same]').onclick = () => { snd.tap(); start(seed, mode, shp); };
    $('[data-copy]').onclick = () => (navigator.clipboard ? navigator.clipboard.writeText(share) : Promise.reject()).then(() => { msg.textContent = 'Copied. Paste it to a friend.'; }, () => { msg.innerHTML = `<textarea readonly aria-label="Your result, ready to copy">${esc(share)}</textarea>`; msg.firstChild.select(); });
    $('[data-img]').onclick = () => card({ st, won, w, nt, sold, score }).toBlob(b => { const a = document.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = 'snack-street.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); msg.textContent = 'Saved to your downloads'; }, 'image/png');
    say(`${won ? st + ' stars.' : 'Your brand closed.'} ${why}`);
  }
  function card(o) {
    const k = document.createElement('canvas'); k.width = 1080; k.height = 1350; const c = k.getContext('2d'), S = G.S; c.fillStyle = o.won ? '#bef264' : '#fb7185'; c.fillRect(0, 0, 1080, 1350); c.fillStyle = INK; c.fillRect(76, 76, 948, 1130); c.fillStyle = '#fff'; c.fillRect(60, 60, 948, 1130); c.save(); c.translate(60, 60); c.beginPath(); c.rect(0, 0, 948, 610); c.clip(); const sh = S.shops.map((s, i) => i).filter(i => S.shops[i].open).pop(); desPop = 0; closeup(c, 948, 610, sh, S.design, S, { sy: 0.86 }); c.restore();
    c.lineWidth = 10; c.strokeStyle = INK; c.strokeRect(60, 60, 948, 1130); c.fillStyle = INK; c.fillRect(60, 666, 948, 8); for (let i = 0; i < 3; i++) { starPath(c, 158 + i * 118, 760, 52); c.fillStyle = i < o.st ? '#fde047' : '#e5e7eb'; c.fill(); c.lineWidth = 7; c.lineJoin = 'round'; c.stroke(); }
    const fit = (s, x, y, z, m) => { c.font = `800 ${z}px ${FONT}`; const q = Math.min(1, m / c.measureText(s).width); text(c, s, x, y, z * q, INK, 'left'); }; fit(o.won ? `${S.design.name} is worth ${cash(o.w)}` : `${S.design.name} shut in ${MONTHS[S.m - 1]}`, 104, 880, 68, 860); fit(`${o.nt} in 100 shoppers noticed the pack`, 104, 968, 42, 860); fit(`${o.sold} crates sold. ${o.score} points${G.mode === 'hard' ? ' on hard' : ''}.`, 104, 1032, 42, 860); if (cfg.daily) fit('Today’s street, ' + String(cfg.daily).replace(/(\d{4})(\d\d)(\d\d)/, '$3/$2/$1'), 104, 1110, 36, 860); else fit('Same street, your turn', 104, 1110, 36, 860); fit('mrpentool.com', 60, 1262, 46, 600); fit('Snack brand simulator by House of Pentool', 60, 1310, 30, 800); return k;
  }

  /* ---------- controls ---------- */
  const pause = on => { if (view !== 'run') return; paused = on; if (on) { over.hidden = false; over.className = 'sg-over pause'; over.innerHTML = '<button type="button" class="btn">Paused. Tap to go on</button>'; const b = over.firstChild; b.onclick = () => pause(false); b.focus({ preventScroll: true }); } else { over.hidden = true; el.focus({ preventScroll: true }); snd.wake(); } };
  cv.addEventListener('pointerdown', ev => { if (view !== 'run' || !geo) return; const r = cv.getBoundingClientRect(), x = (ev.clientX - r.left) / geo.s, y = (ev.clientY - r.top) / geo.s; const i = geo.shops.findIndex(s => x > s[0] - 6 && x < s[0] + SW + 6 && y > s[1] - 8 && y < s[1] + SH + 20); if (i >= 0) send(i); });
  $('[data-mute]').onclick = () => { snd.wake(); snd.toggle(); mute(); snd.tap(); }; $('[data-pause]').onclick = () => { if (view === 'run') pause(!paused); }; $('[data-quit]').onclick = () => { if (view === 'title') return; if (view === 'run' || view === 'design' || view === 'plan' || view === 'tally') { const b = $('[data-quit]'); if (!b.dataset.sure) { b.dataset.sure = 1; toast(store.get('run', null) ? 'Tap again to leave. This month is saved.' : 'Tap again to leave this game'); setTimeout(() => { delete b.dataset.sure; }, 2200); return; } delete b.dataset.sure; } title(); };
  document.addEventListener('keydown', ev => {
    if (view === 'title' || ev.ctrlKey || ev.metaKey || ev.altKey || /INPUT|SELECT|TEXTAREA/.test(ev.target.tagName) || !(el.contains(ev.target) || ev.target === document.body)) return; const k = ev.key.toLowerCase();
    if (k === 'm') $('[data-mute]').click(); else if (k === 'p') pause(!paused); else if (/^[1-9]$/.test(k)) { if (view === 'run') { const b = $$('[data-send]')[+k - 1]; if (b) b.click(); } else { const b = $$('.sg-op button')[+k - 1]; if (b && !b.disabled) { b.focus({ preventScroll: true }); b.click(); } } } else if (/^arrow/.test(k) && $$('.sg-op button').length) { const a = $$('.sg-op button:not(:disabled)'), i = a.indexOf(document.activeElement), n = a[(i + (/right|down/.test(k) ? 1 : -1) + a.length) % a.length]; if (n) { n.focus({ preventScroll: true }); ev.preventDefault(); } } else return;
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(true); snd.sleep(); } else if (view !== 'run') snd.wake(); });
  if (window.IntersectionObserver) new IntersectionObserver(a => { seenIt = a[a.length - 1].isIntersecting; }).observe(el); if (window.ResizeObserver) new ResizeObserver(() => { const r = stage.getBoundingClientRect(); if (Math.abs(r.width - W) > 1 || Math.abs(r.height - H) > 1) resize(); }).observe(stage);
  window.addEventListener('resize', resize); if (window.__SNACKTEST) window.__SNACKTEST({ get G() { return G; }, get view() { return view; }, set speed(v) { speed = v; }, card });
  title(); requestAnimationFrame(frame);
}
const host = document.getElementById('game'); if (host) SnackGame(host);

})(typeof window === 'undefined' ? globalThis : window);
