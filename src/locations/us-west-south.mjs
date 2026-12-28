const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const jump = l => `<nav aria-label="Cities on this page"><ul class="tags" style="margin-top:22px">${l.map(([i, n]) => `<li><a class="tag" href="#${i}">${n}</a></li>`).join("")}</ul></nav>`;
const cities = l => l.map(([, name]) => ({ "@type": "City", name }));
const list = [['san-francisco', 'San Francisco and Oakland'], ['seattle', 'Seattle'], ['portland', 'Portland'], ['boulder-denver', 'Boulder and Denver'], ['dallas', 'Dallas'], ['houston', 'Houston'], ['san-diego', 'San Diego']];
const c = (id, h, p, q) => `<div class="card"><h3 id="${id}" style="scroll-margin-top:100px">${h}</h3>${p.map(x => `<p>${x}</p>`).join('')}<p><strong>Try this:</strong> ${q}</p></div>`;
export default {
  slug: 'us-west-south', city: 'US West and South', country: 'United States',
  line: 'Seattle Chocolate gave up its city, San Francisco Bay Coffee doubled down on its bridge.',
  title: 'Food Packaging Design for the US West and Texas',
  desc: 'Seven city guides from Seattle to Houston: when to keep your hometown on the pack, real 2025 and 2026 redesigns, state packaging laws and trade show dates.',
  h1: ['Food packaging design for', 'the US West and Texas.'],
  area: cities([['', 'San Francisco'], ['', 'Oakland'], ['', 'Seattle'], ['', 'Portland'], ['', 'Boulder'], ['', 'Denver'], ['', 'Dallas'], ['', 'Houston'], ['', 'San Diego']]),
  body: `<header class="hero rose"><div class="wrap"><p class="crumb"><a href="{{root}}locations">Locations</a> / United States</p>
<h1>Food packaging design for <span class="box">the US West and Texas.</span></h1>
<p class="sub">Should your city be on your pack? Two coffee-and-chocolate stories below give opposite answers, and both make sense. House of Pentool is a remote packaging studio in India with no US office.</p>
${jump(list)}</div></header>

<section class="sec"><div class="wrap split"><div><h2>One city took its name off</h2><h3 id="seattle" style="scroll-margin-top:100px">Seattle</h3>
<p>After 30 years, Seattle Chocolate became Maeve in 2025, named for an Irish warrior queen. The company said stores outside the Northwest had trouble selling it, because people don’t connect the city with chocolate (${a('https://www.foodnavigator.com/Article/2025/04/16/seattle-chocolate-rebrands-as-maeve-to-expand-appeal-beyond-its-hometown/', 'FoodNavigator')}).</p>
<p><strong>Try this:</strong> ask someone in Ohio what your city is known for. If your product isn’t in the answer, the name is doing you no favors. Seattle could sell coffee or salmon. Chocolate had to work harder.</p>
<p>One more local point. Washington’s packaging producer law set registration for July 1, 2026, so a Seattle brand has paperwork as well as artwork.</p></div>
<div><h2>The other leaned in</h2><h3 id="san-francisco" style="scroll-margin-top:100px">San Francisco and Oakland</h3>
<p>San Francisco Bay Coffee did the reverse in July 2026. The Golden Gate Bridge now stretches across the top third of every bag, fog changes color with the roast, and the white bags turned orange-red (${a('https://thedieline.com/san-francisco-bay-coffee-gets-a-fresh-coat-of-fog/', 'DIELINE')}).</p>
<p>It isn’t only a postcard. The fog tells you light from dark, which is what a coffee buyer needs.</p>
<p><strong>Try this:</strong> if you use a landmark, give it a job. Across the bay in Oakland or up in Marin, the same question applies: can your local symbol also carry the flavor, the strength or the size? Another San Francisco brand, Cheerie Lane Popcorn, went for blocks of color in 2026 and added a $5 single cob, a good way into a gift product.</p></div></div></section>

<section class="sec tint"><div class="wrap"><h2>Five more cities</h2><p class="lead">All real companies, none of them clients of ours. <a href="{{root}}locations/los-angeles">Los Angeles</a> and <a href="{{root}}locations/austin">Austin</a> have full pages.</p><div class="cards" style="margin-top:24px;grid-template-columns:repeat(auto-fill,minmax(min(100%,360px),1fr))">
${c('portland', 'Portland, Oregon', [`Bob’s Red Mill, the Oregon grain company, redesigned over 200 products in 2026. In its focus groups, shoppers found the right bag in nearly half the time (${a('https://www.packworld.com/trends/package-design/article/22968451/bobs-red-mill-refreshes-packaging-to-sharpen-shelf-navigation', 'Packaging World')}). It kept the mill drawing and Bob’s seal, and grouped products into color families.`, `Portland Cider, from Clackamas, put its zero-sugar True Brut into a 12-ounce six-pack in September 2026 with a new look, aiming at people who drink at home.`], 'if you have more than ten products, time a stranger finding one. A stopwatch is a better judge than a committee.')}
${c('boulder-denver', 'Boulder and Denver', [`This is natural-food country, and the packs are getting louder. Quinn, the Boulder pretzel brand, moved to brighter colors and simpler messages in July 2025 (${a('https://www.nosh.com/pr/2025/07/15/quinn-unveils-bold-new-look-reflecting-its-mission-and-momentum-new', 'Nosh')}). Bobo’s, founded in Boulder in 2003, announced its first major redesign since 2016 in March 2026 and added a bar to its boxes: PB&Js went from four to five and Oat Bites from five to six.`], 'values belong on the pack, after the flavor. Lead with “peanut butter pretzel” and let “regenerative” come second. If you’re adding a piece to the box, say so in big type. People assume the opposite.')}
${c('dallas', 'Dallas', [`Mooala, the organic plant milk maker, refreshed its whole line in December 2025 to make its ingredients and organic seal quicker to see. It’s stocked at Whole Foods, Target, Costco and Walmart (${a('https://perishablenews.com/dairy/mooala-introduces-updated-packaging-highlighting-organic-ingredients-and-brand-transparency/', 'Perishable News')}).`], 'when your ingredient list is short, print it large on the front. “Water, oats, salt” reads like a promise. With one design going to four very different stores, check it under Costco’s warehouse lights as well as in the dairy case.')}
${c('houston', 'Houston', [`Karbach Brewing updated four core beers in May 2026, Hopadillo and Love Street among them, with labels that finally look like one family. The new packs went to Houston, Austin, Dallas and San Antonio (${a('https://www.brewbound.com/pr/2026/05/13/karbach-brewing-co-unveils-fresh-look-for-fanfavorite-portfolio', 'Brewbound')}).`, `Hive Food Co., also from Houston, won $15,000 in H-E-B’s 2026 Quest for Texas Best.`], 'if each of your products was designed in a different year, lay them in a row. Pick the two things they’ll all share, such as logo position and border, and let the rest stay different.')}
${c('san-diego', 'San Diego', [`Suja started at farmers’ markets around San Diego County in 2012 and now runs from Oceanside with about 500 staff. In 2026 it kept building separate names for separate moods: Suja Organic for juice, Vive for shots and Slice for soda (${a('https://www.bevnet.com/pr/2026/02/25/suja-life-to-introduce-new-innovations-across-its-portfolio-of-brands-at-natural-products-expo-west-2026', 'BevNET')}).`], 'a wellness juice and a fun soda don’t belong under one logo. If your new idea would confuse your loyal buyers, give it its own name and look. If it wouldn’t, save the money.')}
</div></div></section>

<section class="sec sun"><div class="wrap"><h2>Which state wants what</h2><p class="lead">Four Western states already have a packaging producer law. Texas goes its own way.</p>
<div class="scroll"><table class="lt"><thead><tr><th>State</th><th>Packaging producer law</th><th>On the label</th></tr></thead><tbody>
<tr><th>California</th><td>Registration under SB 54 was due June 1, 2026. Under $1 million in state sales you can apply to be exempt</td><td>“BEST if Used by” wording since July 2026, no “sell by” for shoppers. Prop 65 warnings where needed</td></tr>
<tr><th>Oregon</th><td>In force. Registration was due July 1, 2025</td><td>Federal rules</td></tr>
<tr><th>Washington</th><td>Registration date July 1, 2026</td><td>Federal rules</td></tr>
<tr><th>Colorado</th><td>In force. Registration was due July 1, 2025, with enforcement from summer 2026</td><td>Federal rules</td></tr>
<tr><th>Texas</th><td>No such law on the list we checked</td><td>A 44-ingredient warning law is blocked in court for now</td></tr>
</tbody></table></div><p class="note">Small producers get lighter treatment in several states. The limits differ, so check each state where you sell.</p></div></section>

<section class="sec"><div class="wrap split"><div><h2>Calendar for 2027</h2><ul class="dots">
<li><strong>Winter FancyFaire</strong>, January 17 to 19, San Francisco</li>
<li><strong>Expo West</strong>, March 2 to 5, Anaheim, about two hours from San Diego</li>
<li><strong>PACK EXPO</strong>, September 27 to 29, Las Vegas. Machines, film, pouches and people who answer technical questions</li>
<li><strong>National Frozen & Refrigerated Foods convention</strong>, October 9 to 12, San Diego</li></ul>
<p>For Expo West, our cut-off for new artwork is mid-January. After that we’d do a good mock-up and print later.</p></div>
<div><h2>Working across the date line</h2>
<p>Texas is the easier end for us: 8 am in Dallas is 7:30 pm here in winter. For Pacific time we meet in your evening, which is our next morning.</p>
<p>So a Seattle founder might send notes at 6 pm, talk to us at 8 pm and find a new version the next morning. It suits people with day jobs, and many founders have one.</p>
<p>We’ll need your dieline, a shelf photo and the names of the two stores you want most. Those three tell us more than a 20-page brief.</p></div></div></section>`,
  faqs: [
    ['Should I keep my city in my brand name?', 'Keep it if strangers connect the place with your product, or if you only plan to sell nearby. Think again if buyers in other states ask what the city has to do with it.'],
    ['Do I have to register in every state with a packaging law?', 'Only where you sell covered packaging and count as the producer. Many states work through one organization, the Circular Action Alliance, so ask it which forms apply to you.'],
    ['Is a compostable pouch a good idea in the West?', 'Only if your buyers can compost it. Many can’t. Check what the city collects, and compare it with a simple recyclable pack before you pay extra.'],
    ['How do Texas and California labels differ?', 'California controls date wording and may need a Prop 65 warning. Texas follows federal rules while its ingredient warning law is tied up in court.'],
  ],
  sources: [
    { name: 'White & Case: state packaging laws, June 2026', url: 'https://www.whitecase.com/insight-alert/extended-producer-responsibility-epr-laws-new-supply-chain-compliance-requirement' },
    { name: 'Mayer Brown: SB 54 deadlines and exemption', url: 'https://www.mayerbrown.com/en/insights/publications/2026/06/californias-sb-54-epr-regulations-take-effect-key-deadlines-and-compliance-obligations-for-producers' },
    { name: 'California Department of Food and Agriculture: food date labels', url: 'https://www.cdfa.ca.gov/is/foodrecovery/fooddatelabeling' },
    { name: 'Haynes Boone: warnings on Texas food labels', url: 'https://www.haynesboone.com/news/alerts/whats-happening-with-warnings-on-texas-food-labels' },
    { name: 'Nosh: Cheerie Lane Popcorn, April 2026', url: 'https://www.nosh.com/pr/2026/04/27/cheerie-lane-popcorn-unveils-brand-refresh-with-new-packaging-individualserve-cob-format-and-tightened-lineup-for-2026' },
    { name: 'Brewbound: Portland Cider’s True Brut, September 2026', url: 'https://www.brewbound.com/pr/2026/09/03/portland-ciders-true-brut-gets-a-fresh-look-and-a-new-sixpack' },
    { name: 'Nosh: Bobo’s, March 2026', url: 'https://www.nosh.com/pr/2026/03/11/bobos-brings-more-bites-bolder-brights-and-two-new-flavors-to-the-snack-aisle' },
    { name: 'Shelby Report: Quest for Texas Best 2026', url: 'https://theshelbyreport.com/2026/10/12/sol-dias-ice-cream-wins-grand-prize-in-h-e-bs-2026-quest-for-texas-best/' },
    { name: 'San Diego Business Journal: Suja Life', url: 'https://www.sdbj.com/?p=96537' },
    { name: 'Food Dive: 2027 trade show dates', url: 'https://www.fooddive.com/news/top-food-beverage-industry-trade-shows-2027/832232/' },
    { name: 'Time.is: clock changes in 2027', url: 'https://time.is/DST_2027' },
  ],
  checked: '29 December 2026',
  cta: ['Keep the city or drop it?', 'Tell us your name, your product and where you want to sell. We’ll give you a straight answer on a free call.'],
  tools: ['us-packaging-epr-checker', 'us-food-label-checklist', 'thumbnail-test', 'cpg-velocity-calculator'], toolsTitle: 'Free tools for US brands',
};
