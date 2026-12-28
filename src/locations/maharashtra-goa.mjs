import { area, hero, city, sec, two, side, table, a } from './_region.mjs';
const cities = [['panaji', 'Panaji'], ['pune', 'Pune'], ['nashik', 'Nashik'], ['kolhapur', 'Kolhapur'], ['sangli', 'Sangli'], ['nagpur', 'Nagpur'], ['sambhajinagar', 'Chhatrapati Sambhajinagar']];
const U = {
  drs: 'https://www.thegoan.net/goa-news/govt-now-defers-drs-rollout-to-april-2027/152285.html', qr: 'https://www.thegoan.net/goa-news/one-qr-code-to-fix-goa’s-bottle-refund-scheme/152399.html', feni: 'https://www.thegoan.net/goa-news/feni-needs-branding-boost-experts/146430.html',
  kpra: 'https://theprint.in/ani-press-releases/k-pra-foods-gives-maharashtras-legendary-flavours-a-contemporary-twist-with-its-new-chutney-range/2999100/', mother: 'https://www.medianews4u.com/mothers-recipe-refreshes-visual-identity-of-its-iconic-pickle-range/',
  wine: 'https://www.freepressjournal.in/pune/maharashtras-wine-industry-set-to-touch-5000-crore-by-2026-nashik-leads-with-80-share', sula: 'https://www.sahi.com/news/sula-vineyards-launches-15-abv-game-on-rtd-wine-at-160',
  kop: 'https://www.freepressjournal.in/business/kolhapuri-chappals-regain-global-spotlight-amid-prada-row-backed-by-gi-tag-and-qr-code-tech', prada: 'https://www.outlookbusiness.com/corporate/prada-to-launch-rs85000-kolhapuri-chappals-made-by-indian-artisans',
  sang: 'https://en.wikipedia.org/wiki/Sangli_turmeric', vaibhav: 'https://packagingsouthasia.com/?p=110508', dins: 'https://www.lokmattimes.com/nagpur/dinshaws-unveils-new-attractive-packaging/amp', auric: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2164493',
};
export default {
  slug: 'maharashtra-goa', city: 'Maharashtra and Goa', country: 'India', region: true, cities,
  line: 'Bottles you’ll return for a refund, a ₹85,000 chappal and turmeric kept underground.',
  title: 'Packaging Design in Maharashtra & Goa: Pune, Nashik, Nagpur',
  desc: 'Packaging guide for Panaji, Pune, Nashik, Kolhapur, Sangli, Nagpur and Sambhajinagar: Goa’s bottle refund plan, wine, chappals, turmeric and film printers.',
  h1: ['Packaging design in', 'Maharashtra and Goa.'], area: area(cities.map(c => c[1])),
  body: hero('sun', 'Packaging design in', 'Maharashtra and Goa.', 'We start in Goa, because a new rule there will change what a bottle label has to do. Then we go inland, city by city. House of Pentool is a packaging studio in India that works remotely. There’s no Pune or Panaji office behind this page.', cities, `<li><a class="tag" href="{{root}}locations/mumbai">Mumbai, own page</a></li>`)
  + side('rose', 'Goa wants its empties back', city('panaji', 'Panaji', `<p>Goa is building India’s first statewide deposit scheme for drinks packs. You’ll pay a small extra sum with the bottle and get it back when you return the empty. The start has moved twice. Right now ${a(U.drs, 'liquor is due to go first, on 1 April 2027')}, and makers, importers and brand owners are meant to register by 28 February.</p>
<p>The delay is about a label. Excise already puts a QR code on bottles to stop smuggling, and the refund scheme needs one too. Two codes on one bottle confused everybody, so ${a(U.qr, 'the two offices are working on a single code')}. The final design wasn’t public in the reports we read.</p>
<p>If you’re printing labels for gin, beer or feni this season, leave a flat, unvarnished patch of about 25 mm for that code, away from the curve and the seam. Keep it off the neck, since shrink sleeves distort. That size is our working guess, so check the notified one.</p>
<p>Feni has its own homework. At the April 2026 Cashew Fest in Panaji, ${a(U.feni, 'speakers wanted far more producers to use the GI tag')}. A tourist doesn’t know what feni tastes like. Say it on the front in five honest words, “cashew fruit, funky, clear, strong”, and give one simple serve on the back.</p>`))
  + sec('', 'Pune and Nashik', two(
    city('pune', 'Pune', `<p>K-Pra Foods of Pune added ${a(U.kpra, 'Achaari and Kolhapuri chutneys')} to its Meri Wali Chutney line in July 2026. The clever part is the brand name, which already sounds like a person talking.</p>
<p>Compare that with the other end of the shelf. Mother’s Recipe redid ${a(U.mother, 'more than 64 pickle labels')} in May 2026, giving each region its own sari colours, utensils and language. It kept the one thing people know: a mother’s hands, now with bangles from each place.</p>
<p>So a Pune food brand has two proven roads. Talk like one real person, or show one real place. Mixing both on a small jar makes a crowd. Punekars will also read your label properly and write to you about the spelling, so get the Marathi checked by someone strict.</p>`),
    city('nashik', 'Nashik', `<p>Nashik has ${a(U.wine, '45 of India’s 95 wineries')}, and Maharashtra makes nearly 90% of the country’s wine. The biggest of them has just walked away from the corkscrew. In December 2026 Sula launched Game On, a fizzy 15% wine in ${a(U.sula, 'a 330 ml pull-top glass bottle at ₹160')}.</p>
<p>It’s a pack idea more than a wine idea. One person, one bottle, no opener, a price near a pint of beer. Smaller wineries can answer with what Sula can’t do: a numbered label, the plot, the picking date, a tasting ticket under the capsule.</p>
<p>Grape and raisin sellers should think about the fridge door. A tray with a clear lid and a drain is worth more to a family than a pretty box, because washed grapes last longer when they’re dry.</p>`)))
  + sec('lime', 'Leather and haldi', two(
    city('kolhapur', 'Kolhapur', `<p>After Prada showed a very familiar sandal in 2025, two things followed. The state leather corporation began issuing ${a(U.kop, 'QR certificates for each pair')}, naming the maker, the district, the hide and the technique. And Prada signed a deal to sell 2,000 pairs made with local artisans at ${a(U.prada, 'about ₹85,000 a pair')}.</p>
<p>You won’t get that price from a plastic bag in Mahadwar Road. But a buyer who’s read the story will pay more than she used to, if the pair looks like it has a maker. Print the QR on a leather or card tag, not on a sticker that peels. Give the box a drawing of the sole pattern. Add a line about the squeak and the first week of wear, because new owners think something’s wrong.</p>`),
    city('sangli', 'Sangli', `<p>Sangli’s turmeric got its GI tag in 2018. What makes it special is odd and lovely: farmers have stored it ${a(U.sang, 'in airtight pits under the fields')} of Haripur and Sangliwadi. The district is also a big raisin trader.</p>
<p>Every haldi pack in India is yellow. A Sangli pack could be the brown of the soil, with a round window like the mouth of the pit and the yellow glowing inside. You’d spot it from across the shop. Below the window: the lab’s curcumin figure for that batch and the month it came out of the ground.</p>
<p>The reference page we used gives an expiry date for the tag, so confirm on the registry that it’s been renewed and that you’re an authorised user before printing the logo.</p>`)))
  + sec('', 'The far side of the state', two(
    city('nagpur', 'Nagpur', `<p>This is one of the better places in central India to get a pouch made. Vaibhav Plasto at Butibori has ${a(U.vaibhav, 'four Bobst gravure presses, film lines and pouching under one roof')}, printing for snacks, spices and frozen food.</p>
<p>Local brands are moving as well. Dinshaw’s put ${a(U.dins, 'its milk range in new packs')} in August 2025, with the cream on top as the point of pride. If you sell sweets, santra barfi is your passport. Show the real orange colour of yours, even if it’s dull. Bright orange now reads as food dye.</p>
<p>Being in the middle of the country also helps your cartons. Your cartons will go north, south, east and west by road, so design one strong shipper for the longest of those trips.</p>`),
    city('sambhajinagar', 'Chhatrapati Sambhajinagar', `<p>The AURIC industrial city outside town had ${a(U.auric, '323 plots given out in six years')}, to names such as Siemens, Kohler and Hyosung. Two on that list matter for packs: Detpak, which makes paper food packaging, and Coatall Films.</p>
<p>So a café chain or cloud kitchen in Marathwada can look for cups, bags and film close to home. Ask for the coating details in writing. “Paper” cups often have a thin plastic lining, and that changes both what you can claim and how it’s thrown away.</p>
<p>If you sell himroo or paithani to visitors on the Ajanta and Ellora route, the pack is a flat envelope, not a box. It has to slide into a suitcase and keep the fold crisp. Put the weave’s name and washing advice on the flap, in English and one more language.</p>`)))
  + sec('tint', 'What to print, by product', table(['If you sell', 'Lead with', 'Leave out'], [
    ['Alcohol in Goa', 'Taste in plain words, space for the state’s code', 'Palm trees'], ['Chutney and masala', 'The dish it goes with', 'The word “authentic”'],
    ['Wine and drinks', 'When to open it', 'French words you can’t say'], ['Footwear and textiles', 'The maker’s name', 'A crown or a lotus'], ['Haldi and raisins', 'Batch figures and place', 'A smiling chef']]))
  + side('', 'How we’d take it from here', `<p>Tell us which city you’re in and which one you want to sell in next. Those two answers shape the pack more than anything else. A Kolhapur masala going to Pune needs less heat on the front. The same masala going to Bengaluru needs the name explained.</p>
<p>You’ll get a front, a back and a small test print to put in three shops. Watch what people pick up, tell us, and we adjust before the main run.</p>`),
  faqs: [
    ['Does Goa’s refund scheme cover water and soft drinks?', 'The first phase in the reports we read is for liquor and liquor-based products. Other drinks may follow. If you sell in Goa, watch for the state’s notices through the year.'],
    ['Does Marathi have to be on the pack in Maharashtra?', 'We didn’t find a rule that forces it on ordinary packaged goods. It’s a selling decision. For food sold in smaller towns, a clear Marathi name helps a lot.'],
    ['We make only a few hundred bottles of gin or wine. Is a custom bottle possible?', 'It’s rarely worth it at that size. Pick a good stock bottle and spend on paper, print and closure. A textured label with one foil line can look costlier than a new mould.'],
  ],
  sources: [
    { name: 'The Goan: refund scheme moved to April 2027, August 2026', url: U.drs }, { name: 'The Goan: one QR code for bottles, August 2026', url: U.qr }, { name: 'The Goan: feni and the GI tag, April 2026', url: U.feni }, { name: 'ThePrint: K-Pra release, July 2026', url: U.kpra },
    { name: 'MediaNews4U: Mother’s Recipe labels, May 2026', url: U.mother }, { name: 'Free Press Journal: Nashik’s wineries, November 2025', url: U.wine }, { name: 'Sahi: Sula Game On, December 2026', url: U.sula }, { name: 'Free Press Journal: Kolhapuri QR codes, July 2025', url: U.kop },
    { name: 'Outlook Business: Prada’s Kolhapuri deal, December 2025', url: U.prada }, { name: 'Wikipedia: Sangli turmeric', url: U.sang }, { name: 'Packaging South Asia: Vaibhav Plasto, September 2025', url: U.vaibhav }, { name: 'Lokmat Times: Dinshaw’s packs, August 2025', url: U.dins }, { name: 'PIB: AURIC at six, September 2025', url: U.auric },
  ],
  checked: '29 December 2026',
  cta: ['Two cities: where you are, where you’re going', 'Tell us both and we’ll talk about the pack in between.'],
  tools: ['label-requirement-checker', 'dieline-generator', 'margin-chain-calculator'], toolsTitle: 'Tools worth opening next',
};
