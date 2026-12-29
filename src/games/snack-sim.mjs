// node src/games/snack-sim.mjs [games]  : plays the snack game with automatic players, to check the balance
import '../../js/games/snack-rules.js';
const R = globalThis.SnackRules, N = +process.argv[2] || 300;
const need = (G) => { const S = G.S; let w = 0; S.shops.forEach((s, i) => { if (s.open) w += R.SHOPS[i].n * R.SEASON[S.m % 12] * S.reel * (S.up.sign ? 1.15 : 1) * G.look(i).notice * G.want(i).p * 1.15; }); return w - G.stock() - S.shops.reduce((a, s) => a + s.shelf, 0); };
function best(G) { let b = null; for (const [col] of R.COLS) for (const fin of ['gloss', 'matte']) { const d = { ...G.S.design, col, fin, size: 2, pic: 'food' }; let v = 0; G.S.shops.forEach((s, i) => { if (s.open) v += G.look(i, d).notice * G.want(i, d).p * R.SHOPS[i].n; }); if (!b || v > b.v) b = { v, d }; } return b.d; }
function play(seed, mode, o) {
  const G = R.create({ seed, mode, design: { shape: o.shape || 'bag', col: 'red', size: 1, pic: 'food', fin: 'gloss', price: 1, flav: 'salt', name: 'BOT' } }), S = () => G.S, r = R.rngOf(seed + 5);
  G.S.design.col = G.S.shops[0].riv[0].col; if (o.smart) G.redesign(best(G)); const used = o.used || [0, 0, 0, 0]; let end = 0, fever = 0, best_ = 0;
  while (true) {
    G.open(); const e = G.event(); if (e) { const k = e.a[0].off ? 1 : r() < 0.6 ? 0 : 1; G.answer(k); }
    if (o.skill && G.S.crave && G.S.crave !== G.S.design.flav && r() < 0.5) G.setFlav(G.S.crave);
    const w = need(G) * (o.smart ? 1 : 0.8 + r() * 0.6); let q = 0; for (const b of R.BATCH) if (b <= w * 1.35 + 3 && G.batchCost(b) < G.S.cash - 3000) q = b; if (!q && w > 4 && G.batchCost(10) < G.S.cash) q = 10;
    if (o.skill) { G.set('grade', G.S.m < 1 ? 1 : G.S.cash > 60000 ? 2 : 1); if (G.S.m > 0 && G.S.cash > 45000) { let b = [0, 0]; for (const a of [1, 2, 3]) { const x = G.effect('ad', a).more - R.ADS[a].cost; if (x > b[1]) b = [a, x]; } G.set('ad', b[0]); used[b[0]]++; } }
    while (q && G.batchCost(q) + R.ADS[G.S.ad].cost > G.S.cash) { if (G.S.ad) G.set('ad', 0); else q = 0; }
    G.run(q, o.skill ? (r() < 0.45 ? 2 : 1) : r() < 0.4 ? 1 : 0); const T = G.T; T.wait = o.skill ? 0.25 : 1.8; let c = 0;
    while (!T.done && T.t < 90) { G.step(0.05); if (o.skill && (c++ % 10) === 0) { if (T.hype >= 100) { G.power('fever'); fever++; } if (!T.cd.stall && r() < 0.3) { const op = G.S.shops.map((s, i) => i).filter(i => G.S.shops[i].open && G.S.shops[i].shelf > 2); if (op.length) G.power('stall', op[Math.floor(r() * op.length)]); } if (r() < 0.12) G.shoo(); T.orders.forEach(x => { if (x.st === 1) G.send(x.i); }); if (r() < 0.1) G.honk(0); } }
    const L = G.close(); end = L.m + 1; best_ = Math.max(best_, L.best);
    if (S().over === 'broke') { if (G.canLoan()) G.loan(); if (S().over) break; } if (S().over === 'won') break;
    if (L.act && L.act.ok) { const p = G.perks(); if (p[0]) G.buy(p[0].id, true); } while (S().pend) { const k = G.cards(); if (!k.length) { S().pend = 0; break; } G.takeCard(k[0].id); }
    const keep = G.bills() * 0.6 + 9000; for (const m of G.moves()) if (m.kind !== 'design' && !m.off && m.cost < G.S.cash - keep) G.buy(m.id);
    if (o.skill) for (const h of G.hires()) if (!h.on && G.effect('hire', h.id).more > 500) G.hire(h.id, 1);
  }
  return { won: S().over === 'won', m: end, stars: G.stars(), worth: G.worth(), lv: S().lv, sold: S().log.reduce((a, l) => a + l.sold, 0), acts: S().acts, pm: S().log.reduce((a, l) => a + l.profit, 0) / S().log.length, fever, best: best_, share: S().log[S().log.length - 1].share };
}
for (const mode of ['easy', 'normal', 'hard']) for (const [n, o] of [['keen: good pack, uses powers', { smart: 1, skill: 1 }], ['good pack, hands off', { smart: 1 }], ['pack that blends in', {}]]) {
  const x = Array.from({ length: N }, (_, i) => play(i * 31 + 7, mode, o)), avg = f => x.reduce((a, b) => a + f(b), 0) / N;
  if (process.argv[3]) console.log(' profit', avg(a => a.pm).toFixed(0));
  console.log(mode.padEnd(7), n.padEnd(30), 'open', Math.round(avg(a => a.won) * 100) + '%', 'stars', [1, 2, 3].map(k => Math.round(avg(a => a.stars >= k) * 100)).join('/'), 'months', avg(a => a.m).toFixed(1), 'worth', Math.round(avg(a => a.won ? a.worth : 0) / Math.max(0.01, avg(a => a.won)) / 1000) + 'k', 'lv', avg(a => a.lv).toFixed(1), 'sold', Math.round(avg(a => a.sold)), 'acts', [0, 1, 2].map(k => Math.round(avg(a => !!a.acts[k]) * 100)).join('/'), 'fever', avg(a => a.fever).toFixed(1), 'streak', avg(a => a.best).toFixed(0), 'share', Math.round(avg(a => a.share) * 100));
}
