// Turns everything in src/tools, src/pages and src/locations into static pages.
//   node src/build.mjs            build all
//   node src/build.mjs tools/x    build only paths containing "tools/x"
import { ask, toolAsk, placeAsk } from './ask.mjs';
import fs from 'node:fs';
import path from 'node:path'; import { byOrder } from './order.mjs';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { shell, crumbs, faqHtml, esc, strip, ORG, SITE, V, ownLinks } from './lib.mjs';
import { articlePage, artCard } from './article.mjs'; import { plan } from './match.mjs';
import { LEGACY, GROUPS, REGIONS, FOOT } from './site.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const only = process.argv[2];
const load = async d => {
  const dir = path.join(root, 'src', d), out = [];
  if (!fs.existsSync(dir)) return out;
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.mjs') && !f.startsWith('_')).sort()) {
    try { out.push({ ...(await import(pathToFileURL(path.join(dir, f)))).default, file: `src/${d}/${f}` }); }
    catch (e) { console.error(`SKIPPED src/${d}/${f}: ${e.message}`); process.exitCode = 1; }
  }
  return out;
};
const tools = await load('tools'), pages = await load('pages'), places = await load('locations'), articles = (await load('articles')).sort(byOrder);
const allTools = [...LEGACY, ...tools];
const links = {
  services: pages.filter(p => p.footer).map(p => [p.path, p.short]),
  tools: [...FOOT.tools.map(s => allTools.find(t => t.slug === s)).filter(Boolean).map(t => [`tools/${t.slug}`, t.short]), ['tools', `All ${allTools.length} free tools`]],
  places: [...FOOT.places.map(s => places.find(p => p.slug === s)).filter(Boolean).map(p => [`locations/${p.slug}`, p.city]), ...(places.length ? [['locations', 'All locations']] : [])],
};
const write = (p, html) => { if (only && !p.includes(only)) return; const f = path.join(root, p + '.html'); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, ownLinks(html, p)); n++; };
let n = 0;
const share = s => fs.existsSync(path.join(root, 'images/share', s)) ? s : undefined;
const srcList = (s, checked) => !s?.length ? '' : `<div><h2>Where these figures come from</h2><ul class="dots">${s.map(x => `<li><a href="${esc(x.url)}" rel="noopener" target="_blank">${esc(x.name)}</a></li>`).join('')}</ul>${checked ? `<p class="note">Last checked on ${checked}.</p>` : ''}</div>`;
const faqSchema = f => f?.length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: f.map(([q, a]) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) }] : [];
export const toolCard = (t, r = '{{root}}') => `<a class="card" href="${r}tools/${t.slug}"><h3>${t.short}</h3><p>${t.card}</p></a>`;

// ---------- tools ----------
const MATCH = plan({ articles, tools, places });
const readMore = (l, h) => l?.length ? `<section class="sec"><div class="wrap"><h2>${h}</h2><div class="cards">${l.map(a => artCard(a)).join('')}</div></div></section>` : '';
const field = f => {
  const help = f.help ? `<small>${f.help}</small>` : '';
  if (f.type === 'check') return `<label class="f chk" id="w-${f.id}"><input type="checkbox" id="${f.id}"${f.value ? ' checked' : ''}><span>${f.label}${help}</span></label>`;
  const wide = f.full || /select|text|file|url/.test(f.type || 'text');
  const at = `id="${f.id}"`;
  const ctl = f.type === 'select' ? `<select ${at}>${f.options.map(o => { const [v, l] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}"${String(v) === String(f.value) ? ' selected' : ''}>${esc(l)}</option>`; }).join('')}</select>`
    : f.type === 'textarea' ? `<textarea ${at}${f.placeholder ? ` placeholder="${esc(f.placeholder)}"` : ''}>${esc(f.value)}</textarea>`
    : f.type === 'number' ? `<input type="number" inputmode="decimal" ${at} value="${f.value}"${['min', 'max', 'step'].map(k => f[k] != null ? ` ${k}="${f[k]}"` : '').join('')}${f.step == null ? ' step="any"' : ''}>`
    : `<input type="${f.type || 'text'}" ${at}${f.type === 'file' ? ` accept="${f.accept || ''}"` : ` value="${esc(f.value)}"`}${f.placeholder ? ` placeholder="${esc(f.placeholder)}"` : ''}>`;
  return `<div class="f${wide ? ' full' : ''}" id="w-${f.id}"><label for="${f.id}">${f.label}${help}</label>${ctl}</div>`;
};
const js = v => typeof v === 'function' ? (/^(async\s+)?(function|\(|[\w$]+\s*=>)/.test(v.toString()) ? v.toString() : 'function ' + v.toString()) : JSON.stringify(v);
const SVC = { market: ['fmcg-branding-agency', 'What we do for FMCG brands'], price: ['fmcg-branding-agency', 'What we do for FMCG brands'], law: ['food-branding-agency', 'What we do for food brands'], brand: ['brand-strategy-agency', 'How we plan a brand'] };
const FMT = { 'label-size-calculator': 1, 'nutrition-facts-label-generator': 1, 'barcode-generator': 1, 'packaging-type-size-calculator': 1, 'legal-metrology-font-size-calculator': 1, 'natashas-law-label-maker': 1, 'pouch-size-calculator': 2, 'dieline-generator': 3, 'carton-and-pallet-calculator': 3 };
const FP = [0, ['label-design', 'How we design labels'], ['pouch-packaging-design', 'How we design pouches'], ['product-box-design', 'How we design boxes']];
const svc = t => FP[FMT[t.slug]] || SVC[t.group] || ['packaging-design-agency', 'See how we design packs'];
// everything under the tool itself: help text, sources, call to action, related tools
const after = (t, rel) => `<section class="sec"><div class="wrap"><div class="prose">
${t.learn}
${faqHtml(t.faqs)}
${srcList(t.sources, t.checked)}
${t.disclaimer ? `<p class="note" style="margin-top:24px">${t.disclaimer}</p>` : ''}
</div></div></section>
${t.cta ? `<section class="sec lime"><div class="wrap"><h2>${t.cta[0]}</h2><p class="lead">${t.cta[1]}</p><div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a><a class="btn w" href="{{root}}${svc(t)[0]}">${svc(t)[1]}</a></div></div></section>` : ''}
${rel.length ? `<section class="sec tint more"><div class="wrap"><h2>Try these next</h2><div class="cards">${rel.map(x => toolCard(x)).join('')}</div></div></section>` : ''}${readMore(MATCH.tool[t.slug], 'Read before you design')}`;
for (const t of tools) {
  const fields = t.inputs.flatMap(g => g.fields);
  const rel = (t.related || []).map(s => allTools.find(x => x.slug === s)).filter(Boolean);
  const path_ = `tools/${t.slug}`;
  const cfg = `{currency:${js(t.currency || 'USD')},locale:${js(t.locale || 'en-US')},fields:[${fields.map(f => `{id:${js(f.id)},type:${js(f.type)}${f.min != null ? `,min:${f.min}` : ''}${f.max != null ? `,max:${f.max}` : ''}${f.numeric ? ',numeric:true' : ''}${f.show ? `,show:${js(f.show)}` : ''}}`).join(',')}]${t.compute ? `,compute:${js(t.compute)}` : ''}${t.mount ? `,mount:${js(t.mount)}` : ''}${t.update ? `,update:${js(t.update)}` : ''}}`;
  // game: ['kit', 'my-game'] loads those files from js/games, with a slim title bar so the first screen is the game itself
  const gv = f => crypto.createHash('md5').update(fs.readFileSync(path.join(root, f))).digest('hex').slice(0, 8);
  const top = t.game ? `<header class="hero gh ${t.color || ''}"><div class="wrap"><h1>${t.h1.join(' ')}</h1><p class="crumb"><a href="{{root}}tools">All games</a></p></div></header>
<div class="gwrap"><div class="gs" id="game"><p class="gs-load">Loading the game. It needs JavaScript switched on.</p></div></div>` : `<header class="hero ${t.color || ''}"><div class="wrap"><p class="crumb"><a href="{{root}}tools">Free tools</a> / ${GROUPS[t.group]}</p>
<h1>${t.h1[0]} <span class="box">${t.h1[1]}</span></h1><p class="sub">${t.intro}</p></div></header>`;
  const body = t.game ? `${top}
${after(t, rel)}` : `${top}
<div class="wrap tool${t.wide ? ' wide' : ''}">
${t.form === false ? '' : `<form class="card" id="form" autocomplete="off">
${t.inputs.map(g => `<fieldset><legend>${g.legend}</legend>${g.fields.map(field).join('\n')}</fieldset>`).join('\n')}
<div class="acts"><button type="reset" class="btn w">Reset</button></div>
</form>`}
<div><div class="out" id="out"${t.form === false ? '' : ' aria-live="polite"'}></div>${t.compute && t.copy !== false ? `<div class="acts" style="margin-top:20px"><button type="button" class="btn" id="copy">Copy result</button><span id="copied" class="note" role="status"></span></div>` : ''}${toolAsk(t) ? ask(toolAsk(t)) : ''}</div>
</div>
${after(t, rel)}
${t.form === false ? '' : '<a href="#out" class="mbar hide" id="mbar" aria-label="Jump to result"></a>'}`; // form:false = a game that draws its own controls
  write(path_, shell({
    path: path_, title: t.title, desc: t.desc, nav: 'tools', ask: toolAsk(t), bodyClass: t.form === false ? '' : 'has-mbar', share: share(`${t.slug}.jpg`) || 'tools.jpg', lang: t.lang, style: t.game ? fs.readFileSync(path.join(root, 'css/games.css'), 'utf8') + (t.style || '') : t.style,
    schema: [{ '@context': 'https://schema.org', '@type': 'WebApplication', name: t.short, url: `${SITE}/${path_}`, description: t.desc, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: t.currency || 'USD' }, publisher: ORG },
      crumbs([['Home', ''], ['Free tools', 'tools'], [t.short, path_]]), ...faqSchema(t.faqs)],
    script: `<script>window.TOOL=${cfg.replace(/<\/script/gi, '<\\/script')}</script>\n<script src="../js/tool.js?v=${V.tool}"></script>${(t.game || []).map(g => `\n<script src="../js/games/${g}.js?v=${gv(`js/games/${g}.js`)}"></script>`).join('')}`,
  }, body, links));
}

// ---------- service pages, hubs, articles: body is ready HTML ----------
const ctx = { articles, artCard, tools: allTools, pages, places, toolCard, GROUPS, REGIONS, faqHtml, srcList, readNext: MATCH.read };
for (const p of pages) {
  const body = typeof p.body === 'function' ? p.body(ctx) : p.body;
  write(p.path, shell({ ...p, share: share(p.share || `${p.path.split('/').pop()}.jpg`), schema: [crumbs([['Home', ''], ...(p.trail || []), [p.short, p.path]]), ...(p.schema || []), ...faqSchema(p.faqs)] }, body + (p.faqs ? `\n<section class="sec tint"><div class="wrap">${faqHtml(p.faqs)}</div></section>` : ''), links));
}

// ---------- articles ----------
for (const a of articles) {
  const { html, schema } = articlePage(a, ctx), path_ = `articles/${a.slug}`;
  write(path_, shell({ path: path_, title: a.title, desc: a.desc, nav: 'articles', ogType: 'article', ask: a.type === 'review' ? 'Is your pack due a redesign?' : 'Working on your own pack?', share: share(`${a.slug}.jpg`), schema: [...schema, crumbs([['Home', ''], ['Articles', 'articles'], [a.short || a.title, path_]])] }, html, links));
}

// ---------- locations ----------
for (const p of places) {
  const path_ = `locations/${p.slug}`;
  write(path_, shell({
    path: path_, title: p.title, desc: p.desc, nav: 'services', ask: placeAsk(p), share: share(`${p.slug}.jpg`), schema: [crumbs([['Home', ''], ['Locations', 'locations'], [p.city, path_]]),
      { '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Packaging design and branding', name: strip(p.h1.join(' ')), areaServed: p.area, provider: ORG, url: `${SITE}/${path_}` }, ...faqSchema(p.faqs)],
  }, `${p.body.replace('</header>', () => '</header>\n' + ask(placeAsk(p), '{{root}}', 'band'))}
<section class="sec tint"><div class="wrap">${faqHtml(p.faqs)}${srcList(p.sources, p.checked)}</div></section>
<section class="sec lime"><div class="wrap"><h2>${p.cta[0]}</h2><p class="lead">${p.cta[1]}</p><div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a><a class="btn w" href="{{root}}portfolio">See our work</a></div>${links.services.length ? `<p class="also">What we do: ${links.services.map(([h, t]) => `<a href="{{root}}${h}">${t}</a>`).join(', ')}</p>` : ''}</div></section>
${(p.tools || []).length ? `<section class="sec"><div class="wrap"><h2>${p.toolsTitle || 'Free tools for this market'}</h2><div class="cards">${p.tools.map(s => allTools.find(t => t.slug === s)).filter(Boolean).map(t => toolCard(t)).join('')}</div></div></section>` : ''}${readMore(MATCH.place[p.slug], 'Packs and guides worth a look')}`, links));
}

// ---------- shared footer and live numbers on the hand-written pages ----------
if (!only) {
  const { footer } = await import('./lib.mjs');
  // numbers written as <!--n:tools-->0<!--/n--> in hand-written pages: live tools, and markets with at least one label-rules tool
  const counts = { tools: allTools.length, rules: new Set(allTools.filter(t => t.group === 'law').flatMap(t => [].concat(t.region || [])).filter(k => k !== 'any')).size };
  const walk = d => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap(e => /^(node_modules|\.git|src|tailwind|email-signature)$/.test(e.name) ? [] : e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
  for (const f of walk('.')) {
    const s = fs.readFileSync(path.join(root, f), 'utf8');
    if (!s.includes('<!--foot-->')) continue;
    const r = '../'.repeat(f.split(path.sep).length - 1) || './';
    fs.writeFileSync(path.join(root, f), s.replace(/<!--foot-->[\s\S]*?<!--\/foot-->/, () => `<!--foot-->${footer(r, links)}<!--/foot-->`)
      // <!--t:slug other-slug--> card <!--/t--> becomes a link to the first of those tools that exists
      .replace(/<!--t:([\w -]+)-->[\s\S]*?<!--\/t-->/g, (m, l) => { const t = l.split(' ').map(x => allTools.find(y => y.slug === x)).find(Boolean); return `<!--t:${l}-->${t ? `<a href="${r}tools/${t.slug}" style="--c:var(--pink)"><small>${t.group === 'play' ? 'Game' : [].concat(t.region || 'any').map(k => REGIONS[k]).join(', ')}</small><h3>${t.short}</h3><p>${t.card}</p></a>` : ''}<!--/t-->`; })
      .replace(/<!--n:(\w+)-->[^<]*<!--\/n-->/g, (m, k) => k in counts ? `<!--n:${k}-->${counts[k]}<!--/n-->` : m));
  }
  // sitemap: hand-written pages listed in site.mjs keep their dates, built pages use their "checked"/"updated" date
  const { SITEMAP } = await import('./site.mjs');
  const iso = d => { const x = new Date(d + ' UTC'); return isNaN(x) ? null : x.toISOString().slice(0, 10); };
  const rows = [...SITEMAP, ...tools.map(t => [`tools/${t.slug}`, iso(t.checked)]), ...pages.filter(p => !p.noindex && !SITEMAP.some(s => s[0] === p.path)).map(p => [p.path, iso(p.updated)]), ...places.map(p => [`locations/${p.slug}`, iso(p.checked)]), ...articles.map(a => [`articles/${a.slug}`, a.updated || a.date])];
  fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.map(([p, d]) => `<url><loc>${SITE}/${p}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);
}
if (!only) await import('./sync.mjs');
console.log(`${n} pages built (${tools.length} tools, ${pages.length} pages, ${places.length} locations, ${articles.length} articles)`);
