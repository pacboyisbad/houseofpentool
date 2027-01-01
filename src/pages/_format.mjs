// One page for each pack format people search for by name (label, pouch, box). Keep to formats with our own work to show.
import { readStrip } from '../article.mjs';
// An email that's already half written: easier than a form for someone holding a pack.
export const mail = what => `mailto:udbhav@mrpentool.com?subject=${encodeURIComponent(`Free look at my ${what}`)}&body=${encodeURIComponent(`Hi Udbhav,\n\nI've attached a photo of my ${what}.\n\nProduct:\nWhere it's sold:\nNumber of flavours or sizes:\nPrint date, if I have one:\n\nThanks`)}`;
export const formatPage = p => ({
  path: p.path, short: p.short, nav: 'services', footer: true, trail: [['Services', 'services']], updated: '2 January 2027', title: p.title, desc: p.desc, share: 'services.jpg', faqs: p.faqs,
  schema: [{ '@context': 'https://schema.org', '@type': 'Service', serviceType: p.service, name: p.service, provider: { '@id': 'https://mrpentool.com/#org' }, url: `https://mrpentool.com/${p.path}` }],
  style: `.fw{display:grid;gap:26px;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));margin-top:26px}.fw a{display:block;background:#fff;border:4px solid #000;box-shadow:7px 7px 0 #000;color:#000;text-decoration:none;transition:transform .15s}.fw a:hover{transform:translateY(-5px)}.fw img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-bottom:4px solid #000}.fw h3,.fw p{padding:0 18px}.fw h3{margin:16px 0 6px;font-size:22px}.fw p{margin:0 0 18px;font-size:16.5px}.hero.two .hp{object-fit:cover;aspect-ratio:1}`,
  body: c => `<header class="hero two ${p.color}"><div class="wrap"><div><p class="crumb"><a href="{{root}}services">Services</a> / ${p.short}</p><h1>${p.h1[0]} <span class="box">${p.h1[1]}</span></h1><p class="sub">${p.sub}</p>
<div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a><a class="btn w" href="${mail(p.thing)}">Email us a photo</a></div></div><img class="hp" src="{{root}}${p.img[0]}" alt="${p.img[1]}" width="${p.img[2]}" height="${p.img[3]}"></div></header>
<section class="sec"><div class="wrap"><h2>${p.workTitle}</h2><div class="fw">${p.work.map(w => `<a href="{{root}}${w[0]}"><img src="{{root}}${w[1]}" alt="${w[2]}" loading="lazy" width="602" height="602"><h3>${w[3]}</h3><p>${w[4]}</p></a>`).join('')}</div></div></section>
<section class="sec tint"><div class="wrap"><h2>${p.careTitle}</h2><div class="cards">${p.care.map(([h, t]) => `<div class="card"><h3>${h}</h3><p>${t}</p></div>`).join('')}</div></div></section>
<section class="sec"><div class="wrap split l"><div><h2>What you get</h2><p><a href="{{root}}process">See how a job runs, step by step</a></p></div><ul class="dots">${p.get.map(x => `<li>${x}</li>`).join('')}</ul></div></section>
<section class="sec sun"><div class="wrap"><div class="prose">${p.more}</div></div></section>
${readStrip(p.read.map(s => c.articles.find(a => a.slug === s)).filter(Boolean), 'Packs we’ve reviewed')}
<section class="sec lime"><div class="wrap"><h2>${p.cta[0]}</h2><p class="lead">${p.cta[1]}</p><div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a><a class="btn w" href="${mail(p.thing)}">Email us a photo</a></div></div></section>
<section class="sec"><div class="wrap"><h2>Free tools for this</h2><div class="cards">${p.tools.map(s => c.tools.find(t => t.slug === s)).filter(Boolean).map(t => c.toolCard(t)).join('')}</div></div></section>`,
});
