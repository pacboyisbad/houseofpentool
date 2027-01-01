// Shared page shell. Every page under src/ is turned into static HTML by build.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { barAsk } from './ask.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SITE = 'https://mrpentool.com';
export const YEAR = 2027;
export const esc = s => String(s ?? '').replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const strip = h => String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const CSP = `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; connect-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'`;
export const V = { css: 10, tool: 2, shell: 3, foot: 2, js: 3 };

/* Pictures: when name-360.webp, name-700.webp, name-1000.webp or name.webp sits next to a picture, phones get the smaller
   file through srcset. dir = folder of the page the HTML belongs to, from the site root. Pictures with a srcset are left alone. */
const webpW = f => { const b = fs.readFileSync(f), t = b.toString('latin1', 12, 16); return t === 'VP8X' ? 1 + b.readUIntLE(24, 3) : t === 'VP8L' ? 1 + (b.readUInt16LE(21) & 0x3fff) : b.readUInt16LE(26) & 0x3fff; };
const memo = {};
const variants = f => memo[f] ??= [360, 700, 1000].map(w => [f.replace(/\.\w+$/, `-${w}.webp`), w]).filter(([x]) => fs.existsSync(x)).concat([f.replace(/\.\w+$/, '.webp')].filter(x => fs.existsSync(x)).map(x => [x, webpW(x)])).filter(([, w], i, l) => i === l.length - 1 || w < l.at(-1)[1]);
export const pics = (html, dir = '', sizes = '(min-width:900px) 46vw, 92vw') => { let first = !/fetchpriority=/.test(html); return html.replace(/<img\b[^>]*>/g, tag => {
  const src = tag.match(/\ssrc="([^"$]+)"/)?.[1];
  if (!src || tag.includes("srcset=") || /^(https?:|data:)|\.svg/.test(src)) return tag;
  const [clean, q] = src.split('?'), f = path.join(ROOT, clean.startsWith('/') ? '' : dir, decodeURI(clean));
  if (!fs.existsSync(f)) return tag;
  const v = variants(f); if (v.length < 2) return tag;
  const url = x => encodeURI(decodeURI(clean).replace(/[^/]+$/, path.basename(x))) + (q ? '?' + q : '');
  const own = tag.match(/\sdata-sizes="([^"]+)"/)?.[1] || sizes;
  const lazy = /loading="?lazy/.test(tag), hero = first && !lazy; first = false; // the first picture, if it isn't lazy, is the main one: fetch it early
  return tag.replace(/\sdata-sizes="[^"]+"/, '').replace(/\ssrc="[^"]+"/, ` src="${url(v.at(-1)[0])}" srcset="${v.map(([x, w]) => `${url(x)} ${w}w`).join(', ')}" sizes="${lazy ? 'auto, ' : ''}${own}"${hero ? ' fetchpriority="high"' : ''}`);
}); };

// Top bar for every page. "Contact" only shows inside the phone menu.
export const header = (r, cur) => `<a class="skip" href="#main">Skip to content</a>
<script>document.documentElement.classList.add('njs')</script>
<header class="topbar"><div class="tb-in"><a class="brand" href="${r}"><img src="${r}logo-full.svg" alt="House of Pentool" width="147" height="56"></a>
<button type="button" class="tb-menu" aria-expanded="false" aria-controls="site-nav">Menu</button>
<nav id="site-nav" aria-label="Main">${[['portfolio', 'Work'], ['services', 'Services'], ['process', 'Process'], ['tools', 'Tools'], ['articles', 'Articles'], ['contact', 'Contact']].map(([h, t]) => `<a${h === 'contact' ? ' class="m"' : ''} href="${r}${h}"${cur === h ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
<a class="tb-go" href="${r}booking#book">Get started</a></div></header>`;
// Shared styles and script, in the order every page loads them
export const shellCss = r => `<link rel="preload" href="${r}fonts/jakarta-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}css/shell.css?v=${V.shell}">
<link rel="stylesheet" href="${r}css/foot.css?v=${V.foot}">`;
export const shellJs = r => `<script src="${r}js/shell.js?v=${V.js}" defer></script>`;

// links: { tools:[[href,label]], places:[[href,label]] } chosen in build.mjs
export const footer = (r, links) => `<footer class="foot"><div class="wrap"><div class="cols">
<div class="who"><img src="${r}logo-full-white.svg" alt="House of Pentool" width="167" height="56" loading="lazy"><p>Packaging, branding and strategy for food, drink, beauty and home brands. Based in India, working with brands worldwide.</p><p class="go"><a href="${r}portfolio">Our work</a><a href="${r}articles">Articles</a><a href="${r}udbhav-midha">About Udbhav</a></p></div>
${[['Services', links.services], ['Free tools', links.tools], ['Where we work', links.places], ['Say hello', [['booking#book', 'Book a free call'], ['contact', 'Send a brief'], ['mailto:udbhav@mrpentool.com', 'udbhav@mrpentool.com'], ['https://www.instagram.com/mr_pentool/', 'Instagram'], ['https://www.linkedin.com/in/mrpentool/', 'LinkedIn'], ['client', 'Client portal']]]].map(([h, l]) => `<div><h2>${h}</h2><ul>${l.map(([a, t]) => `<li><a href="${/^(https?:|mailto:)/.test(a) ? a : r + a}"${/^https/.test(a) ? ' target="_blank" rel="noopener"' : ''}>${t}</a></li>`).join('')}</ul></div>`).join('\n')}
</div><div class="end"><span>© ${YEAR} House of Pentool</span></div></div></footer>`;

export const faqHtml = (faqs, title = 'Common questions') => !faqs?.length ? '' : `<div class="faq"><h2>${title}</h2>${faqs.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary>${/^<(p|ul)/.test(a) ? a : `<p>${a}</p>`}</details>`).join('')}</div>`;

// City pages are mostly text, so each one gets four real packs before the call to action. The set changes from page to page.
const WORK = [['The%20Oat%20Project/', 'the-oat-project', 'The Oat Project', 'Overnight oats range'], ['Funtrip%20Mayo%20Range/', 'funtrip-mayo-range', 'Funtrip', '1 kg mayo pouches'], ['Mister%20Truk%20Sauce%20Range/', 'mister-truk-sauce-range', 'Mister Truk', 'Sauce launch catalogue'], ['the-bodyshop-india-the-india-edit', 'the-bodyshop-india-the-india-edit', 'The Body Shop India', 'The India Edit campaign'], ['potapop-chips-canister-packaging-design', 'potapop-chips-canister-packaging-design', 'Potapop', 'Chips canister'], ['funtrip-msg-monosodium-glutamate-packaging-design', 'funtrip-msg-monosodium-glutamate-packaging-design', 'Funtrip', 'MSG pouch'], ['cloudpop-packaging-design-for-womens-wellness-gummies', 'cloudpop-packaging-design-for-womens-wellness-gummies', 'CloudPop', 'Wellness gummies jar'], ['Funtrip%20Mayonnaise/', 'funtrip-mayonnaise', 'Funtrip', 'Mayonnaise jars']];
export const workStrip = (seed, title = 'Some of our work') => { const n = [...seed].reduce((s, c) => s + c.charCodeAt(0), 0), l = [0, 1, 2, 3].map(i => WORK[(n % 8 + i * 3) % 8]); return `<section class="sec ws"><div class="wrap"><h2>${title}</h2><ul>${l.map(([h, f, a, b]) => `<li><a href="{{root}}${h}"><img src="{{root}}images/work/${f}.webp" alt="" width="602" height="602" loading="lazy" data-sizes="(min-width:900px) 23vw, 46vw"><b>${a}</b><span>${b}</span></a></li>`).join('')}</ul></div></section>\n`; };
const withWork = (body, seed) => { const at = body.lastIndexOf('<section class="sec tint"><div class="wrap"><div class="faq">'); return at < 0 ? body : body.slice(0, at) + workStrip(seed) + body.slice(at); };

export function shell(p, body, links) {
  // p: { path:'tools/x', title, desc, schema:[], share, nav, bodyClass, script }
  const r = '../'.repeat(p.path.split('/').length - 1) || './';
  const url = `${SITE}/${p.path}`;
  const share = `${SITE}/images/share/${p.share || 'home.jpg'}`;
  return `<!DOCTYPE html>
<html lang="${p.lang || 'en'}">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<script>/* hide .html in the address bar */if(/(^|\\.)mrpentool\\.com$/.test(location.hostname)&&/\\.html$/.test(location.pathname))history.replaceState(null,'',location.pathname.replace(/(index)?\\.html$/,'')+location.search+location.hash)</script>
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="robots" content="${p.noindex ? 'noindex,follow' : 'max-image-preview:large'}">
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${url}">
<link rel="icon" href="${r}favicon.ico" sizes="48x48">
<link rel="icon" href="${r}favicon-192.png" type="image/png" sizes="192x192">
<link rel="icon" href="${r}favicon.svg" type="image/svg+xml" sizes="any">
<link rel="apple-touch-icon" href="${r}apple-touch-icon.png">
<meta property="og:type" content="${p.ogType || 'website'}">
<meta property="og:site_name" content="House of Pentool">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${share}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
${shellCss(r)}
<link rel="stylesheet" href="${r}css/site.css?v=${V.css}">
${p.style ? `<style>${p.style}</style>\n` : ''}<script type="application/ld+json">${JSON.stringify(p.schema).replace(/</g, '\\u003c')}</script>
</head>
<body${p.bodyClass ? ` class="${p.bodyClass}"` : ''} data-ask="${esc(p.ask || barAsk(p.path))}">
${header(r, p.nav)}
<main id="main">
${pics((p.path.startsWith('locations/') ? withWork(body, p.path) : body).replaceAll('{{root}}', r), path.dirname(p.path))}
</main>
${footer(r, links)}
${shellJs(r)}
${p.script || ''}
</body>
</html>
`;
}
export const crumbs = (list) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: `${SITE}/${p}` })) });
export const ORG = { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'House of Pentool', url: `${SITE}/` };

// Links out: only kept where a reader needs them (rules, official fee pages, licences, our own profiles). Everything else stays as plain text.
const KEEP = /(^|\.)(mrpentool\.com|calendly\.com|linkedin\.com|instagram\.com|behance\.net|wa\.me|whatsapp\.com|myportfolio\.com|wikimedia\.org|creativecommons\.org|gov|gov\.[a-z]{2}|govt\.[a-z]{2}|admin\.ch|europa\.eu|gs1[a-z]*\.(org|se)|gs1uk\.org|wipo\.int|ipindia\.gov\.in|law\.cornell\.edu|fao\.org|jma\.or\.jp|amazon\.[a-z.]+|flipkart\.com|meesho\.com|walmart\.com|noon\.partners|ebay\.[a-z.]+|etsy\.com|faire\.com|shopify\.com|usps\.com)$/;
export const ownLinks = (html, p = '') => /trade-show/.test(p) ? html : html.split(/(<script[\s\S]*?<\/script>)/).map(x => x.startsWith('<script') ? x : x.replace(/<a\b[^>]*?href="(https?:\/\/([^"\/]+)[^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (m, u, h, inner) => KEEP.test(h.replace(/^www\./, '')) ? m : inner)).join('');
