// Small shared bits for the India and Gulf tools (not a page: files starting with _ are skipped)
export const n = (id, label, value, o = {}) => ({ id, label, type: 'number', value, min: 0, ...o });
export const s = (id, label, value, options, o = {}) => ({ id, label, type: 'select', value, options, ...o });
export const c = (id, label, value, o = {}) => ({ id, label, type: 'check', value, ...o });
export const CHECKED = '29 December 2026';
const fmt = (cur, loc) => {
  const h = {
    esc: x => String(x ?? '').replace(/[&<>"]/g, k => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[k])),
    money: (x, k, dp) => { k = k || cur; const a = Math.abs(x), d = dp != null ? dp : (a >= 1000 || (a >= 100 && k === 'INR') ? 0 : 2); return (x < 0 && +a.toFixed(d) ? '−' : '') + a.toLocaleString(loc, { style: 'currency', currency: k, minimumFractionDigits: d, maximumFractionDigits: d }); },
    num: (x, d) => (x < 0 ? '−' : '') + Math.abs(x).toLocaleString(loc, { maximumFractionDigits: d == null ? 0 : d }),
    pct: (x, d) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(d == null ? 1 : d) + '%',
  };
  return h;
};
// sim(tool)(changes) runs the page's own calculation, so tables in the text can never disagree with the tool
export const sim = t => {
  const h = fmt(t.currency, t.locale), base = {};
  for (const f of t.inputs.flatMap(g => g.fields)) base[f.id] = f.type === 'check' ? !!f.value : f.numeric ? +f.value : f.value;
  const run = o => t.compute({ ...base, ...o }, h);
  run.h = h; return run;
};
export const table = (head, rows, text) => `<div class="scroll"><table class="lt${text ? ' txt' : ''}"><thead><tr>${head.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

// phone layout: money like "AED 12.66" stays on one line, and side-by-side tables keep a gap between columns
export const FIT = '.rows td+td{padding-left:10px}@media(max-width:600px){.heads b{font-size:19px;overflow-wrap:normal}.rows{font-size:14px}.f:has(input[type=date]){grid-template-columns:minmax(0,1fr)}}';
