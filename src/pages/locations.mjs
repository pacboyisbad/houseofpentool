// /locations hub. Reads every file in src/locations.
// City page: slug, city, country, line. Regional page: the same plus `cities: [[anchor, name]]`
// (if that's missing, the city names come from `area` and the anchors from the headings in the body).
const PART = { India: 'India', UAE: 'The Gulf', 'Saudi Arabia': 'The Gulf', Qatar: 'The Gulf', Singapore: 'Asia-Pacific', Australia: 'Asia-Pacific', 'United Kingdom': 'UK and Europe', Ireland: 'UK and Europe', Netherlands: 'UK and Europe', Germany: 'UK and Europe', 'United States': 'North America', Canada: 'North America' };
// guides that cross countries are placed by slug
const BY_SLUG = { gulf: 'The Gulf', europe: 'UK and Europe', 'asia-pacific': 'Asia-Pacific', africa: 'Africa' };
const ORDER = ['India', 'The Gulf', 'UK and Europe', 'North America', 'Asia-Pacific', 'Africa'];
const text = h => h.replace(/<[^>]+>/g, '').trim();
const citiesOf = p => {
  if (p.cities) return p.cities;
  if (!Array.isArray(p.area) || p.area.length < 4 || typeof p.body !== 'string') return null;
  const heads = [...p.body.matchAll(/<h[23][^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h[23]>/g)].map(m => [m[1], text(m[2])]);
  return p.area.map(x => x.name).map(n => [(heads.find(h => h[1].toLowerCase().includes(n.split(',')[0].toLowerCase())) || [''])[0], n]);
};
export default {
  path: 'locations', short: 'Locations', nav: 'services', updated: '29 December 2026',
  title: 'Packaging & Branding by City | House of Pentool',
  desc: 'City and regional guides to packaging and branding: what’s made there, packs that changed lately, label rules and where products sell. By a studio in India.',
  style: '#hits:empty,#none[hidden]{display:none}#hits{margin-top:4px}.region h3 a{color:inherit;text-underline-offset:4px;text-decoration-thickness:3px;text-decoration-color:var(--pink)}.region .tags{margin-top:12px}.cards.wide{grid-template-columns:repeat(auto-fill,minmax(min(100%,400px),1fr));margin-top:24px}.sec h3.sub{margin-top:36px}',
  body: ({ places, pages }) => {
    const has = p => pages.some(x => x.path === p);
    const parts = {}, index = [];
    for (const p of places) {
      const c = citiesOf(p), g = parts[BY_SLUG[p.slug] || PART[p.country] || 'Elsewhere'] ||= { cities: [], regions: [] };
      if (c) { g.regions.push([p, c]); for (const [id, n] of c) index.push([n, `locations/${p.slug}${id ? '#' + id : ''}`, 0]); }
      else { g.cities.push(p); index.push([p.city, `locations/${p.slug}`, 1]); }
    }
    // a city with its own page wins over its mention in a region
    const seen = new Map();
    for (const x of index.sort((a, b) => b[2] - a[2])) if (!seen.has(x[0])) seen.set(x[0], x);
    const all = [...seen.values()].sort((a, b) => a[0].localeCompare(b[0]));
    for (const x of all) x[0] = x[0].split(',')[0];
    const names = Object.keys(parts).sort((a, b) => (ORDER.indexOf(a) + 1 || 99) - (ORDER.indexOf(b) + 1 || 99) || a.localeCompare(b));
    const svc = [['packaging-design-agency', 'Packaging design'], ['food-branding-agency', 'Food branding'], ['fmcg-branding-agency', 'FMCG branding'], ['cpg-branding-agency', 'CPG branding'], ['brand-strategy-agency', 'Brand strategy']].filter(([p]) => has(p));
    const id = s => s.toLowerCase().replace(/[^a-z]+/g, '-');
    const cityCard = p => `<a class="card" href="{{root}}locations/${p.slug}"><h3>${p.city}</h3><p>${p.line || ''}</p></a>`;
    const regionCard = ([p, c]) => `<div class="card region"><h3><a href="{{root}}locations/${p.slug}">${p.city}</a></h3><p>${p.line || ''}</p><ul class="tags">${c.map(([a, n]) => `<li><a class="tag" href="{{root}}locations/${p.slug}${a ? '#' + a : ''}">${n}</a></li>`).join('')}</ul></div>`;
    return `<header class="hero sun"><div class="wrap"><h1>Packaging design <span class="box">by market.</span></h1>
<p class="sub">We’re one studio, based in India, working with brands over video and courier. These aren’t offices. It’s our homework: what people make in a place, which packs changed lately, the label rules and where things sell.</p></div></header>
<section class="sec"><div class="wrap"><div class="finder" style="margin-bottom:0"><label for="q"><strong>Find your city</strong></label><input id="q" type="search" placeholder="Try Surat, Leeds or Doha" autocomplete="off"><ul class="tags" id="hits" aria-live="polite"></ul><p id="none" class="note" hidden>We haven’t written about that one yet. We can still work with you there.</p></div>
<ul class="tags" style="margin-top:22px">${names.map(n => `<li><a class="tag" href="#${id(n)}">${n}</a></li>`).join('')}</ul></div></section>
${names.map((n, i) => `<section class="sec${i % 2 ? '' : ' tint'}" id="${id(n)}"><div class="wrap"><h2>${n}</h2>${parts[n].cities.length ? `<div class="cards" style="margin-top:22px">${parts[n].cities.sort((a, b) => a.city.localeCompare(b.city)).map(cityCard).join('')}</div>` : ''}${parts[n].regions.length ? `<h3 class="sub">Regional guides</h3><div class="cards wide" style="margin-top:16px">${parts[n].regions.sort((a, b) => a[0].city.localeCompare(b[0].city)).map(regionCard).join('')}</div>` : ''}</div></section>`).join('\n')}
<section class="sec lime"><div class="wrap"><h2>Your city isn’t here</h2><p class="lead">That’s fine. We add a place only when we’ve got something true and local to say. You can still hire us.</p>
${svc.length ? `<p>Start with what you need: ${svc.map(([p, t]) => `<a href="{{root}}${p}">${t}</a>`).join(', ')}.</p>` : ''}
<div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a><a class="btn w" href="{{root}}portfolio">See our work</a></div></div></section>
<script>(function(){var all=${JSON.stringify(all.map(([n, u]) => [n, u]))},root='{{root}}',q=document.getElementById('q'),hits=document.getElementById('hits'),none=document.getElementById('none'),old={bombay:'mumbai',bangalore:'bengaluru',gurgaon:'delhi',gurugram:'delhi',noida:'delhi',cochin:'kochi',calicut:'kozhikode',trivandrum:'thiruvananthapuram',trichy:'tiruchirappalli',vizag:'visakhapatnam',baroda:'vadodara',banaras:'varanasi',allahabad:'prayagraj',aurangabad:'sambhajinagar',mysore:'mysuru',mangalore:'mangaluru',hubli:'hubballi',calcutta:'kolkata',madras:'chennai',mohali:'chandigarh',panchkula:'chandigarh',goa:'panaji',alleppey:'alappuzha',pondicherry:'puducherry'};
q.addEventListener('input',function(){var v=q.value.trim().toLowerCase();hits.textContent='';if(v.length<2){none.hidden=true;return}
var keys=[v];Object.keys(old).forEach(function(k){if(k.indexOf(v)===0)keys.push(old[k])});
var m=all.filter(function(c){return keys.some(function(k){return c[0].toLowerCase().indexOf(k)>-1})}).slice(0,12);
m.forEach(function(c){var li=document.createElement('li'),a=document.createElement('a');a.className='tag';a.href=root+c[1];a.textContent=c[0];li.appendChild(a);hits.appendChild(li)});none.hidden=m.length>0})})()</script>`;
  },
};
