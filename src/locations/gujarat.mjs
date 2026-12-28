import { area, hero, city, sec, two, side, a } from './_region.mjs';
const cities = [['surat', 'Surat'], ['vadodara', 'Vadodara'], ['anand', 'Anand'], ['bhavnagar', 'Bhavnagar'], ['jamnagar', 'Jamnagar'], ['vapi', 'Vapi']];
const U = {
  ghari: 'https://www.lokmattimes.com/national/surat-people-consume-ghari-worth-crores-on-sharad-purnima-14000-kg-of-gold-ghari-available/amp',
  jag: 'https://www.tribuneindia.com/news/business/jagdish-farshan-introduces-one-of-indias-first-avocado-oil-based-sev-range-alongside-upcoming-on-the-go-snack-packs/',
  amul: 'https://dairynews7x7.com/news/amul-dairy-commissions-two-sig-lines-for-aseptic-carton-packs', itc: 'https://packaging.itcportal.com/blogdetails/general/itc-nadiad-plant-redefining-the-future-of-packaging',
  onion: 'https://indiaseatradenews.com/?p=86150', aahar: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/mar/doc2026312821901.pdf',
  brass: 'https://ianslive.in/gujarat-jamnagar-emerges-as-global-brass-manufacturing-hub-with-msme-support--20260218235202', shut: 'https://english.gujaratsamachar.com/news/gujarat/gulf-conflict-hits-jamnagar-brass-industry-80-units-shut-amid-gas-shortage-22692772576.html',
  vapi: 'https://deshgujarat.com/?p=255799', pwm: 'https://www.livelaw.in/articles/plastic-waste-management-amendment-rules2026-india-plastic-pollution-530015', gi: 'https://www.localsamosa.com/year-round-up-2026/gi-tags-in-2026-12896090',
};
export default {
  slug: 'gujarat', city: 'Gujarat', country: 'India', region: true, cities,
  line: 'One-night sweets, onion powder by the container, brass taps and bags spun from old bottles.',
  title: 'Packaging Design in Gujarat: Surat, Vadodara, Jamnagar',
  desc: 'A packaging guide to Surat, Vadodara, Anand, Bhavnagar, Jamnagar and Vapi: ghari, 80 g sev packs, onion exports, brass fittings and recycled plastic rules.',
  h1: ['Packaging design for', 'Gujarat beyond the big two.'], area: area(cities.map(c => c[1])),
  body: hero('', 'Packaging design for', 'Gujarat beyond the big two.', 'Ahmedabad and Rajkot get most of the attention. This page covers the other six cities where good products leave in poor packs. House of Pentool is a design studio in India. We’d work with you by video and courier, not from a local branch.', cities, `<li><a class="tag" href="{{root}}locations/ahmedabad">Ahmedabad, own page</a></li><li><a class="tag" href="{{root}}locations/rajkot">Rajkot, own page</a></li>`)
  + sec('', 'Sweet and salty', two(
    city('surat', 'Surat', `<p>For one night each October, the whole city eats ghari. The sweet dates back to 1838 by local telling. In 2025 one shop, S. Motiram, was selling ${a(U.ghari, 'a gold version at ₹14,000 a kilo')} beside kunafa and Biscoff-style ones, with buyers in the US, Dubai and Australia.</p>
<p>A sweet with a single big day needs two packs. The first is for the queue: quick to fold, stacks ten high, survives a scooter. The second is for the parcel to Sydney, with each piece sealed on its own, a rigid tray, and the story of Chandi Padwo in five lines for the friend who’s never heard of it.</p>
<p>Ghee stains board within a day. Ask for a greaseproof liner before you ask for gold foil. And if the sweet is covered in gold leaf, the box should shut up. Plain white, one line of Gujarati, done.</p>`),
    city('vadodara', 'Vadodara', `<p>Jagdish Farshan, one of Baroda’s old snack names, brought out sev fried in avocado oil in May 2026. The same announcement promised ${a(U.jag, '80 g packs across its namkeen range')} for people eating on the move.</p>
<p>Look at what each move is for. The oil gives a health-minded buyer a reason to pay more. The 80 g size lets a stranger try the brand without a big spend. If you do only one of them, do the second. Small packs sell the first bite and big packs sell the habit.</p>
<p>On a pack that size, drop the family photo and the founding year to the back. Keep the name, the mix and the oil. If you print “fried in avocado oil”, check that’s the only oil used and that the ingredient list says the same thing in the same words.</p>`)))
  + sec('lime', 'Milk town and onion town', two(
    city('anand', 'Anand', `<p>Amul’s home district sets the bar for every dairy pack in India. Its satellite dairy at Khatraj, on the way to Ahmedabad, ${a(U.amul, 'took two more SIG carton lines in 2024')}. One of them fills 12,000 packs an hour and can switch between four sizes up to 1,100 ml. Down the road in Nadiad, ITC runs a ${a(U.itc, '22-acre printing and packaging plant')} opened in 2022.</p>
<p>Living next to a giant, a small dairy or cheese maker has to be odd. Amul will never print the name of one farm, one breed or one woman who sets the curd. You can. Go narrow: buffalo white butter in a leaf-print wrap, or a khakhra-and-cheese snack pack for the college crowd in Vidyanagar.</p>
<p>Don’t borrow the moppet, the polka dots or that shade of blue. A copy makes shoppers think of the original.</p>`),
    city('bhavnagar', 'Bhavnagar', `<p>Mahuva, in this district, has about ${a(U.onion, '120 plants drying onions into flakes and powder')}. Gujarat shipped 83,452 tonnes of dried white onion in 2023-24, up 67% on the year before. The buyers are soup, sauce and burger companies who’ll never tell you where it came from.</p>
<p>A few makers are testing the other road. Aarambh Food Export from Bhavnagar showed ${a(U.aahar, 'dehydrated fruit, vegetable and herb powders')} at the AAHAR fair in March 2026.</p>
<p>For a home cook, onion powder is a time-saver. Sell it that way: “two onions, no tears” on a shaker jar with a tight flip cap. Dried onion grabs moisture and becomes a brick, so a foil seal under the lid and a small desiccant matter more than the label. Keep the bulk bag honest and dull, with mesh size, moisture and lot number in large type.</p>`)))
  + sec('sun', 'Metal and plastic', two(
    city('jamnagar', 'Jamnagar', `<p>India’s brass town has ${a(U.brass, 'nearly 8,000 units and more than three lakh workers')}. It’s exposed, too: when Gulf gas supplies were hit in 2026, a report said ${a(U.shut, 'about 80% of units had shut')}.</p>
<p>Most of what’s made here goes into somebody else’s tap, switch or meter. If you want a retail line, think about the plumber’s bag. He picks by thread size, so size is your headline. Colour-code it: blue for half inch, red for three-quarter. Use a small clear box or a carded pouch that hangs, and show the fitting at real size on the card so he can hold the old one against it.</p>
<p>Brass goes dull. A twist of anti-tarnish paper costs very little and keeps the shine until the shop sells it. That shine is what tells a buyer it isn’t coated zinc.</p>`),
    city('vapi', 'Vapi', `<p>Vapi makes the stuff packs are made of. In May 2025 Chemco and Kandoi announced plants here and at Dahej to turn ${a(U.vapi, 'old PET bottles into jumbo bags')}, over 10 million bottles a day across the two sites, for ₹450 crore.</p>
<p>There’s a law pushing this along. Rules notified on 31 March 2026 raise the ${a(U.pwm, 'recycled plastic brands must use')}. For rigid packs the target is 30% now and 60% by 2028-29. Flexible packs start at 10%, and multi-layer ones at 5%.</p>
<p>What it means for your label: recycled content is about to become ordinary, so don’t build a brand on it. Ask your supplier for the certificate, the percentage and whether it’s approved for food. Put the number on the pack in small, plain type. And check colour, because recycled plastic is greyer, and a pure white bottle may stop being possible at the price you’re used to.</p>`)))
  + side('', 'Names you may soon see on packs', `<p>Unjha cumin, Unjha fennel and Ambaji’s mohanthal are among the Gujarat products ${a(U.gi, 'listed with GI tags in 2026')}. Patan’s mashru cloth is there as well. If you trade in any of them, look up the official registry entry, see who holds the tag and ask how to become an authorised user.</p>
<p>Until then, keep your wording plain. “Cumin bought in Unjha market” is a fact about where you shop. A GI logo is a legal claim.</p>`)
  + side('tint', 'Getting started from any of these cities', `<p>Send us the export or bulk pack you use now and a price you’d like to sell at in a shop. The gap between the two tells us how much the pack can cost. We’ll suggest a stock jar, pouch or box first, and design a label that can move to custom packs when the volumes allow.</p>
<p>Calls are in Hindi or English. For Gujarati we set the type, and someone on your side who reads it daily approves every word.</p>`),
  faqs: [
    ['We sell bulk to factories. Is a retail brand worth the trouble?', 'Try it with one product and one channel, such as Amazon or ten shops in your own city. Bulk pays the bills while you learn. If repeat orders don’t come in six months, you’ve lost a little and kept your main business.'],
    ['Can a sweet shop ship ghari or mohanthal abroad?', 'Some do. You’ll need the right licence, an ingredient list that meets the other country’s rules, and care with milk products, which many countries restrict. Ask a food export agent before you print export boxes.'],
    ['Do I have to use recycled plastic now?', 'The duty sits on producers, importers and brand owners under the plastic waste rules, with different targets by pack type. Whether and how it hits you depends on your size and role. Ask your EPR consultant.'],
  ],
  sources: [
    { name: 'Lokmat Times: Surat’s ghari, October 2025', url: U.ghari }, { name: 'The Tribune: Jagdish Farshan release, May 2026', url: U.jag }, { name: 'Dairy News 7x7: Amul’s SIG lines, April 2024', url: U.amul }, { name: 'ITC Packaging: the Nadiad plant', url: U.itc },
    { name: 'India Seatrade News: dehydrated onion exports, June 2024', url: U.onion }, { name: 'PIB: AAHAR 2026 exhibitors, March 2026', url: U.aahar }, { name: 'IANS: Jamnagar’s brass cluster, February 2026', url: U.brass }, { name: 'Gujarat Samachar: gas shortage in Jamnagar, 2026', url: U.shut },
    { name: 'DeshGujarat: Chemco and Kandoi in Vapi, May 2025', url: U.vapi }, { name: 'LiveLaw: Plastic Waste Management Amendment Rules 2026', url: U.pwm }, { name: 'Local Samosa: GI tags of 2026', url: U.gi },
  ],
  checked: '29 December 2026',
  cta: ['Bulk today, a shelf tomorrow', 'Show us the pack you ship now. We’ll sketch the retail version with you on a free call.'],
  tools: ['margin-chain-calculator', 'dieline-generator', 'barcode-generator'], toolsTitle: 'Tools for your first retail pack',
};
