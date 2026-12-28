import { area, hero, city, sec, two, side, table, a } from './_region.mjs';
const cities = [['amritsar', 'Amritsar'], ['jalandhar', 'Jalandhar'], ['patiala', 'Patiala'], ['bathinda', 'Bathinda'], ['solan', 'Solan']];
const U = {
  kulcha: 'https://newswav.com/article/process-to-secure-gi-tag-for-amritsari-kulcha-begins-A2606_nMXLNK',
  grd: 'https://yourstory.com/smbstory/business-amritsari-papad-punjabi-wadi-ludhiana-msme-canada-australia-big-bazaar-d-mart/amp',
  jal: 'https://yourstory.com/2026/08/jalandhar-sports-goods-industry',
  pank: 'https://indianmasterminds.com/features/change-makers/brand-pankhari-brings-professionalism-in-women-shgs-of-patiala-broadens-market-reach',
  honey: 'https://www.tribuneindia.com/news/bathinda/punjab-awarded-for-bathinda-honey-in-delhi-578007',
  hpmc: 'https://www.tribuneindia.com/news/himachal/hpmc-expands-product-range-market-reach-nationwide-negi',
  carton: 'https://www.freshplaza.com/north-america/article/9740759/himachal-enforces-packaging-rules-plans-us-144m-apple-support/',
  gi: 'https://www.localsamosa.com/year-round-up-2026/gi-tags-in-2026-12896090',
};
export default {
  slug: 'punjab-himachal', city: 'Punjab and Himachal', country: 'India', region: true, cities,
  line: 'Kulcha paperwork, footballs without names, desert honey and an apple box set by law.',
  title: 'Packaging Design in Punjab & Himachal: Amritsar to Solan',
  desc: 'A packaging guide for Amritsar, Jalandhar, Patiala, Bathinda and Solan: what each city makes, who owns the name, the apple carton rule and what to put on a pack.',
  h1: ['Packaging design across', 'Punjab and Himachal.'], area: area(cities.map(c => c[1])),
  body: hero('sun', 'Packaging design across', 'Punjab and Himachal.', 'Five places, and in most of them somebody else is making money from the local name. This page is about getting that name onto your own pack. House of Pentool is a remote studio in India, with no office in either state.', cities)
  + sec('', 'Who owns the name on the packet', `${table(['Place', 'Who profits from the name today', 'First pack to fix'], [
    ['Amritsar: kulcha, papad', 'Restaurants and makers all over India', 'A box that proves it’s really from there'],
    ['Jalandhar: footballs, bats', 'The foreign brand printed on the ball', 'Your own label for one sport'],
    ['Patiala: phulkari, juttis', 'Resellers in Delhi and Jaipur', 'A maker’s card and a decent shoe box'],
    ['Bathinda: honey', 'Bulk buyers who blend it', 'A jar that names the flower'],
    ['Solan: apples, mushrooms', 'Juice brands buying concentrate', 'A bottle with the valley on the front']])}
<p>The table is our reading of these markets, built from the reports further down. Ludhiana’s bakers and knitters, and the tricity with Baddi, have <a href="{{root}}locations/ludhiana">their</a> <a href="{{root}}locations/chandigarh">own pages</a>.</p>`)
  + sec('tint', 'Food with a famous address', two(
    city('amritsar', 'Amritsar', `<p>In June 2026 Punjab’s food processing department called kulcha makers to a meeting. The plan is to form an Amritsari Kulcha Makers’ Association, because only a body like that can apply for a GI tag. The department’s complaint is simple: ${a(U.kulcha, 'the dish is copied across India and the original makers get no credit')}.</p>
<p>A frozen or half-baked kulcha is a real product, and it’s a packaging problem more than a cooking one. It needs a flat, stiff pack so it doesn’t crack, a vent or a proper seal depending on how you bake it, and a picture that shows the layers. Until the tag comes through, say “made in Amritsar” with your address. That’s true, and a kitchen in Pune can’t print it.</p>
<p>Papad tells you what happens if you wait. GRD, one of the known “Amritsari papad” names, ${a(U.grd, 'was built in Ludhiana')} from 1937. By 2019 it was in D Mart and Metro with 14 products.</p>`),
    city('bathinda', 'Bathinda', `<p>Honey is the district’s official One District One Product crop, and in January 2024 it won ${a(U.honey, 'a special mention at the first national ODOP awards')}. Few shoppers outside Punjab have heard this.</p>
<p>Every honey jar in India says pure. So don’t. Write which flower the bees worked and the month you took it out: mustard, February. Add a batch number that opens a lab report on your site. A square jar also stands closer on a shelf than a round one and gives you a flat face for the label.</p>
<p>Honey crystallises in winter, and people think it’s sugar. One line on the back, “It sets in the cold. Stand the jar in warm water”, saves you a dozen angry calls.</p>`)))
  + sec('', 'Makers without a label', two(
    city('jalandhar', 'Jalandhar', `<p>Footballs and bats carrying Adidas, Nike, Puma and Slazenger names once came out of this city. At its peak it held about 90% of India’s sports goods exports. ${a(U.jal, 'YourStory put the share at about 35% in August 2026')}, behind Meerut at 45%. Inflatable balls are still some 60% of what Jalandhar makes.</p>
<p>If you stitch for others, your own brand can start with one ball for one buyer: the school PE teacher, say, or the five-a-side turf owner. He doesn’t care about a star player on the box. He wants size, panel type, surface and a guarantee, big enough to read across a store room.</p>
<p>Ship the ball flat with a needle and you cut the carton to a fraction of its size. Print the pumping pressure on the ball itself, since the box is gone by day two.</p>`),
    city('patiala', 'Patiala', `<p>The district administration set up Pankhari in 2022, one brand and one shop for women’s self-help groups. ${a(U.pank, 'Phulkari dupattas and Patiala juttis')} sit there beside farm foods.</p>
<p>A shared brand is hard to pack for, because no two groups make the same size or finish. The trick is to standardise only three things: the tag, the bag and the maker’s card. Leave everything else alone. On the card, put the woman’s name, her village and the hours in the piece. Forty hours explains a price better than “premium” can.</p>
<p>For juttis, print left and right care notes inside the lid. They’re made straight, they shape to the foot, and a first-time buyer in Bengaluru will think you sent two of the same.</p>`)))
  + side('sky', 'The hills have a box rule', city('solan', 'Solan', `<p>Solan district runs from mushroom farms to the Parwanoo plant of HPMC, the state’s fruit company. In the 2025 season HPMC made ${a(U.hpmc, '860 tonnes of apple concentrate from 12,900 tonnes of fruit')} and said it wanted wider products and buyers across India.</p>
<p>Fresh apples come with a packing law. Himachal wants them sold by weight in a ${a(U.carton, 'universal carton')}, and in June 2025 the horticulture minister said buyers and sellers who ignore it would face action. If you grow or trade, your brand can’t rely on a taller box any more. It has to live in the print on the box, the sticker on the fruit and the tray inside.</p>
<p>That’s good news for small orchards. When every carton is the same size, the best-looking one wins the mandi photo. Use one flat colour on brown board, a big orchard name, the grade and the count. Two inks are plenty.</p>
<p>The state had a good year for names too. Kinnauri apple and Mandi’s sepu vadi are among the Himachal products ${a(U.gi, 'listed with new GI tags in 2026')}. Check the official registry and get listed as an authorised user before you print either name.</p>`) )
  + sec('sun', 'Print and bags, before you order', `<ul class="dots"><li>Punjab’s 120-micron minimum for carry bags covers compostable bags as well. The board said so in August 2026.</li><li>Shop boards in Punjab need the name in Gurmukhi. That rule is about boards. On the pack, Punjabi is your choice.</li><li>Carton printers in Baddi are used to medicine work, so they’re strict about colour and barcodes. That helps if you’re making food cartons in Solan or Patiala.</li></ul>
<p>With us, you’d begin with one product and one buyer. Tell us who you’d love to see holding it. We’ll look at what that person buys now, then show you three front panels on a call. The rest of the range waits until that one is right.</p>
<p>One more thing about selling across the state line. A pack that works in Amritsar can feel loud in Shimla, where a lot of the buying is done by tourists looking for something small and quiet to carry home. If you sell in both, keep the logo and the colours, and make a smaller gift size for the hills with a plain paper sleeve. It uses the same jar or box inside, so you’re only paying for one extra print.</p>`),
  faqs: [
    ['Can I write “Amritsari” on papad made in Ludhiana or Delhi?', 'People do, and there’s no papad GI that we found to stop them. Still, be straight on the back about where it’s made. If a tag is granted later, you’d have to follow its rules, so don’t build the whole brand on that one word.'],
    ['We export sports goods under buyer brands. Will our own label upset them?', 'It might, so check your contracts. Choose a sport, price or country your buyers don’t touch, and use a separate name. Many makers begin with schools and academies in India.'],
    ['Is it worth branding apples when prices change daily?', 'Yes, if you sell direct or to a few regular buyers. The brand is there so they ask for your crates again next week. It won’t lift the auction rate by itself.'],
  ],
  sources: [
    { name: 'Tribune report on the Amritsari kulcha GI plan, June 2026', url: U.kulcha }, { name: 'YourStory: GRD papad, December 2019', url: U.grd }, { name: 'YourStory: Jalandhar’s sports goods, August 2026', url: U.jal },
    { name: 'Indian Masterminds: Pankhari, Patiala, November 2022', url: U.pank }, { name: 'The Tribune: Bathinda honey award, January 2024', url: U.honey }, { name: 'The Tribune: HPMC, November 2025', url: U.hpmc },
    { name: 'FreshPlaza: Himachal’s universal carton, June 2025', url: U.carton }, { name: 'Local Samosa: GI tags of 2026', url: U.gi },
    { name: 'TeamLease RegTech: Punjab’s 120 micron clarification', url: 'https://teamleaseregtech.com/updates/article/59438/ppcb-clarified-the-120-micron-requirement-for-biodegradable-and-compos/' },
  ],
  checked: '29 December 2026',
  cta: ['Who should be holding your product?', 'Tell us on a free call. We’ll work backwards from that person to the pack.'],
  tools: ['label-requirement-checker', 'margin-chain-calculator', 'dieline-generator'], toolsTitle: 'Tools to use before you print',
};
