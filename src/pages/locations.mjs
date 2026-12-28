// /locations hub. Reads every file in src/locations: needs slug, city, country and line.
const ORDER = ['India', 'UAE', 'Saudi Arabia', 'Qatar', 'United Kingdom', 'Ireland', 'United States', 'Canada', 'Australia', 'Singapore', 'Germany', 'Netherlands'];
const TINT = ['', ' tint'];
export default {
  path: 'locations', short: 'Locations', nav: 'services', updated: '29 December 2026',
  title: 'Packaging & Branding by City | House of Pentool',
  desc: 'City guides to packaging and branding: what’s made there, packs that changed lately, label rules and where products sell. Written by a studio in India.',
  body: ({ places, pages }) => {
    const has = p => pages.some(x => x.path === p);
    const groups = {};
    for (const p of places) (groups[p.country || 'Other'] ||= []).push(p);
    const rank = c => { const i = ORDER.indexOf(c); return i < 0 ? 99 : i; };
    const names = Object.keys(groups).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
    const svc = [['packaging-design-agency', 'Packaging design'], ['fmcg-branding-agency', 'FMCG branding'], ['cpg-branding-agency', 'CPG branding'], ['brand-strategy-agency', 'Brand strategy']].filter(([p]) => has(p));
    return `<header class="hero sun"><div class="wrap"><h1>Packaging notes from <span class="box">${places.length} cities.</span></h1>
<p class="sub">We’re one studio, based in India, working with brands over video and courier. These aren’t offices. Each page is our homework on a city: what people make there, which packs changed lately, the label rules and where things sell.</p></div></header>
${names.map((c, i) => `<section class="sec${TINT[i % 2]}"><div class="wrap"><h2>${c}</h2><div class="cards">${groups[c].sort((a, b) => a.city.localeCompare(b.city)).map(p => `<a class="card" href="{{root}}locations/${p.slug}"><h3>${p.city}</h3><p>${p.line || ''}</p></a>`).join('')}</div></div></section>`).join('\n')}
<section class="sec lime"><div class="wrap"><h2>Your city isn’t here</h2><p class="lead">That’s fine. We add a page only when we’ve got something true and local to say. You can still hire us.</p>
${svc.length ? `<p>Start with what you need: ${svc.map(([p, t]) => `<a href="{{root}}${p}">${t}</a>`).join(', ')}.</p>` : ''}
<div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a><a class="btn w" href="{{root}}portfolio">See our work</a></div></div></section>`;
  },
};
