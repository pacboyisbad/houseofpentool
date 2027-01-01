// The booking lines. One question that fits the page, one button. Used by build.mjs, lib.mjs (phone bar) and sync.mjs (hand-written pages).
// Keep to two buttons in a page at most: one early, one at the end. The phone bar hides whenever one of them is on screen.
export const ask = (q, r = '{{root}}', cls = '') => `<div class="ask${cls ? ' ' + cls : ''}"><b>${q}</b><a href="${r}booking#book">Book a free call</a></div>`;

const PACK = 'Need packaging like this?', BRAND = 'Need a brand like this?';
const WORK = [[/Oat|Funtrip|funtrip|cloudpop|potapop|tangyo/, PACK], [/logofolio|upside|luxury/, 'Need a logo like this?'], [/allagitek|sushi/, BRAND], [/body-?shop/, 'Need a campaign like this?'], [/Feronia|Truk/, 'Need a catalogue like this?'], [/pulsehound/, 'Need posts like these?'], [/shaze/, 'Need product images like these?'], [/tromdel/, 'Need icons like these?']];
export const workAsk = f => WORK.find(([re]) => re.test(f))?.[1];

const TOOL = { market: 'Happy with the numbers? Let’s design the pack.', price: 'Happy with the price? Let’s design the pack.', law: 'Know what must go on it? Let’s design the label.', pack: 'Got the size? Let’s design the pack.', ship: 'Stock planned? Let’s design the pack.', brand: 'Got the idea? Let’s build the brand.', kit: 'Want a designer to look at your pack?' };
export const toolAsk = t => TOOL[t.group];

// places that are an area, not a name you'd "sell in"
const AREA = { 'African cities': 'Africa', 'Asia-Pacific cities': 'Asia-Pacific', 'Canada beyond Toronto': 'Canada', 'European cities': 'Europe', 'Gulf cities': 'the Gulf', 'UK cities and nations': 'the UK', 'US East and Midwest': 'the US', 'US West and South': 'the US' };
export const placeAsk = p => `Selling in ${AREA[p.city] || p.city}?`;

// what the bar at the bottom of a phone asks, by page
const PAGE = { '': 'Got a product to launch?', index: 'Got a product to launch?', portfolio: 'Want yours on this page?', services: 'Know what you need?', 'label-design': 'Need a new label?', 'pouch-packaging-design': 'Need a new pouch?', 'product-box-design': 'Need a new box?', 'packaging-design-agency': 'Need new packaging?', 'food-branding-agency': 'Got a food brand?', 'fmcg-branding-agency': 'Got an FMCG brand?', 'cpg-branding-agency': 'Got a CPG brand?', 'brand-strategy-agency': 'Need a brand plan?', 'udbhav-midha': 'Want me to look at your pack?', articles: 'Is your pack due a redesign?', tools: 'Got a product to launch?', locations: 'Want to talk it through?', process: 'Ready to start yours?' };
export const barAsk = path => PAGE[path] || (path.startsWith('process/') ? 'Ready to start yours?' : 'Got a product to launch?');
