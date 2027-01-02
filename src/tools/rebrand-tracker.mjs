import fs from 'node:fs';
import { ex, LISTCSS, filterMount, filterUpdate } from './_kit-helpers.mjs';
const R = JSON.parse(fs.readFileSync(new URL('./_kit-rebrands.json', import.meta.url), 'utf8')).sort((a, b) => b[0].localeCompare(a[0]));
const C = { in: 'India', uk: 'United Kingdom', us: 'United States', eu: 'Europe', gulf: 'Gulf', au: 'Australia', ca: 'Canada', asia: 'South-East Asia', other: 'Brazil', any: 'Several countries' };
const K = { food: 'Food', drink: 'Drink', beauty: 'Beauty' }, MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const nice = d => { const [, m, x] = d.split('-'); return `${+x} ${MO[m - 1]}`; };
const n = f => R.filter(f).length, years = ['2026', '2025'];
const place = r => r[1] === 'Small Wonder' ? 'Not stated' : r[7] || C[r[2]];
const row = r => `<tr class="it" data-country="${r[2]}" data-cat="${r[3]}" data-year="${r[0].slice(0, 4)}"><td><time datetime="${r[0]}">${nice(r[0])}</time></td><th scope="row">${ex(r[1])}</th><td>${ex(place(r))}<small>${K[r[3]]}</small></td><td>${ex(r[4])}</td><td><a href="${ex(r[6])}" rel="noopener" target="_blank">${ex(r[5])}</a></td></tr>`;
export default {
  slug: 'rebrand-tracker', short: 'Food and beauty rebrand tracker', card: `${R.length} real pack and logo changes from 2025 and 2026, each in one plain line with its source.`,
  group: 'kit', region: ['any', 'in', 'us', 'uk', 'eu', 'gulf'], color: 'rose', wide: true,
  title: 'Rebrands of 2025 and 2026: Food, Drink and Beauty',
  desc: `${R.length} food, drink and beauty rebrands and packaging changes from 2025 and 2026. Filter by country, category and year. Each has a date, what changed and a source.`,
  h1: ['Rebrand tracker,', '2025 and 2026.'],
  intro: `${R.length} food, drink and beauty brands that changed their pack, logo or name. One line on what’s different, and a link to the report so you can see it for yourself.`,
  inputs: [{ legend: 'Narrow it down', fields: [
    { id: 'country', label: 'Country', type: 'select', value: '', options: [['', 'All'], ...Object.entries(C).filter(([k]) => k !== 'other').map(([k, x]) => [k, k === 'any' ? 'Several or not stated' : x]), ['other', 'Brazil']] },
    { id: 'cat', label: 'Category', type: 'select', value: '', options: [['', 'All'], ...Object.entries(K)] },
    { id: 'year', label: 'Year', type: 'select', value: '', options: [['', 'Both'], ...years.map(y => [y, y])] },
    { id: 'q', label: 'Search', type: 'text', value: '', placeholder: 'Brand, colour, agency' },
  ] }],
  mount: filterMount, update: filterUpdate,
  style: LISTCSS + `.rb{max-width:none;table-layout:fixed}.rb td small{display:block;color:var(--mute);font-weight:600}.rb th:nth-child(1){width:88px}.rb th:nth-child(2){width:19%}.rb thead th:nth-child(3){width:15%}.rb thead th:nth-child(5){width:16%}.rb td{overflow-wrap:break-word}.gr>h2{margin:32px 0 6px!important}
@media(max-width:760px){.rb,.rb tbody{display:block}.rb thead{display:none}.rb tr{display:grid;grid-template-columns:62px minmax(0,1fr);gap:0 12px;padding:12px;border-bottom:2px solid #000}.rb td,.rb th{display:block;padding:0;border:0;width:auto!important}.rb td:nth-child(1){grid-row:1/5;font-weight:800;color:#000}.rb th{font-size:18px;line-height:1.3}.rb td:nth-child(3) small{display:inline;margin-left:6px}.rb td:nth-child(3) small::before{content:"· "}.rb td:nth-child(n+3){grid-column:2}.rb td:nth-child(4){margin:4px 0}}
@media print{.hero{background:#fff!important;border:0}.hero .sub,.tool form,.np,.sec.lime,.prose .faq,.prose .faq~*{display:none!important}.rb{font-size:10px;border-width:1px}.rb td,.rb th{padding:4px}}`,
  learn: `${years.map(y => `<section class="gr"><h2>${y}</h2><table class="lt rb"><thead><tr><th scope="col">Reported</th><th scope="col">Brand</th><th scope="col">Country</th><th scope="col">What changed</th><th scope="col">Source</th></tr></thead><tbody>${R.filter(r => r[0].startsWith(y)).map(row).join('\n')}</tbody></table></section>`).join('\n')}
<div class="np prose"><h2>What we noticed after reading all of them</h2>
<p>This is a list we picked, not a survey, so don’t quote it as statistics. Still, a few habits kept turning up.</p>
<ul><li><b>The name gets bigger.</b> Bob’s Red Mill, The Tofoo Co, Bonduelle and Waterloo all gave theirs more room. A pack is now seen on a phone screen before a shelf, and small elegant type disappears there.</li>
<li><b>Real food comes back.</b> Chef Boyardee, Surreal, Warburtons and Najma moved to bowls, plates and overhead shots. If it’s food, show it being eaten.</li>
<li><b>Colour does the sorting.</b> One background per flavour turns up at el origen, Vachon and Divine. It’s the cheapest wayfinding you can buy.</li>
<li><b>Old marks are dug out again.</b> Sprite’s Lymon, Walkers’ founder, Miller’s Girl in the Moon and the 1887 on Glenfiddich. Before you pay for something new, look in the family cupboard.</li>
<li><b>The pack itself changes, not just the print.</b> De Nada went to recycled glass, Luxardo dropped the frosting and Mt Elephant left plastic for card.</li></ul>
<h2>Thinking of doing your own?</h2>
<p>Write down three things a regular buyer would recognise with the name covered up. Colour, shape, a character, a stripe. Keep at least two. Most of the changes above that read as calm did precisely that. Then use up old stock before the new pack ships, because two designs side by side makes shoppers think one of them is fake.</p>
<h2>How we choose what goes in</h2>
<p>We only add a brand after opening a news report, trade magazine or company release that describes the change. The date is the day it was reported, which can be weeks before you see the pack. Country is where the new pack was launched or sold. When the report didn’t say, we used the market it was written for. No pictures or logos here, because those belong to the brands.</p></div>`,
  faqs: [['What’s the difference between a rebrand and a pack refresh?', 'A rebrand changes how the company presents itself everywhere: name, logo, colours, tone. A refresh keeps the brand and tidies the pack. Most of this list is the second kind, even when the press release says “rebrand”.'], ['How often should a brand change its packaging?', 'There’s no fixed gap. In this list Waterloo waited nine years and Karbach fifteen. Good reasons are a crowded shelf, a growing range or new label rules. Being bored of it in the office isn’t one.'], ['Can I suggest a rebrand to add?', 'Yes. Email udbhav@mrpentool.com with a link to a published report. If it’s food, drink or beauty and we can confirm it, we’ll add it.'], ['Did you design any of these?', 'No. None of these is our work. Ours is on the <a href="{{root}}portfolio">portfolio page</a>.']],
  sources: [], checked: '2 January 2027', disclaimer: 'Brand names belong to their owners. We have no link to any brand on this list.',
  related: ['thumbnail-test', 'packaging-brief-template', 'pack-colour-contrast-checker'],
  cta: ['Is it time for yours?', 'Send us your current pack. We’ll tell you honestly whether it needs a new design or just a tidy-up.'],
};
