const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const jump = l => `<nav aria-label="Cities on this page"><ul class="tags" style="margin-top:22px">${l.map(([i, n]) => `<li><a class="tag" href="#${i}">${n}</a></li>`).join("")}</ul></nav>`;
const cities = l => l.map(([, name]) => ({ "@type": "City", name }));
const list = [['boston', 'Boston'], ['philadelphia', 'Philadelphia'], ['edison', 'Edison, NJ'], ['atlanta', 'Atlanta'], ['miami', 'Miami'], ['minneapolis', 'Minneapolis'], ['cincinnati', 'Cincinnati'], ['detroit', 'Detroit']];
const c = (id, h, p, q) => `<li><div><h3 id="${id}" style="scroll-margin-top:100px">${h}</h3><p>${p}</p><p><strong>What it means for your pack:</strong> ${q}</p></div></li>`;
export default {
  slug: 'us-east-midwest', city: 'US East and Midwest', country: 'United States',
  line: 'A 1970s logo returns in Philly, naan in street-sign lettering from Edison, and rainbow chips in Detroit.',
  title: 'CPG Packaging Design: US East Coast and Midwest',
  desc: 'Eight cities from Boston to Detroit: pack redesigns by local food brands, what to copy, 2027 trade shows, and the state packaging rules that follow you.',
  h1: ['CPG packaging design for', 'the East Coast and Midwest.'], area: cities(list),
  body: `<header class="hero sun"><div class="wrap"><p class="crumb"><a href="{{root}}locations">Locations</a> / United States</p>
<h1>CPG packaging design for <span class="box">the East Coast and Midwest.</span></h1>
<p class="sub">Eight cities, eight food stories you can learn from in ten minutes. We’re House of Pentool, a packaging and branding studio in India. We work with US founders remotely and don’t have an American office.</p>
${jump(list)}</div></header>

<section class="sec"><div class="wrap"><h2>City by city</h2><p class="lead">None of these brands are our clients. We chose them for what they teach. New York and Chicago have <a href="{{root}}locations/new-york">their</a> <a href="{{root}}locations/chicago">own pages</a>.</p>
<ol class="steps" style="margin-top:28px">
${c('boston', 'Boston: a skillet and a monkey', `Two Boston companies went for pictures over words in early 2026. Stone & Skillet, the English muffin baker, added a drawn skillet to its logo and brighter flavor colors, its first visual change in more than 12 years (${a('https://www.nosh.com/news/2026/marketing-fresh-looks-for-stone-junkless-teams-with-livvy-dunne', 'Nosh')}). Blue Monkey, the juice and coconut water brand, put a playful blue monkey and bigger fruit on its cans as it looked beyond West Coast stores (${a('https://www.bevnet.com/pr/2026/03/02/blue-monkey-beverage-debuts-rebrand-as-it-expands-nationally', 'BevNET')}).`, 'if your name contains a thing, draw the thing. It costs one illustration and gives people something to ask for when they can’t recall the name.')}
${c('philadelphia', 'Philadelphia: the good old logo', `Amoroso’s has baked rolls since 1904. For its June 2026 refresh it didn’t invent anything. It brought back a near-exact copy of its 1970s logo and kept the red and green (${a('https://www.snackandbakery.com/articles/115928-amorosos-baking-co-debuts-refreshed-brand-identity', 'Snack Food & Wholesale Bakery')}).`, 'before you pay for a new logo, open the drawer with the old ones. If you’re a newer brand, don’t fake this. A made-up “since” date fools nobody in South Philly.')}
${c('edison', 'Edison, New Jersey: Indian food goes mainstream', `Edison is where a lot of Indian food companies start, and Truly Indian is one of them. In June 2025 it showed new packs for its frozen naan inspired by hand-painted Indian street signs. By then it was in more than 1,300 stores (${a('https://www.nosh.com/pr/2025/06/04/truly-indian-brings-the-flavor-and-the-love-to-fancy-food-show-rebrand-reveal-from-our-kitchens-to-yours', 'Nosh')}). In nearby Union, Deep Indian Kitchen sells in over 21,000.`, 'you may have two shoppers. The one at Patel Brothers wants the weight, the price and proof it’s fresh. The one at Kroger needs to know what it is and what to eat it with. Truck-art lettering can charm both, as long as “garlic flatbread” sits right under “naan.” This is home ground for us, so come with samples.')}
${c('atlanta', 'Atlanta: dips that outgrew their label', `Yaza makes labneh, baba ghanouj and muhammara. In January 2026 it announced a redesign because the original packaging no longer matched the quality inside (${a('https://www.nosh.com/pr/2026/01/20/yaza-announces-refreshed-brand-identity-and-packaging-redesign', 'Nosh')}).`, 'with less familiar foods, the lid is your best teacher. Print the pronunciation, one serving idea and a photo of someone scooping it. The rim can carry the story, since shoppers see tubs from above.')}
${c('miami', 'Miami: flavor by can color', `Miami’s KEWE Energy Drink, founded in 2025, redesigned its five zero-sugar cans the next summer so each flavor has its own look within one family (${a('https://www.nosh.com/pr/2026/07/09/kewe-energy-drink-introduces-a-redesigned-can-system-across-its-zero-sugar-line', 'Nosh')}). Candela, a Dominican mamajuana rum brand based here, moved to a custom glass bottle in late 2025.`, 'a one-year-old brand redesigning already isn’t a failure. It’s cheap learning. Order short runs in year one and spend on glass molds only when you’re sure of the shape. If your buyers speak Spanish at home, write both languages from the start.')}
${c('minneapolis', 'Minneapolis: small brands next to General Mills', `Seven Sundays began selling muesli at farmers’ markets here and had reached 7,000 stores by June 2025, with Target and Costco among the newest (${a('https://www.spokesman.com/stories/2025/jun/04/in-the-land-of-cereal-minnesotas-breakfast-upstart', 'Spokesman-Review')}). Huxley, a Minnesota energy drink, swapped its national park art for fruit in November 2025 as it moved into more retailers.`, 'Huxley’s change is worth pinning up. Scenery tells people about you. Fruit tells them what they’ll taste. When you leave your home state, lead with the taste.')}
${c('cincinnati', 'Cincinnati: maroon, again', `Graeter’s ice cream refreshed its script logo in November 2025, went back to its maroon and added a crown, with flavor colors on the holiday pints (${a('https://www.dairyfoods.com/articles/98623-graeters-launches-brand-refresh', 'Dairy Foods')}). Earlier that year it had released an ice cream with another hometown name, Skyline Chili.`, 'a local partnership gets you press that ads can’t buy. Design the joint pack so each brand’s color gets a clear half. If both logos fight in the middle, neither wins.')}
${c('detroit', 'Detroit: everyone knows the bag', `Better Made has fried chips on the east side since 1930. Hour Detroit marked its 95th year in November 2025 and noted that almost all of the potatoes, seasoning and packaging come from Michigan (${a('https://www.hourdetroit.com/food-cuisine/better-made-95th-anniversary/', 'Hour Detroit')}). In the suburbs, Cooper Street Snacks tested new graphics and 71% of target shoppers preferred them.`, 'if your suppliers are local, that’s a front-of-pack line. “Michigan potatoes, Michigan bag” is short and hard to copy. Then test it the Cooper Street way, on real shoppers, before you print.')}
</ol></div></section>

<section class="sec sky"><div class="wrap split"><div><h2>What eight packs have in common</h2>
<p>Read them together and a pattern shows up. Most of them made flavor easier to see. Philadelphia and Cincinnati also reached into their own past. We didn’t find one that got there by taking the food off the pack.</p>
<p>That goes against the bare, pale look many startups choose. A quiet pack can work in a gift shop. In a Midwest supermarket freezer it tends to vanish.</p>
<p>Our rule of thumb: one thing to see from ten feet, one from three feet and one in the hand. For a naan that might be the color, the photo and the word “garlic.”</p></div>
<div><h2>Shows worth the ticket in 2027</h2><ul class="dots">
<li><strong>Sweets & Snacks Expo</strong>, May 18 to 20, Indianapolis. Within a day’s drive of Cincinnati, Detroit and Chicago.</li>
<li><strong>Summer Fancy Food Show</strong>, July 25 to 27, New York.</li>
<li><strong>Newtopia Now</strong>, September 14 to 16, Rosemont, Illinois.</li>
<li><strong>NACS Show</strong>, October 5 to 8, Atlanta. Convenience stores, so bring single-serve packs.</li></ul>
<p>Have final art eight to ten weeks before you ship samples.</p></div></div></section>

<section class="sec"><div class="wrap"><h2>Rules that cross state lines</h2>
<div class="scroll"><table class="lt"><thead><tr><th>Where</th><th>What to know</th></tr></thead><tbody>
<tr><th>Everywhere</th><td>FDA labels: product name, net weight, ingredients, allergens, Nutrition Facts, and your business name and place. Small companies selling under 100,000 units of a product a year can file for a nutrition panel exemption if they make no claims</td></tr>
<tr><th>Minnesota</th><td>Has a packaging producer law. Producers had to register from July 1, 2025. Sales restrictions start January 1, 2029</td></tr>
<tr><th>Maryland</th><td>Producer registration was due May 31, 2026</td></tr>
<tr><th>Maine</th><td>The law exists, and registration dates weren’t set as of June 2026</td></tr>
<tr><th>New York</th><td>Its packaging bill failed again in 2026. PFAS added on purpose is banned in paper food packs</td></tr>
</tbody></table></div>
<p style="max-width:72ch">These laws follow the sale, not your address. A Detroit company shipping to Minneapolis can be covered. Several states go easier on small producers, and the cut-offs differ, so look yours up before you assume either way.</p></div></section>

<section class="sec lime"><div class="wrap split l"><div><h2>Our hours and yours</h2></div><div>
<p>Eastern time is ten and a half hours behind India in winter and nine and a half in summer. Central is one hour more. We keep our evenings free for your mornings, so 8 or 9 am is the usual call.</p>
<p>In between, you leave notes on the artwork and we answer them overnight. A normal round takes a day, not a week.</p>
<p>You’ll handle two things we can’t do from here: stand at the press and walk the store. We’ll give you a checklist for both, and a list of angles to photograph.</p></div></div></section>`,
  faqs: [
    ['We sell Indian food. Should the pack say “Indian” in big letters?', 'Name the dish and describe it in plain English. “Butter paneer, creamy tomato curry” does more than the word “Indian.” Your shopper is choosing dinner, not a country.'],
    ['How do I know if my redesign is better before printing?', 'Put both versions in a photo of the real shelf and ask 30 shoppers to find your product. Time them. If the new one isn’t faster to find, keep working.'],
    ['Do we need separate packs for each state?', 'Usually not. One label can meet FDA rules everywhere. California is the exception to check, because of its date wording and warnings. See our Los Angeles page.'],
    ['Can you work with our co-packer?', 'Yes. We’ll need its dieline, film width and barcode placement rules. Loop us into one email with them and it saves a week of forwarding.'],
  ],
  sources: [
    { name: 'BevNET: Candela’s rebrand, December 2025', url: 'https://www.bevnet.com/pr/2025/12/03/rum-brand-candela-mamajuana-launches-full-rebrand' },
    { name: 'Refrigerated & Frozen Foods: Deep Indian Kitchen, February 2025', url: 'https://www.refrigeratedfrozenfood.com/articles/103238-5-questions-with-kiernan-laughlin-general-manager-of-deep-indian-kitchen' },
    { name: 'Minnesota Star Tribune: Huxley’s new cans, November 2025', url: 'https://www.startribune.com/huxley-energy-drink-rebrand-new-can-protein-survey-klodas-chs-food-aid-snap-alcohol-thc/601517379' },
    { name: 'Dairy Foods: Graeter’s and Skyline Chili', url: 'https://www.dairyfoods.com/articles/97908-graeters-teams-with-another-cincy-favorite-for-skyline-spice-ice-cream' },
    { name: 'Nosh: Cooper Street Snacks, September 2024', url: 'https://www.nosh.com/pr/2024/09/04/cooper-street-snacks-heightens-appeal-with-great-new-packaging' },
    { name: 'White & Case: state packaging laws, June 2026', url: 'https://www.whitecase.com/insight-alert/extended-producer-responsibility-epr-laws-new-supply-chain-compliance-requirement' },
    { name: 'FDA: small business nutrition labeling exemption', url: 'https://www.fda.gov/food/labeling-nutrition-guidance-documents-regulatory-information/small-business-nutrition-labeling-exemption-guide' },
    { name: 'NYSDEC: PFAS in food packaging', url: 'https://dec.ny.gov/environmental-protection/pollution-prevention/pfas-in-food-packaging' },
    { name: 'Packaging Dive: New York’s packaging bill, June 2026', url: 'https://www.packagingdive.com/news/new-york-epr-packaging-2026-fails-bottle-bill-dsny/822145/' },
    { name: 'Food Dive: 2027 trade show dates', url: 'https://www.fooddive.com/news/top-food-beverage-industry-trade-shows-2027/832232/' },
    { name: 'Time.is: clock changes in 2027', url: 'https://time.is/DST_2027' },
  ],
  checked: '29 December 2026',
  cta: ['What do people see from ten feet?', 'Send a shelf photo. We’ll tell you on a free call, and suggest the first thing we’d change.'],
  tools: ['us-packaging-epr-checker', 'nutrition-facts-label-generator', 'cpg-trade-spend-calculator', 'faire-wholesale-calculator'], toolsTitle: 'Free tools for US brands',
};
