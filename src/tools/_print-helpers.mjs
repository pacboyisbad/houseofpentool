// Shared bits for the packaging tools. Files starting with "_" are never built.
// Tool functions are copied into pages as text, so inject() pastes the helpers inside them.
export const inject = (fn, ...hs) => {
  const s = fn.toString(), i = s.indexOf('{', s.indexOf(')')) + 1;
  return (0, eval)('(' + s.slice(0, i) + '\n' + hs.map(h => h.toString()).join('\n') + s.slice(i) + ')');
};
// money in any of the five currencies, each with its own number style
export function cash(x, c, d) {
  if (!isFinite(x)) return '–';
  const a = Math.abs(x); if (d == null) d = a >= 1000 ? 0 : 2;
  return (x < 0 && +a.toFixed(d) ? '−' : '') + a.toLocaleString({ INR: 'en-IN', USD: 'en-US', GBP: 'en-GB', EUR: 'en-IE', AED: 'en-AE' }[c], { style: 'currency', currency: c, minimumFractionDigits: d, maximumFractionDigits: d });
}
export const curField = (value, help = 'This changes the symbol only, so type your own prices') => ({ id: 'cur', label: 'Currency', help, type: 'select', value, options: [['INR', 'Indian rupee (₹)'], ['USD', 'US dollar ($)'], ['GBP', 'British pound (£)'], ['EUR', 'Euro (€)'], ['AED', 'UAE dirham (AED)']] });
export function r2(x) { return Math.round(x * 100) / 100; }
// Best way to lay w-by-l rectangles on an L-by-W floor: blocks turned both ways, up to five blocks
export function layout(L, W, l, w) {
  if (!(l > 0 && w > 0 && L > 0 && W > 0)) return [];
  const e = 1e-6, fl = Math.floor, best = { n: 0, b: [] };
  const block = (x, y, dx, dy, a, b) => { const i = Math.max(0, fl(dx / a + e)), j = Math.max(0, fl(dy / b + e)); return { x, y, i, j, a, b, n: i * j }; };
  const fit = (x, y, dx, dy) => { const p = block(x, y, dx, dy, l, w), q = block(x, y, dx, dy, w, l); return p.n >= q.n ? p : q; };
  const take = bs => { const n = bs.reduce((s, b) => s + b.n, 0); if (n > best.n) { best.n = n; best.b = bs; } };
  take([fit(0, 0, L, W)]);
  const max = fl(L * W / (l * w) + e);
  for (const [a, b] of [[l, w], [w, l]]) {
    const I = fl(L / a + e), J = fl(W / b + e);
    // split the floor into two strips
    for (let i = 1; i < I; i++) take([block(0, 0, i * a, W, a, b), fit(i * a, 0, L - i * a, W)]);
    for (let j = 1; j < J; j++) take([block(0, 0, L, j * b, a, b), fit(0, j * b, L, W - j * b)]);
    const Q = fl(W / a + e);
    if (I * J * Q * I > 3e5) continue;
    // four blocks round the corners with a fifth in the hole
    for (let i1 = 1; i1 <= I && best.n < max; i1++) for (let j1 = 1; j1 <= J; j1++) {
      const x1 = i1 * a, y1 = j1 * b, i2 = fl((L - x1) / b + e); if (!i2) continue;
      for (let j2 = 1; j2 <= Q; j2++) {
        const x2 = L - i2 * b, y2 = j2 * a, j3 = fl((W - y2) / b + e); if (!j3) continue;
        for (let i3 = 1; i3 <= I; i3++) {
          const x3 = L - i3 * a, y3 = W - j3 * b, i4 = fl(x3 / b + e), j4 = fl((W - y1) / a + e); if (!i4 || !j4) continue;
          if (x1 > x3 + e && y1 > y3 + e) continue;
          const x4 = i4 * b, y4 = W - j4 * a; if (x4 > x2 + e && y2 > y4 + e) continue;
          const cx = Math.max(x1, x4), dx = Math.min(x2, x3) - cx, cy = Math.max(y1, y2), dy = Math.min(y3, y4) - cy, mid = dx > 0 && dy > 0 ? fit(cx, cy, dx, dy) : { n: 0 };
          take([{ x: 0, y: 0, i: i1, j: j1, a, b, n: i1 * j1 }, { x: x2, y: 0, i: i2, j: j2, a: b, b: a, n: i2 * j2 }, { x: x3, y: y3, i: i3, j: j3, a, b, n: i3 * j3 }, { x: 0, y: y4, i: i4, j: j4, a: b, b: a, n: i4 * j4 }].concat(mid.n ? [mid] : []));
        }
      }
    }
  }
  const out = []; best.b.forEach(b => { for (let i = 0; i < b.i; i++) for (let j = 0; j < b.j; j++) out.push([b.x + i * b.a, b.y + j * b.b, b.a, b.b]); });
  return out;
}
// The page engine makes .out sticky, which slides it over buttons placed below it: keep it still, or stick the whole column
export const colCss = `.heads b{font-size:clamp(20px,2.2vw,32px)}@media(min-width:900px){.tool .out{position:static}.tool>div{position:sticky;top:104px}}`;
export const drawCss = `@media(min-width:900px){.tool .out{position:static}}.heads b{font-size:clamp(20px,2vw,29px)}.dg svg{display:block;width:100%;height:auto;max-height:600px;background:#fff}.dg .acts{margin-top:16px}.dg h2+*{margin-top:12px}.key{display:flex;flex-wrap:wrap;gap:6px 16px;margin:12px 0 0;font-size:14px;font-weight:700}.key span{display:flex;gap:7px;align-items:center}.key i{width:20px;height:0;border-top:3px solid #000}`;
// Download buttons that sit outside the redrawn result, so leaving a field and clicking one doesn't lose the click.
// Each compute() sets window.DL = file => save(...) in its after().
export const dock = (btns, extra = '') => (0, eval)(`(function(out,h,run){var d=document.createElement('div');d.className='acts';d.style.marginTop='20px';d.innerHTML=${JSON.stringify(btns.map(([f, l], i) => `<button type="button" class="btn${i ? ' w' : ''}" data-f="${f}">${l}</button>`).join(''))};out.after(d);d.onclick=function(e){var b=e.target.closest('[data-f]');if(b&&window.DL)window.DL(b.dataset.f)};${extra}})`);
