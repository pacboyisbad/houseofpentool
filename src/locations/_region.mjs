// Shared bits for regional pages (skipped by build.mjs because of the underscore).
export const area = names => names.map(name => ({ '@type': 'City', name }));
export const hero = (color, a, b, sub, cities, more = '') => `<header class="hero ${color}"><div class="wrap"><p class="crumb"><a href="{{root}}locations">Locations</a> / India</p>
<h1>${a} <span class="box">${b}</span></h1><p class="sub">${sub}</p>
<nav aria-label="Cities on this page" style="margin-top:22px"><ul class="tags">${cities.map(([id, n]) => `<li><a class="tag" href="#${id}">${n}</a></li>`).join('')}${more}</ul></nav></div></header>`;
export const city = (id, name, html) => `<div><h3 id="${id}" style="margin-bottom:8px">${name}</h3>${html}</div>`;
export const sec = (cls, h, html, lead = '') => `<section class="sec ${cls}"><div class="wrap"><h2>${h}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}${html}</div></section>`;
export const two = (...x) => `<div class="split" style="margin-top:24px">${x.join('')}</div>`;
export const side = (cls, h, html) => `<section class="sec ${cls}"><div class="wrap split l"><div><h2>${h}</h2></div><div>${html}</div></div></section>`;
export const table = (head, rows) => `<div class="scroll"><table class="lt"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([a, ...r]) => `<tr><th>${a}</th>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
export const a = (url, t) => `<a href="${url}" target="_blank" rel="noopener">${t}</a>`;
