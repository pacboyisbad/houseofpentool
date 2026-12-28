const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const jump = l => `<nav aria-label="Cities on this page"><ul class="tags" style="margin-top:22px">${l.map(([i, n]) => `<li><a class="tag" href="#${i}">${n}</a></li>`).join("")}</ul></nav>`;
const cities = l => l.map(([, name]) => ({ "@type": "City", name }));
const list = [['abu-dhabi', 'Abu Dhabi'], ['jeddah', 'Jeddah'], ['dammam', 'Dammam'], ['doha', 'Doha'], ['kuwait-city', 'Kuwait City'], ['muscat', 'Muscat'], ['manama', 'Manama']];
const c = (id, h, body) => `<div class="card"><h3 id="${id}" style="scroll-margin-top:100px">${h}</h3>${body}</div>`;
export default {
  slug: 'gulf', city: 'Gulf cities', country: 'Regions',
  line: 'Seven Gulf cities, one Arabic front panel and six slightly different back labels.',
  title: 'Packaging Design for Gulf Brands: Abu Dhabi to Manama',
  desc: 'A packaging guide to seven Gulf cities: what local food brands changed, who makes the packs, and label rules for Qatar, Kuwait, Oman and Bahrain.',
  h1: ['Packaging design for', 'Gulf food brands.'], area: cities(list),
  body: `<header class="hero lime"><div class="wrap"><p class="crumb"><a href="{{root}}locations">Locations</a> / Gulf</p>
<h1>Packaging design for <span class="box">Gulf food brands.</span></h1>
<p class="sub">A sauce that sells in Jeddah can usually sell in Doha with a new back label. This page shows what differs from city to city. House of Pentool is a packaging studio in India working remotely, with no Gulf office.</p>
${jump(list)}</div></header>

<section class="sec"><div class="wrap split l"><div><h2>Plan one front and many backs</h2></div><div>
<p>Most of the Gulf reads the same way: Arabic first, dates printed clearly, ingredients in order. So design the front panel once and treat the back as a part you can swap.</p>
<p>What does change is the importer’s name, the registration and a few warnings. Leave a blank block of about a quarter of the back panel for those. Our advice is to keep the country details on one printing plate, so moving into a new market costs you one plate and not a redesign.</p>
<p>We’ve written full guides to <a href="{{root}}locations/dubai">Dubai</a>, <a href="{{root}}locations/sharjah">Sharjah</a> and <a href="{{root}}locations/riyadh">Riyadh</a>. The seven cities below are the next stops.</p></div></div></section>

<section class="sec tint"><div class="wrap"><h2>Seven cities, one useful thing about each</h2><p class="lead">These are news items, not our projects.</p><div class="cards" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,380px),1fr))">
${c('abu-dhabi', 'Abu Dhabi', `<p>The big story here is size. In May 2025 five UAE names, Al Ain Farms, Marmum, Al Ajban Chicken, Golden Eggs and Saha, came together as Al Ain Farms Group. The group has since agreed to buy about 3,500 tonnes a year of UAE-made plastic for its caps and closures (${a('https://www.zawya.com/en/press-release/companies-news/al-ain-farms-group-and-borouge-scale-uae-made-packaging-tda9xb7u', 'Zawya')}).</p><p>The shops have merged too. ADCOOP now covers seven retail names, among them Abu Dhabi Coop, Earth and Mega Mart.</p><p><strong>For your pack:</strong> this is the emirate with a nutrition grade. Nutri-Mark runs from a green A to a red E, and shoppers can scan it in the TAMM app. FoodNavigator reported in June 2026 that it wasn’t compulsory yet. Work out your grade before you choose a front-panel layout, because an A deserves space and an E changes the plan.</p>`)}
${c('jeddah', 'Jeddah', `<p>Jeddah hosted the Saudi food trade in September 2026, when the Saudifood Show and Saudifood Manufacturing shared the Jeddah Superdome with over 1,000 exhibitors from more than 95 countries (${a('https://www.arabnews.pk/saudi-arabia/jeddah-food-shows-connect-saudi-firms-with-global-markets-3002590', 'Arab News')}).</p><p>It’s also a factory town. Arab News puts more than 3,000 factories in the city’s industrial zones.</p><p><strong>For your pack:</strong> with that many samples on show, a buyer holds yours for seconds. Put the product name, the flavour and the shelf life where a thumb won’t cover them. Then make a sample size with the same front as the real pack, so they recognise it later in a store.</p>`)}
${c('dammam', 'Dammam', `<p>If you need something printed, look east. NAPCO National is based in Dammam and lists pouches, barrier film, cartons, labels, sleeves, cups and PET bottles in one catalogue (${a('https://gulfoodmanufacturing.com/exhibitors/napco-national', 'Gulfood Manufacturing')}).</p><p>PepsiCo finished a SR300 million expansion of its plant here in 2025. It says all its potatoes are Saudi and 70% of its main packaging is sourced locally.</p><p><strong>For your pack:</strong> ask your supplier for a pouch and a carton quote from the same house. Matching a colour across film and board is much easier when one team owns both presses. We’d still ask for a printed proof on each material.</p>`)}
${c('doha', 'Doha', `<p>Baladna shows how far a pack can move a dairy. It launched Qatar’s first locally made white cheese in long-life cartons, a 500 ml slim pack in which the cheese goes in as liquid and sets inside (${a('https://www.sig.biz/en/media/press-releases/baladna-launches-white-cheese-innovation-in-aseptic-carton-packs-in-qatar-with-unique-filling-technology-from-sig', 'SIG, 2023')}). At that time the company already had more than 250 products.</p><p><strong>For your pack:</strong> Qatar accepts Arabic stickers, but production and expiry dates have to be printed by the maker. If you’re shipping from India, get the date coding right at the factory. Nobody can fix it at Hamad Port.</p>`)}
${c('kuwait-city', 'Kuwait City', `<p>In February 2025 Kuwait Dairy Company refreshed KDCow with a new logo, the line “Home of Fresh Milk” and colour codes that help people find the right product. The brand’s blue stayed in the middle of it all (${a('https://kuwaittimes.com/article/24198/business/kdcow-unveils-brand-refresh-reinforcing-commitment-to-freshness-and-local-agriculture', 'Kuwait Times')}).</p><p><strong>For your pack:</strong> copy the order of work. Decide the one colour that never changes, then hand out the others by type. Kuwait’s rules also ask for the source of any animal fat and a batch number, so allow two more lines than you would for Oman.</p>`)}
${c('muscat', 'Muscat', `<p>On 22 November 2026 Oman Flour Mills, a milling company from 1977, became Atyab Group, a name that covers poultry, feed and food as well as flour (${a('https://www.omanobserver.om/article/1200057/business/economy/oman-flour-mills-launches-new-corporate-identity', 'Oman Observer')}).</p><p><strong>For your pack:</strong> a name that describes your first product will hold back your fifth. If you’re called something like Muscat Spice Mills and you’re about to sell sauces, keep the old name on the spices and test a wider one on the new line. In Oman, 44 food types have fixed shelf-life limits, so check yours before choosing a pack size.</p>`)}
${c('manama', 'Manama', `<p>Awal Dairy, based in Manama, started in 1963 as the country’s first dairy company. It now makes juice and ice cream too and has branches in Saudi Arabia and Kuwait. Arla said in November 2025 that it would put €50.9 million into its Bahrain site and raise capacity by 30% (${a('https://www.newsofbahrain.com/business/121363.html', 'Daily Tribune')}).</p><p><strong>For your pack:</strong> Bahrain can approve English-only labels case by case for small test runs. That makes it a sensible first stop for an Indian brand with export stock already printed. Ask for the approval in writing, and use the test to learn which Arabic wording shoppers find natural.</p>`)}
</div></div></section>

<section class="sec sun"><div class="wrap"><h2>Label rules by country</h2>
<div class="scroll"><table class="lt"><thead><tr><th>Country</th><th>Language</th><th>Watch for</th></tr></thead><tbody>
<tr><th>UAE</th><td>Arabic, or Arabic with English</td><td>Label approval before sale. One set of dates only</td></tr>
<tr><th>Saudi Arabia</th><td>Arabic, and other languages must match it</td><td>Separate standards for nutrition and for claims</td></tr>
<tr><th>Qatar</th><td>Arabic, or Arabic with English. Stickers accepted</td><td>Dates can’t be added by sticker</td></tr>
<tr><th>Kuwait</th><td>Arabic must be there. More languages are fine</td><td>Animal fat source, batch number, storage advice</td></tr>
<tr><th>Oman</th><td>Arabic, or Arabic with English. Stickers accepted</td><td>Shelf-life limits on 44 products</td></tr>
<tr><th>Bahrain</th><td>Arabic, or Arabic with English</td><td>English-only possible for small market tests</td></tr>
</tbody></table></div>
<p>Everywhere, plan for the product name, ingredients in descending order, metric weight, production and expiry dates, country of origin and the maker’s name and address. Name your fats and oils exactly. “Vegetable oil” may get a question at customs.</p>
<p>Sweetened drinks pay by sugar content in the UAE and Saudi Arabia since January 2026. Our <a href="{{root}}locations/dubai">Dubai</a> and <a href="{{root}}locations/riyadh">Riyadh</a> pages give the rates.</p></div></section>

<section class="sec"><div class="wrap split"><div><h2>A sensible order to enter</h2>
<p>There’s no perfect route, so take this as our opinion. Start where you already have a person: a cousin with a store in Kuwait beats a cold email to a Riyadh distributor.</p>
<p>If you have nobody, Bahrain is small and lets you test. The UAE gives you the biggest trade show. Saudi Arabia is where volume is, and it’s also where an Arabic front panel matters most.</p>
<p>Don’t print for all six at once. Print the front for everyone and the back for two, then let sales pick the third.</p></div>
<div><h2>How we work with Gulf teams</h2>
<p>Saudi Arabia, Qatar, Kuwait and Bahrain are two and a half hours behind India. The UAE and Oman are an hour and a half behind. Nobody changes clocks, so a weekly call stays put.</p>
<p>We draw Arabic and English together, using Arabic fonts made for packaging. Your translator or ours writes the text, and a native reader on your team signs it off.</p>
<p>Weekends differ from India’s, so we agree in the first week which days are for calls and which are for quiet work.</p></div></div></section>`,
  faqs: [
    ['Can we ship the same pack to all Gulf countries?', 'You can share the front. The back needs each importer’s details, and Kuwait asks for a few items the others don’t. A multi-country back panel works on larger packs if every importer agrees to it.'],
    ['How much shelf life should be left when goods land?', 'It depends on the product and the country, and importers often ask for more than the law does. Get the number from your importer and count back from the ship’s arrival, not from the day it leaves.'],
    ['We only have an English label. Where can we start?', 'Bahrain may approve English-only stock for a small market test. Qatar and Oman accept Arabic stickers. For anything bigger, print Arabic properly.'],
    ['Do you have a team in the Gulf?', 'No. We’re in India and work by video call and courier. You’ll need a local person for registration, press checks and store visits.'],
  ],
  sources: [
    { name: 'Gulf News: five brands join Al Ain Farms Group, May 2025', url: 'https://gulfnews.com/business/retail/uae-made-dairy-poultry-juice-egg-brands-merge-under-al-ain-farms-group-1.500133923' },
    { name: 'Abu Dhabi Media Office: ADCOOP rebrand', url: 'https://mediaoffice.abudhabi/en/economy/mair-group-rebrands-abu-dhabi-cooperative-society-adcoop-merging-seven-leading-brands-under-single-identity' },
    { name: 'FoodNavigator: Nutri-Mark goes digital, June 2026', url: 'https://www.foodnavigator.com/Article/2026/06/23/uaes-nutri-mark-nutrition-labelling-system-goes-digital/' },
    { name: 'Arab News: Saudi food factories and Jeddah, January 2026', url: 'https://www.arabnews.pk/node/2630939' },
    { name: 'Arab News: PepsiCo’s Dammam plant, July 2025', url: 'https://www.arabnews.com/node/2610172/business-economy' },
    { name: 'Gulfood: Awal Dairy', url: 'https://www.gulfood.com/exhibitors/awal-dairy-company-wll' },
    { name: 'US Department of Commerce: Qatar labelling', url: 'https://www.trade.gov/country-commercial-guides/qatar-labelingmarking-requirements' },
    { name: 'US Department of Commerce: Kuwait labelling', url: 'https://www.trade.gov/country-commercial-guides/kuwait-labelingmarking-requirements' },
    { name: 'US Department of Commerce: Oman labelling', url: 'https://www.trade.gov/country-commercial-guides/oman-labeling-and-marking-requirements' },
    { name: 'US Department of Commerce: Bahrain labelling', url: 'https://www.trade.gov/country-commercial-guides/bahrain-labeling-and-marking-requirements' },
    { name: 'US Department of Commerce: UAE labelling', url: 'https://www.trade.gov/knowledge-product/united-arab-emirates-labelingmarking-requirements' },
    { name: 'SFDA: conditions for food clearance (PDF)', url: 'https://sfda.gov.sa/sites/default/files/2025-04/ConditionsRequirementsFoodClearanceE.pdf' },
  ],
  checked: '29 December 2026',
  cta: ['Which Gulf country is first?', 'Tell us the product and where your contact is. We’ll tell you what the pack needs on a free call.'],
  tools: ['gulf-shelf-life-checker', 'uae-food-label-checklist', 'noon-profit-calculator-uae', 'dieline-generator'], toolsTitle: 'Free tools for Gulf sellers',
};
