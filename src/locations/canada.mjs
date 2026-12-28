const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const jump = l => `<nav aria-label="Cities on this page"><ul class="tags" style="margin-top:22px">${l.map(([i, n]) => `<li><a class="tag" href="#${i}">${n}</a></li>`).join("")}</ul></nav>`;
const cities = l => l.map(([, name]) => ({ "@type": "City", name }));
const list = [['vancouver', 'Vancouver'], ['montreal', 'Montréal'], ['calgary', 'Calgary'], ['ottawa', 'Ottawa']];
export default {
  slug: 'canada', city: 'Canada beyond Toronto', country: 'Canada',
  line: 'Vegan butter in red, Montréal mayo, a Calgary beer up 47% and Ottawa’s part-compostable coffee bag.',
  title: 'Packaging Design in Canada: Vancouver to Montréal',
  desc: 'Packaging design for brands in Vancouver, Montréal, Calgary and Ottawa: four local redesigns, Quebec rules, the nutrition symbol and trade shows.',
  h1: ['Packaging design for', 'Canadian brands, coast to coast.'], area: cities(list),
  body: `<header class="hero rose"><div class="wrap"><p class="crumb"><a href="{{root}}locations">Locations</a> / Canada</p>
<h1>Packaging design for <span class="box">Canadian brands, coast to coast.</span></h1>
<p class="sub">Vancouver, Montréal, Calgary and Ottawa shop differently, but every pack sold in them speaks two languages. House of Pentool designs both together. We’re in India, working remotely, with no Canadian office.</p>
${jump(list)}</div></header>

<section class="sec"><div class="wrap split l"><div><h2>French first, and loud</h2></div><div><h3 id="montreal" style="scroll-margin-top:100px">Montréal</h3>
<p>Start in Montréal, because the toughest language rules in the country apply there. If your pack passes in Quebec, the rest of Canada is easy.</p>
<p>Montréal’s Groupe MAG shows it needn’t be dull. Its sauces and mayonnaise got a bold modular system with LG2: big type, one colour and one shape per flavour, meant to jump off a supermarket shelf (${a('https://packagingoftheworld.com/2025/12/mayo-mag.html', 'Packaging of the World')}). A shape needs no translation, which is why we like the idea so much for a bilingual pack.</p>
<p><strong>The rules behind it.</strong> No other language on the product can be more prominent than French. An English trademark may stay, but since 1 June 2025 any generic or descriptive word within it must appear in French as well. Some products made before the changes can still be sold until 1 June 2027.</p>
<p><strong>What we’d do:</strong> design in French, then add English. It sounds backwards if you’re based in Ontario. It works because French words are usually longer, so an English line dropped into a French layout always fits. Try for product names that look nearly the same in both languages. “Mayo” is perfect.</p></div></div></section>

<section class="sec sun"><div class="wrap split l"><div><h2>Plant-based that isn’t green</h2></div><div><h3 id="vancouver" style="scroll-margin-top:100px">Vancouver</h3>
<p>UMYUM is a Vancouver maker of plant-based butter. Its award-winning redesign by ZAK uses a bold red background and type that wraps around the corners, with the word “BUT” peeking from one edge (${a('https://rgd.ca/hiring-designers/award-winners/2025-branding-award-winners/integrated-awards/umyum', 'RGD, 2025')}).</p>
<p>Look at the vegan shelf in any Vancouver grocery and count the green packs with leaves. Red is the smart choice there because so few use it. The wrapped type is clever as well. A butter block gets stacked any way up, so the design works from whichever side faces out.</p>
<p><strong>What we’d do:</strong> photograph your shelf, turn the photo to a tiny size and list the colours. Pick one that’s missing. Then check that all six sides of your box say something useful, because store staff won’t always put the front at the front.</p>
<p>Many shoppers here read Chinese or Punjabi at home. A second or third script can be a friendly addition. It can’t replace the English and French, and it mustn’t crowd them.</p></div></div></section>

<section class="sec tint"><div class="wrap split l"><div><h2>A brewery that stopped joking on cue</h2></div><div><h3 id="calgary" style="scroll-margin-top:100px">Calgary</h3>
<p>Big Rock Brewery turned 40 in 2025 and dropped the usual craft-beer clutter. The new cans have huge lettering, one saturated colour each and drawings that look like woodcuts. The design agency says sales rose 47% in the quarters after the relaunch (${a('https://thedieline.com/big-rock-brewery-can-design/', 'DIELINE')}).</p>
<p>Treat that number with some care, since the agency supplied it and a relaunch usually comes with new ads and new listings. The method still holds. Reduce, enlarge, repeat.</p>
<p><strong>What we’d do:</strong> read your can from across a room. If you can only make out a blur, remove one thing and try again. For a family of beers, sauces or snack bars, keep the lettering identical and let colour do the sorting.</p>
<p>Calgary suits this kind of design. Distances are long, and many packs are sold from a cooler near a door. Big and plain wins against small and witty.</p></div></div></section>

<section class="sec"><div class="wrap split l"><div><h2>Small makers with a packing problem</h2></div><div><h3 id="ottawa" style="scroll-margin-top:100px">Ottawa</h3>
<p>Bridgehead roasts its coffee in Ottawa. Its refreshed bags are 60% compostable and made with a plant-based film, with a clearer roast scale and brighter tasting notes on shades of green (${a('https://www.bridgehead.ca/pages/brand-new-look', 'Bridgehead')}). Notice that it gives a number. “60% compostable” is a claim people can check, and “eco-friendly” isn’t.</p>
<p>Hummingbird Chocolate Maker had a different issue. A project with Conestoga College, reported in November 2025, found that packing had become its bottleneck and suggested ways to speed it up while keeping the handmade feel (${a('https://ar.conestogac.on.ca/impact/supporting-product-development-and-packaging-strategies-at-hummingbird-chocolate-maker', 'Conestoga')}).</p>
<p><strong>What we’d do:</strong> time your packing before we draw anything. If wrapping a bar takes 40 seconds by hand and you sell 500 a week, that’s over five hours. A sleeve that slides on could cut most of that. A beautiful pack that nobody has time to fold is the wrong pack.</p></div></div></section>

<section class="sec sky"><div class="wrap"><h2>The rules for all four cities</h2>
<div class="scroll"><table class="lt"><thead><tr><th>Rule</th><th>What it asks for</th><th>Design note</th></tr></thead><tbody>
<tr><th>Bilingual labels</th><td>Mandatory information in English and French on consumer packs. The company name and address can be in one language. Some local, specialty and test-market foods are exempt</td><td>Set both languages at the same size. It looks calmer too</td></tr>
<tr><th>Quebec’s language charter</th><td>French at least as prominent as any other language, with descriptive words in trademarks shown in French</td><td>Get the wording checked by a Quebec lawyer or translator before plates are made</td></tr>
<tr><th>Nutrition symbol</th><td>Front-of-pack symbol for foods high in saturated fat, sugars or sodium, compulsory since 1 January 2026 unless exempt</td><td>Its place is fixed first. Everything else moves around it</td></tr>
<tr><th>Recycling fees</th><td>Provinces run their own programs. In Ontario, producers under $2 million a year in provincial revenue skip most duties</td><td>Keep a list of pack weights by material. Every program asks for it</td></tr>
</tbody></table></div>
<p style="max-width:72ch">The <a href="{{root}}locations/toronto">Toronto page</a> goes deeper on Quebec, Loblaw’s small supplier program and Ontario’s Blue Box.</p></div></section>

<section class="sec lime"><div class="wrap split"><div><h2>Where to meet the trade</h2>
<p>Both of the big food events for 2027 are in Toronto, so plan a flight if you’re in the West.</p>
<p><strong>SIAL Canada</strong> is at the Enercare Centre from 27 to 29 April. <strong>CHFA NOW</strong>, for natural and wellness brands, is at Exhibition Place from 24 to 26 September.</p>
<p>If that’s too much money this year, spend a tenth of it on samples. Send ten finished packs with a hand-written note to ten independent stores in your own city. Ask what they’d change. You’ll get better answers from a shop owner than from a busy buyer at a booth.</p>
<h3 style="margin-top:22px">Four questions to ask a store owner</h3>
<p>Where would you put this? What would you move to make room? What will customers ask you about it? Would you order again without a visit from me? The last answer tells you whether the pack is doing its job.</p></div>
<div><h2>Time zones, honestly</h2>
<p>Montréal and Ottawa are ten and a half hours behind us in winter and nine and a half in summer, so a morning call works well. Calgary at 8 am is 7:30 in our evening.</p>
<p>Vancouver is the furthest. We’d fix one call a week at about 7:30 pm your time, which is 8 am the next day for us, and use written notes for the rest.</p>
<p>You choose the French translator or approve ours. We ask for Canadian French, and we never set legal text from a machine translation. You also stand in for us at the printer, with a checklist we’ll write.</p>
<p>If you’re a South Asian founder in Surrey, Brampton or north-east Calgary, you can brief us in Hindi. We’ll still test the pack on someone who has never eaten a pinni.</p></div></div></section>

<section class="sec tint"><div class="wrap"><h2>A bilingual front panel that isn’t crowded</h2>
<p class="lead">This is the part founders worry about most, so here’s how we build it.</p>
<ol class="steps">
<li><div><h3>Choose one hero word</h3><p>Brand name or flavour, one of them gets to be big. If your brand name is short, make it the hero and let both flavour names sit beneath it as equals.</p></div></li>
<li><div><h3>Stack, don’t split</h3><p>Two languages side by side cut a narrow pouch in half and shrink everything. Stacked lines at the same size read faster and leave the middle free for the food.</p></div></li>
<li><div><h3>Use numbers and icons where they’re honest</h3><p>“15 g” is the same in both languages. So is a chilli drawn once, twice or three times. Every idea you can show is a line you don’t translate.</p></div></li>
<li><div><h3>Move the story to one place</h3><p>A long founder’s note in two languages can fill a whole back panel. Write three good lines in each instead. If you have more to say, put it behind a QR code.</p></div></li>
</ol></div></section>`,
  faqs: [
    ['We only sell in British Columbia. Do we still need French?', 'In most cases yes, because the bilingual rule is federal. The local-food exception is narrow and depends on where you sell and which language residents speak. Ask the CFIA before you leave French off.'],
    ['Can our brand name stay in English in Montréal?', 'A recognised trademark can. Words in it that describe the product need French on the pack too. “Prairie Oat” may be fine as a name while “Crunchy Bars” next to it needs translating.'],
    ['Is “compostable” safe to print?', 'Say exactly what is compostable, how much of it, and where. A percentage and a condition, such as industrial composting, protect you better than a leaf symbol.'],
    ['Do you know the Indian grocery trade in Canada?', 'We know the products and how Indian shoppers read a pack. For store names, prices and credit terms in your city, a local distributor will know far more than we do.'],
  ],
  sources: [
    { name: 'CFIA: bilingual food labelling', url: 'https://inspection.canada.ca/food-labels/labelling/industry/bilingual-food-labelling/eng/1627499530063/1627499821742' },
    { name: 'CFIA: front-of-package nutrition symbol', url: 'https://inspection.canada.ca/en/food-labels/labelling/industry/nutrition-labelling/fop-nutrition-symbol' },
    { name: 'DLA Piper: Quebec’s language rules from June 2025', url: 'https://www.dlapiper.com/en/insights/publications/2025/06/quebecs-language-laws-changed-this-week' },
    { name: 'BLG: French on products and trademarks', url: 'https://www.blg.com/en/insights/2024/10/the-regulation-respecting-the-language-of-commerce-and-business-in-quebec-markings-on-products' },
    { name: 'Government of Ontario: Blue Box regulation', url: 'https://www.ontario.ca/laws/regulation/210391' },
    { name: 'Retail Insider: Big Rock at 40, June 2025', url: 'https://retail-insider.com/retail-insider/2025/06/big-rock-brewery-celebrates-40-years-with-a-bold-rebrand/' },
    { name: 'SIAL Canada 2027', url: 'https://sialcanada.com/en/rebooking-2027/' },
    { name: 'CHFA: upcoming events', url: 'https://chfa.ca/events-and-courses/upcoming-events/' },
    { name: 'Time.is: clock changes in 2027', url: 'https://time.is/DST_2027' },
  ],
  checked: '29 December 2026',
  cta: ['Send us both languages', 'Even a rough English and French list is enough. We’ll show you on a free call how they could share one front panel.'],
  tools: ['dieline-generator', 'thumbnail-test', 'barcode-generator', 'margin-chain-calculator'], toolsTitle: 'Tools that work in any country',
};
