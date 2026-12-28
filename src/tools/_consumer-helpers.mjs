// Build-time helpers for the US, UK and EU tools. Used only while writing the help text, never sent to the browser.
const fmt = (loc, cur) => ({
  money: (x, c, d = Math.abs(x) >= 1000 ? 0 : 2) => (x < 0 && +Math.abs(x).toFixed(d) ? '−' : '') + Math.abs(x).toLocaleString(loc, { style: 'currency', currency: c || cur, minimumFractionDigits: d, maximumFractionDigits: d }),
  num: (x, d) => x.toLocaleString(loc, { maximumFractionDigits: d == null ? 0 : d }), pct: (x, d = 1) => x.toFixed(d) + '%', esc: s => String(s),
});
export const US = fmt('en-US', 'USD'), UK = fmt('en-GB', 'GBP'), EU = fmt('en-IE', 'EUR');
// table('Caption', ['Head', …], [[cell, …]])  last column right-aligned when n is true
export const table = (cap, head, rows, n = true) => `<div class="scroll"><table class="lt"><caption>${cap}</caption><thead><tr>${head.map((x, i) => `<th scope="col"${n && i ? ' class="n"' : ''}>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((x, i) => i ? `<td${n ? ' class="n"' : ''}>${x}</td>` : `<th scope="row">${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
// default input values of a tool, with changes on top
export const defaults = (inputs, over = {}) => ({ ...Object.fromEntries(inputs.flatMap(g => g.fields).map(f => [f.id, f.type === 'check' ? !!f.value : f.numeric ? +f.value : f.value])), ...over });
export const DAY = '29 December 2026';
