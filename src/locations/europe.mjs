const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const jump = l => `<nav aria-label="Cities on this page"><ul class="tags" style="margin-top:22px">${l.map(([i, n]) => `<li><a class="tag" href="#${i}">${n}</a></li>`).join("")}</ul></nav>`;
const cities = l => l.map(([, name]) => ({ "@type": "City", name }));
const list = [['berlin', 'Berlin'], ['hamburg', 'Hamburg'], ['paris', 'Paris'], ['milan', 'Milan'], ['barcelona', 'Barcelona'], ['madrid', 'Madrid'], ['copenhagen', 'Copenhagen'], ['stockholm', 'Stockholm'], ['dublin', 'Dublin'], ['antwerp', 'Antwerp'], ['warsaw', 'Warsaw']];
const c = (id, h, p, q) => `<h3 id="${id}" style="scroll-margin-top:100px">${h}</h3><p>${p}</p><p><strong>For your pack:</strong> ${q}</p>`;
export default {
  slug: 'europe', city: 'European cities', country: 'Regions',
  line: 'A TV tower on Berlin beer, Milan’s ice-blue panettone and three countries with three bin symbols.',
  title: 'Packaging Design for Food Brands in Europe',
  desc: 'Eleven European cities from Dublin to Warsaw: local redesigns, what they teach small brands, EU packaging dates and sorting symbols country by country.',
  h1: ['Packaging design for', 'food brands in Europe.'], area: cities(list),
  body: `<header class="hero white"><div class="wrap"><p class="crumb"><a href="{{root}}locations">Locations</a> / Europe</p>
<h1>Packaging design for <span class="box">food brands in Europe.</span></h1>
<p class="sub">One market, many languages and a surprising number of recycling symbols. This guide covers eleven cities and the rules that link them. House of Pentool is a studio in India. We work remotely and have no European office.</p>
${jump(list)}</div></header>

<section class="sec sky"><div class="wrap"><h2>Start with the bin</h2>
<p class="lead">The EU’s packaging regulation, PPWR, has applied since 12 August 2026. A shared sorting label is coming, but it isn’t here yet. Until then, countries keep their own.</p>
<div class="scroll"><table class="lt"><thead><tr><th>Country</th><th>Sorting information on household packs</th></tr></thead><tbody>
<tr><th>France</th><td>The Triman symbol plus “Info-tri”, which shows how to sort each part. The European Commission has taken France to court over it. As of October 2026 it was still required</td></tr>
<tr><th>Italy</th><td>Material identification and disposal instructions. A QR code is allowed if it’s clearly signposted</td></tr>
<tr><th>Spain</th><td>Since 1 January 2025, packs must say which container they go in</td></tr>
<tr><th>All EU countries</th><td>A harmonised label from 12 August 2028, or two years after the detailed rules come into force if that’s later</td></tr>
</tbody></table></div>
<p style="max-width:72ch"><strong>Our advice:</strong> reserve one strip, about 12 mm tall, on the back or base for sorting information. Change the strip per country and leave the rest of the pack alone. When the EU label arrives, it goes in the same place.</p></div></section>

<section class="sec"><div class="wrap"><h2>North and Central Europe</h2><p class="lead">None of the brands on this page are our clients.</p><div class="split" style="margin-top:24px"><div>
${c('berlin', 'Berlin', `Brauerei Lemke put its core beers under one plain word in July 2026: “Berliner”. The labels have strong colours, clear type and the TV tower in the middle, and each beer got a Berlin nickname, such as Kante for the pils (${a('https://www.meininger.de/bier/brauerei-lemke-praesentiert-ihre-biere-im-neuen-gewand', 'Meininger')}). The recipes didn’t change.`, 'local slang makes a great product name when the category is written next to it. Kante alone means nothing to a visitor. “Kante, Pils” works for everyone. If you sell fresh produce, Fruit Logistica is in the city from 3 to 5 February 2027.')}
${c('hamburg', 'Hamburg', `fritz-kola began in a student room in 2002. In 2024 it kept the founders’ faces and rewrote the back label, with a short summary of the company, clearer nutrition information, a bolder note about the returnable bottle and a QR code. The fruit drinks got brighter (${a('https://www.about-drinks.com/namensaenderung-und-modernes-markendesign-fritz-kola-schaerft-sein-profil/', 'About Drinks')}).`, 'give your back label a proper edit. Read it aloud. If you run out of breath, your customer stopped two lines earlier. In Germany, whether the bottle can be returned is useful news, so don’t hide it.')}
${c('copenhagen', 'Copenhagen', `Carlsberg, the city’s big brewer, launched a new look for Tuborg in January 2026 with brighter colours and bolder graphics aimed at younger drinkers in Europe and Asia (${a('https://www.esmmagazine.com/drinks/carlsberg-unveils-new-tuborg-look-across-europe-and-asia-305131', 'ESM')}).`, 'Danish design has a reputation for being quiet, and here’s its best-known brewer getting louder. If you’re a small brand on the same shelf, calm may now be the thing that stands out. Look before you choose.')}
${c('stockholm', 'Stockholm', `Students from the Stockholm School of Economics walked an ICA store at Mall of Scandinavia in November 2025 with the chain’s packaging managers. They found boxes too big for what’s inside, extra air and heavy materials, and heard how fees rise with weight and poor recyclability (${a('https://www.hhs.se/news/retail-club-activities/2025/packaging-solutions-for-ica-private-label/', 'SSE')}).`, 'do the same walk with your own product. Shake the box. If it rattles, you’re paying to ship air, and from 2030 the EU will limit empty space in shipping boxes to half. Arla’s 200 g protein cup now has a cardboard sleeve you can pull off, which is a neat idea for anyone using plastic tubs.')}
</div><div>
${c('warsaw', 'Warsaw', `Warsaw Pack runs from 13 to 15 April 2027 at Ptak Warsaw Expo in Nadarzyn, just outside the city (${a('https://www.plastech.pl/en/trade-shows/warsaw-pack-1773', 'Plastech')}). It’s a working show, with machines, film, cartons and the people who run them.`, 'if you’re comparing carton or pouch prices, one day here can replace a month of emails. Take your current pack, its weight in grams and your yearly quantity. A supplier can quote on those three things while you stand there.')}
${c('antwerp', 'Antwerp', `Antwerp studio WeWantMore redesigned BRU, the Belgian water served in restaurants, in September 2026. The bottle turned deep navy with more white space and a cleaner stag, because it’s meant to sit on a table and not shout from a shelf (${a('https://www.creativeboom.com/news/what-wewantmores-redesign-of-brus-bottles-can-teach-us-about-packaging-design-in-2026/', 'Creative Boom')}).`, 'decide where your pack spends most of its life. A bottle that stays on a dinner table for an hour can be quiet. A snack that gets three seconds can’t. In Belgium, plan for Dutch and French on the label from the first sketch.')}
${c('dublin', 'Dublin', `Rascals Brewing built its cans on one strict type layout, then let colour, pattern and names run free inside it. The same system goes on boxes, taps and the walls of the brewery (${a('https://packagingoftheworld.com/?p=420793', 'Packaging of the World')}).`, 'write three rules and break none of them. That’s how a small team can launch a new flavour in a week. For food makers, SuperValu’s Food Academy put 21 new producers on shelves across Ireland in May 2026 with support from 31 Local Enterprise Offices, so call yours first.')}
</div></div></div></section>

<section class="sec sun"><div class="wrap"><h2>The South and Paris</h2><div class="split" style="margin-top:12px"><div>
${c('paris', 'Paris', `Paris is where the trade meets. SIAL drew the food world to Villepinte in October 2026, with some 8,000 exhibitors expected, and the packaging show ALL4PACK followed from 24 to 26 November. On French shelves, Lustucru is the redesign to look at. Its pasta kept the blue checks and moved into plastic-free paper in late 2025 (${a('https://creativebrandsmag.com/lustucru-reinvents-its-iconic-pasta-packaging-with-a-proudly-french-sustainable-refresh/', 'Creative Brands')}).`, 'paper hides the food, so Lustucru painted the pasta to look real enough to touch. If you give up a clear window, put that money into a very good picture. And remember the Triman.')}
${c('milan', 'Milan', `Alemagna started in a pastry shop on Piazza del Duomo, and the pack still says “Milano 1921”. In June 2026 its historic ice blue got a new partner, a hot red-orange, along with old photographs, signatures and a colour pair per flavour (${a('https://www.itsnicethat.com/articles/ey-studio-alemagna-branding-project-010625', 'It’s Nice That')}).`, 'an old brand colour can feel new again when you change its neighbour. Before replacing your main colour, try it beside four others. For gift boxes, one strong contrast beats five shades of gold.')}
</div><div>
${c('barcelona', 'Barcelona', `Estrella Damm turned 150 and put its city on the bottle in April 2026: the Sagrada Família, Camp Nou, the old brewery, beaches and markets, as a limited run for bars and shops abroad (${a('https://www.trendhunter.com/trends/spanish-brewery', 'Trend Hunter')}).`, 'landmarks sell better far from home than at home. Use them on export packs and keep the local version simple. If you want to see materials in person, Hispack is at Fira’s Gran Via venue from 4 to 7 May 2027, with over 900 exhibitors.')}
${c('madrid', 'Madrid', `Every May, Madrid celebrates San Isidro. In 2026 Mahou marked it with a bottle drawn by illustrator Mercedes Bellido, over 1,000 bars taking part and codes on the pack for prizes (${a('https://www.marketingdirecto.com/anunciantes-general/llega-san-isidro-2026-mahou-llena-claveles-tradicion-hosteleria-madrilena', 'Marketing Directo')}).`, 'choose one local date and own it every year. A small brand can do this with a printed sleeve and ten friendly shops. Give the artist a credit on the pack, since their followers are part of your audience.')}
</div></div></div></section>

<section class="sec tint"><div class="wrap split"><div><h2>What PPWR asks for now</h2><ul class="dots">
<li>Limits on PFAS in packs that touch food.</li>
<li>A declaration of conformity from the pack’s maker or importer.</li>
<li>A batch or serial number, plus the maker’s or importer’s name and address, on the pack or by QR code.</li>
<li>From 2030, recycled content in plastic packs and less empty space in shipping boxes.</li></ul>
<p>Very small companies get extra time on some of this. The dates and limits are on our <a href="{{root}}locations/amsterdam">Amsterdam page</a>.</p></div>
<div><h2>Languages without the clutter</h2>
<p>Expect to print the mandatory food details in the language of each country where you sell. The Dutch authority, for one, says so in plain words. Check the rule for each country with an expert there.</p>
<p>Our usual plan is a front with almost no text, a photo that explains the food, and up to three languages on the back. Beyond three, the type gets too small and people stop reading.</p>
<p>For more countries, print two versions. It costs less than you’d think on digital presses, and far less than a recall.</p></div></div></section>

<section class="sec lime"><div class="wrap split l"><div><h2>Working with us from Europe</h2></div><div>
<p>Most of the EU is four and a half hours behind India in winter and three and a half in summer. Dublin is an hour more. That gives us your whole morning together, every working day.</p>
<p>We run projects in English. You bring native readers for each language, and they get a clear list of lines to approve, with the space each line has to fit.</p>
<p>Your printer in Poland, Italy or anywhere else gets files built on its own template. We’ll go through the first proof with you on camera, but someone at your end has to hold it under proper light.</p></div></div></section>`,
  faqs: [
    ['Can one pack work across the whole EU?', 'The front often can. The back is limited by languages and, for now, by national sorting symbols. Group your countries in twos or threes and print a version for each group.'],
    ['Should I wait for the EU sorting label before redesigning?', 'No. It isn’t due before August 2028. Design now with a free strip for it, and order print runs you’ll finish within a year or so.'],
    ['We’re an Indian exporter. Who counts as the importer?', 'Usually the first company in the EU that brings your goods in. Its name and address may have to be on the pack, so agree on who that is before artwork starts.'],
    ['Do you need to visit our city first?', 'It would be nice, and it isn’t necessary. Store videos, couriered samples and a good local contact tell us most of what a visit would. If you want somebody in the room, hire a local studio.'],
  ],
  sources: [
    { name: 'KVK: what PPWR means for your business', url: 'https://www.kvk.nl/en/rules-and-laws/ppwr-what-the-new-eu-packaging-rules-mean-for-your-business/' },
    { name: 'EPR Representative: Triman and the EU sorting label, October 2026', url: 'https://eprrepresentative.com/blog/eu-sorting-label-harmonisation-ppwr-triman-state-of-play' },
    { name: 'PPWR Copilot: France, Italy and Spain compared', url: 'https://ppwrcopilot.com/blog/france-italy-spain-packaging-labelling-2026' },
    { name: 'NVWA: rules for food labels in the Netherlands', url: 'https://www.nvwa.nl/onderwerpen/voedselveiligheid/etikettering-van-levensmiddelen/regels-voor-etiketten-van-levensmiddelen' },
    { name: 'fritz-kola: company history', url: 'https://fritz-kola.com/en/pages/about-us' },
    { name: 'Arla: the recycled protein cup, June 2026', url: 'https://via.tt.se/pressmeddelande/4460413/arla-byter-forpackning-sparar-300-ton-ny-fossil-plast-per-ar?lang=sv' },
    { name: 'Fresh Fruit Portal: Fruit Logistica 2027', url: 'https://www.freshfruitportal.com/news/2026/11/26/fruit-logistica-2027-shape-the-future-of-the-global-fresh-produce-business-in-berlin/' },
    { name: 'Musgrave: SuperValu Food Academy, May 2026', url: 'https://musgravegroup.com/emerging-irish-food-and-drink-producers-launch-in-supervalu-as-part-of-the-food-academy/' },
    { name: 'Food Business MEA: SIAL Paris 2026', url: 'https://www.foodbusinessmea.com/?p=2157113' },
    { name: 'PackMedia: ALL4PACK Paris 2026', url: 'https://packmedia.net/node/12006' },
    { name: 'Fira de Barcelona: Hispack 2027', url: 'https://www.firabarcelona.com/en/press-release/hispack_s011/hispack-to-mark-its-20th-edition-in-2027-by-enhancing-the-transformative-power-of-packaging/' },
    { name: 'Time.is: clock changes in 2027', url: 'https://time.is/DST_2027' },
  ],
  checked: '29 December 2026',
  cta: ['How many languages are on your back label?', 'Send it to us. We’ll tell you on a free call whether you need one pack or two.'],
  tools: ['eu-food-label-checklist', 'nutri-score-calculator', 'dieline-generator', 'barcode-generator'], toolsTitle: 'Free tools for the EU',
};
