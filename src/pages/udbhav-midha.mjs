// /udbhav-midha: who writes the articles. Only facts that are already public on the site.
import { AUTHOR, artCard } from '../article.mjs';
import { SITE, workStrip } from '../lib.mjs';
const LOOK = [
  ['Can I read it from far away?', 'Name, logo and the main claim come first. If I have to walk up to the pack to know what it is, the front isn’t doing its job yet.'],
  ['How fast is it for a tired shopper?', 'We shop like we scroll. I check how many things I have to read before I know the flavour.'],
  ['Shelf presence or character?', 'This is the trade I see most. The new pack gets clearer and a little bit of the character goes away. I say which one I’d pick.'],
  ['What did they keep?', 'People already know something about the old pack, maybe a colour, maybe a shape. A good redesign keeps that and fixes the rest.'],
  ['Is there enough contrast?', 'Green text on a green background can look rich on my screen and still be hard work in a shop.'],
  ['Does the lettering feel human?', 'I notice lettering even on packs I don’t like. Clean is easy to read. Organic has a feeling to it.'],
  ['How many colours are shouting?', 'Three colours used strictly will usually beat every colour that catches attention.'],
  ['Does it feel like the food?', 'A cold drink should feel cold and fizzy. If the pack lost that feeling, a bigger logo won’t bring it back.'],
];
export default {
  path: 'udbhav-midha', short: 'Udbhav Midha', nav: 'articles', share: 'articles.jpg', updated: '29 December 2026', trail: [['Articles', 'articles']], ogType: 'profile',
  title: 'Udbhav Midha, Packaging Designer in India (Mr Pentool)',
  desc: 'Udbhav Midha is a packaging designer in India who runs House of Pentool. See the brands he has worked with, how he reviews a pack and his latest articles.',
  schema: [{ '@context': 'https://schema.org', '@type': 'ProfilePage', url: `${SITE}/udbhav-midha`, mainEntity: { ...AUTHOR, alternateName: 'Mr Pentool', description: 'Packaging designer in India who runs House of Pentool.', knowsAbout: ['Packaging design', 'Branding', 'Rebrands'] } }],
  style: `.me .wrap{display:grid;gap:36px;align-items:center}@media(min-width:900px){.me .wrap{grid-template-columns:minmax(0,1.15fr) minmax(300px,440px);justify-content:space-between;gap:64px}}.me h1{font-size:clamp(42px,6.4vw,88px);line-height:.96}
.lbl{background:#fff;border:4px solid #000;box-shadow:10px 10px 0 #000;color:#000;font-size:15.5px;line-height:1.35;max-width:460px}.lbl .top{display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:center;background:#000;color:#fff;padding:16px 18px}.lbl .top svg{width:34px;height:78px;fill:var(--lime)}.lbl .top b{display:block;font-size:24px;font-weight:800;line-height:1.05;text-transform:uppercase}.lbl .top span{font-weight:600;font-size:14.5px;color:#e2e8f0}.lbl dl{margin:0;padding:6px 18px 0}.lbl dl div{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:12px;padding:9px 0;border-bottom:2px solid #000}.lbl dl div:first-child{border-top:0}.lbl dl div:last-child{border-bottom-width:8px}.lbl dt{font-weight:600}.lbl dd{margin:0;font-weight:800}.lbl .bot{display:flex;justify-content:space-between;align-items:end;gap:16px;padding:12px 18px 16px;font-weight:600;font-size:14px}.lbl .bot i{flex:none;width:96px;height:42px;background:repeating-linear-gradient(90deg,#000 0 3px,#fff 3px 5px,#000 5px 6px,#fff 6px 10px,#000 10px 14px,#fff 14px 16px)}
.look{counter-reset:s;list-style:none;margin:0;padding:0;display:grid;border:4px solid #000;background:#000;gap:4px}@media(min-width:700px){.look{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(min-width:1200px){.look{grid-template-columns:repeat(4,minmax(0,1fr))}}.look li{counter-increment:s;background:#fff;padding:20px 20px 22px}.look li:nth-child(4n+1){background:var(--lime)}.look li:nth-child(4n+3){background:var(--sun)}.look li::before{content:counter(s);display:block;font-weight:800;font-size:34px;line-height:1;color:#000;margin-bottom:14px}.look h3{margin-bottom:8px}.look p{margin:0;font-size:16px;line-height:1.5;color:#000}`,
  body: ({ articles }) => {
    const rev = articles.filter(a => a.type === 'review').slice(0, 6);
    return `<header class="hero me"><div class="wrap"><div><p class="crumb"><a href="{{root}}articles">Articles</a> / Who writes them</p>
<h1>Udbhav Midha</h1><p class="sub">I design packaging in India and I run House of Pentool. The rest of the time I look at other people’s packs, put the old one next to the new one and say what I think.</p>
<div class="btns"><a class="btn k" href="https://www.linkedin.com/in/mrpentool/" target="_blank" rel="noopener me">LinkedIn</a><a class="btn w" href="https://www.instagram.com/mr_pentool/" target="_blank" rel="noopener me">Instagram</a></div></div>
<!-- PHOTO SLOT: when there's a portrait, save it as images/udbhav.jpg and put this in place of the label below (or above it):
<img src="{{root}}images/udbhav.jpg" alt="Udbhav Midha" width="900" height="1100" style="display:block;border:4px solid #000;box-shadow:10px 10px 0 #000"> -->
<div class="lbl"><div class="top"><svg viewBox="0 0 691 1585" aria-hidden="true"><path d="M358 0C382 0 405 6 428 14 551 59 610 183 620 306 627 396 608 493 557 568 509 640 431 684 344 684 247 683 168 630 121 548 63 446 54 316 91 204 102 169 119 136 141 106 167 71 200 43 239 24 255 16 271 11 288 7 308 2 329 0 350 0ZM367 1585V1256C392 1248 411 1228 418 1203 425 1178 417 1152 400 1134 384 1116 359 1107 334 1111 299 1117 274 1145 271 1179 269 1214 291 1246 324 1256V1585L161 1310 0 1037 102 791 199 841 346 791 492 841 589 792 691 1037 631 1139 492 1374ZM471 685 489 798 346 750 202 798 220 685 278 704C300 709 322 714 345 714 366 714 386 710 407 706 428 700 448 693 471 685ZM296 1200C290 1180 296 1160 311 1147 325 1133 346 1129 364 1136 387 1145 401 1168 397 1192 394 1215 374 1234 351 1236 327 1239 304 1224 296 1200Z"/></svg><div><b>Mr Pentool</b><span>Read the label before you open</span></div></div>
<dl><div><dt>Full name</dt><dd>Udbhav Midha</dd></div><div><dt>Made in</dt><dd>India</dd></div><div><dt>Job</dt><dd>Packaging designer</dd></div><div><dt>Studio</dt><dd><a href="{{root}}">House of Pentool</a></dd></div><div><dt>Contains</dt><dd>Packs, labels, logos, brand strategy</dd></div><div><dt>May contain</dt><dd>Strong opinions about rebrands</dd></div></dl>
<div class="bot"><span>Store near a dieline.</span><i aria-hidden="true"></i></div></div></div></header>
<section class="sec tint"><div class="wrap"><h2>How I look at a pack</h2><p class="lead" style="margin-bottom:26px">The questions I keep coming back to, whether I end up liking the pack or not.</p><ol class="look">${LOOK.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol></div></section>
${rev.length ? `<section class="sec"><div class="wrap"><h2>Latest reviews</h2><div class="cards">${rev.map(a => artCard(a)).join('')}</div><div class="btns"><a class="btn" href="{{root}}articles">All articles</a></div></div></section>` : ''}
<section class="sec sun"><div class="wrap split l"><h2>What you should know when you read me</h2><div><ul class="dots">
<li>These are my opinions as a designer. Brand facts, like who did the work and when, are linked at the bottom of each article.</li>
<li>I work from published pictures of the packs. The layout sketches are mine and they aren’t to scale.</li>
<li>If a pack is our own work, the article says so.</li>
<li>Something wrong? Write to <a href="mailto:udbhav@mrpentool.com">udbhav@mrpentool.com</a> and I’ll check it.</li></ul></div></div></section>
${workStrip('udbhav', 'Some of our own work')}<section class="sec tint"><div class="wrap split l"><h2>Brands we’ve worked with</h2><p class="lead">The Body Shop India, The Oat Project, Mister Truk, Funtrip, Allagitek, Voila, Good Morning Foods, Pure Farms, Mohani, Adobe, Feronia and SHAZÉ. You can open some of them in the <a href="{{root}}portfolio">portfolio</a>.</p></div></section>
<section class="sec lime"><div class="wrap"><h2>Want me to look at your pack?</h2><p class="lead">Bring a photo to a free call. I’ll tell you what I’d keep and what I’d change.</p><div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a></div></div></section>`;
  },
};
