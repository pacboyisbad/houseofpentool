const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const jump = l => `<nav aria-label="Cities on this page"><ul class="tags" style="margin-top:22px">${l.map(([i, n]) => `<li><a class="tag" href="#${i}">${n}</a></li>`).join("")}</ul></nav>`;
const cities = l => l.map(([, name]) => ({ "@type": "City", name }));
const list = [['nairobi', 'Nairobi'], ['lagos', 'Lagos'], ['accra', 'Accra'], ['johannesburg', 'Johannesburg'], ['cape-town', 'Cape Town']];
export default {
  slug: 'africa', city: 'African cities', country: 'Regions',
  line: 'Kenyan tea kept at home, 100,000 coffee-sachet shops in Nigeria and tougher crisp bags in South Africa.',
  title: 'Packaging Design for African Food & Drink Brands',
  desc: 'Packaging design for food and drink makers in Nairobi, Lagos, Accra, Johannesburg and Cape Town: local launches, sachets, label rules and packaging shows.',
  h1: ['Packaging design for', 'African food and drink brands.'], area: cities(list),
  body: `<header class="hero sun"><div class="wrap"><p class="crumb"><a href="{{root}}locations">Locations</a> / Africa</p>
<h1>Packaging design for <span class="box">African food and drink brands.</span></h1>
<p class="sub">Tea, cocoa, noodles, rooibos. The five cities here grow or make things the world already buys, and more of it is now being packed and branded at home. We’re an Indian packaging studio, working remotely, with no office in Africa.</p>
${jump(list)}</div></header>

<section class="sec"><div class="wrap split l"><div><h2>Why an Indian studio might suit you</h2></div><div>
<p>We design for the same kind of shop you sell in. A kirana in Indore, a duka in Nairobi and a spaza in Soweto have plenty in common: a counter, a crowded back wall, a shopkeeper who picks the pack for you and customers who count coins.</p>
<p>In that shop your pack hangs in a strip or sits two metres behind the counter. People ask for it by name or by colour. So it needs a name that’s easy to say, a colour that’s easy to describe and a price that’s easy to see.</p>
<p>Supermarkets are a second job with a different pack. We’d always design for the counter first, then check that the design holds up under bright lights in a mall.</p></div></div></section>

<section class="sec tint"><div class="wrap split l"><div><h2>Growers start to sell their own name</h2></div><div>
<h3 id="nairobi" style="scroll-margin-top:100px">Nairobi</h3>
<p>Kakuzi, a Kenyan farming company, launched its first tea for local shoppers on 4 February 2026. It’s a loose-leaf black tea in 250 g and 500 g packs (${a('https://allafrica.com/stories/202602040408.html', 'allAfrica')}). In May, packaged githeri, the maize and beans many Kenyans grew up on, drew crowds at a millers’ conference in the city (${a('https://www.standardmedia.co.ke/sports/amp/enterprise/2001547075/packaged-githeri-the-rise-of-ready-to-eat-meals', 'The Standard')}).</p>
<p><strong>What to do with that:</strong> a dish from home needs a pack that respects it. Show the real thing in a real bowl. Name it in Swahili and explain it in English for the shopper who’s new to it. For tea, tell people how many cups are in the bag. That’s the sum they do in their heads.</p>
<p><strong>Rules:</strong> labels in English, Kiswahili or both, with batch numbers and dates on food. Imported food should land with more than 75% of its shelf life left, which is a tough target for goods coming by sea. Print the date at the factory on the day of packing, not on the day of loading.</p>
<p><strong>Meet suppliers:</strong> Propak East Africa, 2 to 4 March 2027, Sarit Expo Centre, Westlands.</p></div></div></section>

<section class="sec sky"><div class="wrap split l"><div><h2>The sachet city</h2></div><div>
<h3 id="lagos" style="scroll-margin-top:100px">Lagos</h3>
<p>Promasidor unveiled a refreshed Cowbell Coffee 3-in-1 at its Lagos headquarters in December 2026. It’s coffee, creamer and sugar in one sachet, stocked by more than 100,000 outlets across the country (${a('https://www.thisdaylive.com/2026/12/08/promasidor-unveils-new-brand/', 'ThisDay')}). Two years before, Flour Mills relaunched Honeywell in the city with new packs that draw on Nigerian culture, and changed some pack sizes for semo and wheat (${a('https://nairametrics.com/2024/12/16/flour-mills-relaunches-honeywell-brand-rules-out-price-increase-in-noodle-products/', 'Nairametrics')}).</p>
<p><strong>What to do with that:</strong> design the strip as well as the sachet. Ten of them hang in a row, so your logo repeats ten times. If the pattern looks good repeated, you’ve bought yourself a small poster in every shop. If it turns to noise, simplify.</p>
<p>Think about the tear line too. A sachet torn across the brand name looks like rubbish. Torn across a plain band, it still says who made it.</p>
<p><strong>Rules:</strong> weights in metric units only. Packs with two systems of measurement can be seized or refused, so an Indian or American export pack showing ounces is a risk. Show the maker, origin, batch, production and expiry dates, and ask your importer about product registration.</p>
<p><strong>Meet suppliers:</strong> Propak West Africa was held at the Landmark Centre in 2026 with over 200 exhibitors. It’s returning in 2027 with an extra hall. We didn’t find confirmed dates.</p></div></div></section>

<section class="sec"><div class="wrap split l"><div><h2>Cocoa that stays long enough to become chocolate</h2></div><div>
<h3 id="accra" style="scroll-margin-top:100px">Accra</h3>
<p>Ghana’s tourism authority opened National Chocolate Month in Accra on 12 February 2026, asking people to eat more of the cocoa their own country grows (${a('https://allafrica.com/stories/202602120298.html', 'allAfrica')}). Industry is moving the same way. Niche, a large Ghanaian cocoa processor, started a line of 180 ml flavoured milk drinks with Tetra Pak, reported in November 2025 (${a('https://www.myjoyonline.com/tetra-pak-drives-local-manufacturing-through-niche-partnership', 'MyJoyOnline')}).</p>
<p><strong>What to do with that:</strong> Accra makers have a story Swiss brands can’t tell. Try not to spend it all on a map of Africa and a kente border. Name the growing region, the farmer group or the maker. If you use a woven pattern, credit the weavers and learn what the pattern means.</p>
<p>Heat matters as well. Chocolate that softens on a market stall needs a wrap that can be opened and closed without falling apart. Ask for an inner foil and a separate outer sleeve, so the outside stays clean even when the inside suffers.</p>
<p><strong>Rules:</strong> ingredients, production date, a best-before or use-by date, storage and usage instructions, net content, maker’s name and address, origin, and a batch number where it applies. Marks must be readable and in ink that doesn’t rub off.</p></div></div></section>

<section class="sec sun"><div class="wrap"><h2>South Africa: two cities, two shelves</h2><div class="split" style="margin-top:20px"><div>
<h3 id="johannesburg" style="scroll-margin-top:100px">Johannesburg</h3>
<p>Tiger Brands began as a family business in Newtown. In November 2025 it refreshed its corporate logo, with a sharper tiger in the same red and black (${a('https://www.bizcommunity.com/article/tiger-brands-launches-refreshed-corporate-brand-952044a', 'Bizcommunity')}). In a change you’ll see across the country, Simba announced thicker crisps in stronger bags with clearer flavour cues in April 2026, for big retailers and spaza shops alike (${a('https://thestar.co.za/lifestyle/2026-04-28-simba-enhances-the-crunch-a-familiar-favourite-gets-a-bold-upgrade/', 'The Star')}).</p>
<p><strong>What to do with that:</strong> Simba’s bag has to survive a taxi ride and a dusty shelf. Test yours the same way. Put ten packs in a sack, carry them around for a day, and look at the corners, the seal and the print. Whatever rubbed off shouldn’t have been your brand name.</p>
<p>For a corporate logo, note how little Tiger changed. Same animal, same colours, cleaner lines. When people already know you, tidy up and stop there.</p></div>
<div><h3 id="cape-town" style="scroll-margin-top:100px">Cape Town</h3>
<p>BOS, started in 2010 and based in Woodstock, sells rooibos. In September 2026 its tea box was redesigned to make more of the Cederberg, the mountains where rooibos grows (${a('https://www.bizcommunity.com/article/bos-tea-new-packaging-spotlights-south-african-rooibos-origin-297797a', 'Bizcommunity')}).</p>
<p><strong>What to do with that:</strong> rooibos comes from one small part of the world, and that’s worth more than any adjective. If your honey, olive oil or tea has a place like that, put its name where the word “premium” would have gone.</p>
<p>Cape Town also packs for visitors and for export. A box that fits a suitcase, opens neatly and lists the ingredients in English and one more language can earn its shelf at the airport as well as at Checkers.</p>
<p><strong>Meet suppliers:</strong> Propak Cape happens every three years. The last one was in October 2026 at the CTICC, so the next should be 2029. Johannesburg and Nairobi have more frequent options.</p></div></div>
<p style="margin-top:24px;max-width:72ch"><strong>Rules for both:</strong> the labelling regulation in force is R146 of 2010, and it doesn’t ask for front-of-pack warnings. A newer draft, R3337, would. As of October 2026 it was still being debated and had no publication date. If your product is high in sugar, salt or saturated fat, keep the top right corner of the front easy to change.</p></div></section>

<section class="sec tint"><div class="wrap"><h2>Three pack sizes, one family</h2>
<p class="lead">If you sell in both counter shops and malls, this is how we’d split the work. It’s our own suggestion, so bend it to your product.</p>
<div class="scroll"><table class="lt"><thead><tr><th>Size</th><th>Where it sells</th><th>What goes on the front</th><th>Leave off</th></tr></thead><tbody>
<tr><th>Sachet</th><td>Duka, kiosk, spaza, roadside table</td><td>Brand name, one picture, one colour</td><td>Slogans, awards, long claims</td></tr>
<tr><th>Family pack</th><td>Neighbourhood supermarket</td><td>Brand, picture, number of servings</td><td>More than one health claim</td></tr>
<tr><th>Gift or export pack</th><td>Airport, deli, online, abroad</td><td>Brand, place of origin, texture you can feel</td><td>Bright price flashes</td></tr>
</tbody></table></div></div></section>

<section class="sec lime"><div class="wrap split l"><div><h2>Practicalities</h2></div><div>
<p>Nairobi is two and a half hours behind India. Johannesburg and Cape Town are three and a half, Lagos four and a half and Accra five and a half. None of them change their clocks, so your morning is always our working afternoon.</p>
<p>If you print in India, we can talk to the printer in our own time zone, check first samples by courier and explain your brief in Hindi. If you print at home, we’ll need the press details and film widths, and someone on your side to approve the first run.</p>
<p>Shipping printed film from India makes sense for some brands and not for others. Add freight, duty and six to eight weeks of waiting as a rough guess before you compare prices with your local supplier.</p></div></div></section>`,
  faqs: [
    ['Can we use one pack for Kenya, Nigeria, Ghana and South Africa?', 'The front can be shared, since English works on labels in our sources for Kenya and is widely used in the others. Rules on dates, batch numbers and metric units differ a little, so have each back label checked locally.'],
    ['Should we print our packs in India or at home?', 'Compare the full landed cost, not the price per pouch. India can be good for longer runs of printed film. Local printing wins when you’re still changing the recipe, the size or the claims.'],
    ['Our product is sold loose today. What’s the simplest first pack?', 'A plain pouch in a good colour with a well-designed label. It lets you test the name, the size and the price without paying for printing cylinders.'],
    ['Do you know our local shoppers?', 'Not as well as you do. We’ll ask you for shop photos and short voice notes from five customers before we draw. We bring the design skills and a sharp eye for small shops.'],
  ],
  sources: [
    { name: 'US Department of Commerce: Kenya labelling', url: 'https://www.trade.gov/country-commercial-guides/kenya-labelingmarking-requirements' },
    { name: 'US Department of Commerce: Nigeria labelling', url: 'https://www.trade.gov/country-commercial-guides/nigeria-labelingmarking-requirements' },
    { name: 'US Department of Commerce: Ghana labelling', url: 'https://www.trade.gov/country-commercial-guides/ghana-labelingmarking-requirements' },
    { name: 'Food Research Lab: South Africa’s label rules', url: 'https://www.foodresearchlab.com/insights/market-trends/front-of-pack-warning-labels-south-africa/' },
    { name: 'Daily Maverick: the warning label draft, October 2026', url: 'https://www.dailymaverick.co.za/article/2026-10-07-food-warning.md' },
    { name: 'Wikipedia: BOS Ice Tea', url: 'https://en.wikipedia.org/wiki/BOS_Ice_Tea' },
    { name: 'PotatoPro: Propak East Africa 2027', url: 'https://www.potatopro.com/potato-conferences-tradeshows/propak-east-africa-2027' },
    { name: 'Engineering News: Propak West Africa, October 2026', url: 'https://www.engineeringnews.co.za/article/propak-west-africa-delivers-strong-industry-response-as-90-of-exhibitors-rebook-for-2027-2026-10-08' },
    { name: 'Engineering News: Propak Cape 2026', url: 'https://www.engineeringnews.co.za/article/packaging-trends-set-to-feature-at-propak-cape-2026-2026-06-30' },
  ],
  checked: '29 December 2026',
  cta: ['Send a photo of the shop, not just the pack', 'Show us the shelf or the counter where you sell. That’s where we’d start on a free call.'],
  tools: ['dieline-generator', 'barcode-generator', 'margin-chain-calculator', 'thumbnail-test'], toolsTitle: 'Tools that work in any country',
};
