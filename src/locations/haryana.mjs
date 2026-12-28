import { area, hero, city, sec, two, side, a } from './_region.mjs';
const cities = [['karnal', 'Karnal'], ['panipat', 'Panipat'], ['sonipat', 'Sonipat'], ['ambala', 'Ambala'], ['rohtak', 'Rohtak'], ['sirsa', 'Sirsa']];
const U = {
  basmati: 'https://www.tribuneindia.com/news/haryana/testing-labs-to-be-set-up-in-karnal-amritsar-to-boost-basmati-quality',
  panipat: 'https://www.tribuneindia.com/news/haryana/trumps-50-tariff-battered-panipat-exports/',
  sain: 'https://packagingsouthasia.com/type-of-packaging/monocartons/sain-packagings-heidelberg-cs-92-5-color-plus-coater/',
  rai: 'https://msme.haryana.gov.in/food-park-rai', symega: 'https://www.foodbusinessmea.com/symega-launches-new-manufacturing-plant-in-sonipat-haryana/',
  ambala: 'https://organiser.org/2026/11/08/424998/bharat/ambala-city-of-scientific-instruments-and-leading-market-of-asia/',
  rohtak: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2174456',
  sirsa: 'https://www.tribuneindia.com/news/haryana/sirsa-kinnow-earns-gi-tag-decade-of-scientific-farming-bears-fruit/',
  gate: 'https://www.afaqs.com/marketing/inside-india-gates-packaging-led-reset-for-a-changing-staples-market-10961847',
};
export default {
  slug: 'haryana', city: 'Haryana', country: 'India', region: true, cities,
  line: 'Basmati, bath mats, microscopes and the state’s first GI-tagged fruit, all on one highway.',
  title: 'Packaging Design in Haryana: Karnal, Panipat, Sonipat',
  desc: 'Packaging and branding notes for Karnal, Panipat, Sonipat, Ambala, Rohtak and Sirsa: rice, home textiles, lab goods, dairy and kinnow, with local printers.',
  h1: ['Packaging design for', 'Haryana’s factory towns.'], area: area(cities.map(c => c[1])),
  body: hero('lime', 'Packaging design for', 'Haryana’s factory towns.', 'Drive from Sonipat to Ambala and you pass rice, blankets and microscopes in about three hours. Most of it is sold by people whose names never appear on the pack. We design packs that change that. We’re a remote studio based in India and don’t have a Haryana office.', cities)
  + side('', 'One question sorts every pack here', `<p>Ask who opens it. In Haryana the answer is usually one of three people, and each wants something different.</p>
<ol><li><strong>A buyer in another country.</strong> Panipat and Karnal live on this person. He wants codes, counts and a carton that survives a container.</li>
<li><strong>A technician or shopkeeper.</strong> Ambala sells to him. He wants to find the right part fast and not break it.</li>
<li><strong>A family in Delhi.</strong> Rohtak, Sirsa and the food units of Sonipat can reach her in two hours. She wants to know it’s fresh and why it’s better than what she already buys.</li></ol>
<p>Trouble starts when one pack tries to please two of them. A rice bag covered in export certificates looks cold in a Gurugram kitchen. A pretty box in a container port is only a box. The Gurugram and Delhi shelf has <a href="{{root}}locations/delhi-ncr">its own page</a>.</p>`)
  + sec('sun', 'The export belt', two(
    city('karnal', 'Karnal', `<p>Rice is the business here, and purity is now part of the label. In October 2025 the export board and the rice exporters’ body announced ${a(U.basmati, 'pesticide testing labs for Karnal and Amritsar')}, because shipments were being turned back over residue. The same report put the year’s basmati exports at a record 6.02 million tonnes.</p>
<p>At home, the hard part is choice. ${a(U.gate, 'India Gate found')} shoppers couldn’t tell which bag was for which dish, so they picked on price. A small Karnal mill can solve that better than a giant, because it sells three grains and not thirty.</p>
<p>Put the dish on the front. “For biryani, 1121, aged 18 months” is a full sales pitch in five words and a number. If your lot is tested, print the lab, the date and the batch near the seal. And add a window: people trust long grains they can see.</p>`),
    city('panipat', 'Panipat', `<p>Panipat turns over about ₹60,000 crore a year in textiles, with ${a(U.panipat, 'some 500 exporters and around 200 spinning mills')}, many spinning yarn from old clothes. Then came 2025. American duty reached 50% in August, and close to 60% of the export trade was tied to that one country.</p>
<p>A factory that lost a US order can sell the same bath mat in Lucknow or Kochi. What it can’t do is sell it in an export polybag with a style code. For Indian shelves you need a name, a belly band, a photo of the mat in a real bathroom, washing notes in pictures and an MRP.</p>
<p>The recycled yarn is your best story and most sellers hide it. “Made from about nine old sweaters” is lovely, provided you’ve done the sum and can show it. Don’t print a recycling logo without the certificate behind it.</p>`)))
  + sec('', 'Suppliers and specialists', two(
    city('sonipat', 'Sonipat', `<p>If you’re packing food, medicine or cosmetics in north India, your carton may already come from here. Sain Packaging moved from Burari in Delhi to Sonipat and put in ${a(U.sain, 'its first new Heidelberg, a five-colour press with a coater')}, alongside Bobst die-cutters. It mostly prints medicine cartons.</p>
<p>The state’s food park at Rai sits on the highway, with ${a(U.rai, '115 acres in its first phase')}. Symega, a flavour company from Kochi, ${a(U.symega, 'opened a plant in the same industrial area')} to make seasonings for snacks and noodles.</p>
<p>So a snack brand can get its masala, its film and its carton within one short drive. Use that. Ask for a meeting with all three in one day, and carry the same dummy pack to each. A lot of pack trouble is just two vendors guessing about each other.</p>`),
    city('ambala', 'Ambala', `<p>Around ${a(U.ambala, '2,000 units and more than 20,000 workers')} make or sell scientific instruments in Ambala, from school microscopes to test tubes. The makers’ association dates from the early 1970s and runs its own expo.</p>
<p>China usually wins on price. It rarely wins on what happens after the box is opened. A lab assistant in Ranchi gets a carton of forty glass items, no picture list, and one is broken. Now he has to phone someone.</p>
<p>Design for that moment. A printed outline on the foam showing where each piece goes. A contents card with photos and part numbers. A QR code that opens a two-minute set-up video. Bright “glass” marks on all six sides of the carton, not just the top. None of this is costly, and schools reorder from the supplier who made the first day easy.</p>`)))
  + sec('tint', 'Fresh food, two hours from Delhi', two(
    city('rohtak', 'Rohtak', `<p>In October 2025 the Sabar dairy, part of the Amul family, opened a ₹350 crore extension at Rohtak. It can make ${a(U.rohtak, '150 tonnes of curd, three lakh litres of buttermilk and 10,000 kg of sweets a day')}. The government called it the country’s largest plant for those products.</p>
<p>A local dairy or sweet shop won’t beat that on cost. It can beat it on time and taste. Print the hour it was set, not only the date. Sell in clay or a returnable steel tin in the neighbourhood. For gajak and rewri, which travel, use a rigid box with a moisture-proof inner bag, and keep the winter look for winter. “November to February only” on the lid gives people a reason to buy today.</p>`),
    city('sirsa', 'Sirsa', `<p>We’d planned to write about Hisar, but Sirsa had the better story. Its kinnow got a GI tag on 17 June 2026, ${a(U.sirsa, 'the first fruit from Haryana to have one')}. The district grows about 1.82 lakh tonnes a year on 13,106 hectares.</p>
<p>Kinnow is sold loose, in the same red net bag as everyone else’s. A farmer group that’s allowed to use the tag could own the season with a small sticker on each fruit, a printed net sleeve with the grower’s village, and a five-kilo gift carton for December. Juice is harder, since kinnow turns bitter after pressing. Test shelf life before you design a bottle.</p>`)))
  + side('sky', 'How a project with us would run', `<p>We’d ask you to walk your phone camera down your own packing line, slowly, no talking. Ten minutes of that tells us more than a form: how the bag is filled, who sticks the label, what gets thrown in a corner.</p>
<p>Then we agree which of the three people above the pack is for. You get two front designs, both shown next to what that person buys today. Export packs come with a clean label layout for each country, and we ask your buyer or agent to approve the legal text, because the importer answers for it there.</p>`),
  faqs: [
    ['Our rice is sold in plain bags to wholesalers. When does a brand make sense?', 'When one wholesaler starts asking for your lot by name. Begin with a 5 kg bag for that market only. The 25 kg sack can stay plain for years.'],
    ['We lost US orders. How fast can we get a home brand going?', 'A name check, simple logo, belly band and photos can be ready well before a new product can. Start with stock you already have and sell a small run online to learn which designs move.'],
    ['Do lab instruments really need branding?', 'They need clear labelling, which is most of what branding is in this trade. A maker whose parts are easy to identify and reorder gets remembered.'],
  ],
  sources: [
    { name: 'The Tribune: basmati testing labs, October 2025', url: U.basmati }, { name: 'afaqs!: India Gate’s pack research, January 2026', url: U.gate }, { name: 'The Tribune: Panipat and US tariffs, December 2025', url: U.panipat },
    { name: 'Packaging South Asia: Sain Packaging, January 2026', url: U.sain }, { name: 'Haryana MSME department: Food Park, Rai', url: U.rai }, { name: 'Food Business MEA: Symega in Sonipat', url: U.symega },
    { name: 'Organiser: Ambala’s instrument makers, November 2026', url: U.ambala }, { name: 'PIB: Sabar dairy, Rohtak, October 2025', url: U.rohtak }, { name: 'The Tribune: Sirsa kinnow GI, July 2026', url: U.sirsa },
  ],
  checked: '29 December 2026',
  cta: ['Walk us down your packing line', 'Bring your phone and your current pack to a free call. We’ll tell you what to fix first.'],
  tools: ['barcode-generator', 'margin-chain-calculator', 'label-requirement-checker'], toolsTitle: 'Tools for makers and exporters',
};
