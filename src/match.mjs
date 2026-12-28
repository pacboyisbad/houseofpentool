// Decides which articles are shown under each tool, place and article, so every article is linked from pages it fits.
// Tools: articles that use the tool. Places: a local story first, then the country's. Articles: own `related` first, then same country, then the least linked.
const LOCAL = {
  'rajasthan-madhya-pradesh': ['bikaji-new-logo-packaging', 'namkeen-packaging-india'], jaipur: ['bikaji-new-logo-packaging', 'namkeen-packaging-india'], indore: ['namkeen-packaging-india', 'milk-packet-colours-india'],
  'maharashtra-goa': ['dinshaws-new-logo-packaging', 'milk-packet-colours-india'], mumbai: ['thums-up-new-logo-2026', 'packaging-design-for-blinkit-zepto'], bengaluru: ['id-fresh-batter-new-packaging', 'packaging-design-for-blinkit-zepto'], 'delhi-ncr': ['mother-dairy-new-milk-packet-2026', 'india-gate-basmati-new-packaging'], haryana: ['india-gate-basmati-new-packaging', 'mother-dairy-new-milk-packet-2026'], 'punjab-himachal': ['india-gate-basmati-new-packaging', 'milk-packet-colours-india'],
  'tamil-nadu': ['id-fresh-batter-new-packaging', 'hindi-on-packaging'], coimbatore: ['id-fresh-batter-new-packaging', 'hindi-on-packaging'], kerala: ['id-fresh-batter-new-packaging', 'hindi-on-packaging'], kochi: ['hindi-on-packaging', 'id-fresh-batter-new-packaging'], 'telangana-andhra-karnataka': ['id-fresh-batter-new-packaging', 'hindi-on-packaging'],
  amsterdam: ['amstel-new-logo-bottle-2026', 'ppwr-dates-for-small-brands', 'matte-vs-glossy-packaging'], europe: ['ppwr-dates-for-small-brands', 'amstel-new-logo-bottle-2026', 'matte-vs-glossy-packaging'],
  canada: ['natures-path-new-packaging-2026'], toronto: ['natures-path-new-packaging-2026'], 'asia-pacific': ['bhuja-rebrand-packaging', 'cadbury-old-gold-new-packaging', 'honeysticks-crayons-packaging'], singapore: ['otoki-jin-ramen-new-packaging', 'pouch-vs-jar-vs-bottle', 'big-flat-packaging-trend'],
};
const US = /^(austin|chicago|los-angeles|new-york|us-|canada|toronto)/, UK = /^(london|leicester|manchester|uk-)/, GULF = /^(dubai|sharjah|riyadh|gulf|africa)/, OTHER = /^(amsterdam|europe|asia-pacific|singapore)/;
const GULFSET = ['how-to-launch-a-sauce-brand-in-india', 'pouch-vs-jar-vs-bottle', 'how-to-brief-a-packaging-designer', 'big-flat-packaging-trend', 'spot-uv-foil-matte-finish-cost'];
const UKSET = ['uk-packaging-epr-small-brands', 'ppwr-dates-for-small-brands'], INSET = ['red-hexagon-food-label-india', 'indian-rebrands-2026', 'shrinkflation-small-pack-pricing-india', 'packaging-design-cost', 'tata-soulfull-nutri-drink-plus-packaging', 'fix-my-curls-rebrand', 'lays-new-packaging-india'];
export function plan({ articles, tools, places }) {
  const by = Object.fromEntries(articles.map(a => [a.slug, a])), hits = Object.fromEntries(articles.map(a => [a.slug, 0]));
  const uses = a => new Set([...(a.tools || []), ...[...String(a.body).matchAll(/tools\/([a-z0-9-]+)/g)].map(m => m[1])]);
  const used = Object.fromEntries(articles.map(a => [a.slug, uses(a)]));
  const least = l => [...l].sort((a, b) => hits[a.slug] - hits[b.slug]);
  const take = (l, n) => { const r = [...new Set(l)].filter(Boolean).slice(0, n); r.forEach(a => hits[a.slug]++); return r; };
  for (const a of articles) for (const s of a.related || []) if (by[s]) hits[s]++;
  const read = {}, tool = {}, place = {}, where = a => String(a.where || '').replace(/<[^>]+>/g, '');
  for (const a of articles) {
    const own = (a.related || []).map(s => by[s]), rest = articles.filter(x => x !== a && !own.includes(x));
    const near = rest.filter(x => a.type === 'review' ? x.type === 'review' && where(x) === where(a) : [...used[x.slug]].some(t => used[a.slug].has(t)));
    const same = rest.filter(x => x.type === a.type);
    read[a.slug] = [...own.filter(Boolean), ...take([...least(near), ...least(same)].filter(x => !own.includes(x)), Math.max(0, 3 - own.filter(Boolean).length))];
  }
  for (const t of tools) tool[t.slug] = take(least(articles.filter(a => used[a.slug].has(t.slug))), 3);
  for (const p of places) {
    const s = p.slug, pick = l => l.map(x => by[x]), rev = w => articles.filter(a => a.type === 'review' && w.includes(where(a)));
    const pool = US.test(s) ? [...rev(['USA', 'India abroad']), ...pick(/canada|toronto/.test(s) ? [] : ['fda-nutrition-label-indian-exporters'])] : UK.test(s) ? [...rev(['UK']), ...pick(UKSET)] : GULF.test(s) ? pick(GULFSET) : OTHER.test(s) ? [] : pick(INSET);
    place[s] = take([...pick(LOCAL[s] || []), ...least(pool.filter(Boolean))], 3);
  }
  return { read, tool, place };
}
