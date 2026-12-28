// Shared page shell. Every page under src/ is turned into static HTML by build.mjs.
export const SITE = 'https://mrpentool.com';
export const YEAR = 2026;
export const esc = s => String(s ?? '').replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const strip = h => String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const CSP = `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; connect-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'`;
export const V = { css: 4, tool: 2, shell: 1, foot: 1, js: 1 };

// Top bar for every page. "Contact" only shows inside the phone menu.
export const header = (r, cur) => `<a class="skip" href="#main">Skip to content</a>
<script>document.documentElement.classList.add('njs')</script>
<header class="topbar"><div class="tb-in"><a class="brand" href="${r}"><img src="${r}logo-full.svg" alt="House of Pentool" width="140" height="56"></a>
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
<div class="who"><img src="${r}logo-full-white.svg" alt="House of Pentool" width="140" height="56" loading="lazy"><p>Packaging, branding and strategy for food, drink, beauty and home brands. Based in India, working with brands worldwide.</p></div>
${[['Services', links.services], ['Free tools', links.tools], ['Where we work', links.places], ['Say hello', [['booking#book', 'Book a free call'], ['contact', 'Send a brief'], ['mailto:udbhav@mrpentool.com', 'udbhav@mrpentool.com'], ['https://www.instagram.com/mr_pentool/', 'Instagram'], ['https://www.linkedin.com/in/mrpentool/', 'LinkedIn'], ['client', 'Client portal']]]].map(([h, l]) => `<div><h2>${h}</h2><ul>${l.map(([a, t]) => `<li><a href="${/^(https?:|mailto:)/.test(a) ? a : r + a}"${/^https/.test(a) ? ' target="_blank" rel="noopener"' : ''}>${t}</a></li>`).join('')}</ul></div>`).join('\n')}
</div><div class="end"><span>© ${YEAR} House of Pentool</span></div></div></footer>`;

export const faqHtml = (faqs, title = 'Common questions') => !faqs?.length ? '' : `<div class="faq"><h2>${title}</h2>${faqs.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary>${/^<(p|ul)/.test(a) ? a : `<p>${a}</p>`}</details>`).join('')}</div>`;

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
<body${p.bodyClass ? ` class="${p.bodyClass}"` : ''}>
${header(r, p.nav)}
<main id="main">
${body.replaceAll('{{root}}', r)}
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
