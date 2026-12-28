// Folding a flat net into a box, done with real 3D vectors so every answer can be checked.
// x = right, y = down, z = towards you. The printed side faces you when flat, so panels fold away from you.
window.FOLDKIT = function () {
  'use strict';
  const add = (a, b, k) => a.map((x, i) => x + b[i] * k), neg = a => a.map(x => -x || 0), key = a => a.map(x => Math.round(x) || 0).join();
  // panels: [{id, w, h, p: parent id, s: side of the parent it hangs on (r l t b)}], parents first
  const fold = ps => { const o = {}; for (const q of ps) { if (q.p == null) { o[q.id] = { O: [0, 0, 0], U: [1, 0, 0], V: [0, 1, 0], N: [0, 0, 1], X: 0, Y: 0 }; } else { const P = o[q.p], z = ps.find(k => k.id === q.p);
    o[q.id] = q.s === 'r' ? { O: add(P.O, P.U, z.w), U: neg(P.N), V: P.V, N: P.U, X: P.X + z.w, Y: P.Y } : q.s === 'l' ? { O: add(P.O, P.N, -q.w), U: P.N, V: P.V, N: neg(P.U), X: P.X - q.w, Y: P.Y } : q.s === 't' ? { O: add(P.O, P.N, -q.h), U: P.U, V: P.N, N: neg(P.V), X: P.X, Y: P.Y - q.h } : { O: add(P.O, P.V, z.h), U: P.U, V: neg(P.N), N: P.V, X: P.X, Y: P.Y + z.h }; }
    o[q.id].w = q.w; o[q.id].h = q.h; } return o; };
  // the 24 ways to turn a box, as signed swaps of the axes with no mirror
  const ROT = []; for (const p of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]) for (let s = 0; s < 8; s++) { const g = [s & 1 ? -1 : 1, s & 2 ? -1 : 1, s & 4 ? -1 : 1], par = p.join('') === '012' || p.join('') === '120' || p.join('') === '201' ? 1 : -1; if (g[0] * g[1] * g[2] * par === 1) ROT.push(v => p.map((k, i) => v[k] * g[i] || 0)); }
  const SLOT = { '0,0,1': 'front', '1,0,0': 'right', '0,-1,0': 'top' };
  // what you see from the front-right-top corner after a turn. art[id] = {a: picture, q: quarter turns, sym: 4 when it looks the same each way}
  const see = (o, art, R) => { const v = {}; for (const id in o) { if (!art[id]) continue; const f = o[id], N = R(f.N), s = SLOT[key(N)]; if (s) v[s] = { id, w: f.w, h: f.h, O: R(f.O), U: R(f.U), V: R(f.V), ...art[id] }; } return v; };
  // a printed picture turned q quarters: work out where its own "right" and "down" point
  const axes = f => { let u = f.U, v = f.V; for (let i = 0; i < (f.q || 0); i++) [u, v] = [v, neg(u)]; return [u, v]; };
  const sign = v => ['front', 'right', 'top'].map(s => { const f = v[s], [u] = axes(f); return s + f.a + (f.sym === 4 ? '' : key(u)) + '/' + (Math.abs(f.U[0]) * f.w + Math.abs(f.V[0]) * f.h) + ',' + (Math.abs(f.U[1]) * f.w + Math.abs(f.V[1]) * f.h) + ',' + (Math.abs(f.U[2]) * f.w + Math.abs(f.V[2]) * f.h); }).join('|');
  const all = (o, art) => ROT.map(R => sign(see(o, art, R)));
  // a random flat shape of six squares that really closes into a cube
  const cubeNet = r => { for (;;) { const ps = [{ id: 0, w: 1, h: 1, p: null }], at = { '0,0': 1 }, pos = { 0: [0, 0] }; let tries = 0; while (ps.length < 6 && tries++ < 60) { const P = ps[Math.floor(r() * ps.length)], s = 'rltb'[Math.floor(r() * 4)], d = { r: [1, 0], l: [-1, 0], t: [0, -1], b: [0, 1] }[s], c = [pos[P.id][0] + d[0], pos[P.id][1] + d[1]]; if (at[c]) continue; const id = ps.length; at[c] = 1; pos[id] = c; ps.push({ id, w: 1, h: 1, p: P.id, s }); }
    if (ps.length < 6) continue; const o = fold(ps); if (new Set(Object.values(o).map(f => key(f.N))).size === 6 && Object.keys(at).length === 6) { const xs = Object.values(pos).map(c => c[0]), ys = Object.values(pos).map(c => c[1]); if (Math.max(...xs) - Math.min(...xs) < 5 && Math.max(...ys) - Math.min(...ys) < 4) return ps; } } };
  // a carton: four walls in a row, a lid and a base, with glue and dust flaps that carry no print
  const cartonNet = r => { const L = 1.5, W = 1, H = 1.9, t = r() < 0.5 ? 0 : 2, b = r() < 0.5 ? 0 : 2, ps = [{ id: 0, w: L, h: H, p: null }, { id: 1, w: W, h: H, p: 0, s: 'r' }, { id: 2, w: L, h: H, p: 1, s: 'r' }, { id: 3, w: W, h: H, p: 2, s: 'r' }, { id: 4, w: L, h: W, p: t, s: 't' }, { id: 5, w: L, h: W, p: b, s: 'b' }];
    ps.flaps = [{ p: 0, s: 'l', w: 0.22, h: H }, { p: 1, s: 't', w: W, h: 0.55 }, { p: 3, s: 't', w: W, h: 0.55 }, { p: 1, s: 'b', w: W, h: 0.55 }, { p: 3, s: 'b', w: W, h: 0.55 }, { p: 4, s: 't', w: L, h: 0.28 }, { p: 5, s: 'b', w: L, h: 0.28 }]; return ps; };
  // one puzzle. level 0: round marks only, 1: pictures with a right way up, 2: closer wrong answers
  const puzzle = (kind, level, r) => {
    const ps = kind === 'cube' ? cubeNet(r) : cartonNet(r), o = fold(ps), ids = [0, 1, 2, 3, 4, 5], mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const pic = mix(level ? ['arrow', 'leaf', 'R', 'cup', 'dot', 'star'] : ['dot', 'ring', 'star', 'plus', 'gem', 'sun']), art = {}; ids.forEach((id, i) => { const sym = /dot|ring|star|plus|gem|sun/.test(pic[i]) ? 4 : 1; art[id] = { a: pic[i], c: i, sym, q: kind === 'cube' && level && sym === 1 ? Math.floor(r() * 4) : 0 }; });
    const truth = new Set(all(o, art)), turns = kind === 'cube' ? ROT : ROT.filter(R => key(R([0, 1, 0])) === '0,1,0'), any = a => a[Math.floor(r() * a.length)], opp = id => ids.find(j => key(o[j].N) === key(neg(o[id].N)));
    const show = []; let R = any(turns), right = see(o, art, R); show.push({ v: right, ok: true, s: sign(right) });
    for (let n = 0; show.length < 4 && n < 4000; n++) {
      R = any(turns); const v = see(o, art, R), vis = Object.values(v).map(f => f.id), a2 = {}; ids.forEach(i => { a2[i] = { ...art[i] }; }); const way = r(); let why;
      const same = (i, j) => o[i].w === o[j].w && o[i].h === o[j].h;
      if (level && way < (level > 1 ? 0.6 : 0.35)) { const i = any(vis); if (a2[i].sym === 4) continue; a2[i].q = (a2[i].q + (kind === 'cube' ? 1 + Math.floor(r() * 3) : 2)) % 4; why = { t: 'turn', id: i }; }
      else if (way < 0.8) { const i = any(vis), j = opp(i); [a2[i], a2[j]] = [a2[j], a2[i]]; why = { t: 'mirror', id: i }; }
      else { const i = any(vis), k = any(vis); if (i === k) continue; const j = opp(k); if (!same(i, j)) continue; a2[i] = { ...art[j], q: a2[i].q }; why = { t: 'opposite', id: k, o: j }; }
      const w = see(o, a2, R), s = sign(w); if (truth.has(s) || show.some(x => x.s === s)) continue; show.push({ v: w, ok: false, s, why });
    }
    return { kind, level, ps, o, art, show: mix(show), truth };
  };
  return { fold, puzzle, axes, all, sign, see, ROT };
};
