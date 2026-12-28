// Shared by the list and checklist pages in the "kit" group. The page functions are copied into each page as text, so they only use what's inside them.
export const DAY = '29 December 2026';
export const ex = s => String(s).replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const LISTCSS = `[hidden]{display:none!important}.mbar{display:none!important}.tool.wide{gap:16px;padding-bottom:20px}.tool.wide fieldset{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:4px 20px;margin:0 0 12px}.tool.wide legend{float:left;grid-column:1/-1;justify-self:start}.tool.wide .f{grid-template-columns:minmax(0,1fr);border:0;gap:4px;align-content:start}.tool.wide .f.chk{grid-template-columns:24px minmax(0,1fr);align-self:center}.out .cnt{font-weight:800;color:#000;margin:0}.prose{max-width:none}.prose>p,.prose>ul,.prose>ol,.prose>.warn,.prose>.note{max-width:72ch}.prose .np{margin-top:52px}@page{margin:14mm}.tool+.sec{border-top:4px solid #000}.out .acts{margin:0}`;

// Filters every .it on the page: q searches the text, any other field must match the item's data-<id> list.
export function filterUpdate(v, h) {
  var n = 0, t = 0, q = (v.q || '').trim().toLowerCase().split(/\s+/).filter(Boolean), items = document.querySelectorAll('.it');
  items.forEach(function (e) {
    t++;
    var text = (e.textContent + ' ' + (e.getAttribute('data-more') || '')).toLowerCase();
    var ok = q.every(function (w) { return text.indexOf(w) > -1; });
    Object.keys(v).forEach(function (k) { if (k !== 'q' && v[k] && (' ' + (e.getAttribute('data-' + k) || '') + ' ').indexOf(' ' + v[k] + ' ') < 0) ok = false; });
    e.hidden = !ok; if (ok) n++;
  });
  document.querySelectorAll('.gr').forEach(function (g) { g.hidden = !g.querySelector('.it:not([hidden])'); });
  var c = document.getElementById('cnt');
  if (c) c.textContent = n ? 'Showing ' + n + ' of ' + t : 'Nothing matches. Try fewer words, or press Reset.';
}
export function filterMount(out) { out.innerHTML = '<p class="cnt" id="cnt"></p>'; }

export const CHECKCSS = LISTCSS + `
.ckg{border:4px solid #000;background:#fff;box-shadow:var(--sh);padding:18px 22px;margin:0 0 22px;max-width:980px}.ckg h2{margin:0 0 6px!important;font-size:22px}.ck{display:grid;grid-template-columns:24px minmax(0,1fr);gap:12px;padding:11px 0;border-top:2px solid #e2e8f0;cursor:pointer}.ck input{width:22px;height:22px;margin:1px 0 0;accent-color:#000}.ck b{display:block;color:#000;line-height:1.35}.ck small{display:block;font-size:15px;line-height:1.45;color:var(--mute)}.ck i{font-style:normal;font-size:12.5px;font-weight:800;background:var(--lime);border:2px solid #000;color:#000;padding:0 6px;margin-left:6px;white-space:nowrap}.ck:has(:checked) b{text-decoration:line-through;text-decoration-thickness:2px}
.prog{height:22px;border:3px solid #000;background:#fff}.prog i{display:block;height:100%;background:var(--lime);width:0}
@media(max-width:600px){.ckg{padding:14px;border-width:3px;box-shadow:4px 4px 0 #000}}
@media print{.hero{background:#fff!important;border:0}.hero .wrap{padding:0}.hero .sub,.tool form,.prog,.np,.sec.lime,.prose .faq,.prose .faq~*{display:none!important}.hero h1{font-size:22px}.hero h1 .box{border:0;box-shadow:none;padding:0;margin:0;background:none}.wrap{padding:0;max-width:none}.sec{padding:0;border:0!important}.tool{padding:6px 0!important}.ckg{box-shadow:none;border:0;border-top:2px solid #000;padding:8px 0;margin:0;max-width:none}.ckg h2{font-size:15px;break-after:avoid}.ck{padding:4px 0;font-size:12px;break-inside:avoid;border-top:1px solid #ccc}.ck small{font-size:11px}.ck input{width:14px;height:14px}body{background:#fff}}`;
// items: [id, title, note, attrs, tag]
export const checks = (title, items) => `<section class="ckg gr"><h2>${title}</h2>${items.map(([id, b, s, at = '', tag]) => `<label class="ck it" ${at}><input type="checkbox" data-k="${id}"><span><b>${b}${tag ? `<i>${tag}</i>` : ''}</b><small>${s}</small></span></label>`).join('')}</section>`;
export function checkMount(out, h, run) {
  var key = 'hop-' + location.pathname.split('/').pop(), saved = {}, form = document.getElementById('form');
  try { saved = JSON.parse(localStorage.getItem(key) || '{}'); } catch (e) {}
  var done = saved.done || {}, opts = saved.opts || {};
  Object.keys(opts).forEach(function (k) { var e = document.getElementById(k); if (e && e.tagName === 'SELECT') e.value = opts[k]; });
  document.querySelectorAll('.ck input').forEach(function (e) { e.checked = !!done[e.dataset.k]; });
  out.innerHTML = '<p class="cnt" id="cnt"></p><div class="prog"><i id="pg"></i></div><div class="acts"><button type="button" class="btn" id="prn">Print or save as PDF</button><button type="button" class="btn w" id="clr">Clear all ticks</button><span class="note" id="msg" role="status"></span></div>';
  window.kitSave = function () {
    var d = {}, o = {};
    document.querySelectorAll('.ck input').forEach(function (e) { if (e.checked) d[e.dataset.k] = 1; });
    form.querySelectorAll('select').forEach(function (e) { o[e.id] = e.value; });
    try { localStorage.setItem(key, JSON.stringify({ done: d, opts: o })); } catch (e) { document.getElementById('msg').textContent = 'Your browser is blocking storage, so ticks won’t be kept.'; }
  };
  document.querySelectorAll('.ck input').forEach(function (e) { e.addEventListener('change', run); });
  document.getElementById('prn').addEventListener('click', function () { window.print(); });
  document.getElementById('clr').addEventListener('click', function () { document.querySelectorAll('.ck input').forEach(function (e) { e.checked = false; }); run(); });
}
export function checkUpdate(v, h) {
  var n = 0, d = 0;
  document.querySelectorAll('.ck').forEach(function (e) {
    var ok = Object.keys(v).every(function (k) { return !v[k] || (' ' + (e.getAttribute('data-' + k) || v[k]) + ' ').indexOf(' ' + v[k] + ' ') > -1; });
    e.hidden = !ok; if (ok) { n++; if (e.querySelector('input').checked) d++; }
  });
  document.querySelectorAll('.gr').forEach(function (g) { g.hidden = !g.querySelector('.it:not([hidden])'); });
  document.getElementById('cnt').textContent = d + ' of ' + n + ' done' + (n && d === n ? '. That’s the lot.' : '');
  document.getElementById('pg').style.width = (n ? d / n * 100 : 0) + '%';
  window.kitSave();
}
