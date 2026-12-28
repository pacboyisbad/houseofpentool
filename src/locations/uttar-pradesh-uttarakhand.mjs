import { area, hero, city, sec, two, side, table, a } from './_region.mjs';
const cities = [['lucknow', 'Lucknow'], ['kanpur', 'Kanpur'], ['agra', 'Agra'], ['varanasi', 'Varanasi'], ['meerut', 'Meerut'], ['prayagraj', 'Prayagraj'], ['haridwar', 'Haridwar'], ['dehradun', 'Dehradun']];
const U = {
  odoc: 'https://www.slurrp.com/article/ups-one-dish-one-cuisine-names-208-vegetarian-dishes-no-kababs-biryani-make-to-the-list-1778146167722',
  odop: 'https://www.zeebiz.com/india/news-yogi-govt-to-launch-one-district-one-cuisine-in-major-branding-push-for-up-s-culinary-heritage-384991',
  wine: 'https://theprint.in/feature/lucknow-mango-winery-malihabad-napa-valley-grapes/2956609/', arb: 'https://www.outlookbusiness.com/magazine/this-lucknow-start-up-wants-to-build-a-food-tech-company-in-india-for-the-world',
  rspl: 'https://www.freepressjournal.in/uttar-pradesh/rspl-group-completes-50-year-journey-marks-milestone-with-special-film-narrated-by-rajat-kapoor',
  petha: 'https://niftem.ac.in/newsite/pmfme/wp-content/uploads/2022/07/Petha-Packaging-PPT-2.pdf', barfi: 'https://dairynews7x7.com/news/varanasis-tiranga-barfi-receive-gi-tag',
  gajak: 'https://www.chronicleindia.in/online-magazine/csch-march-2026/meerut-ki-121-saal-purani-gajak-ko-mila-gi-tag', bugle: 'https://english.gujaratsamachar.com/news/national/meeruts-140-year-old-bugle-secures-gi-tag-giving-makers-new-global-push',
  jal: 'https://yourstory.com/2026/08/jalandhar-sports-goods-industry', guava: 'https://indiaseatradenews.com/u-p-govt-fillip-allahabadi-guavas-make-their-way-to-oman/',
  hul: 'https://www.hul.co.in/news/news-search/2026/what-makes-huls-haridwar-factory-stand-out/', hoh: 'https://indianmasterminds.com/news/house-of-himalayas-6-crore-sales-rural-women-uttarakhand-239888/',
};
export default {
  slug: 'uttar-pradesh-uttarakhand', city: 'Uttar Pradesh and Uttarakhand', country: 'India', region: true, cities,
  line: 'A state list of 208 dishes, petha that sweats, and one factory with 112 packing lines.',
  title: 'Packaging Design in Uttar Pradesh: Lucknow, Kanpur, Agra',
  desc: 'Packaging and branding guide for Lucknow, Kanpur, Agra, Varanasi, Meerut, Prayagraj, Haridwar and Dehradun: official dishes, GI names and packs that travel.',
  h1: ['Packaging design in', 'Uttar Pradesh and Uttarakhand.'], area: area(cities.map(c => c[1])),
  body: hero('rose', 'Packaging design in', 'Uttar Pradesh and Uttarakhand.', 'Every city here has a sweet, a savoury or a craft that relatives demand when you visit. Few of them travel well, and fewer carry a name you’d remember. We design for that gap. House of Pentool is based in India and works remotely, without an office in either state.', cities)
  + sec('', 'Your dish may be on a government list', `<p>UP has picked official dishes for its districts under One District One Cuisine. The ${a(U.odoc, 'list published in May 2026')} runs to 208 vegetarian items. These are the ones for cities on this page.</p>
${table(['City', 'Named dishes', 'What usually goes wrong with the pack'], [
    ['Lucknow', 'Rewri, mango products, chaat, malai makkhan', 'Rewri turns sticky; malai makkhan can’t travel at all'],
    ['Agra', 'Petha, dalmoth', 'Syrup leaks into the box and stains it'],
    ['Varanasi', 'Thandai, tiranga barfi, lassi, paan', 'Milk sweets spoil by day three'],
    ['Meerut', 'Gajak, rewri', 'Sheets break and go soft'],
    ['Prayagraj', 'Kachori, samosa, rasmalai', 'Oil soaks through the cardboard']])}
<p>Kanpur isn’t in the version we read. The state has also said the scheme, and its wider ODOP plan, will give ${a(U.odop, 'help with packaging and branding')} through shared centres. Ask your district industries office what’s open now, before you pay for design from your own pocket. The third column is ours.</p>`)
  + sec('sun', 'Lucknow and Kanpur', two(
    city('lucknow', 'Lucknow', `<p>Two new companies show where this city could go. Maeve Meadery makes honey and fruit wine among the mango orchards of Mal, using ${a(U.wine, 'four to five mangoes a bottle')}, and sells at ₹1,200. Arboreal, which began with stevia, crossed ₹197 crore in 2025-26 and has ${a(U.arb, 'worked on a sugar-reduced recipe for mithai')}.</p>
<p>Both sell something Lucknow already loved in a form it didn’t expect. If you’ve got a rewri or a chikan label, look for the same twist. Rewri in a slim tin with six sesame coins per person will sell at an airport where a paper bag won’t.</p>
<p>Use Urdu, Hindi and English with care. One line of good nastaliq on the lid carries more tehzeeb than a painted Rumi Darwaza. Have a calligrapher write it. Free fonts get the joins wrong and people here will notice.</p>`),
    city('kanpur', 'Kanpur', `<p>RSPL, the group behind Ghadi detergent, ${a(U.rspl, 'marked 50 years in June 2026')}. It has over 24 plants and more than 24,000 people. All of it grew from a pack with a clock on it that anyone could ask for, whether or not they could read.</p>
<p>That’s the lesson for every Kanpur masala, soap and namkeen unit. Choose one object. A clock, a lamp, a parrot. Say it aloud: “bhaiya, ghadi wala dena”. If the sentence works, you’ve got a brand for small-town UP and Bihar. An abstract swoosh gives a buyer nothing to ask for.</p>
<p>Then protect it. File the word and the picture as trademarks before the first big print run, since a copy on a cheaper sachet is the usual price of success in this market.</p>`)))
  + sec('', 'Sweets that have to survive the train', two(
    city('agra', 'Agra', `<p>Petha is candied ash gourd, and it comes dry or in syrup. Those need two different packs. The national food technology institute’s notes ${a(U.petha, 'suggest plastic film inside a cardboard box for the dry kind')}, and sealed laminate pouches with the air pushed out for the wet kind.</p>
<p>Walk past the station and you’ll see the dry kind in a thin box with a Taj Mahal on it, held by a rubber band. Every shop uses the Taj. That makes it the one picture that can’t help you. Show the cut face of the petha, name the flavour in big Hindi, and print your shop’s phone number where a train passenger can find it next Diwali.</p>
<p>If you make paan or chocolate petha, sell it as pieces in a clear tray. It’s bought as a treat, not by the kilo.</p>`),
    city('varanasi', 'Varanasi', `<p>Banaras is good at paperwork, which is rare. By April 2024 it had 34 GI-registered products. ${a(U.barfi, 'Tiranga barfi joined that month')}: saffron on top, khoya and cashew in white, pistachio green below, first made in the freedom years to carry messages.</p>
<p>What a gift for a designer. Cut the box so the three layers show from the side. Tell the secret-message story inside the lid, where it’s found late, like a message. Keep the front almost empty.</p>
<p>For thandai, sell the dry mix. It has shelf life, it’s light, and it can go to New Jersey before Holi. Label it for the glass of milk it needs, so nobody pours water on it.</p>`),
    city('meerut', 'Meerut', `<p>The city’s gajak, said to be 121 years old, ${a(U.gajak, 'received its GI tag on 31 December 2025')}. A month earlier its ${a(U.bugle, 'brass bugle')} got one too. And in sports goods Meerut now makes ${a(U.jal, 'about 45% of India’s exports')}, ahead of Jalandhar.</p>
<p>Gajak’s enemy is air. Use a metallised inner bag inside a stiff box, sized so the sheets can’t slide. Break-lines help: score the slab, so it snaps into fair shares and not into crumbs. For cricket gear, put the bat’s weight and grain count on a card tied to the handle. Players look for those first and shopkeepers keep losing the sticker.</p>`),
    city('prayagraj', 'Prayagraj', `<p>The Allahabadi Surkha guava, red outside and pink inside, ${a(U.guava, 'flew to Oman in January 2024')}, part of a first lot of about 6,000 kg from the area. It has a GI tag. Farmers cover each young fruit in a paper bag on the tree to keep the skin clean.</p>
<p>That little bag is the brand and nobody prints on it. A grower group could sell four fruits in a tray, each still in its printed paper sleeve, for the price of a kilo loose. For kachori and samosa, go for small dry versions in a nitrogen-filled pouch. Leave the fresh ones for people standing at your counter.</p>`)))
  + sec('lime', 'Up in the hills', two(
    city('haridwar', 'Haridwar', `<p>Hindustan Unilever’s Haridwar site covers 52 acres. It has ${a(U.hul, '112 packing lines and more than 850 products')}, and handles over 2,500 raw and packing materials.</p>
<p>A small ayurveda or incense maker on the same estate can’t copy that. It can pick up what those lines throw off, though: trained packers, spare-part shops, printers who know tube and bottle work. Ask suppliers what they already run for the big plant. A standard tube size they stock will cost you much less than your own.</p>
<p>For puja goods sold near the ghats, keep gods off anything that ends on the floor. A buyer who can’t bring herself to throw the packet away won’t enjoy buying the next one.</p>`),
    city('dehradun', 'Dehradun', `<p>Uttarakhand put its village producers under one name, House of Himalayas, launched in Dehradun in December 2023. By October 2026 it had ${a(U.hoh, '83 products and roughly ₹6 crore in sales')}.</p>
<p>The state brand helps you get seen. It also makes everyone look alike. If you sell mandua flour or buransh squash on your own, give people what a big programme can’t: the height of the village, the farmer’s name, the harvest week. “Grown at 1,900 metres near Chakrata” is short and nobody in the plains can say it.</p>
<p>Glass bottles break on hill roads. Budget for a divided carton from the first order.</p>`)))
  + side('', 'What we’d do first', `<p>We’d pick your most gifted product, since that’s the one doing free marketing for you in other cities. Then we’d ask three relatives who receive it to send photos of the box on arrival. Crushed corners, stains, a torn label: that’s the brief.</p>
<p>From there we design the box, the inner pack and one image for apps, and you print a small lot. Shops in <a href="{{root}}locations/delhi-ncr">Delhi NCR</a> are the obvious next step for most of these cities, so we test how the pack looks on that shelf too.</p>`),
  faqs: [
    ['Can I put “GI tagged” on my petha, barfi or gajak?', 'Only if that exact product has the tag and you’re a registered authorised user. A shop in the same city doesn’t get the right automatically. Apply first, then print.'],
    ['Should the pack be in Hindi or English?', 'For small-town UP, lead with Hindi. For gifting, airports and apps, keep a strong Hindi name and add English for the flavour and details. Don’t make both the same size.'],
    ['How do I make milk sweets last longer?', 'That’s a job for a food technologist first and a designer second. Recipe, hygiene, sealing and cold storage decide shelf life. We design the pack around whatever they prove.'],
    ['Is there state money for packaging?', 'The state has announced support, but schemes and conditions change. Your District Industries Centre can tell you what’s open. Get it in writing before you count on it.'],
  ],
  sources: [
    { name: 'Slurrp: UP’s One District One Cuisine list, May 2026', url: U.odoc }, { name: 'Zee Business: UP’s cuisine and ODOP 2.0 plans', url: U.odop }, { name: 'ThePrint: Maeve Meadery, June 2026', url: U.wine }, { name: 'Outlook Business: Arboreal, December 2026', url: U.arb },
    { name: 'Free Press Journal: RSPL at 50, June 2026', url: U.rspl }, { name: 'NIFTEM: petha packaging notes', url: U.petha }, { name: 'Dairy News 7x7: Varanasi’s tiranga barfi, April 2024', url: U.barfi }, { name: 'Chronicle India: Meerut gajak (Hindi), March 2026', url: U.gajak },
    { name: 'Gujarat Samachar: Meerut bugle, November 2025', url: U.bugle }, { name: 'YourStory: sports goods shares, August 2026', url: U.jal }, { name: 'India Seatrade News: Surkha guava to Oman, January 2024', url: U.guava }, { name: 'HUL: the Haridwar factory, November 2026', url: U.hul }, { name: 'Indian Masterminds: House of Himalayas, October 2026', url: U.hoh },
  ],
  checked: '29 December 2026',
  cta: ['What do relatives ask you to bring?', 'That product deserves a proper box. Show it to us on a free call.'],
  tools: ['label-requirement-checker', 'fssai-licence-finder', 'margin-chain-calculator'], toolsTitle: 'Free checks for food makers',
};
