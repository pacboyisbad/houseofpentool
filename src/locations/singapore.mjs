const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const card = (d, h, p, use, u, src) => `<div class="card"><span class="tag">${d}</span><h3 style="margin-top:12px">${h}</h3><p>${p}</p><p>${use}</p><p>${a(u, src)}</p></div>`;
export default {
  slug: 'singapore', city: 'Singapore', country: 'Singapore',
  line: 'Drinks graded A to D, a ten-cent deposit on every bottle and laksa-flavoured birthday crisps.',
  title: 'FMCG Packaging Design Agency for Singapore Brands',
  desc: 'Packaging design for Singapore food and drink brands: Nutri-Grade, the bottle deposit mark, 2026 label rules, FairPrice, export packs and local launches.',
  h1: ['FMCG packaging design for', 'Singapore brands.'],
  area: { '@type': 'City', name: 'Singapore' },
  body: `<header class="hero lime"><div class="wrap"><p class="crumb"><a href="{{root}}locations">Locations</a> / Singapore</p>
<h1>FMCG packaging design for <span class="box">Singapore brands.</span></h1>
<p class="sub">Singapore packs carry more official marks per square centimetre than most. We make them look designed. House of Pentool is a branding and packaging studio in India, two and a half hours behind you, with no Singapore office.</p></div></header>

<section class="sec"><div class="wrap"><h2>If it’s a drink, two marks come first</h2>
<div class="split" style="margin-top:28px"><div><h3>1. Nutri-Grade</h3>
<p>Drinks are graded per 100 ml on sugar and saturated fat, and the worse of the two wins. A prepacked drink with a C or D has to show the grade on the front. A and B are optional.</p>
<div class="scroll"><table class="lt"><thead><tr><th>Grade</th><th>Sugar</th><th>Saturated fat</th></tr></thead><tbody>
<tr><th>A</th><td>1 g or less</td><td>0.7 g or less</td></tr><tr><th>B</th><td>Over 1 g, up to 5 g</td><td>Over 0.7 g, up to 1.2 g</td></tr><tr><th>C</th><td>Over 5 g, up to 10 g</td><td>Over 1.2 g, up to 2.8 g</td></tr><tr><th>D</th><td>Over 10 g</td><td>Over 2.8 g</td></tr></tbody></table></div>
<p>If you’ve earned a B, consider showing it. On a shelf of Cs it’s the best claim you have, and it’s free.</p></div>
<div><h3>2. The deposit mark</h3>
<p>Plastic and metal drink containers from 150 ml to 3 litres carry a 10-cent refundable deposit. The changeover ended on 30 September 2026. Since 1 October, every regulated drink supplied here has to show the Deposit Mark.</p>
<p>Big supermarkets show shelf prices without the deposit and add it at the till. So your $1.90 drink costs $2.00 at checkout, and shoppers feel it.</p>
<p><strong>For your can:</strong> we’d treat the grade, the Deposit Mark and the barcode as one tidy information strip at the back or side where the rules allow, and keep the front for the grade alone. Glass and cartons aren’t in the scheme’s list of materials, which is worth a thought if you’re choosing a format.</p></div></div></div></section>

<section class="sec sky"><div class="wrap split l"><div><h2>Sauces, noodles and oils: you’ve got longer</h2></div><div>
<p>Many articles still say Nutri-Grade reaches salt, sauces, seasonings, instant noodles and cooking oil in mid-2027. That was the plan announced in April 2025. The Health Promotion Board now says 2028, and the health minister repeated it in October 2026, so makers have time to change recipes.</p>
<p>A sambal or a laksa paste will find it hard to dodge a poor grade. Use the extra year to test a lower-salt version, and tell your designer now that a grade may land on the front. For the same reason, don’t order printed pouches to last until 2029.</p></div></div></section>

<section class="sec"><div class="wrap"><h2>Local packs that played the calendar</h2>
<p class="lead">This market runs on festivals. Look at how four local names used them, or didn’t. These aren’t our projects.</p>
<div class="scroll"><table class="lt"><thead><tr><th>Brand</th><th>Moment</th><th>Pack idea</th><th>Take this away</th></tr></thead><tbody>
<tr><th>Yeo’s</th><td>Chinese New Year, February 2026</td><td>Limited fortune-horse designs on three heritage drinks to interest younger buyers. ${a('https://www.marketing-interactive.com/yeos-bets-on-fortune-horse-packaging-and-gamified-social-play-this-cny', 'Marketing-Interactive')}</td><td>Dress up the old favourites for a festival. The classic taste makes the new clothes feel safe</td></tr>
<tr><th>Sakura Chicken</th><td>Chinese New Year, February 2026</td><td>Refreshed packs across FairPrice stores just before reunion dinners. ${a('https://alvinology.com/2026/02/07/sakura-chicken-refreshes-its-look-and-brings-festive-rewards-to-cny-shoppers/', 'Alvinology')}</td><td>Time a redesign for the week when most new people will buy you</td></tr>
<tr><th>FairPrice own brand</th><td>SG60, July 2025</td><td>Crisps in kopi, laksa and black pepper crab, on sale for three months. ${a('https://www.marketing-interactive.com/fairprice-sg60-chips-puts-local-flavour-in-every-crunch', 'Marketing-Interactive')}</td><td>A supermarket with 3,500 own-label products can copy a flavour quickly. Your name has to be the part it can’t copy</td></tr>
<tr><th>Tiger Beer</th><td>January 2025, before SG60</td><td>Sleeker cans meant to balance local-icon status with a modern look. ${a('https://www.foodnavigator.com/Article/2025/01/13/tiger-beer-refreshes-packaging-to-appeal-to-bold-consumers/', 'FoodNavigator')}</td><td>Change the everyday pack first, then hang the festive edition on it</td></tr>
</tbody></table></div></div></section>

<section class="sec tint"><div class="wrap split"><div><h2>Label rules, updated January 2026</h2><ul class="dots">
<li>A proper heading on the ingredient list, in descending order by weight, with added water declared unless exempt.</li>
<li>A lot or batch number on prepacked food.</li>
<li>Country of origin, now for products made in Singapore as well as imports.</li>
<li>The importer’s name and address on imported food. Stickers can fill gaps left by the original label.</li>
<li>“Gluten-free” means 20 mg per kg or less. “Reduced gluten” means 20 to 100 mg.</li>
<li>If the largest side is under 10 sq cm, some details can move to a leaflet, website or QR code.</li></ul></div>
<div><h2>Getting into FairPrice</h2>
<p>FairPrice has run a support programme for small suppliers since 2012. In its 2023 update it had committed over S$18 million and helped more than 500 businesses with friendlier payment terms, marketing and sales data. Ask for this year’s terms, because we couldn’t find a newer figure.</p>
<p>Its Made in Singapore event at FairPrice Xtra JEM in August 2026 featured Killiney, KOKA, Camel, Unicurd and others. Shoppers taste the products on the spot there, so ask how brands are chosen.</p></div></div></section>

<section class="sec"><div class="wrap split"><div><h2>Design for the next country too</h2>
<p>More than 1,500 food manufacturers share a small island. Growth often means Malaysia, Indonesia or further away, and that changes the pack.</p>
<p>We’d build it in layers. The front holds the brand, a food photo and very few words. The back is a panel that can be swapped by country, with room for a second script. Halal, if you’re certified, gets a fixed place so it’s never squeezed.</p>
<p>English does the legal work at home. Chinese, Malay or Tamil on the front is a choice about who should feel at home, and we like it best as a flavour name in a script the recipe came from.</p></div>
<div><h2>A nearly shared working day</h2>
<p>When you start at 9 am it’s 6:30 am here. From 11:30 am your time we’re at our desks, and we overlap until you leave. Neither country changes its clocks.</p>
<p>That’s close enough to work like colleagues in another building. Calls after your lunch, revisions the same evening.</p>
<p>Plan around <strong>FHA – Food & Hospitality Asia</strong> at Singapore Expo from 20 to 23 April 2027. For a stand there, approve artwork by mid-February, and remember that Chinese New Year falls in the same stretch and slows printers down.</p></div></div></section>`.replace('FHA – Food &', 'FHA Food &'),
  faqs: [
    ['Our kopi drink is graded C. Should we hide it or reformulate?', 'You can’t hide it, because C and D must be shown on the front. Look at the numbers first. At 5.4 g of sugar per 100 ml, a small cut takes you to B.'],
    ['Do we need Chinese, Malay and Tamil on the label?', 'The SFA points we read don’t ask for all four languages. Put the mandatory details in English and use another language where it helps your customers.'],
    ['Does the ten-cent deposit apply to our glass bottles?', 'The National Environment Agency describes the scheme as covering plastic and metal containers from 150 ml to 3 litres. Check your exact format with the scheme operator before you print.'],
    ['We’re moving production to Johor. What changes on the pack?', 'The country of origin, for a start, and you may need an importer’s details. If “Made in Singapore” is on the front today, plan how you’ll tell the story honestly after the move.'],
  ],
  sources: [
    { name: 'HealthHub: Nutri-Grade thresholds', url: 'https://www.healthhub.sg/programmes/nutrition-hub/nutri-grade-mark' },
    { name: 'Health Promotion Board: Nutri-Grade and the 2028 date', url: 'https://hpb.gov.sg/healthy-living/food-beverage/nutri-grade' },
    { name: 'Ministry of Health: minister’s speech, 3 October 2026', url: 'https://www.moh.gov.sg/newsroom/speech-by-mr-ong-ye-kung--minister-for-health-and-coordinating-minister-for-social-policies--at-the-national-heart-week---world-heart-day-event--3-october-2026-/' },
    { name: 'National Environment Agency: beverage container return scheme', url: 'https://www.nea.gov.sg/our-services/waste-management/beverage-container-return-scheme' },
    { name: 'SFA: labelling changes from 30 January 2026 (PDF)', url: 'https://www.sfa.gov.sg/api/assets/6a989757-2d83-4ba9-8fac-9e0e543beffe/labelling-amendments-to-the-food-regulations.pdf' },
    { name: 'SFA: food labelling compliance, June 2026', url: 'https://www.sfa.gov.sg/news-publications/newsroom/ensuring-compliance-in-food-labelling' },
    { name: 'Enterprise Singapore: plan for 1,500 food manufacturers', url: 'https://www.enterprisesg.gov.sg/resources/media-centre/media-releases/2026/february/mr00526_refreshed-industry-digital-plan-to-support-over-1500-food-manufacturers-in-accelerating-technology-adoption' },
    { name: 'FairPrice Group: small supplier programme, October 2023', url: 'https://www.fairpricegroup.com.sg/fairprice-group-champions-local-businesses-with-12th-made-in-singapore-fair-and-2-9-million-commitment-to-sme-support-programme' },
    { name: 'FairPrice: Made in Singapore event, August 2026', url: 'https://www.fairprice.com.sg/events/in-store/made-in-singapore-mis/' },
    { name: 'FHA Food & Hospitality Asia 2027', url: 'https://www.foodnhotelasia.com/' },
  ],
  checked: '29 December 2026',
  cta: ['Is your front panel full of marks?', 'Send us the artwork. We’ll show you on a free call how to give the brand its space back.'],
  tools: ['thumbnail-test', 'barcode-generator', 'dieline-generator', 'margin-chain-calculator'], toolsTitle: 'Quick checks before printing',
};
