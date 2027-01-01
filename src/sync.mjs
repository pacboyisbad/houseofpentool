// Keeps the hand-written pages in step with the generated ones. Run after build.mjs:  node src/sync.mjs [part of a file name]
//  - top bar and stylesheet numbers from lib.mjs
//  - <!--latest-->...<!--/latest--> three newest articles (homepage markup, or cards on pages that load site.css)
//  - <!--read-->...<!--/read-->     on project pages: the articles that link to that project
//  - smaller pictures for phones (srcset), where name-360/-700/-1000.webp exist
import fs from 'node:fs'; import path from 'node:path'; import { byOrder } from './order.mjs'; import { fileURLToPath, pathToFileURL } from 'node:url';
import { header, V, pics, ownLinks, esc } from './lib.mjs';
import { artCard, artTag, pair, HUE } from './article.mjs'; import { cover } from './pictures.mjs'; import { lockScripts } from './csp.mjs'; import { ask, workAsk, toolAsk, barAsk } from './ask.mjs'; import { LEGACY } from './site.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), dir = path.join(root, 'src/articles'), articles = [];
for (const f of fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.mjs') && !f.startsWith('_')) : []) { try { articles.push((await import(pathToFileURL(path.join(dir, f)))).default); } catch (e) { console.error(`SKIPPED ${f}: ${e.message}`); process.exitCode = 1; } }
articles.sort(byOrder);
// two reviews and a guide when there are enough of each, so the row isn't three of the same
const rev = articles.filter(a => a.type === 'review'), gui = articles.filter(a => a.type !== 'review');
const top = [...rev.slice(0, gui.length ? 2 : 3), ...gui.slice(0, 1)], latest = [...top, ...articles.filter(a => !top.includes(a))].slice(0, 3);
const bodyOf = a => { try { return typeof a.body === 'function' ? a.body({ articles, tools: [], pages: [], places: [], xray: () => '', slider: () => '', toolCard: () => '', artCard: () => '', srcList: () => '', faqHtml: () => '' }) : a.body || ''; } catch { return ''; } };
const homeCard = (a, r) => { const v = cover(a.slug); return `<a href="${r}articles/${a.slug}"><span class="pic ph" style="--c:${HUE[a.color] || '#fff'}">${v ? `<img src="${r}${v.src}" alt="${esc(v.alt)}" width="1600" height="1000" loading="lazy">` : ''}</span><small>${artTag(a)}</small><h3>${a.short || a.title}</h3><p>${a.card}</p></a>`; };
const css = { shell: V.shell, foot: V.foot, site: V.css };
const skip = /^(node_modules|\.git|src|tailwind|email-signature|tools|locations|articles)$/;
const walk = d => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? (skip.test(e.name) && d === '.' ? [] : walk(path.join(d, e.name))) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
// the four original calculators in /tools are written by hand too
const files = [...walk('.'), ...fs.readdirSync(path.join(root, 'tools')).filter(f => f.endsWith('.html')).map(f => `tools/${f}`)];
let n = 0;
for (const f of files) {
  if (process.argv[2] && !f.includes(process.argv[2])) continue;
  const p = path.join(root, f), was = fs.readFileSync(p, 'utf8');
  if (!was.includes('<!--foot-->')) continue; // only hand-written pages have this mark
  const abs = /class="brand" href="\/"/.test(was), r = abs ? '/' : '../'.repeat(f.split(path.sep).length - 1) || './';
  const cur = was.match(/<nav id="site-nav"[\s\S]*?<\/nav>/)?.[0].match(/href="[^"]*?([\w-]+)" aria-current/)?.[1];
  let s = was;
  if (/class="topbar"/.test(s)) s = s.replace(/<a class="skip"[\s\S]*?<\/header>/, () => header(r, cur));
  s = s.replace(/(css\/(shell|foot|site)\.css\?v=)\d+/g, (m, a, k) => a + css[k]).replace(/(js\/shell\.js\?v=)\d+/g, (m, a) => a + V.js);
  if (abs) s = s.replace(/<!--foot-->[\s\S]*?<!--\/foot-->/, m => m.replace(/(href|src)="\.\//g, '$1="/')); // 404 can open at any depth
  s = s.replace(/<!--latest-->[\s\S]*?<!--\/latest-->/, () => `<!--latest-->${!latest.length ? '' : f === 'index.html'
    ? `<section class="hm-read"><div class="hm-head" data-in><h2 class="hm-h">Fresh opinions</h2><a class="hm-btn hm-pop" href="articles">All articles</a></div><div class="hm-rd">${latest.map(a => homeCard(a, './')).join('')}</div></section>`
    : `<section class="sec"><div class="wrap"><div class="top-line"><h2>How we judge a pack</h2><p>Udbhav reviews redesigns, old front against new.</p></div><div class="cards">${latest.map(a => artCard(a, r)).join('')}</div></div></section>`}<!--/latest-->`);
  s = s.replace(/<!--read-->[\s\S]*?<!--\/read-->/, () => {
    const brand = /logofolio|upside|allagitek|luxury|sushi/i.test(f), other = /tromdel|pulsehound|shaze|body-?shop/i.test(f), svc = other ? ['services', 'our services'] : brand ? ['brand-strategy-agency', 'brand strategy and identity'] : ['packaging-design-agency', 'packaging design'];
    const here = f.replace(/(index)?\.html$/, ''), mine = articles.filter(a => { const b = bodyOf(a); return b.includes(`{{root}}${here}`) || b.includes(`{{root}}${encodeURI(here)}`); }).slice(0, 2);
    return `<!--read-->${!articles.length || (!mine.length && !/Oat|Mayo|msg|cloudpop|potapop|tangyo|Truk/i.test(f)) ? '' : `<p class="pd-read">${mine.length ? `Read more: ${mine.map(a => `<a href="${r}articles/${a.slug}">${a.short || a.title}</a>`).join(', ')}` : `Udbhav also reviews packs other people designed. <a href="${r}articles">Read the rebrand reviews</a>`}</p>`}${/class="pd /.test(s) ? `<p class="pd-read">Planning something similar? See <a href="${r}${svc[0]}">${svc[1]}</a>.</p>` : ''}<!--/read-->`;
  });
  const cut = s.indexOf('<body'); s = s.slice(0, cut) + s.slice(cut).split(/(<script[\s\S]*?<\/script>)/).map(x => x.startsWith('<script') ? x : pics(x, path.dirname(f), /class="work"/.test(s) ? '(min-width:1100px) 22vw, (min-width:768px) 31vw, 46vw' : undefined)).join('');
  if (f.startsWith('tools')) s = ownLinks(s, f);
  // the booking line: <!--ask-->...<!--/ask--> early in the page, the last line on project pages, and the phone bar's question
  const old = LEGACY.find(t => f === `tools/${t.slug}.html`), q = old ? toolAsk(old) : workAsk(f), put = h => `<!--ask-->${h}<!--/ask-->`;
  if (q && (old || s.includes('class="pd-end"'))) {
    if (!s.includes('<!--ask-->')) s = old ? s.replace('</section>\n</main>', () => put('') + '\n</section>\n</main>') : s.replace(/^<div class="pd-story">.*<\/div>$/m, m => m + '\n' + put(''));
    if (!s.includes('<!--ask-->')) throw Error(f + ' has no place for the booking line');
    s = s.replace(/<!--ask-->[\s\S]*?<!--\/ask-->/, () => put(ask(q, r)));
    s = s.replace(/(<section class="pd-end"><p>)[^<]*(<\/p><div class="pd-go"><a href="[^"]*booking#book">)[^<]*/, (m, a, b) => a + q + b + 'Book a free call');
  }
  if (!/<body[^>]*data-no-start/.test(s)) s = s.replace(/<body([^>]*?)(?: data-ask="[^"]*")?>/, (m, a) => `<body${a} data-ask="${esc(q || barAsk(f.replace(/\.html$/, '')))}">`);
  s = lockScripts(f, s);
  if (s !== was) { fs.writeFileSync(p, s); n++; }
}
console.log(`${n} hand-written pages updated, ${articles.length} articles`);
