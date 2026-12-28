const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const jump = l => `<nav aria-label="Cities on this page"><ul class="tags" style="margin-top:22px">${l.map(([i, n]) => `<li><a class="tag" href="#${i}">${n}</a></li>`).join("")}</ul></nav>`;
const cities = l => l.map(([, name]) => ({ "@type": "City", name }));
const list = [['sydney', 'Sydney'], ['melbourne', 'Melbourne'], ['auckland', 'Auckland'], ['kuala-lumpur', 'Kuala Lumpur'], ['jakarta', 'Jakarta'], ['bangkok', 'Bangkok'], ['colombo', 'Colombo'], ['kathmandu', 'Kathmandu'], ['dhaka', 'Dhaka']];
const c = (id, h, p, q) => `<div class="card"><h3 id="${id}" style="scroll-margin-top:100px">${h}</h3><p>${p}</p><p><strong>Take this home:</strong> ${q}</p></div>`;
export default {
  slug: 'asia-pacific', city: 'Asia-Pacific cities', country: 'Regions',
  line: 'A ten-taka honey sachet in Dhaka, a honeyeater on Sydney juice and Wai Wai’s day in court.',
  title: 'Packaging Design in Asia-Pacific: Sydney to Dhaka',
  desc: 'Nine Asia-Pacific cities, nine lessons: Sydney juice, Jakarta noodles, Dhaka honey sachets and more, with label rules for each country and 2027 show dates.',
  h1: ['Packaging design for', 'Asia-Pacific brands.'], area: cities(list),
  body: `<header class="hero"><div class="wrap"><p class="crumb"><a href="{{root}}locations">Locations</a> / Asia-Pacific</p>
<h1>Packaging design for <span class="box">Asia-Pacific brands.</span></h1>
<p class="sub">From ten-taka sachets to twelve-dollar juice, this region sells the same kinds of food at wildly different pack sizes. House of Pentool is an Indian packaging studio working remotely across it. Our only base is India.</p>
${jump(list)}</div></header>

<section class="sec"><div class="wrap split l"><div><h2>Pick the pack size before the design</h2></div><div>
<p>In Sydney you sell a bottle. In Dhaka or Jakarta you may sell a spoonful. That single decision changes the print method, the amount of text you can fit and what a shopper sees first.</p>
<p>So we ask for the price before the logo. What coin or note does your buyer pay with? How long does the pack last at home? A sachet has room for a brand name, a picture and a price. A 500 ml bottle has room for a story as well. Trying to put the bottle’s front on the sachet is the most common mistake we’d warn you about.</p>
<p>For Singapore, read the <a href="{{root}}locations/singapore">full page</a>. Nine other cities follow.</p></div></div></section>

<section class="sec sun"><div class="wrap"><h2>South Asia: small packs, big names</h2><p class="lead">The brands on this page aren’t our clients.</p><div class="cards" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr))">
${c('dhaka', 'Dhaka', `Khaas Food, a Dhaka company with 24 outlets, launched an 8 g honey sachet in November 2025 for ten taka, about a teaspoon, in front of more than 100 distributors. Dabur is said to hold around 70% of the honey market (${a('https://futurestartup.com/2025/11/19/khaas-food-launches-tk-10-honey-sachet-signals-ambitious-retail-push/', 'Future Startup')}).`, 'you don’t have to beat the leader’s jar. You can offer the first taste. On a sachet that size, use one word and one picture, and check that the opening notch doesn’t cut through either.')}
${c('kathmandu', 'Kathmandu', `Wai Wai is the noodle everyone knows. For its 40th year CG Foods, which has its headquarters in Kathmandu, launched Wai Wai Classic in April 2026, a 75 g pack at 30 rupees (${a('https://www.sharesansar.com/newsdetail/cg-foods-launches-wai-wai-classic-to-celebrate-40-years-of-iconic-brand-2026-04-24', 'ShareSansar')}). Two years earlier Nepal’s Supreme Court told a rival to stop copying its trademark and recall lookalike packs.`, 'if you’re well known, register the look as well as the name. If you’re new, keep far away from the leader’s colours. A recall costs more than a proper design ever will.')}
${c('colombo', 'Colombo', `At its July 2026 meeting in the city, the Colombo Tea Traders’ Association said the industry should put its effort into added value and premium branding. In plain terms, that means selling packs with a name on them and less bulk. Coconut is moving the same way. Sri Lanka’s Wichy commissioned what it called South Asia’s first Tetra Recart R2 line in January 2026 (${a('https://www.ft.lk/business/Sri-Lanka-makes-packaging-history-with-Tetra-Recart/34-787004', 'Daily FT')}).`, '“Pure Ceylon” is on hundreds of boxes. Go one level deeper: the estate, the height, the week it was picked. Then choose a box that feels different in the hand, because tea is often a gift.')}
</div></div></section>

<section class="sec tint"><div class="wrap"><h2>South-East Asia: colour codes and lighter bottles</h2><div class="cards" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr))">
${c('jakarta', 'Jakarta', `Three refreshes here in a year. Mie Kremezz went yellow for mild and red for spicy, with a chicken mascot, in late 2025. Dua Kelinci relaunched its peanut packs in February 2026 for younger buyers. V-Soy cleaned up its cartons in May 2026 after people said the old ones were too busy (${a('https://www.fortuneidn.com/news/16-tahun-di-indonesia-v-soy-ganti-desain-kemasan-00-3bbtz-7jy1m6', 'Fortune Indonesia')}).`, 'copy V-Soy’s method. It tested several designs with shoppers and printed the winner. And use yellow and red the way Mie Kremezz did, because children can sort them before they can read.')}
${c('kuala-lumpur', 'Kuala Lumpur', `Red Eagle cooking oil, sold since 1976, relaunched at a mall in Kepong in January 2026. The logo is fresher, and the 500 g bottle uses 40% less plastic (${a('https://www.freemalaysiatoday.com/category/leisure/2026/01/18/red-eagle-the-cooking-oil-you-grew-up-with-undergoes-a-glow-up', 'Free Malaysia Today')}).`, 'a lighter bottle can feel cheap in the hand. Tell people why it’s lighter, right on the shoulder of the pack, with the number. Otherwise they’ll think you’re giving them less oil.')}
${c('bangkok', 'Bangkok', `SAPPE, whose Mogu Mogu drink sells in over 100 countries, showed a new design for Sappe Beauti at THAIFEX in Bangkok in May 2026, aimed at Gen Z (${a('https://www.sappe.com/en/sappe-showcases-innovation-at-thaifex-2026-with-funniverse-concept-launches-global-mogu-mogu-campaign-and-unveils-new-look-for-sappe-beauti-reinforcing-three-strategic-pillars-for-s/', 'SAPPE')}). The show returns to IMPACT from 25 to 29 May 2027.`, 'Thai snack design is full of life, so a timid pack disappears. Make the texture visible. Jelly, crunch and fizz can all be drawn, and a buyer from any country will understand them at a trade stand.')}
</div></div></section>

<section class="sec sky"><div class="wrap"><h2>Australia and New Zealand: character on the shelf</h2><div class="cards" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr))">
${c('sydney', 'Sydney', `Nectar Cold Pressed, from Brookvale on the northern beaches, kept its flavour colours in December 2025 and added a mascot, a bird called the Eastern Honeyeater, plus the line “Alive with Energy” (${a('https://www.packagingnews.com.au/design/nectar-cold-pressed-updates-brand-and-packaging', 'Packaging News')}).`, 'choose a mascot with a reason. A honeyeater drinks nectar, so the name explains the bird. If you need a paragraph to explain yours, pick another animal.')}
${c('melbourne', 'Melbourne', `Lard Ass Butter, made down the coast in Ocean Grove, asked Melbourne’s Studio Guild for help in 2025 because shoppers didn’t understand its flavoured butters. The new packs spell the flavours out (${a('https://www.packagingnews.com.au/design/studio-guild-revamps-lard-ass-packaging', 'Packaging News')}).`, 'a cheeky name earns a smile, and then the pack has to explain itself. Test it: can a stranger tell you what’s inside and how to use it? APPEX, the big packaging show held every three years, is in the city from 16 to 19 March 2027.')}
${c('auckland', 'Auckland', `Everblue, made in Auckland, changed its packs to a sky blue when it entered Coles in Australia in 2023, so it would be seen on a new shelf (${a('https://www.packagingnews.com.au/markets/health-and-wellness/nz-brand-refreshes-look-for-coles-rollout', 'Packaging News')}). Foodtech Packtech comes to Auckland Showgrounds from 21 to 23 September 2027.`, 'crossing the Tasman is a new launch, not an extension. Get photos of the Australian shelf first. The colour that stands out in Ponsonby may be the category’s default in Perth.')}
</div></div></section>

<section class="sec"><div class="wrap"><h2>Label rules, country by country</h2>
<div class="scroll"><table class="lt"><thead><tr><th>Country</th><th>What our sources say</th></tr></thead><tbody>
<tr><th>Australia</th><td>Nutrition information, percentages of key and allergenic ingredients, and a true country-of-origin statement that includes how much is Australian</td></tr>
<tr><th>New Zealand</th><td>Supplier’s contact details on all food, metric weight, and origin labels for certain foods. Shares a food standards code with Australia</td></tr>
<tr><th>Malaysia</th><td>Bahasa Malaysia or English. Name, ingredients, net quantity, nutrition, origin and importer. Meat and animal products need halal certification from a body JAKIM accepts</td></tr>
<tr><th>Indonesia</th><td>Bahasa Indonesia, printed on the pack or added before it’s sold. Halal certification has been required for food and drink since October 2024. Check how that applies to imports</td></tr>
<tr><th>Thailand</th><td>A 2024 notification updated prepacked food labels. Stock with the old labels could be sold only until 18 July 2026</td></tr>
<tr><th>Sri Lanka</th><td>Fizzy drinks, ready-to-serve drinks and juices show sugar content with a colour code</td></tr>
<tr><th>Bangladesh</th><td>Expiry date on food packs, and country of origin in large lettering that can’t be rubbed off</td></tr>
<tr><th>Nepal</th><td>The guide we read covers shipping marks and not food labels, so ask a local importer or the food department</td></tr>
</tbody></table></div><p class="note">This is a starting list from trade guides. Have the final label checked by someone in the country.</p></div></section>

<section class="sec lime"><div class="wrap split"><div><h2>Exporting from India to these markets</h2>
<p>If you already sell in India, don’t ship the Indian pack with a sticker and hope. Three things nearly always change: the language, the date format and the claims you’re allowed to make.</p>
<p>What can stay is your main colour, your logo and the photo style. Keep those identical and you’ll look like one company everywhere, even when the backs differ.</p>
<p>Start with two countries that share something. Malaysia and Singapore both accept English. Australia and New Zealand share food standards. Nepal and Bangladesh know Indian brands already.</p></div>
<div><h2>When we’re awake</h2>
<p>Colombo is on our clock. Kathmandu is 15 minutes ahead and Dhaka half an hour. Working together feels local.</p>
<p>Bangkok and Jakarta are an hour and a half ahead, Kuala Lumpur two and a half. Sydney and Melbourne are four and a half to five and a half, so we talk in your afternoon. Auckland is the stretch at six and a half to seven and a half.</p>
<p>You’ll need a local reader for the language, a shelf photo and the importer’s details. If we can’t find a proper font for your script, we’ll tell you and won’t fake it.</p></div></div></section>`,
  faqs: [
    ['Can we launch with a sachet and add a bottle later?', 'Yes, and it’s a good way to earn trial. Design both on day one so the sachet looks like the bottle’s younger sibling. Print only the sachet until people come back for more.'],
    ['Do we need halal certification for vegetarian food in Malaysia?', 'Our source says it’s voluntary for general plant-based food there and compulsory for meat and animal products. Many shoppers still look for the logo, so ask your importer what sells.'],
    ['Which country is easiest for an Indian brand?', 'Nepal and Bangladesh are close and know Indian tastes. English works on labels in Malaysia and Singapore. The best answer is usually the one where you already know a reliable distributor.'],
    ['Do you design in Thai, Sinhala or Bangla?', 'We can design with those scripts using professional fonts, alongside a native reader who checks every line. We won’t sign off a language we can’t read ourselves.'],
  ],
  sources: [
    { name: 'CG Foods: company page', url: 'https://chaudharygroup.com/foods' },
    { name: 'Business 360: Nepal’s Supreme Court on Wai Wai, August 2024', url: 'https://www.b360nepal.com/detail/23235/apex-court-orders-current-noodles-to-cease-imitating-wai-wai-tm-2024-Aug-18-191700' },
    { name: 'Daily FT: Colombo Tea Traders’ Association, July 2026', url: 'https://www.ft.lk/front-page/CTTA-s-132nd-AGM-charts-new-course-for-Ceylon-Tea-through-quality-value-and-resilience/44-795094' },
    { name: 'Kontan: Mie Kremezz refresh, November 2025', url: 'https://industri.kontan.co.id/news/fks-food-siapkan-brand-refresh-mie-kremezz-guna-perkuat-penetrasi-di-pasar-snack-anak' },
    { name: 'Infobank: Dua Kelinci’s new packs, February 2026', url: 'https://infobanknews.com/transformasi-kemasan-jadi-senjata-baru-dua-kelinci-tingkatkan-penjualan/' },
    { name: 'THAIFEX Anuga Asia 2027', url: 'https://thaifex-anuga.com/' },
    { name: 'APPEX 2027, Melbourne', url: 'https://www.foodanddrinkbusiness.com.au/yafevent/appex-2027' },
    { name: 'Foodtech Packtech 2027, Auckland', url: 'https://www.foodprocessing.com.au/events/foodtech-packtech-2-27-5192' },
    { name: 'US Department of Commerce: Australia labelling', url: 'https://www.trade.gov/country-commercial-guides/australia-labelingmarking-requirements' },
    { name: 'US Department of Commerce: New Zealand labelling', url: 'https://www.trade.gov/country-commercial-guides/new-zealand-labelingmarking-requirements' },
    { name: 'ChemLinked: Malaysia food rules', url: 'https://food.chemlinked.com/foodpedia/malaysia-food-regulation' },
    { name: 'US Department of Commerce: Indonesia labelling', url: 'https://www.trade.gov/country-commercial-guides/indonesia-labelingmarking-requirements' },
    { name: 'US Department of Commerce: Indonesia’s halal deadlines', url: 'https://www.trade.gov/market-intelligence/indonesian-halal-product-assurance-product-scope' },
    { name: 'US Department of Commerce: Thailand labelling', url: 'https://www.trade.gov/country-commercial-guides/thailand-labelingmarking-requirements' },
    { name: 'US Department of Commerce: Sri Lanka labelling', url: 'https://www.trade.gov/country-commercial-guides/sri-lanka-labeling-marking-requirements' },
    { name: 'US Department of Commerce: Bangladesh labelling', url: 'https://www.trade.gov/country-commercial-guides/bangladesh-labelingmarking-requirements' },
    { name: 'US Department of Commerce: Nepal labelling', url: 'https://www.trade.gov/country-commercial-guides/nepal-labeling-and-marking-requirements' },
  ],
  checked: '29 December 2026',
  cta: ['What does your smallest pack cost?', 'Tell us the price and the country. We’ll start from there on a free call.'],
  tools: ['dieline-generator', 'barcode-generator', 'thumbnail-test', 'margin-chain-calculator'], toolsTitle: 'Tools that work in any country',
};
