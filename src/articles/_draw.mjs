// Small hand-made diagrams for the guides. viewBox is 400 wide so the type stays readable on a phone.
export const P = { pink: '#f33fab', lime: '#bef264', sky: '#38bdf8', rose: '#fb7185', sun: '#fde047', grey: '#e2e8f0', white: '#fff', bg: '#f8f5f7' };
const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
export const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}"${o.a ? ` text-anchor="${o.a}"` : ''}${o.s ? ` font-size="${o.s}"` : ''}${o.w ? ` font-weight="${o.w}"` : ''}${o.f ? ` fill="${o.f}"` : ''}${o.x || ''}>${e(s)}</text>`;
export const R = (x, y, w, h, f = '#fff', o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="#000" stroke-width="2.5" ${o}/>`;
export const L = (x1, y1, x2, y2, o = '') => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#000" stroke-width="2.5" fill="none" ${o}/>`;
export const fig = (h, inner, alt, cap) => `<figure style="margin:30px 0 34px"><svg viewBox="0 0 400 ${h}" role="img" aria-label="${e(alt)}" style="display:block;width:100%;max-width:600px;border:4px solid #000;background:#fff"><g font-family="Plus Jakarta Sans,sans-serif" font-weight="700" font-size="14" fill="#000">${inner}</g></svg><figcaption class="note" style="margin-top:10px">${cap}</figcaption></figure>`;
// rows: [label, value, text, colour]
export const bars = (rows, max, y0 = 16) => rows.map(([l, v, t, c], i) => { const y = y0 + i * 50, w = Math.max(3, 260 * v / max); return T(16, y + 12, l, { s: 13.5 }) + R(16, y + 18, w.toFixed(1), 18, c || P.lime) + T((24 + w).toFixed(1), y + 32, t, { w: 800 }); }).join('');
// ranges: [label, from, to, text, colour]
export const ranges = (rows, max, y0 = 16) => rows.map(([l, a, b, t, c], i) => { const y = y0 + i * 50, k = 235 / max; return T(16, y + 12, l, { s: 13.5 }) + L(16, y + 27, 251, y + 27, 'stroke-opacity=".18"') + R((16 + a * k).toFixed(1), y + 18, ((b - a) * k).toFixed(1), 18, c || P.lime) + T(260, y + 32, t, { w: 800, s: 13.5 }); }).join('');
// one bar split into parts with a key underneath. parts: [label, value, text, colour]
export const split = (parts, total, y = 16) => { let x = 16; const b = parts.map(([, v, , c]) => { const w = 368 * v / total, r = R(x.toFixed(1), y, w.toFixed(1), 44, c); x += w; return r; }).join(''); return b + parts.map(([l, , t, c], i) => { const Y = y + 74 + i * 26; return R(16, Y - 12, 14, 14, c) + T(40, Y, l) + T(384, Y, t, { a: 'end', w: 800 }); }).join(''); };
export const table = (cap, head, rows, num = []) => `<div class="scroll"><table class="lt" style="min-width:0"><caption>${cap}</caption><thead><tr>${head.map((h, i) => `<th scope="col"${num.includes(i) ? ' class="n"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td${num.includes(i) ? ' class="n"' : ''}>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
export const DATE = '2026-12-29', CHECKED = '29 December 2026';
