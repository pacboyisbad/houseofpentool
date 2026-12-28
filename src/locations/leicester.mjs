const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const card = (d, h, p, use, u, src) => `<div class="card"><span class="tag">${d}</span><h3 style="margin-top:12px">${h}</h3><p>${p}</p><p>${use}</p><p>${a(u, src)}</p></div>`;
export default {
  slug: 'leicester', city: 'Leicester', country: 'United Kingdom',
  line: 'Sixty million bags of crisps a week, Pukka pies from Syston and Diwali on Belgrave Road.',
  title: 'Food Packaging Design Agency for Leicester Brands',
  desc: 'Packaging design for Leicester and Leicestershire food makers: crisps, pies, Indian snacks and sweets. Local redesigns, Diwali packs and UK label rules.',
  h1: ['Food packaging design for', 'Leicester and Leicestershire.'],
  area: [{ '@type': 'City', name: 'Leicester' }, { '@type': 'AdministrativeArea', name: 'Leicestershire' }],
  body: `<header class="hero sun"><div class="wrap"><p class="crumb"><a href="{{root}}locations">Locations</a> / United Kingdom</p>
<h1>Food packaging design for <span class="box">Leicester and Leicestershire.</span></h1>
<p class="sub">Snacks, sweets, pies, pickles, chai. If you make it around Leicester, we can design the pack, the name and the brand. We’re an Indian studio, which means we know chevdo from chakli. It also means we’re in India and have no Leicester office.</p></div></header>

<section class="sec"><div class="wrap split"><div><h2>A city that feeds the country</h2>
<p>Walkers makes about 60 million bags of crisps a week at what the city calls the world’s biggest crisp factory. Around it sit 135 food and drink manufacturers across Leicester and Leicestershire, with more than 12,600 staff.</p>
<p>The wider East Midlands has fewer food firms than London, 765 against 2,005, yet it employs about 20,000 more people in the trade. This is where food gets made at volume.</p></div>
<div><h2>The other food city</h2>
<p>Then there’s the Leicester that Walkers doesn’t cover. Gujarati and Panjabi are among the most common main languages after English, and three in ten residents over the age of three have a main language that isn’t English.</p>
<p>Cofresh began here in 1974 and sold more than £44 million of Indian snacks in its last year before Vibrant Foods bought it. Khushi Foods went from a home kitchen to its own Leicester unit in 2009. Chaiiwala started here and now has over 100 outlets in the UK, Canada and the UAE.</p></div></div></section>

<section class="sec tint"><div class="wrap"><h2>Two big neighbours just repainted</h2><p class="lead">Both redesigns landed in 2026. Neither is ours. Between them they cover the hardest choice a food brand makes, which is how much of the old look to keep.</p>
<div class="split" style="margin-top:28px"><div class="card"><span class="tag">January 2026</span><h3 style="margin-top:12px">Walkers: keep the bones</h3><p>In what it called the largest refresh in nearly 80 years, Walkers put a sun-inspired logo, British potatoes and the founder’s signature on its core bags. Two health-led ranges got plainer names. Baked became Oven Baked, and 45% Less Salt became Walkers Lightly.</p><p><strong>Copy the naming move.</strong> “45% Less Salt” tells people what you took away. “Oven Baked” tells them how it’s made. If your pack leads with a percentage, try saying it as a food instead.</p><p>${a('https://www.thegrocer.co.uk/news/walkers-unveils-largest-brand-refresh-in-80-year-history/713630.article', 'The Grocer')}</p></div>
<div class="card"><span class="tag">August 2026</span><h3 style="margin-top:12px">Pukka: drop the orange</h3><p>The Syston pie maker gave up its orange boxes for a colour per recipe: black for steak, red for beef and onion, green for cheese and leek. It did this from strength, since retail sales had risen from £62 million to £82.5 million in six years of orange.</p><p><strong>Copy the reason.</strong> One brand colour helps people find you. A colour per flavour helps them find their usual. Once shoppers already know you, the second job matters more. Each box also has its own QR code, ready for the day those replace barcodes.</p><p>${a('https://scottishgrocer.co.uk/2026/08/28/pukka-unveils-pie-range-rebrand/', 'Scottish Grocer')}</p></div></div></div></section>

<section class="sec rose" style="background:var(--rose)"><div class="wrap"><h2>If you sell farsan, mithai or chai</h2>
<p class="lead">This is the part of the market we know from the inside, so here are strong opinions.</p>
<div class="scroll"><table class="lt"><thead><tr><th>Selling to</th><th>They already know</th><th>Your pack should</th></tr></thead><tbody>
<tr><th>Families shopping on Belgrave Road</th><td>What sev mamra is and what it should cost</td><td>Show freshness, weight and the maker’s name. Gujarati script is a warm touch here</td></tr>
<tr><th>A Tesco shopper in Loughborough</th><td>That they like crunchy, spicy things</td><td>Say “spiced puffed rice and gram noodles” under the Indian name, with a heat mark out of three</td></tr>
<tr><th>An office buying Diwali boxes</th><td>That it’s a gift</td><td>Look good without a carrier bag, list allergens on the outside, and post through a normal courier</td></tr>
</tbody></table></div>
<p>You can serve the first two with one pack. Put the Indian name big, the English description right beneath it, and the crunch in a photo. Please don’t add an elephant, a mandala or a paisley border by default. Your grandmother’s tin is a better starting point, because no one else owns it.</p>
<p>The same thing is happening at the national level. In December 2025 ${a('https://retailtimes.co.uk/ashoka-one-of-the-uks-most-trusted-south-asian-and-ethnic-food-brands-is-unveiling-a-bold-new-look-and-positioning-for-2026/', 'Ashoka unified its frozen, pickle and ambient packs')} under the line “Made for Desis, by Desis”, partly to reach younger shoppers.</p></div></section>

<section class="sec"><div class="wrap split"><div><h2>Diwali runs to a print schedule</h2>
<p>Leicester’s celebrations drew around 50,000 people in 2024. In 2025 the stage show and fireworks were cancelled on safety advice, though the lights still hung over Belgrave Road.</p>
<p>So don’t tie your whole launch to one evening. Make the festive part of the pack removable: a sleeve, a ribbon or a sticker over your everyday box. Whatever’s left on the first of November can still be sold.</p>
<p>Aim to have artwork approved by the end of July. That leaves August for proofs and September for printing and packing.</p></div>
<div><h2>Label rules for snacks and sweets</h2><ul class="dots">
<li>Show the food’s name, ingredients with allergens, net quantity, date mark and a UK postal address. Nuts, milk, sesame and gram-flour mixes need careful checking.</li>
<li>Imported from India? A UK importer’s address has to be on the pack if the brand owner is outside the UK.</li>
<li>Fried snacks and sweets can score as high in fat, salt or sugar. In larger English shops that rules out checkouts and aisle ends, and multibuy offers ended in October 2025.</li>
<li>Below £1 million turnover or 25 tonnes of packaging a year, you’re outside the packaging EPR scheme.</li></ul></div></div></section>

<section class="sec lime"><div class="wrap split l"><div><h2>Working together</h2></div><div>
<p>Call us in Gujarati-flavoured Hindi, in Punjabi-flavoured Hindi or in English. Your 9 am is our 1:30 pm in summer and 2:30 pm in winter, and we stay reachable until your early afternoon.</p>
<p>Start by posting us two packets: yours and the one your customers buy when you’re out of stock. If you’re making in a unit without a design team, we’ll also need a photo of your sealing machine and the film roll width.</p>
<p>The Stockyard in Melton Mowbray has had public funding for new production units and a hub for small producers. The county’s own makers are the best people to ask about local printers. We’ll happily work with whoever they recommend.</p></div></div></section>`,
  faqs: [
    ['Can you put Gujarati or Punjabi on our packs properly?', 'Yes. We use fonts drawn for the script rather than stretched ones, and we ask a reader you trust to sign off the wording. Legal information stays in English.'],
    ['We sell loose mithai now. What changes when we box it?', 'Prepacked food needs a full label, including ingredients, allergens and a date mark. Test how long each sweet stays good in the closed box first, because the shortest-lived piece sets the date for the whole assortment.'],
    ['Should an Indian snack brand look “Indian” to get into supermarkets?', 'It should look clear first. Say what it is and how hot it is, then let colour and lettering carry the heritage. Supermarket buyers need to know which shelf you belong on.'],
    ['Which trade show makes sense from here?', 'Packaging Innovations at the NEC in Birmingham, on 24 and 25 February 2027, is the nearby one for materials and printers. For buyers, the Speciality & Fine Food Fair is at Excel London from 5 to 7 April 2027.'],
  ],
  sources: [
    { name: 'Visit Leicester: food and drink manufacturing', url: 'https://visitleicester.info/invest/business-sectors/food-and-drink-manufacturing/' },
    { name: 'Food and Drink Federation: regional report', url: 'https://www.fdf.org.uk/globalassets/resources/publications/reports/trade-reports/fdf-regional-report.pdf' },
    { name: 'Leicester City Council: languages, 2021 Census', url: 'https://directory.leicester.gov.uk/media/4yxaghcl/foia-28482-attachment-2.pdf' },
    { name: 'Inkl: Cofresh sold to Vibrant Foods', url: 'https://www.inkl.com/news/indian-snack-food-brand-cofresh-sold-to-vibrant-foods' },
    { name: 'Hotel, Restaurant & Catering: Khushi Foods', url: 'https://www.hrc.co.uk/exhibitors/s-k-foods' },
    { name: 'FEBE: Chaiiwala', url: 'https://www.febe.com/2025_g100/chaiiwala/' },
    { name: 'British Frozen Food Federation: Pukka Pies, Syston', url: 'https://bfff.co.uk/members/?mb=3466' },
    { name: 'Visit Leicester: Diwali guide 2025', url: 'https://visitleicester.info/wp-content/uploads/2025/09/Diwali-Guide-2025.pdf' },
    { name: 'East Midlands Business Link: the Stockyard', url: 'https://www.eastmidlandsbusinesslink.co.uk/mag/?p=119503' },
    { name: 'GOV.UK: what food labels must show', url: 'https://www.gov.uk/food-labelling-and-packaging/food-labelling-what-you-must-show' },
    { name: 'GOV.UK: business addresses on food labels', url: 'https://www.gov.uk/euexitfoodlabelling' },
    { name: 'GOV.UK: who is affected by packaging EPR', url: 'https://www.gov.uk/guidance/extended-producer-responsibility-for-packaging-who-is-affected-and-what-to-do' },
    { name: 'Taylor Wessing: HFSS promotion rules, March 2026', url: 'https://www.taylorwessing.com/de/insights-and-events/insights/2026/03/aq-hfss-promotion-placement-and-advertising-march-2026-update' },
  ],
  checked: '29 December 2026',
  cta: ['Post us your packet', 'We’ll open it, eat it and tell you on a free call what the pack should have promised.'],
  tools: ['uk-hfss-calculator', 'uk-front-of-pack-label-generator', 'dieline-generator', 'margin-chain-calculator'], toolsTitle: 'Work out the numbers',
};
