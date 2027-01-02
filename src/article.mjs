// Article pages: rebrand reviews and guides. See src/README.md for the fields.
import { esc, faqHtml, ORG, SITE } from './lib.mjs';
import { cover } from './pictures.mjs';
export const AUTHOR = { '@type': 'Person', '@id': `${SITE}/#udbhav`, name: 'Udbhav Midha', url: `${SITE}/udbhav-midha`, image: `${SITE}/images/udbhav.jpg`, jobTitle: 'Packaging designer', worksFor: { '@id': `${SITE}/#org` }, sameAs: ['https://www.linkedin.com/in/mrpentool/', 'https://www.instagram.com/mr_pentool/'] };
export const KIND = { review: 'Rebrand reviews', guide: 'Guides' };
const day = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export { day };

/* Pack X-ray: a layout sketch, never artwork. It shows how much room each job gets on the front.
   side = { shape, blocks: [[kind, x, y, w, h, label?]] } in % of the front. kind: logo, name, food, claim, art, info */
const C = { logo: '#f33fab', name: '#bef264', food: '#fde047', claim: '#38bdf8', art: '#fb7185', info: '#e2e8f0' };
export const JOB = { logo: 'Brand name', name: 'Product or flavour', food: 'Product picture', claim: 'Claims and badges', art: 'Illustration or pattern', info: 'Small print' };
// outer shapes in a 200 x 260 box; front = usable area for the blocks
const SH = {
  box: ['<rect x="34" y="14" width="132" height="232"/>', [34, 14, 132, 232]],
  wide: ['<rect x="8" y="58" width="184" height="144"/>', [8, 58, 184, 144]],
  pouch: ['<path d="M34 14h132v14l6 190q0 28-22 28H50q-22 0-22-28l6-190z"/><path d="M34 28h132" />', [36, 34, 128, 200]],
  bag: ['<path d="M30 14h140l-5 12 7 104-7 104 5 12H30l5-12-7-104 7-104z"/><path d="M35 26h130M35 234h130"/>', [38, 32, 124, 196]],
  can: ['<path d="M58 12h84l12 18v200l-12 18H58l-12-18V30z"/><path d="M46 30h108M46 230h108"/>', [48, 36, 104, 188]],
  bottle: ['<path d="M82 8h36v44q36 16 36 58v124q0 14-14 14H60q-14 0-14-14V110q0-42 36-58z"/><path d="M82 24h36"/>', [50, 104, 100, 128]],
  jar: ['<path d="M44 20h112v34H44z"/><path d="M50 54h100q18 8 18 30v144q0 18-18 18H50q-18 0-18-18V84q0-22 18-30z"/>', [36, 88, 128, 132]],
  tub: ['<path d="M18 62h164v26H18z"/><path d="M26 88h148l-14 126q-1 12-14 12H54q-13 0-14-12z"/>', [44, 96, 112, 116]],
  tube: ['<path d="M44 10h112l-10 190H54z"/><path d="M64 200h72v46H64z"/>', [58, 24, 84, 168]],
  bar: ['<path d="M6 84h188l-6 12 6 12-6 12 6 12-6 12 6 12-6 12 6 12H6l6-12-6-12 6-12-6-12 6-12-6-12 6-12z"/>', [18, 88, 164, 88]],
};
const wrapText = (s, w) => { const n = Math.max(3, Math.floor(w / 6.1)), o = ['']; for (const x of s.split(' ')) { if ((o.at(-1) + ' ' + x).trim().length > n && o.at(-1)) o.push(x); else o[o.length - 1] = (o.at(-1) + ' ' + x).trim(); } return o; };
const side = (s, t) => {
  const [p, [fx, fy, fw, fh]] = SH[s.shape] || SH.box;
  const b = s.blocks.map(([k, x, y, w, h, l]) => {
    const X = fx + fw * x / 100, Y = fy + fh * y / 100, W = fw * w / 100, H = fh * h / 100, ln = l ? wrapText(l, W - 6) : [];
    const fit = ln.length * 11 <= H - 2 ? ln : [];
    return `<rect x="${X.toFixed(1)}" y="${Y.toFixed(1)}" width="${W.toFixed(1)}" height="${H.toFixed(1)}" fill="${C[k]}" stroke="#000" stroke-width="1.6"/>${fit.map((q, i) => `<text x="${(X + W / 2).toFixed(1)}" y="${(Y + H / 2 + 3.6 + (i - (fit.length - 1) / 2) * 11).toFixed(1)}">${esc(q)}</text>`).join('')}`;
  }).join('');
  return `<figure><svg viewBox="0 0 200 260" role="img" aria-label="${esc(`${t}: ${s.alt || s.blocks.map(q => JOB[q[0]].toLowerCase()).join(', ')}`)}"><g fill="#fff" stroke="#000" stroke-width="4" stroke-linejoin="round">${p}</g><g font-family="Plus Jakarta Sans,sans-serif" font-weight="700" font-size="10" text-anchor="middle">${b}</g></svg><figcaption><b>${t}</b>${s.note ? ` ${s.note}` : ''}</figcaption></figure>`;
};
export const xray = x => `<div class="xray"><div class="xr">${side(x.before, 'Before')}${side(x.after, 'After')}</div><ul class="xk">${[...new Set([...x.before.blocks, ...x.after.blocks].map(b => b[0]))].map(k => `<li><i style="background:${C[k]}"></i>${JOB[k]}</li>`).join('')}</ul><p class="note">My rough layout sketch from the published pictures. It shows how much room each thing gets, not the artwork, and it isn’t to scale.${x.see ? ` See the real packs at <a href="${esc(x.see[1])}" target="_blank" rel="noopener">${x.see[0]}</a>.` : ''}</p></div>`;

/* Real pictures with an open licence, side by side. x = { before, after? }, side = { img, alt, cap, by: [credit, source page, licence link?] } */
const shot = (s, t) => `<figure><img src="{{root}}images/articles/${s.img}.webp" alt="${esc(s.alt)}" width="760" height="760"><figcaption><b>${t}</b> ${s.cap}</figcaption></figure>`;
const credit = (s, t) => `${t}: <a href="${esc(s.by[1])}" target="_blank" rel="noopener">${s.by[0]}</a>${s.by[2] ? ` (<a href="${esc(s.by[2])}" target="_blank" rel="license noopener">licence</a>)` : ''}.`;
export const pics = x => `<div class="xray pics${x.after ? '' : ' one'}"><div class="xr">${shot(x.before, 'Before')}${x.after ? shot(x.after, 'After') : ''}</div><p class="note">${credit(x.before, x.after ? 'Before' : 'Picture')}${x.after ? ` ${credit(x.after, 'After')}` : ''} Names and logos belong to their brands.</p></div>`;

/* Real before and after pictures, only for our own projects or pictures Udbhav has the right to use */
export const slider = (b, a, cap, w = 900, h = 675) => `<figure class="ba"><div class="bas" style="--p:50%;aspect-ratio:${w}/${h}"><img src="{{root}}${a[0]}" alt="${esc(a[1])}" width="${w}" height="${h}" loading="lazy"><img class="b" src="{{root}}${b[0]}" alt="${esc(b[1])}" width="${w}" height="${h}" loading="lazy"><i></i><span class="l">Before</span><span class="r">After</span><input type="range" min="0" max="100" value="50" aria-label="Drag to compare before and after" oninput="this.parentNode.style.setProperty('--p',this.value+'%')"></div><figcaption>${cap}</figcaption></figure>`;

/* The same sketch without words, for cards, the articles page and share pictures */
export const HUE = { lime: '#bef264', sun: '#fde047', rose: '#fb7185', white: '#fff', sky: '#38bdf8' };
const mini = s => { const [p, [fx, fy, fw, fh]] = SH[s.shape] || SH.box; return `<svg viewBox="0 0 200 260" aria-hidden="true"><g fill="#fff" stroke="#000" stroke-width="7" stroke-linejoin="round">${p}</g><g stroke="#000" stroke-width="3">${s.blocks.map(([k, x, y, w, h]) => `<rect x="${Math.round(fx + fw * x / 100)}" y="${Math.round(fy + fh * y / 100)}" width="${Math.round(fw * w / 100)}" height="${Math.round(fh * h / 100)}" fill="${C[k]}"/>`).join('')}</g></svg>`; };
export const pair = x => `<span class="pr">${mini(x.before)}<i aria-hidden="true"></i>${mini(x.after)}</span>`;

/* What an article is about, worked out from its own fields */
const plain = h => String(h || '').replace(/<[^>]+>/g, '');
const fact = (a, re) => plain((a.facts || []).find(([k]) => re.test(k))?.[1]);
export const isOurs = a => a.own === true || /house of pentool|mr\.? pentool|udbhav/i.test(fact(a, /who|design|agency|studio/i));
export const isIndia = a => /\bindia\b/i.test(`${a.where || ''} ${fact(a, /country|market/i)}`);
const CATS = [['drinks', 'Drinks', /drink|beverage|juice|soda|water|beer|wine|spirit|whisk|vodka|gin\b|tea|coffee|cola|kombucha|seltzer|tequila|lager|cider|kefir/i], ['beauty', 'Beauty and care', /beauty|skin|cosmetic|personal care|hair|perfume|fragrance|soap|hygiene|deodorant|baby/i], ['home', 'Home and pets', /home|clean|laundry|household|detergent|pet\b|crayon|toy|stationery|art suppl/i], ['snacks', 'Snacks and sweets', /snack|crisp|chip|biscuit|cookie|chocolate|candy|confection|sweet|popcorn|bar\b|namkeen|nut\b|nuts|ice cream|cracker/i], ['food', 'Food', /food|sauce|cereal|dairy|milk|meat|pasta|spice|masala|oil|rice|flour|bread|bak|cake|frozen|grocer|ghee|oat|mayo|noodle|condiment|meal|plant/i]];
export const catOf = a => a.type !== 'review' ? '' : (CATS.find(c => c[2].test(fact(a, /categor|product/i)))?.[0] || (a.facts ? 'other' : 'trend'));
export const CATNAME = { ...Object.fromEntries(CATS.map(c => [c[0], c[1]])), other: 'Everything else', trend: 'Trends' };
// our own projects show the real pack instead of a sketch
const OWN = [[/funtrip.*(msg|seasoning)/, 'funtrip-msg-monosodium-glutamate-packaging-design'], [/funtrip.*(jar|tandoori)/, 'funtrip-mayonnaise'], [/funtrip/, 'funtrip-mayo-range'], [/truk/, 'mister-truk-sauce-range'], [/oat-project/, 'the-oat-project'], [/body-shop/, 'the-bodyshop-india-the-india-edit'], [/potapop/, 'potapop-chips-canister-packaging-design'], [/cloudpop/, 'cloudpop-packaging-design-for-womens-wellness-gummies']];
export const photo = a => isOurs(a) ? OWN.find(([re]) => re.test(a.slug))?.[1] : undefined;

const words = h => h.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
export const artTag = a => a.type !== 'review' ? 'Guide' : isOurs(a) ? 'Our work' : plain(a.where) || 'Review';
// reviews show the two sketches; a guide's headline is its picture
export const artCard = (a, r = '{{root}}', extra = '') => { const v = cover(a.slug), c = `style="--c:${HUE[a.color] || '#fff'}"`; return `<a class="card art review" href="${r}articles/${a.slug}"${extra}><span class="ap-pic${v ? ' ph' : ''}" ${c}>${v ? `<img src="${r}${v.src}" alt="${esc(v.alt)}" width="1600" height="1000" loading="lazy" data-sizes="(min-width:1000px) 30vw, 92vw">` : ''}</span><span class="tag">${artTag(a)}</span><h3>${a.short || a.title}</h3><p>${a.card}</p></a>`; };
/* The first thing on the page: one big real picture, then the headline. Real before and after photos come from src/realpics.py. */
const SERVICE = a => a.type !== 'review' ? ['packaging-design-agency', 'See how we design packs'] : isOurs(a) || isIndia(a) || /UK|Gulf/.test(plain(a.where)) ? ['fmcg-branding-agency', 'How we do FMCG branding'] : ['cpg-branding-agency', 'How we do CPG branding'];
// The link in the side box goes to the page for that kind of pack. Only list an article when it is clearly about a label, a pouch or a box. Cans and mixed stories stay on SERVICE.
const PACK = {
  'label-design': ['See our product label design', 'archie-rose-straight-rye-bottle biotiful-kefir-new-packaging every-man-jack-new-packaging fda-nutrition-label-indian-exporters fix-my-curls-rebrand hindi-on-packaging how-to-get-a-barcode how-to-launch-a-sauce-brand-in-india jif-new-logo-label-2026 mister-truk-ketchup-label-redesign red-hexagon-food-label-india tanica-bottle-redesign the-oat-project-packaging-redesign truff-hot-sauce-rebrand'],
  'pouch-packaging-design': ['See our pouch packaging design', 'bhuja-rebrand-packaging bikaji-new-logo-packaging doosra-snack-packaging-redesign funtrip-mayo-packaging-redesign id-fresh-batter-new-packaging india-gate-basmati-new-packaging lays-new-packaging-india milk-packet-colours-india morningstar-farms-packaging-redesign mother-dairy-new-milk-packet-2026 namkeen-packaging-india pouch-vs-jar-vs-bottle tostitos-new-bag-design truly-indian-packaging-redesign'],
  'product-box-design': ['See our product box design', 'betty-crocker-new-packaging honeysticks-crayons-packaging magic-spoon-new-packaging natures-path-new-packaging-2026 pg-tips-new-packaging-2026 queen-anne-new-packaging spot-uv-foil-matte-finish-cost tata-soulfull-nutri-drink-plus-packaging yorkshire-tea-new-packaging'],
};
const packLink = a => { const k = Object.keys(PACK).find(k => PACK[k][1].split(' ').includes(a.slug)); return k ? [k, PACK[k][0]] : SERVICE(a); };
export function articlePage(a, c) {
  const v = cover(a.slug);
  const body = typeof a.body === 'function' ? a.body({ ...c, xray: () => '', slider }) : a.body;
  const mins = Math.max(2, Math.round(words(body) / 210));
  const rel = (a.related || []).map(s => c.articles.find(x => x.slug === s)).filter(Boolean);
  const auto = c.articles.filter(x => x.slug !== a.slug && x.type === a.type && !rel.includes(x)).slice(0, Math.max(0, 3 - rel.length));
  const tools = (a.tools || []).map(s => c.tools.find(t => t.slug === s)).filter(Boolean), svc = SERVICE(a), side = packLink(a);
  const html = `<article><header class="hero ${a.color || 'white'} ah"><div class="wrap">${v ? `<figure class="top"><img src="{{root}}${v.src}" alt="${esc(v.alt)}" width="1600" height="1000" fetchpriority="high" data-sizes="(min-width:1000px) 56vw, 100vw">${v.cap ? `<figcaption>${v.cap}</figcaption>` : ''}</figure>` : ''}
<div class="tt"><p class="crumb"><a href="{{root}}articles">Articles</a> / ${KIND[a.type]}</p>
<h1>${a.h1}</h1><p class="sub">${a.deck}</p>
<p class="by"><a class="who-by" href="{{root}}udbhav-midha" rel="author"><img src="{{root}}images/udbhav-face.webp" alt="" width="44" height="44">Udbhav Midha</a><span>${day(a.date)}${a.updated && a.updated !== a.date ? `, updated ${day(a.updated)}` : ''}</span><span>${mins} minute read</span></p></div></div></header>
${a.facts ? `<div class="fs"><dl class="wrap">${a.facts.map(([k, x]) => `<div><dt>${k}</dt><dd>${x}</dd></div>`).join('')}</dl></div>` : ''}
<div class="sec"><div class="wrap al"><div class="prose ap">
${a.verdict ? `<p class="vd"><b>${a.type === 'review' ? 'My verdict' : 'The short answer'}</b>${a.verdict}</p>` : ''}
${body}
${a.disclosure ? `<p class="note">${a.disclosure}</p>` : ''}
${faqHtml(a.faqs)}${c.srcList(a.sources, a.checked)}${v?.credit ? '<p class="note"><a href="{{root}}picture-credits">Picture credits</a></p>' : ''}
</div><aside class="as"><div class="card cta"><h2>${a.type === 'review' ? 'Is your pack due a redesign?' : 'Working on your own pack?'}</h2><p>I’m Udbhav. I design packs for food, drink and beauty brands. Send me a photo of yours and I’ll tell you what I’d keep and what I’d change, on a free call.</p><p class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a></p><p><a href="{{root}}${side[0]}">${side[1]}</a></p></div></aside></div></div></article>
${tools.length ? `<section class="sec tint"><div class="wrap"><h2>Tools that help with this</h2><div class="cards">${tools.map(t => c.toolCard(t)).join('')}</div></div></section>` : ''}
<section class="sec tint"><div class="wrap"><h2>Read next</h2><div class="cards">${(c.readNext?.[a.slug] || [...rel, ...auto]).map(x => artCard(x)).join('')}</div></div></section>
<section class="sec lime"><div class="wrap"><h2>${a.cta?.[0] || 'Got a pack you’re not sure about?'}</h2><p class="lead">${a.cta?.[1] || 'Send me a photo. I’ll tell you what I’d keep and what I’d change, on a free call.'}</p><div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a><a class="btn w" href="{{root}}${svc[0]}">${svc[1]}</a></div></div></section>`;
  const schema = [{ '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.desc, datePublished: a.date, dateModified: a.updated || a.date, author: AUTHOR, publisher: ORG, mainEntityOfPage: `${SITE}/articles/${a.slug}`, image: [...(v ? [`${SITE}/${v.src}`] : []), `${SITE}/images/share/${a.slug}.jpg`], ...(a.brand ? { about: { '@type': 'Brand', name: a.brand } } : {}) }];
  return { html, schema, words: words(body) };
}
// three articles for a service page: start = which one to begin with, so the pages don't all show the same ones
export const readStrip = (list, title, start = 0) => { const l = list.filter(a => a.type === 'review'), p = l.length > 5 ? [0, 1, 2].map(i => l[(start + i) % l.length]) : list.slice(0, 3); return p.length < 3 ? '' : `<section class="sec tint"><div class="wrap"><h2>${title}</h2><div class="cards">${p.map(a => artCard(a)).join('')}</div><p class="also"><a href="{{root}}articles">All reviews and guides</a></p></div></section>`; };
