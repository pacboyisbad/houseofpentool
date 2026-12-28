const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const card = (d, h, p, use, u, src) => `<div class="card"><span class="tag">${d}</span><h3 style="margin-top:12px">${h}</h3><p>${p}</p><p>${use}</p><p>${a(u, src)}</p></div>`;
export default {
  slug: 'london', city: 'London', country: 'United Kingdom',
  line: 'About 2,005 food makers, quarterly Whole Foods pitch rounds and a new home for the Fine Food Fair.',
  title: 'Food & Drink Branding Agency for London Startups',
  desc: 'Packaging and branding for London food and drink founders: how listings work, recent UK redesigns, EPR fees, HFSS rules and what a remote studio can do.',
  h1: ['Food and drink branding agency for', 'London startups.'],
  area: { '@type': 'City', name: 'London' },
  body: `<header class="hero rose"><div class="wrap"><p class="crumb"><a href="{{root}}locations">Locations</a> / United Kingdom</p>
<h1>Food and drink branding agency for <span class="box">London startups.</span></h1>
<p class="sub">House of Pentool designs names, identities and packs for founders who need to win a buyer meeting and then sell from the shelf. We’re based in India, with no London office and no London overheads in the quote.</p></div></header>

<section class="sec"><div class="wrap split l"><div><h2>Small makers, crowded city</h2></div><div>
<p>London had 2,005 food and drink manufacturing businesses in 2025. The North West had 1,235 and the East Midlands 765. Yet London’s employ only about 40,000 people, against 60,750 in the East Midlands (${a('https://www.fdf.org.uk/globalassets/resources/publications/reports/trade-reports/fdf-regional-report.pdf', 'Food and Drink Federation')}).</p>
<p>Put those together and you get the real picture: lots of tiny firms, railway-arch kitchens and brands that pay someone else to make the product. Your neighbour on the shelf probably has the same co-packer as you. The pack is where you stop looking alike.</p></div></div></section>

<section class="sec tint"><div class="wrap"><h2>Four redesigns, one pattern</h2><p class="lead">These British brands fight for the same London shelves as you. We had no part in the work, but the lesson keeps repeating: make the product easy to spot and easy to want.</p><div class="cards">
${card('July 2026', 'Nice Rice stops leading with the planet', 'The brand found loyal customers were buying for quality, so the new packs put quality first. It went into Tesco nationwide that month, having grown 70% in a year on Ocado.', '<strong>Do this:</strong> ask ten repeat buyers why they came back. Put their answer on the front and your mission on the side.', 'https://retailtimes.co.uk/nice-rice-unveils-major-rebrand-to-lead-the-premiumisation-of-the-uk-rice-category/', 'Retail Times')}
${card('November 2025', 'Pip & Nut dresses for new aisles', 'The Shoreditch nut butter brand refreshed its whole range to push taste, naturalness and its no palm oil promise as it moves into more categories.', '<strong>Do this:</strong> before you add a bar or a biscuit, check that your logo works without the jar around it.', 'https://retailtimes.co.uk/pip-nut-unveils-bold-new-look-for-next-wave-of-growth/', 'Retail Times')}
${card('September 2025', 'Bold Bean Co buys itself a yellow lid', 'London agency White Bear gave every jar the same yellow lid, a bigger black logo and a clear band for the bean’s name.', '<strong>Do this:</strong> find the cheapest part you can own. A lid colour costs far less than a custom jar and works from across the aisle.', 'https://www.creativeboom.com/news/white-bear-refreshes-bold-bean-with-a-simplified-brand-identity/', 'Creative Boom')}
${card('July 2025', 'Little Moons leaves the dessert freezer', 'New logo and flavour-wave packs present the mochi brand as a snack, since ice cream turns up in under 4% of snacking occasions.', '<strong>Do this:</strong> write down when people eat your product. If the pack shows a different moment, one of them is wrong.', 'https://retailtimes.co.uk/little-moons-pioneers-a-snacking-revolution-in-frozen-and-chilled-with-bold-new-packaging/', 'Retail Times')}
</div></div></section>

<section class="sec"><div class="wrap"><h2>Doors that are open to a small brand</h2>
<div class="scroll"><table class="lt"><thead><tr><th>Route</th><th>How it works</th><th>Have ready</th></tr></thead><tbody>
<tr><th>Whole Foods Market UK</th><td>Quarterly applications online. Shortlisted brands pitch at its central London office. London and English producers are favoured</td><td>Complete product form, finished pack, no gaps in the allergen data</td></tr>
<tr><th>Tesco Accelerator</th><td>Nine brands joined the sixth group in October 2026, with a year of mentoring from the buying team and a chance at a listing</td><td>Proof that people buy again</td></tr>
<tr><th>Speciality & Fine Food Fair</th><td>Left Olympia and skipped 2026. Returns 5 to 7 April 2027 at Excel, beside IFE, with its Start-Up Village</td><td>Samples and a price list with trade margins</td></tr>
<tr><th>Co-op Apiary</th><td>Paused recruiting in April 2026 with no restart date</td><td>Nothing yet. Don’t build a plan around it</td></tr>
</tbody></table></div><p class="note">Printers and materials suppliers gather at Packaging Innovations, 24 and 25 February 2027, NEC Birmingham.</p></div></section>

<section class="sec sky"><div class="wrap split"><div><h2>What must be on the pack</h2>
<p>For most packaged food in Great Britain you’ll need the name of the food, ingredients with allergens, net quantity, a date mark, storage or cooking instructions where needed, a lot mark and a business address. The food’s name and the quantity have to be visible together.</p>
<p>That address must be a real UK one where post reaches you. If the brand owner is abroad, it’s the UK importer’s. An email won’t do.</p>
<p>Selling in Belfast as well? Northern Ireland needs an address there or in the EU.</p></div>
<div><h2>HFSS in plain English</h2>
<p>If your product scores as high in fat, salt or sugar, larger shops in England can’t put it at the checkout, the aisle end or the entrance. Multibuys on in-scope products ended on 1 October 2025. Those shop rules bind businesses with 50 or more staff, so your buyer lives with them even if you don’t.</p>
<p>Paid online ads for these products stopped on 5 January 2026. Firms with fewer than 250 employees aren’t the target. Get your score early, because a pass is something a buyer will thank you for.</p></div></div></section>

<section class="sec"><div class="wrap split"><div><h2>Packaging tax, in numbers</h2>
<p>Under packaging EPR, large producers pay for household waste by the tonne. For 2026 to 2027 plastic costs £505 at the amber rate and £606 if it’s rated red for recycling. Paper and card is £215 amber, glass £207.</p>
<p>You only fall into the system above £1 million turnover and 25 tonnes of packaging. Disposal fees start for businesses over £2 million and 50 tonnes. A startup probably owes nothing today, but it’s easier to choose a recyclable pouch now than to redo artwork later.</p></div>
<div><h2>Three hours a day, used well</h2>
<p>In winter, your 9 am is 2:30 pm for us. In British Summer Time it’s 1:30 pm. So we take calls in your morning, work while you’re in meetings, and leave new designs in your inbox before you wake.</p>
<p>First job: you walk down the aisle at your local Waitrose or Tesco and film it. We place your design in that exact shot, at that exact height.</p>
<p>If you want a studio you can drop into after lunch, hire one in Hackney. If you want senior design attention at a distance, we should talk.</p></div></div></section>`,
  faqs: [
    ['Do I need a finished pack before I pitch to Whole Foods UK?', 'The entry form asks for key product details and incomplete forms aren’t taken forward. A finished or near-final pack makes that far easier, and buyers can picture it on the shelf.'],
    ['Is a traffic light label compulsory?', 'The gov.uk list of mandatory items doesn’t include a front-of-pack traffic light. Many supermarkets use one, so ask each buyer what they expect before the front panel is fixed.'],
    ['Can you match what a London agency does?', 'We can match the craft of naming, identity, pack artwork and print files. We can’t attend a shoot in Soho or stand in your focus group. If you need that every week, choose someone local.'],
    ['We only have £1.50 of cost to play with. Where should pack money go?', 'Spend on the part people see first, which is usually the colour and one good finish. Standard jar, standard lid size, custom colour. Save the special shape for when volumes justify a mould.'],
  ],
  sources: [
    { name: 'Food and Drink Federation: regional report', url: 'https://www.fdf.org.uk/globalassets/resources/publications/reports/trade-reports/fdf-regional-report.pdf' },
    { name: 'GOV.UK: what food labels must show', url: 'https://www.gov.uk/food-labelling-and-packaging/food-labelling-what-you-must-show' },
    { name: 'GOV.UK: business addresses on food labels', url: 'https://www.gov.uk/euexitfoodlabelling' },
    { name: 'GOV.UK: packaging EPR fees for 2026 to 2027', url: 'https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027' },
    { name: 'GOV.UK: who is affected by packaging EPR', url: 'https://www.gov.uk/guidance/extended-producer-responsibility-for-packaging-who-is-affected-and-what-to-do' },
    { name: 'Taylor Wessing: HFSS promotion rules, March 2026', url: 'https://www.taylorwessing.com/de/insights-and-events/insights/2026/03/aq-hfss-promotion-placement-and-advertising-march-2026-update' },
    { name: 'IGD: HFSS advertising rules in force', url: 'https://www.igd.com/articles/hfss-advertising-ban-comes-into-force/72216' },
    { name: 'Lewis Silkin: who the HFSS ad rules catch', url: 'https://www.lewissilkin.com/insights/2023/12/07/advertising-foods-high-in-fat-sugar-or-salt-hfss' },
    { name: 'Whole Foods Market UK: pitch days', url: 'https://www.wholefoodsmarket.co.uk/pitchdays' },
    { name: 'Grocery Gazette: Tesco Accelerator 2026', url: 'https://www.grocerygazette.co.uk/?p=120131' },
    { name: 'The Grocer: Co-op pauses Apiary, April 2026', url: 'https://www.thegrocer.co.uk/news/co-op-pauses-recruitment-for-next-apiary-incubator-cohort/717829.article' },
    { name: 'Speciality Food: the Fair moves to Excel', url: 'https://www.specialityfoodmagazine.com/news/speciality-fine-food-fair-2027-joins-food-drink-hospitality-week' },
    { name: 'Packaging Innovations 2027', url: 'https://cosmeticsbusiness.com/packaging-innovations-empack-2027' },
    { name: 'Companies House: Pip & Nut’s registered office', url: 'https://find-and-update.company-information.service.gov.uk/company/08624397' },
    { name: 'Time.is: clock changes in 2027', url: 'https://time.is/DST_2027' },
  ],
  checked: '29 December 2026',
  cta: ['Got a buyer meeting coming up?', 'Send us the pack as it is now. We’ll tell you what a buyer sees in the first three seconds.'],
  tools: ['uk-front-of-pack-label-generator', 'uk-hfss-calculator', 'uk-packaging-epr-calculator', 'thumbnail-test'], toolsTitle: 'Check it against UK rules',
};
