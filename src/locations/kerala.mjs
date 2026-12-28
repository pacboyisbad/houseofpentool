import { area, hero, city, sec, two, side, a } from './_region.mjs';
const cities = [['alappuzha', 'Alappuzha'], ['kozhikode', 'Kozhikode'], ['thrissur', 'Thrissur'], ['thiruvananthapuram', 'Thiruvananthapuram'], ['kannur', 'Kannur']];
const U = {
  green: 'https://www.onmanorama.com/news/kerala/2026/11/15/sustainable-packaging-from-coconut-fiber-eco-friendly-cosmetic-packaging-startup.html', ful: 'https://keralakaumudi.com/en/lifestyle/general/authentic-kozhikodan-halwa-varieties-1746227', chef: 'https://www.onmanorama.com/news/business/2025/06/21/startup-from-kozhikode-chefhouse-sets-sights-on-snack-market.html',
  dh: 'https://dealroom.co/news/183805-malayali-investors-beat-wipro-murugappa-for-500-crore-double-horse-stake/', big: 'https://english.dhanamonline.com/business-kerala/big-players-target-keralas-packaged-food-firms-as-quick-commerce-heats-up-9000330', milma: 'https://www.lokmattimes.com/national/kerala-court-slaps-rs-one-crore-fine-for-private-dairy-for-violating-state-co-ops-trademark/amp',
  mark: 'https://thesouthfirst.com/keralam/kerala-brand-goes-big-10-new-products-join-the-fold-but-old-hurdles-remain/', kaaro: 'https://www.localsamosa.com/business/kaaro-brand-feature-12392551', kan: 'https://lsgkerala.gov.in/index.php/en/kudumbashree/featured-topics/kudumbashree-kannur-district-mission-launches-branded-chips-and', act: 'https://prsindia.org/files/bills_acts/acts_states/kerala/2026/Act3of2026KL.pdf',
};
export default {
  slug: 'kerala', city: 'Kerala', country: 'India', region: true, cities,
  line: 'Lipstick cases made of coir, halwa with a famous investor and a milk packet that went to court.',
  title: 'Packaging Design in Kerala: Kozhikode, Thrissur, Trivandrum',
  desc: 'Packaging and branding guide for Alappuzha, Kozhikode, Thrissur, Thiruvananthapuram and Kannur: coir packs, halwa, the Milma ruling and the Kerala mark.',
  h1: ['Packaging design across', 'Kerala.'], area: area(cities.map(c => c[1])),
  body: hero('', 'Packaging design across', 'Kerala.', 'Kerala’s food brands are being bought, copied and shipped around the world, and most of the lessons are about packaging. Here are five cities and what each can teach a founder. House of Pentool is based in India and works remotely. We don’t have a Kerala office.', cities, `<li><a class="tag" href="{{root}}locations/kochi">Kochi, own page</a></li>`)
  + side('lime', 'A new material from old coir', city('alappuzha', 'Alappuzha', `<p>Alappuzha has woven coir for generations and thrown away the scraps. Aardra S Nair’s company Greenmore ${a(U.green, 'mixes that waste fibre with plant-based plastic')} and moulds it into jars and boxes for cosmetics. She’s from Alappuzha, and the containers are made at an incubation centre in Kochi. Onmanorama told the story in November 2026.</p>
<p>It’s the most interesting packaging idea we found in the state, for a plain reason. You can see the fibre. Most “green” plastic looks exactly like plastic, so a customer has to take your word for it. Here the pack is the proof.</p>
<p>If you’re tempted, for a balm, a soap or a small gift, sort these out before you order:</p>
<ol><li>How it behaves with oil and water. Ask for a test with your own product inside for ninety days.</li>
<li>Whether the lid fits the same way every time. Natural fibre varies.</li>
<li>What happens at the end. “Compostable” may mean only in an industrial plant. Print what a customer can really do with it at home.</li>
<li>How it takes a label. A rough surface needs a strong glue, or a debossed logo and no label at all.</li></ol>
<p>And stay away from the houseboat. A brown fibre jar from this town needs no picture of the backwaters.</p>`))
  + sec('', 'Food companies on the move', two(
    city('kozhikode', 'Kozhikode', `<p>Fulva was begun by four friends from Chaliyam with ₹30,000 and ${a(U.ful, 'sold ₹3.9 crore of halwa last financial year')}, up from ₹1.34 crore. It has ten outlets and 25 flavours, and Aman Gupta of boAt has joined as a shareholder.</p>
<p>Look at the price list. A 200 g pack is ₹199, and a 2 kg box with 24 flavours is ₹1,500. The big one isn’t for eating at home. It’s for a wedding, an office or a flight to Sharjah, and it lets people find a favourite they’ll reorder. If you make sweets, a sampler box is your best salesman. Number the pieces and put a map of flavours in the lid.</p>
<p>Halwa is sticky and bright. Wrap each piece, choose a pale tray so the colours glow and keep the outside calm.</p>
<p>There’s also Chefouse, which makes ${a(U.chef, 'millet, jackfruit and banana snacks at Kakkanchery')} nearby and hopes for 20 units in the state. With a new product every month, it needs one strong pack template far more than it needs new designs.</p>`),
    city('thrissur', 'Thrissur', `<p>In December 2026 a group of Malayali investors ${a(U.dh, 'bought 60% of Double Horse')}, the Thrissur rice brand from 1959, valuing it near ₹500 crore. They beat Wipro and Murugappa. Before that, Norway’s Orkla had taken Eastern, and ${a(U.big, 'Wipro had bought Nirapara and Brahmins')}.</p>
<p>So what were they paying for? Not the mills. Rice can be milled anywhere. They paid for a horse that three generations can point at from across a shop.</p>
<p>If your family runs a food brand in Thrissur, treat the pack as an asset with a value. Register the picture, the name in both scripts and the main colours. Keep dated samples of every old pack, since they prove how long you’ve used it. Bring the range under one look now. A buyer’s first question will be how far the name can stretch, and a messy range makes the answer hard to see.</p>`)))
  + sec('sun', 'Court, mark and cloth', two(
    city('thiruvananthapuram', 'Thiruvananthapuram', `<p>In June 2025 a commercial court in the capital ordered a private dairy to ${a(U.milma, 'pay ₹1 crore for milk packets that looked like Milma’s')}. The rival was called Milnna. The court also barred it from using that name or a similar design on any milk product.</p>
<p>Everybody has met this “inspired by” brief. A founder brings the market leader’s pack and says make ours like this. It’s a bad idea even before the lawyers. You spend your money reminding people of somebody else.</p>
<p>The state gives you a fairer shortcut. The ${a(U.mark, 'Kerala Brand quality mark')} began with coconut oil and in late 2025 opened to ten more kinds of product, tea, coffee, honey and ghee among them. You need the right licences, set quality standards and a declaration on fair work. It runs for two years at a time. A mark you’ve earned does more than a pack you’ve copied.</p>`),
    city('kannur', 'Kannur', `<p>Kannur’s looms made the checks and crepe that the world once bought. Kaaro, a label written up in August 2026, works with ${a(U.kaaro, 'weavers in Chirakkal')} and uses old unsold cloth as well as new. Its founder also wants to bring Kannur crepe back.</p>
<p>Cloth from old stock runs out, and that’s a selling point. Tell the buyer how many metres there were. “One of 38 shirts from this roll” on a small woven tag makes a stronger case than a paragraph on sustainability.</p>
<p>In food, the Kudumbashree women’s network launched ${a(U.kan, 'pickles and chips under the name “Kannur”')} in 2022, from 35 units. A place name shared by many makers needs strict rules: same label size, same jar, same seal. One leaking bottle hurts all thirty-five. If you’re in a group like that, spend the first money on a common jar and a filling guide with photos.</p>`)))
  + side('tint', 'Before you print anything in Kerala', `<ul class="dots"><li><strong>Malayalam.</strong> A 2026 state law says products made and sold in Kerala ${a(U.act, 'must show their name and directions in Malayalam too')}. The <a href="{{root}}locations/kochi">Kochi page</a> explains the section and what isn’t clear yet.</li>
<li><strong>Rain.</strong> For five months of the year, paper bends and labels lift. Choose a synthetic label for anything that sits in a fridge or a wet shop.</li>
<li><strong>Oil.</strong> Banana chips, halwa and pickles all creep through weak card. Ask for a grease-resistant layer and leave a sample on white paper overnight.</li>
<li><strong>The Gulf.</strong> If half your buyers are there, plan space for an Arabic label from day one. It’s much easier than sticking one over your logo later.</li></ul>`)
  + side('', 'If we worked on it together', `<p>We’d ask to see your product where it lives now: in your shop, on your cousin’s kitchen counter in Muscat, in the back of a tempo. Send phone photos. Then we’d write one sentence about why somebody should pick it over the big name next to it.</p>
<p>When that sentence is right, design is quick. You get the main pack, the gift pack and the app images. For Malayalam we set the type with care, and you have a strict reader check it, ideally a retired teacher.</p>`),
  faqs: [
    ['Can my pack use the same colours as a famous brand?', 'A single colour is usually fine. A similar name with similar colours in the same layout is where trouble starts, as the Milma case shows. If a hurried shopper could mix them up, change it.'],
    ['Do I need the Kerala Brand mark?', 'No, it’s voluntary. It’s worth a look if you sell outside the state, where buyers want proof that coconut oil or spices are really from Kerala.'],
    ['We only sell to relatives and NRIs. Is a brand worth it?', 'Yes, small and simple. Good jars, a label that lists everything and a tamper seal will calm airport staff and impress the neighbour who tries it next.'],
  ],
  sources: [
    { name: 'Onmanorama: Greenmore’s coir packs, November 2026', url: U.green }, { name: 'Kerala Kaumudi: Fulva halwa, May 2026', url: U.ful }, { name: 'Onmanorama: Chefouse, June 2025', url: U.chef }, { name: 'Dealroom: Double Horse stake, December 2026', url: U.dh }, { name: 'Dhanam: Kerala’s packaged food deals, February 2025', url: U.big },
    { name: 'Lokmat Times: the Milma trademark ruling, June 2025', url: U.milma }, { name: 'The South First: Kerala Brand adds ten products, November 2025', url: U.mark }, { name: 'Local Samosa: Kaaro, August 2026', url: U.kaaro }, { name: 'Kerala Local Self Government: Kannur brand, April 2022', url: U.kan }, { name: 'PRS India: Kerala Act 3 of 2026', url: U.act },
  ],
  checked: '29 December 2026',
  cta: ['One sentence, then one pack', 'Tell us why people should choose yours. We’ll help you say it on a free call.'],
  tools: ['label-requirement-checker', 'dieline-generator', 'margin-chain-calculator'], toolsTitle: 'Tools for Kerala makers',
};
