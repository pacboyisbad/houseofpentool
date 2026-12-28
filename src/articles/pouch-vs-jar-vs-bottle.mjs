import { P, T, R, fig, table, DATE, CHECKED } from './_draw.mjs';
const Q = [['1,000', .98, 2.75], ['2,500', .70, 1.18], ['5,000', .55, .49], ['10,000', .48, .32]];
const chart = Q.map(([q, d, g], i) => { const y = 44 + i * 62, k = 225 / 2.75; return T(16, y + 25, q, { w: 800 }) + R(74, y, (d * k).toFixed(1), 18, P.sky) + T((80 + d * k).toFixed(1), y + 14, '$' + d.toFixed(2), { s: 13.5 }) + R(74, y + 21, (g * k).toFixed(1), 18, P.pink) + T((80 + g * k).toFixed(1), y + 35, '$' + g.toFixed(2), { s: 13.5 }); }).join('');
export default {
  slug: 'pouch-vs-jar-vs-bottle', type: 'guide', color: 'sun', date: DATE,
  title: 'Pouch vs Jar vs Bottle: Which Pack for a Small Brand?',
  short: 'Pouch, jar or bottle: how to choose',
  card: 'What your food needs, what 500 pouches cost, and how each pack behaves in a van and in a kitchen.',
  desc: 'Pouch, jar or squeeze bottle for a small food brand: what protects the product, what small runs cost, and how each one behaves in a van and a kitchen.',
  h1: 'Pick the pack before you fall in love with a design',
  deck: 'It decides your minimum order, your courier bill and how much room I get. The logo decides none of that.',
  verdict: 'Dry food, start with a digital pouch. Something you scoop, take a stock jar. Something you squirt on a sandwich, take a squeeze bottle.',
  body: `<p>A lot of packs get chosen because the supplier had them in stock. And then the brand lives with it for years, because every photo, carton and shelf plan is now built around that jar.</p>
<p>I’d go in this order: what does the food need, what can you afford at your quantity, and only then how it looks. I know that’s a strange thing to hear from a designer.</p>
<h2>What does the food need?</h2>
<p>Think about what spoils your product. Chips and masala hate moisture. Nuts and oils go stale with air. Sauces often go in hot, so the pack has to survive the filling day itself.</p>
<p>Glass handles heat and keeps oxygen out very well. It’s also heavy and it breaks. PET is clear and holds oxygen back better than HDPE, but ordinary PET can lose its shape with hot filling, and one bottle supplier says it can soak up chilli and garlic notes from a sauce. HDPE is tougher in that way, though its weaker oxygen barrier can dull the colour over time. So there is no perfect one, only the right one for your recipe.</p>
<p>With pouches it’s all about the layers inside. Two pouches can look the same in a photo and behave very differently after two months in Chennai. Ask what the layers are, in writing.</p>
<p>And for anything wet, talk to a food technologist before you talk to me. If the sauce depends on acid to stay safe, the line experts work to is a pH of 4.6 or lower. That’s not a home experiment.</p>
<h2>The money at small quantities</h2>
<p>A digitally printed pouch has no cylinders, so you can start low. One Indian supplier lists 500 printed matte pouches in its smallest size at ₹13,688 with GST, which is about ₹27 each. It hurts, but you’re in business with one order.</p>
<p>Gravure printing needs a metal cylinder for every colour, usually $150 to $250 each according to one pouch exporter, and minimums of 5,000 to 10,000 a design. Its worked example for a 250 g pouch shows how the two swap places.</p>
${fig(294, T(16, 26, 'Cost per pouch, first run', { w: 800 }) + R(208, 15, 13, 13, P.sky) + T(227, 26, 'Digital') + R(298, 15, 13, 13, P.pink) + T(317, 26, 'Gravure') + chart, 'Cost per pouch: at 1,000 pieces digital is $0.98 and gravure $2.75. At 2,500 it is $0.70 and $1.18. At 5,000 it is $0.55 and $0.49. At 10,000 it is $0.48 and $0.32', 'A 250 g pouch in seven colours, cylinders included in the first gravure run. One exporter’s example prices, not a quote.')}
<p>They cross at about 5,000 to 6,000 pouches of one design. Below that, print digital and don’t feel bad about it. Once a flavour is selling above that number, move that flavour. Only that one, not the whole range.</p>
<p>Jars and bottles work differently. The container is ready-made and you print only a label, so a few hundred labels and a carton of stock jars gets you started, and you can change the design next month. The risk is supply. A contract food manufacturer says glass alone can take 8 to 12 weeks to arrive. So pick a common shape that many people sell, and let the label do the talking.</p>
<h2>In the courier van</h2>
<p>Say 200 g of your product sits in a glass jar that weighs 180 g. You’re paying to send almost as much glass as food, plus the bubble wrap to keep it alive. A pouch for the same food may weigh 8 to 10 g. Those are example weights, so put your own samples on a kitchen scale.</p>
<p>But pouches burst. If somebody drops a heavy parcel on it and the seal is weak, there’s masala on everything. Get a filled sample, drop it from waist height ten times, then sit on it. That’s your lab.</p>
<h2>In the kitchen</h2>
<p>People forget this part. A jar gets a place on the kitchen shelf, facing out, and it keeps selling for you. When it’s empty it holds dal with your name still on it. A pouch gets folded, clipped with a peg and pushed to the back.</p>
<p>A squeeze bottle wins when the food goes on top of something. Mister Truk’s ketchup is in one and it makes sense, because nobody wants to look for a spoon while holding a roll. And a pouch wins in kitchens that go through a kilo at a time, which is why the <a href="{{root}}articles/funtrip-mayo-packaging-redesign">Funtrip food-service mayo</a> comes in 1 kg pouches.</p>
<h2>What each one does to the design</h2>
<p>A pouch gives me the biggest front. But the seals, the zip and the side folds eat into it, and when it’s full the middle bulges and the bottom curves away. So the important words go in the central area.</p>
<p>A jar label is small and always curved. From the front you see around a third of it. Your name has to fit in that third or people will read half a word. The legal text needs the rest, so count those words early.</p>
<p>A squeeze bottle is often tapered, so straight lines on a flat label look bent once it’s stuck on. I’d always test with a paper label on the real bottle first. And on clear film, without white ink below, your product becomes the background. Sometimes that’s beautiful. With brown sauce, not so much.</p>
${table('My quick picks', ['You sell', 'I’d start with'], [['Dry snacks, spice, coffee', 'Digital pouch, one size, two flavours'], ['Pickle, chutney, spread', 'Stock glass or PET jar with a label'], ['Ketchup, sandwich mayo, dressing', 'Squeeze bottle'], ['Food for hotels and cafés', 'Large pouch, simple bold design'], ['Gifts', 'Glass, and spend on the lid and label']])}
<p>Whichever you choose, choose the one that lets you make mistakes cheaply. In the first six months you’ll change a flavour name, a weight, probably the price. On 500 digital pouches that’s a small headache. On 10,000 it’s a godown full of regret.</p>
<p>If you’ve settled on a pouch, the <a href="{{root}}tools/pouch-size-calculator">pouch size calculator</a> will give you a starting size for your fill weight.</p>`,
  sources: [
    { name: 'Kraftix Digital: price for 500 printed pouches, India', url: 'https://www.kraftixdigital.in/how-much-does-standup-pouch-packaging-cost-for-small-batches.html' },
    { name: 'CraftPack Global: digital and gravure pouches compared', url: 'https://craftpackglobal.com/insights/digital-vs-rotogravure-pouches-break-even-guide/' },
    { name: 'The Packaging Observer: packs for shelf-stable sauces', url: 'https://www.thepackagingobserver.com/building-better-shelf-stable-sauces-with-smarter-packaging-and-processing/' },
    { name: 'Gracepack: PET and HDPE for hot sauce', url: 'https://gracepackcondimentpackaging.com/resources/blog/pet-vs-hdpe-hot-sauce-bottles-food-grade-plastic/' },
    { name: 'Harvestia Group: sauce manufacturing in India, lead times', url: 'https://www.harvestiagroup.com/post/sauces-chutneys-condiments-contract-manufacturing-in-india-how-to-build-a-table-top-brand-from-c' },
  ], checked: CHECKED,
  disclosure: 'Most of these sources sell pouches, bottles or filling. Funtrip and Mister Truk are our own clients.',
  tools: ['pouch-size-calculator', 'label-size-calculator', 'digital-vs-offset-calculator'], related: ['how-to-launch-a-sauce-brand-in-india', 'spot-uv-foil-matte-finish-cost'],
};
