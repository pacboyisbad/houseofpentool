// The rules of the snack brand game, kept apart from the screen so they can be run thousands of times in a test.
// All money inside is in "game rupees"; the page multiplies by one fixed number to show dollars or pounds.
export function snackEngine(r, mode) {
  const MODE = { easy: { start: 620000, late: 0.12 }, normal: { start: 500000, late: 0.2 }, hard: { start: 460000, late: 0.3 } }[mode || 'normal'];
  const PACK = { bag: { name: 'Pillow bag', cost: 2.5, pull: 0.92, life: 3, art: 35000 }, pouch: { name: 'Stand-up pouch', cost: 6, pull: 1.1, life: 5, art: 50000 }, can: { name: 'Paper canister', cost: 13.5, pull: 1.38, life: 9, art: 65000 } };
  const CH = {
    shop: { name: 'Corner shops (kirana)', base: 2600, keep: 0.60, lag: 1, open: 15000 },
    quick: { name: 'Quick commerce', base: 1900, keep: 0.55, lag: 0, open: 30000 },
    super: { name: 'Supermarket', base: 3600, keep: 0.54, lag: 2, open: 60000 },
    export: { name: 'Export', base: 2600, keep: 0.72, lag: 3, open: 90000 },
  };
  const FOOD = 11, FIXED = 55000, START = MODE.start; let TASTE = 0.66 + r() * 0.85; // how much people like the snack: hidden, you learn it from sales
  const EV = {
    festival: { t: 'Festival month', d: 'Shoppers are buying gifts and party food. Expect about half as many sales again.', dem: 1.5 },
    resin: { t: 'Resin price jump', d: 'Plastic film got dearer. Printed packs cost 35% more for the next three months.' },
    rival: { t: 'A big rival cuts its price', d: 'Expect about a quarter fewer sales this month and next.', dem: 0.75 },
    reel: { t: 'A creator posts your pack', d: 'A reel took off. Up to twice the usual orders this month, if you have the stock.', dem: 2 },
    creator: { t: 'A snack reviewer writes to you', d: 'They want a fee for a video. It may lift sales for months, or do nothing.', ask: ['Pay the fee', 'Say no thanks'], fee: 25000 },
    label: { t: 'Label mistake found', d: 'Your allergen line is wrong. Pay for correction stickers, or stop selling for the month while you reprint.', ask: ['Pay for stickers', 'Stop sales this month'], fee: 30000 },
    bulk: { t: 'A bulk buyer calls', d: 'They’ll take up to 3,000 packs now, paid today, at 40% of your shelf price.', ask: ['Sell to them', 'Turn it down'] },
  };
  // one-off moves: each can be bought once
  const UP = {
    recipe: { name: 'Improve the recipe', d: 'Taste tests and a new batch. More people come back.', cost: 40000 },
    design: { name: 'Redesign the pack', d: 'New artwork that stands out. More people pick it up.', cost: 45000 },
    machine: { name: 'Buy a filling machine', d: 'Each pack costs less to make.', cost: 90000 },
    rep: { name: 'Hire a salesperson', d: 'Shops and supermarkets order more, but your monthly bills go up.', cost: 10000 },
  }, LOAN = { get: 150000, pay: 30000, months: 6 };
  const S = { goal: 12, up: {}, loan: null, m: 0, cash: START, stock: [], due: Array(40).fill(0), aw: 0.45, open: {}, pack: 'bag', log: [], over: null, resin: 0, rival: 0, made: 0, sold: 0, wasted: 0, wasteCost: 0, adTotal: 0, late: 0, news: null, paidFor: {} };
  const units = () => S.stock.reduce((a, b) => a + b.q, 0), owed = () => S.due.slice(S.m).reduce((a, b) => a + b, 0);
  const packCost = () => PACK[S.pack].cost * (S.resin > 0 ? 1.35 : 1);
  // small batches waste set-up time, so each pack costs more
  const unitCost = q => (FOOD - (S.up.machine ? 2.2 : 0) + packCost()) * (1 + 0.3 * Math.exp(-Math.max(0, q) / 2500));
  const buzz = ad => 0.34 * (1 - Math.exp(-ad / 26000));
  function demand(ch, price, ad, ev) {
    const fair = 42 * PACK[S.pack].pull + 8, p = Math.pow(price / fair, price > fair ? -2.4 : -1.5), out = {};
    const aw = Math.min(1.7, S.aw + buzz(ad)), e = (ev && ev.dem || 1) * (S.rival > 0 && !(ev && ev.id === 'rival') ? 0.75 : 1);
    for (const c of ch) out[c] = CH[c].base * PACK[S.pack].pull * (S.up.design ? 1.12 : 1) * (S.up.rep && (c === 'shop' || c === 'super') ? 1.25 : 1) * p * aw * e * (S.open[c] === S.m ? 0.7 : 1);
    return out;
  }
  function start(pack) { S.pack = pack; S.cash -= PACK[pack].art; S.log.push({ m: 0, cash: S.cash }); roll(); return S; }
  function roll() {
    const x = r(); let id = null;
    if (S.m % 12 === 3 || S.m % 12 === 9) id = 'festival'; else if (S.m > 0 && x < 0.62) { const pool = ['resin', 'rival', 'reel', 'creator', 'label', 'bulk'].filter(k => k !== S.lastEv && !(k === 'label' && S.hadLabel) && !(k === 'bulk' && units() < 800)); id = pool[Math.floor(r() * pool.length)]; }
    S.news = id ? { id, ...EV[id] } : null; S.lastEv = id;
    if (id === 'resin') S.resin = 3; if (id === 'rival') S.rival = 2; if (id === 'label') S.hadLabel = true;
  }
  // what this month's plan would cost before any sale
  const fixed = () => FIXED + (S.up.rep ? 14000 : 0) + (S.m >= 12 ? 20000 : 0) + (S.loan && S.loan.left > 0 ? LOAN.pay : 0);
  const planCost = d => d.make * unitCost(d.make) * (d.make > 0 ? 1 : 0) + d.ad + d.ch.reduce((a, c) => a + (S.open[c] == null ? CH[c].open : 0), 0) + (S.news && S.news.fee && d.yes ? S.news.fee : 0) + (d.up || []).reduce((a, u) => a + (S.up[u] ? 0 : UP[u].cost), 0) - (d.loan && !S.loan ? LOAN.get : 0);
  function month(d) {
    if (planCost(d) > S.cash + 1) return { error: 'You don’t have that much cash.' };
    const L = { m: S.m + 1, make: d.make, ad: d.ad, price: d.price, news: S.news && S.news.id, before: S.cash, notes: [] };
    if (d.loan && !S.loan) { S.loan = { left: LOAN.months }; S.cash += LOAN.get; L.loan = LOAN.get; }
    for (const u of d.up || []) if (!S.up[u]) { S.up[u] = S.m + 1; S.cash -= UP[u].cost; L.upCost = (L.upCost || 0) + UP[u].cost; if (u === 'recipe') TASTE *= 1.14; }
    const uc = unitCost(d.make);
    for (const c of d.ch) if (S.open[c] == null) { S.open[c] = S.m; S.cash -= CH[c].open; L.opened = (L.opened || 0) + CH[c].open; }
    if (d.make > 0) { S.stock.push({ q: d.make, age: 0, cost: uc }); S.cash -= d.make * uc; S.made += d.make; }
    L.makeCost = d.make * uc; S.cash -= d.ad; S.adTotal += d.ad;
    const take = q => { let left = q, cost = 0; for (const b of S.stock) { const t = Math.min(b.q, left); b.q -= t; left -= t; cost += t * b.cost; } S.stock = S.stock.filter(b => b.q > 0.5); return [q - left, cost]; };
    L.sold = 0; L.sales = 0; L.goods = 0;
    if (S.news && S.news.ask) {
      if (d.yes && S.news.fee) { S.cash -= S.news.fee; L.fee = S.news.fee; }
      if (S.news.id === 'creator' && d.yes) { if (r() < 0.6) { S.aw += 0.3; L.notes.push('The review landed well and more people know your name.'); } else L.notes.push('The review came and went. Hardly anyone noticed.'); }
      if (S.news.id === 'bulk' && d.yes) { const [n, k] = take(Math.min(3000, units())); S.cash += n * d.price * 0.4; L.sold += n; L.sales += n * d.price * 0.4; L.goods += k; L.notes.push('The bulk buyer paid on the spot.'); }
    }
    const want = demand(d.ch, d.price, d.ad, S.news); let total = 0;
    for (const c in want) { want[c] *= TASTE * (0.8 + r() * 0.4); if (S.news && S.news.id === 'label' && !d.yes) want[c] = 0; total += want[c]; }
    const have = units(), share = total > 0 ? Math.min(1, have / total) : 0; L.want = Math.round(total); L.by = {};
    for (const c in want) { const [n, k] = take(want[c] * share), pay = n * d.price * CH[c].keep; L.sold += n; L.sales += pay; L.goods += k; L.by[c] = n; if (n > 0) S.due[S.m + CH[c].lag] += pay; }
    if (share < 0.98 && total > 0) { S.aw *= 0.93; L.short = Math.round(total - have); }
    // late payment: anything owed by shops, supermarkets or importers this month may slip a month
    if (S.m > 0 && S.due[S.m] > 30000 && r() < MODE.late) { const slip = S.due[S.m] * 0.6; S.due[S.m] -= slip; S.due[S.m + 1] += slip; S.late += slip; L.late = slip; L.notes.push('A buyer paid late. Part of this month’s money moves to next month.'); }
    L.got = S.due[S.m]; L.fixed = fixed(); S.cash += S.due[S.m] - L.fixed; if (S.loan && S.loan.left > 0) S.loan.left--;
    if (r() < 0.07 && units() > 1500) { const [n, k] = take(units() * 0.25); S.wasted += n; S.wasteCost += k; L.waste = n; L.wasteCost = k; L.notes.push('Damp got into the store room and spoiled a quarter of your stock.'); }
    for (const b of S.stock) if (++b.age >= PACK[S.pack].life) { S.wasted += b.q; S.wasteCost += b.q * b.cost; L.waste = (L.waste || 0) + b.q; L.wasteCost = (L.wasteCost || 0) + b.q * b.cost; b.q = 0; L.expired = true; }
    if (L.expired) L.notes.push('Some packs passed their date and went in the bin.');
    S.stock = S.stock.filter(b => b.q > 0.5); S.sold += L.sold; S.aw = Math.max(0.3, Math.min(1.7, (S.aw + buzz(d.ad)) * 0.86 + Math.min(0.06, L.sold / 90000)));
    if (S.resin > 0) S.resin--; if (S.rival > 0) S.rival--;
    S.m++; L.cash = S.cash; L.owed = owed(); L.units = Math.round(units()); L.profit = L.sales - L.goods - d.ad - L.fixed - (L.wasteCost || 0) - (L.fee || 0) - (L.opened || 0) - (L.upCost || 0); S.log.push(L);
    if (S.cash < 0) S.over = 'bust'; else if (S.m >= S.goal) S.over = worth() >= START ? 'profit' : 'survived'; else roll();
    return L;
  }
  // what you'd walk away with: cash, money still owed, and half price for unsold stock
  const worth = () => S.cash + owed() + S.stock.reduce((a, b) => a + b.q * b.cost * 0.5, 0) - (S.loan ? S.loan.left * LOAN.pay : 0);
  // carry on after a good year; bills go up because the brand is bigger
  const again = () => { S.goal += 12; S.over = null; roll(); };
  // Plain-words reason the year went the way it did. money() turns game rupees into text.
  function explain(money) {
    const L = S.log.slice(1), sum = k => L.reduce((a, l) => a + (l[k] || 0), 0), N = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], mn = l => N[(l.m - 1) % 12];
    const last = L[L.length - 1], got = sum('sales'), goods = sum('goods'), sold = sum('sold'), gross = got - goods, stockV = S.stock.reduce((a, b) => a + b.q * b.cost, 0), n = x => Math.round(x).toLocaleString('en-IN');
    if (S.over === 'bust') {
      const need = -S.cash, big = L.slice().sort((a, b) => b.makeCost - a.makeCost)[0], ads = L.slice().sort((a, b) => b.ad - a.ad)[0], bills = sum('fixed'), open = sum('opened') + sum('upCost');
      if (sold > 0 && gross <= 0) return { m: last.m, t: 'Every pack lost money', p: `After shops took their share you got about ${money(got / sold)} a pack, and each one cost about ${money(goods / sold)} to make. Selling more only emptied the bank faster.`, tip: 'Raise the price, pick a cheaper pack, or make bigger batches so each one costs less.' };
      if (owed() >= need) return { m: last.m, t: 'You ran out of cash, not customers', p: `Buyers still owed you ${money(owed())} on the day you were ${money(need)} short. On paper the money was yours. In the bank it wasn’t.`, tip: 'Before you add a slow payer, keep enough cash to cover the bills until its first payment lands.' };
      if (sum('wasteCost') > need * 0.6 && sum('wasteCost') > stockV) return { m: big.m, t: 'Your stock went out of date', p: `Packs worth ${money(sum('wasteCost'))} ended in the bin. The biggest batch was ${n(big.make)} packs in ${mn(big)}.`, tip: 'Make closer to what you sell, or pay for a pack with a longer life.' };
      if (stockV >= need) return { m: big.m, t: 'Your cash was sitting in the store room', p: `You closed with ${n(units())} unsold packs that cost ${money(stockV)} to make. ${mn(big)}’s batch of ${n(big.make)} used up the cushion.`, tip: 'Look at likely sales before each batch. Stock isn’t money until somebody pays for it.' };
      if (S.adTotal > Math.max(gross * 0.6, bills * 0.4)) return { m: ads.m, t: 'Ads cost more than they brought in', p: `You spent ${money(S.adTotal)} on ads. All your sales together left ${money(gross)} after making the packs.`, tip: 'Double the ads and you don’t double the sales. Spend in the middle, and steadily.' };
      if (open > gross * 0.6 && open > 100000) return { m: last.m, t: 'You opened too many doors at once', p: `New channels and one-off moves cost ${money(open)} before they’d earned it back.`, tip: 'Add one thing, wait until it pays, then add the next.' };
      return { m: last.m, t: 'The monthly bills outran your sales', p: `Rent, licence, helper and other bills came to ${money(bills)}. Your sales left ${money(gross)} after making the packs.`, tip: sold ? 'You need more packs sold each month, or more kept on each one. A second channel often does it.' : 'A brand that sells nothing still pays rent.' };
    }
    const best = L.slice().sort((a, b) => b.profit - a.profit)[0], why = best.news === 'festival' ? 'You had stock ready for the festival rush.' : best.news === 'reel' ? 'A reel took off and you had packs to sell.' : best.news === 'bulk' ? 'The bulk buyer’s cash helped.' : Object.keys(best.by || {}).length > 2 ? 'Three or more channels were selling at once.' : best.ad < 15000 ? 'People already knew you, so sales came without heavy ads.' : 'Price, ads and stock lined up.';
    return { m: best.m, t: S.over === 'profit' ? `${mn(best)} made your year` : `${mn(best)} was your best month`, p: `You made ${money(best.profit)} that month on ${n(best.sold)} packs. ${why}`, tip: S.over === 'profit' ? 'Try it on hard mode, or with a pack you haven’t used.' : sum('short') > sum('sold') * 0.12 ? `You turned away about ${n(sum('short'))} packs’ worth of orders. More stock at the right time would have paid.` : sum('wasteCost') > 30000 ? `${money(sum('wasteCost'))} of stock was wasted. That alone would have changed the ending.` : 'You stayed open, which is hard. Next time, test a higher price for one month and watch what happens.' };
  }
  return { S, taste: () => TASTE, PACK, CH, UP, LOAN, FIXED, START, FOOD, start, month, demand, unitCost, planCost, fixed, units, owed, worth, again, explain };
}
