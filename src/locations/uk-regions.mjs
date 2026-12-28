const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const jump = l => `<nav aria-label="Cities on this page"><ul class="tags" style="margin-top:22px">${l.map(([i, n]) => `<li><a class="tag" href="#${i}">${n}</a></li>`).join("")}</ul></nav>`;
const cities = l => l.map(([, name]) => ({ "@type": "City", name }));
const list = [['birmingham', 'Birmingham'], ['leeds', 'Leeds'], ['bradford', 'Bradford'], ['sheffield', 'Sheffield'], ['liverpool', 'Liverpool'], ['nottingham', 'Nottingham'], ['bristol', 'Bristol'], ['glasgow', 'Glasgow'], ['edinburgh', 'Edinburgh'], ['cardiff', 'Cardiff'], ['belfast', 'Belfast']];
const c = (id, h, p, q) => `<h3 id="${id}" style="scroll-margin-top:100px">${h}</h3><p>${p}</p><p><strong>Use it:</strong> ${q}</p>`;
export default {
  slug: 'uk-regions', city: 'UK cities and nations', country: 'United Kingdom',
  line: 'Eleven UK cities beyond London, from Henderson’s Relish to Irn-Bru, and a 20p deposit in 2027.',
  title: 'Packaging Design Across the UK: Birmingham to Belfast',
  desc: 'What food and drink brands in 11 UK cities changed on their packs, with lessons for smaller makers, plus the 2027 deposit scheme and label rules by nation.',
  h1: ['Packaging design for', 'UK brands beyond London.'], area: cities(list),
  body: `<header class="hero"><div class="wrap"><p class="crumb"><a href="{{root}}locations">Locations</a> / United Kingdom</p>
<h1>Packaging design for <span class="box">UK brands beyond London.</span></h1>
<p class="sub">Relish, crisps, beer, tea and a very orange soft drink. Here’s what brands in eleven cities did with their packs, and what a smaller maker can borrow. We’re a design studio in India, fully remote, with no UK office.</p>
${jump(list)}</div></header>

<section class="sec sun"><div class="wrap split l"><div><h2>First, a date for drinks makers</h2></div><div>
<p>On 1 October 2027 a 20p refundable deposit starts on single-use drinks containers in England and Northern Ireland. It covers PET bottles and steel and aluminium cans from 150 ml to 3 litres. Packs will need a scheme logo and a registered barcode.</p>
<p>Wales plans to include glass as well, with a transition running to September 2031. Scotland makes its own regulations, so check those separately if you sell there.</p>
<p>Drinks filled before launch are provisionally allowed to sell through without the new marking. Even so, if you’re ordering printed cans in 2027, order small. We’d add the logo space to any can we design from today.</p></div></div></section>

<section class="sec"><div class="wrap"><h2>The Midlands and the North</h2><p class="lead">None of these are our clients. For Manchester and Leicester we have <a href="{{root}}locations/manchester">separate</a> <a href="{{root}}locations/leicester">pages</a>.</p>
<div class="split" style="margin-top:28px"><div>
${c('birmingham', 'Birmingham', `Cadbury Bournville, named after the factory village on the city’s south side, was redesigned in July 2025. Each block carries the “B” from the 1908 wrapper, and the tone got lighter to make dark chocolate less stern (${a('https://www.packagingeurope.com/cadbury-bournville-launches-refreshed-packaging-design/', 'Packaging Europe')}). In February 2026 Attic Brew Co, known to local drinkers, tidied its cans so the product details are easier to find.`, 'look in your oldest photos for one letter or shape. Heritage works best as a single detail on a modern pack. Birmingham’s NEC also hosts Packaging Innovations on 24 and 25 February 2027, which makes it the easiest city in the country to meet a printer.')}
${c('nottingham', 'Nottingham', `Sauce Shop started on a farmers’ market stall. In May 2025, after grocery sales grew almost 40% in a year, it moved to matte textured labels, one colour per sauce, little drawings of how to use each one and a heat rating on the front (${a('https://retailtimes.co.uk/sauce-shop-rolls-out-bold-brand-refresh-following-39-grocery-sales-growth', 'Retail Times')}).`, 'answer the two questions every sauce buyer has: how hot, and what do I put it on. Icons do that in less space than a sentence.')}
${c('sheffield', 'Sheffield', `Henderson’s Relish has been made here since 1885 and wears orange. In July 2026 it released just over 3,000 bottles with a local illustrator’s label, giving the profits to Sheffield Children’s Hospital Charity (${a('https://packagingscotland.com/2026/07/amberley-labels-relishes-limited-edition-charity-bottle-challenge/', 'Packaging Scotland')}).`, 'a short label run is the cheapest way to test a new illustration style. Keep your main colour and change everything around it, and regulars will still find you.')}
</div><div>
${c('leeds', 'Leeds', `Fullers Foods supplies other businesses, and in February 2025 it stopped looking like it. A local studio swapped red and blue for deep green and warm neutrals, used close-up food photography, and drew the lettering from old Leeds market signs (${a('https://www.creativeboom.com/news/kiss-branding-takes-a-b2c-approach-to-a-b2b-legacy-with-fullers-foods/', 'Creative Boom')}).`, 'trade buyers are people who also go shopping. If you sell to caterers, your case label and price list deserve the same care as a retail pack.')}
${c('bradford', 'Bradford', `For the 2025 City of Culture year, Seabrook made three 125 g bags for Morrisons in fish and chips, chicken curry, and cheddar and chutney flavours. The same year Regal Food Products, also from Bradford, bought Suncrest, a brand of mango, lychee and lassi drinks going since 1985.`, 'a chicken curry crisp was the obvious choice in this city, and that’s the point. If your food comes from a community here, name it plainly. Regal’s purchase also says something: a familiar old drink label can be worth more than a new one.')}
${c('liverpool', 'Liverpool', `Princes traces its roots here to 1880 and bought the Royal Liver Building in July 2025, where over 400 of its people work. Up the coast road, Crosby Coffee launched a new look on 20 March 2026 across its pouches, with simpler materials.`, 'coffee pouches are often made of layers that can’t be separated. If you simplify the material, say so in five words on the back. Skip the leaf icon.')}
</div></div></div></section>

<section class="sec tint"><div class="wrap"><h2>Scotland, Wales, Northern Ireland and the South West</h2>
<div class="split" style="margin-top:12px"><div>
${c('glasgow', 'Glasgow', `Irn-Bru, Scotland’s own orange soft drink, got a refresh for its 125th year. From early 2026 the strongman, the orange and the “Made in Scotland from Girders” line are more prominent. Sugar Free is now Diet and Xtra is now Zero, with the recipes left alone (${a('https://www.slrmag.co.uk/irn-bru-unveils-packaging-refresh-ahead-of-125th-birthday/', 'Scottish Local Retailer')}).`, 'check your variant names. If shoppers have to guess the difference between “Xtra” and “Sugar Free”, use the words the rest of the category uses.')}
${c('edinburgh', 'Edinburgh', `Edinburgh Gin changed its glass, logo and labels in 2023. In January 2025 it followed up with a wider set of images and rules to carry that bottle into adverts, bars and shops (${a('https://www.creativeboom.com/news/d8-develops-new-brand-world-for-edinburgh-gin-/', 'Creative Boom')}).`, 'the pack comes first, then the world around it. If your budget is small, do them in that order and leave a year in between. This is a city of visitors, so ask whether your box fits in cabin baggage.')}
${c('belfast', 'Belfast', `Thompson’s marked 130 years in August 2026 with an anniversary Punjana tea pack showing local landmarks in gold on the brand’s red (${a('https://retailtimes.co.uk/brewing-up-130-years-for-thompsons-tea/', 'Retail Times')}). A year earlier it had redrawn its fruit and herbal teas to match the main range.`, 'fix the family resemblance first, then celebrate. An anniversary pack only works if people already know the everyday one. Remember that food sold here needs a Northern Ireland or EU business address on it.')}
</div><div>
${c('cardiff', 'Cardiff', `Brains, brewing since 1882, showed a new logo, website and bottle labels in May 2026. It was the first refresh in seven years, and the company described it as phase one (${a('https://www.morningadvertiser.co.uk/Article/2026/05/22/brains-unveils-major-rebrand-with-new-logo-and-on-trade/', 'Morning Advertiser')}).`, 'you don’t have to replace everything on one day. Start with what people hold, then work outwards to signs and vans. If you want Welsh on the pack, give it equal size to English. A small Welsh line under a big English one can feel like an afterthought.')}
${c('bristol', 'Bristol', `Ahead of its tenth birthday, Lost and Grounded Brewers put its hippo at the centre of every can in July 2026 and cut the core range to five beers (${a('https://www.beerguild.co.uk/news/lost-and-grounded-brewers-unveil-fresh-new-look-ahead-of-10th-anniversary', 'Beer Guild')}).`, 'cutting products is a design decision. Five strong cans take up a shelf better than eleven timid ones. Rank your range by sales and ask what would happen if the bottom three became specials.')}
</div></div></div></section>

<section class="sec"><div class="wrap"><h2>Rules by nation, on one screen</h2>
<div class="scroll"><table class="lt"><thead><tr><th></th><th>Great Britain</th><th>Northern Ireland</th></tr></thead><tbody>
<tr><th>Business address on food</th><td>A UK postal address, or a UK importer’s</td><td>A Northern Ireland or EU address, or an importer’s there</td></tr>
<tr><th>Must show</th><td colspan="2">Food name, ingredients with allergens, net quantity, date mark, lot, storage and cooking advice where needed</td></tr>
<tr><th>Drinks deposit</th><td>England from 1 October 2027. Wales adds glass. Scotland has its own regulations</td><td>From 1 October 2027</td></tr>
<tr><th>Packaging fees</th><td colspan="2">Apply above £1 million turnover and 25 tonnes a year. Large producers pay by weight and recyclability</td></tr>
</tbody></table></div>
<p style="max-width:72ch">England also limits where shops can put food that’s high in fat, salt or sugar, and bans multibuys on it. Our <a href="{{root}}locations/london">London page</a> explains how that reaches a small brand.</p></div></section>

<section class="sec lime"><div class="wrap split l"><div><h2>One studio, eleven accents</h2></div><div>
<p>We’re four and a half hours ahead of you in summer and five and a half in winter. Calls happen in your morning. By the time you’re back from the unit, there’s something to look at.</p>
<p>Two parcels get us started: your pack and the one you’d swap places with on the shelf. If you sell in a farm shop, a deli and a supermarket, photograph all three. The same label can look too plain in one and too loud in another.</p>
<p>We’ll tell you when a local studio is the better choice. If you need someone at your tasting room every month, it is.</p></div></div></section>`,
  faqs: [
    ['Should we put our city on the front?', 'If it explains the product, yes. Sheffield relish and Bradford curry crisps make sense. If a shopper in another city would shrug, move it to the side panel and tell the story there.'],
    ['When should we redesign cans for the deposit scheme?', 'Plan artwork in the first half of 2027 so the logo and registered barcode are ready for October. Check the scheme’s final artwork rules before you print, since details can still change.'],
    ['Can one label cover Britain and Northern Ireland?', 'It can if it carries a UK address that suits both, or two addresses. A Belfast address works on both sides because it’s in the UK and in Northern Ireland.'],
    ['Do you visit clients in the UK?', 'No. Everything runs on video calls, couriered samples and shared files. You or your printer handle the press check.'],
  ],
  sources: [
    { name: 'FoodNavigator: the deposit return scheme, October 2026', url: 'https://www.foodnavigator.com/Article/2026/10/30/deposit-return-scheme-what-drinks-businesses-should-know/' },
    { name: 'The Drinks Business: Attic Brew Co, February 2026', url: 'https://www.thedrinksbusiness.com/2026/02/attic-brew-co-launches-brand-refresh/' },
    { name: 'The Grocer: Seabrook’s Bradford flavours', url: 'https://www.thegrocer.co.uk/news/seabrook-launches-bradford-inspired-crisps-range-into-morrisons/699861.article' },
    { name: 'Bdaily: Regal buys Suncrest, September 2025', url: 'https://www.bdaily.co.uk/articles/2025/09/22/food-firm-quenches-growth-thirst-with-drink-maker-deal' },
    { name: 'Retail Times: Princes and the Royal Liver Building', url: 'https://retailtimes.co.uk/princes-acquires-iconic-royal-liver-building-and-cross-green-facility/' },
    { name: 'Explore Liverpool: Crosby Coffee, March 2026', url: 'https://explore-liverpool.com/crosby-coffee-launches-new-look-and-sustainable-packaging/' },
    { name: 'Transform: Thompson’s fruit and herbal teas, August 2025', url: 'https://www.transformmagazine.net/articles/2025/thompson-s-fruit-and-herbal-teas-undergoes-modern-refresh/' },
    { name: 'GOV.UK: what food labels must show', url: 'https://www.gov.uk/food-labelling-and-packaging/food-labelling-what-you-must-show' },
    { name: 'GOV.UK: business addresses on food labels', url: 'https://www.gov.uk/euexitfoodlabelling' },
    { name: 'GOV.UK: who is affected by packaging EPR', url: 'https://www.gov.uk/guidance/extended-producer-responsibility-for-packaging-who-is-affected-and-what-to-do' },
    { name: 'Packaging Innovations 2027', url: 'https://cosmeticsbusiness.com/packaging-innovations-empack-2027' },
    { name: 'Time.is: clock changes in 2027', url: 'https://time.is/DST_2027' },
  ],
  checked: '29 December 2026',
  cta: ['Tell us where you make it', 'Then tell us where you want to sell it. The gap between those two is usually the design brief.'],
  tools: ['uk-hfss-calculator', 'uk-packaging-epr-calculator', 'uk-front-of-pack-label-generator', 'barcode-generator'], toolsTitle: 'Free tools for UK makers',
};
