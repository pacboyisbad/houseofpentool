// Makes the 1200x630 pictures shown when a page is shared. Needs playwright-core + Chrome; run by hand: node src/share.mjs [slug]
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url'; import { createRequire } from 'node:module';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { chromium } = createRequire(process.env.PW_FROM || import.meta.url)('playwright-core');
const { GROUPS } = await import('./site.mjs');
const b64 = f => fs.readFileSync(path.join(root, f)).toString('base64');
const load = async d => (await Promise.all(fs.readdirSync(path.join(root, 'src', d)).filter(f => f.endsWith('.mjs') && !f.startsWith('_')).map(f => import(pathToFileURL(path.join(root, 'src', d, f)))))).map(m => m.default);
const col = ['#f33fab', '#bef264', '#38bdf8', '#fb7185', '#fde047'], out = [];
const plain = s => String(s).replace(/<[^>]+>/g, '');
for (const t of await load('tools')) out.push([t.slug, t.short, t.group === 'play' ? 'Play it free' : t.group === 'kit' ? 'Free, no sign-up' : 'Free tool', plain(t.card)]);
for (const p of await load('locations')) out.push([p.slug, `Packaging design: ${p.city}`, 'Local guide', plain(p.line || '')]);
for (const p of (await load('pages')).filter(p => p.footer)) out.push([p.path, p.short, 'What we do', plain(p.desc)]);
const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox'] }), pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
let n = 0;
for (const [i, [slug, h, tag, sub]] of out.entries()) {
  if (process.argv[2] && !slug.includes(process.argv[2])) continue;
  const c = col[i % 5], c2 = col[(i + 2) % 5], fs_ = h.length < 24 ? 92 : h.length < 40 ? 76 : 62;
  await pg.setContent(`<style>@font-face{font-family:J;font-weight:200 800;src:url(data:font/woff2;base64,${b64('fonts/jakarta-latin.woff2')})}*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:${c};border:12px solid #000;padding:52px 60px;font-family:J;color:#000;display:flex;flex-direction:column;justify-content:space-between}
.t{align-self:flex-start;background:#fff;border:5px solid #000;padding:8px 20px;font-weight:800;font-size:26px}h1{font-size:${fs_}px;line-height:1.02;font-weight:800;text-transform:uppercase;letter-spacing:-.02em;max-width:1020px;text-wrap:balance}p{font-size:30px;font-weight:600;line-height:1.35;max-width:900px;margin-top:20px}
.b{display:flex;justify-content:space-between;align-items:center}.b img{height:78px}.b span{background:${c2};border:5px solid #000;box-shadow:7px 7px 0 #000;padding:10px 22px;font-weight:800;font-size:28px}</style><div class=t>${tag}</div><div><h1>${h}</h1><p>${sub.length > 130 ? sub.slice(0, sub.lastIndexOf(' ', 127)).replace(/[ ,.;:]+$/, '') + '…' : sub}</p></div><div class=b><img src="data:image/svg+xml;base64,${b64('logo-full.svg')}"><span>mrpentool.com</span></div>`);
  await pg.evaluate(() => document.fonts.ready);
  if (await pg.evaluate(() => document.body.scrollHeight > 630)) await pg.addStyleTag({ content: `h1{font-size:${fs_ - 14}px!important}p{font-size:26px!important}` });
  await pg.screenshot({ path: path.join(root, 'images/share', slug + '.jpg'), type: 'jpeg', quality: 72 }); n++;
}
await b.close(); console.log(n + ' pictures');
