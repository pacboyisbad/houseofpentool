// Makes the 1200x630 pictures shown when a page is shared. Needs playwright-core + Chrome; run by hand: node src/share.mjs [slug or @articles]
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url'; import { createRequire } from 'node:module';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { chromium } = createRequire(process.env.PW_FROM || import.meta.url)('playwright-core');
const { GROUPS } = await import('./site.mjs');
const { HUE, artTag } = await import('./article.mjs'); const { isReal } = await import('./pictures.mjs'); const articleColor = {};
const b64 = f => fs.readFileSync(path.join(root, f)).toString('base64');
const load = async d => (await Promise.all(fs.readdirSync(path.join(root, 'src', d)).filter(f => f.endsWith('.mjs') && !f.startsWith('_')).map(f => import(pathToFileURL(path.join(root, 'src', d, f)))))).map(m => m.default);
const col = ['#f33fab', '#bef264', '#38bdf8', '#fb7185', '#fde047'], out = [];
const plain = s => String(s).replace(/<[^>]+>/g, '');
for (const t of await load('tools')) out.push([t.slug, t.short, t.group === 'play' ? 'Play it free' : t.group === 'kit' ? 'Free, no sign-up' : 'Free tool', plain(t.card)]);
for (const p of await load('locations')) out.push([p.slug, `Packaging design: ${p.city}`, 'Local guide', plain(p.line || '')]);
for (const p of (await load('pages')).filter(p => p.footer)) out.push([p.path, p.short, 'What we do', plain(p.desc)]);
// articles: a real before and after is shown as it is; the rest get a headline next to their photo
if (fs.existsSync(path.join(root, 'src/articles'))) {
  const arts = (await load('articles')).sort((a, b) => b.date.localeCompare(a.date));
  for (const a of arts) articleColor[a.slug] = a.color;
  for (const a of arts) out.push([a.slug, a.short || a.title, a.type === 'review' ? `Rebrand review: ${artTag(a)}` : 'Packaging guide', '', a]);
  out.push(['articles', 'Packs, before and after.', 'Reviews and guides', '', { color: 'sky', slug: arts.find(a => isReal(a.slug)).slug }]);
}
const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox'] }), pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
let n = 0;
const sharp1 = async s => { const c = HUE[articleColor[s]] || '#fde047'; await pg.setContent(`<style>*{margin:0}body{width:1200px;height:630px;background:${c};display:grid;place-items:center}img{height:630px;display:block;border:solid #000;border-width:0 8px;box-sizing:border-box}</style><img src="data:image/webp;base64,${b64('images/articles/covers/' + s + '.webp')}">`); await pg.screenshot({ path: path.join(root, 'images/share', s + '.jpg'), type: 'jpeg', quality: 80 }); };
for (const [i, [slug, h, tag, sub, art]] of out.entries()) {
  if (process.argv[2] === '@articles' ? !art : process.argv[2] && !slug.includes(process.argv[2])) continue;
  if (art && isReal(slug)) { await sharp1(slug); n++; continue; }
  if (art) {
    const c = HUE[art.color] || '#fde047', cv = path.join(root, 'images/articles/covers', art.slug + '.webp'), big = !fs.existsSync(cv), size = big ? (h.length < 30 ? 118 : h.length < 46 ? 100 : 84) : (h.length < 26 ? 74 : h.length < 44 ? 62 : 52);
    await pg.setContent(`<style>@font-face{font-family:J;font-weight:200 800;src:url(data:font/woff2;base64,${b64('fonts/jakarta-latin.woff2')})}*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;border:12px solid #000;font-family:J;color:#000;display:grid;grid-template-columns:${big ? '1fr' : '560px 1fr'};background:${c}}
.p{display:grid;place-items:center;border-right:8px solid #000;${c === '#fff' ? 'background:#fde047' : ''}}.p{overflow:hidden}.p img{width:100%;height:100%;object-fit:cover;object-position:${/^(oreo|7up|tostitos|lays|indian)/.test(art.slug) ? '50%;object-fit:contain;background:#fff' : '50%'}}.pr{display:flex;align-items:center;gap:26px}.pr svg{height:330px;max-width:232px;width:auto}.pr i{border:16px solid transparent;border-left:24px solid #000;border-right:0}
.x{background:${big ? 'none' : '#fff'};padding:44px 48px;display:flex;flex-direction:column;justify-content:space-between;${big ? 'background-image:linear-gradient(#0001 3px,transparent 3px),linear-gradient(90deg,#0001 3px,transparent 3px);background-size:58px 58px' : ''}}
.t{align-self:flex-start;background:${big ? '#fff' : '#bef264'};border:5px solid #000;padding:7px 18px;font-weight:800;font-size:25px}h1{font-size:${size}px;line-height:1.03;font-weight:800;letter-spacing:-.03em;text-wrap:balance;max-width:1040px}
.b{display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:24px}.b img{height:64px}</style>${big ? '' : `<div class=p><img src="data:image/webp;base64,${b64(path.relative(root, cv))}"></div>`}<div class=x><div class=t>${tag}</div><h1>${h}</h1><div class=b><img src="data:image/svg+xml;base64,${b64('logo-full.svg')}"><span>${big ? 'mrpentool.com/articles' : 'mrpentool.com'}</span></div></div>`);
    await pg.evaluate(() => document.fonts.ready);
    for (let s = size; s > 36 && await pg.evaluate(() => { const x = document.querySelector('.x'), h = document.querySelector('h1'); return document.body.scrollHeight > 630 || x.scrollHeight > x.clientHeight + 1 || h.scrollWidth > h.clientWidth + 1 || h.getBoundingClientRect().top < document.querySelector('.t').getBoundingClientRect().bottom + 14; });) { s -= 6; await pg.evaluate(v => { document.querySelector('h1').style.fontSize = v + 'px'; }, s); }
    await pg.screenshot({ path: path.join(root, 'images/share', slug + '.jpg'), type: 'jpeg', quality: 76 }); n++; continue;
  }
  const c = col[i % 5], c2 = col[(i + 2) % 5], fs_ = h.length < 24 ? 92 : h.length < 40 ? 76 : 62;
  await pg.setContent(`<style>@font-face{font-family:J;font-weight:200 800;src:url(data:font/woff2;base64,${b64('fonts/jakarta-latin.woff2')})}*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:${c};border:12px solid #000;padding:52px 60px;font-family:J;color:#000;display:flex;flex-direction:column;justify-content:space-between}
.t{align-self:flex-start;background:#fff;border:5px solid #000;padding:8px 20px;font-weight:800;font-size:26px}h1{font-size:${fs_}px;line-height:1.02;font-weight:800;text-transform:uppercase;letter-spacing:-.02em;max-width:1020px;text-wrap:balance}p{font-size:30px;font-weight:600;line-height:1.35;max-width:900px;margin-top:20px}
.b{display:flex;justify-content:space-between;align-items:center}.b img{height:78px}.b span{background:${c2};border:5px solid #000;box-shadow:7px 7px 0 #000;padding:10px 22px;font-weight:800;font-size:28px}</style><div class=t>${tag}</div><div><h1>${h}</h1><p>${sub.length > 130 ? sub.slice(0, sub.lastIndexOf(' ', 127)).replace(/[ ,.;:]+$/, '') + '…' : sub}</p></div><div class=b><img src="data:image/svg+xml;base64,${b64('logo-full.svg')}"><span>mrpentool.com</span></div>`);
  await pg.evaluate(() => document.fonts.ready);
  if (await pg.evaluate(() => document.body.scrollHeight > 630)) await pg.addStyleTag({ content: `h1{font-size:${fs_ - 14}px!important}p{font-size:26px!important}` });
  await pg.screenshot({ path: path.join(root, 'images/share', slug + '.jpg'), type: 'jpeg', quality: 72 }); n++;
}
await b.close(); console.log(n + ' pictures');
