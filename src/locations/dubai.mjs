const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const card = (d, h, p, use, u, src) => `<div class="card"><span class="tag">${d}</span><h3 style="margin-top:12px">${h}</h3><p>${p}</p><p>${use}</p><p>${a(u, src)}</p></div>`;
export default {
  slug: 'dubai', city: 'Dubai', country: 'UAE',
  line: 'Home of the pistachio kunafa bar, 350 factories in one industrial district and a tax on sugary drinks.',
  title: 'Packaging & Branding Agency in Dubai for FMCG Brands',
  desc: 'Packaging and brand design for Dubai food, drink and beauty brands: Arabic labels, municipality approval, the sugar tax, shop routes and local examples.',
  h1: ['Packaging and branding agency for', 'Dubai FMCG brands.'],
  area: { '@type': 'City', name: 'Dubai' },
  body: `<header class="hero sun"><div class="wrap"><p class="crumb"><a href="{{root}}locations">Locations</a> / UAE</p>
<h1>Packaging and branding agency for <span class="box">Dubai FMCG brands.</span></h1>
<p class="sub">House of Pentool designs packs, labels and brand identities for food, drink and beauty companies selling in Dubai. We’re a studio in India, 90 minutes ahead of you. We have no office in the UAE and we’d rather say so on line two.</p></div></header>

<section class="sec"><div class="wrap split l"><div><h2>One chocolate bar changed the brief</h2></div><div>
<p>FIX Dessert Chocolatier started in a Dubai home kitchen. By October 2026, when it won a Dubai-it Award, its bars were on sale in more than 100 airports, and Dubai Duty Free had sold Dh165 million of Dubai chocolate in the first half of 2025 alone (${a('https://www.khaleejtimes.com/uae/fix-dessert-dubai-it-award-business-project-category-sheikh-hamdan-announce?amp=1', 'Khaleej Times')}).</p>
<p>Two things follow for anyone launching here. “From Dubai” now sells food abroad, which it didn’t do a few years ago. And the shelf is packed with pistachio green, gold foil and Arabic-style lettering. If your box uses all of them, it will be read as a copy, even if your recipe came first.</p>
<p>Our advice is to pick one local thing you can own, such as a farm, a neighbourhood or a family habit, and let the pack say that loudly. Leave the skyline to the souvenir shops.</p></div></div></section>

<section class="sec tint"><div class="wrap"><h2>Who makes what, and where</h2>
<div class="scroll"><table class="lt"><thead><tr><th>Place or company</th><th>What’s going on</th><th>Why you’d care</th></tr></thead><tbody>
<tr><th>Dubai Industrial City</th><td>350+ working factories and 1,100+ manufacturing customers. It took more than AED 350 million of food and drink investment in 2024. Patchi, Asmak and Al Barakah Dates are tenants</td><td>Co-packers and ingredient suppliers sit close together, so sampling is quick</td></tr>
<tr><th>VerraPak</th><td>The packaging arm of AW Rostamani, called Sineo until October 2026. 15 lines make over 400 million units a year</td><td>A local source for recyclable and compostable food packs</td></tr>
<tr><th>Al Bayader International</th><td>Signed in June 2026 for an AED 180 million hub in National Industries Park, adding up to 30,000 tonnes of food packaging a year by early 2028</td><td>More paper and recycled plastic stock made next door</td></tr>
</tbody></table></div></div></section>

<section class="sec"><div class="wrap"><h2>Three packs worth studying</h2><p class="lead">These aren’t our projects. We picked them because a small brand can borrow the thinking.</p><div class="cards">
${card('November 2025', 'Emirates Macaroni redraws itself after 46 years', 'The UAE’s first pasta maker made the first big design change in its history, with a cleaner logo, brighter colours and a new pack material. Five pasta sauces arrived at the same time.', '<strong>Steal this:</strong> if you’re paying for new print plates anyway, launch the new product on the same day. The redesign gives buyers a reason to list both.', 'https://foodbusinessgulf.com/news/emirates-macaroni-reimagines-tradition-a-new-look-same-proud-legacy', 'Food Business Gulf')}
${card('April 2025', 'SMITHS puts corn characters on the bag', 'The Dubai snack maker, going since 1982, built its Sweet Corn Rings for Japan and Korea and drew cute corn characters front and back. The product then sold well at home too.', '<strong>Steal this:</strong> a character needs no translation. If you plan to export, sketch one before you write a clever English line.', 'https://www.foodnavigator.com/Article/2025/04/28/snacks-firm-smiths-says-changes-in-consumer-perception-is-driving-made-in-uae-product-uptake/', 'FoodNavigator')}
${card('October 2026', 'LuLu gathers local goods under AWWAL', 'LuLu launched one label for UAE-grown, UAE-produced and UAE-made goods, with the line “UAE Comes First”.', '<strong>Steal this:</strong> shoppers are being trained to look for local origin. If you make it here, move that fact from the back of the pack to the front.', 'https://gulfnews.com/uae/abu-dhabi/lulu-group-unveils-awwal-a-new-retail-range-championing-uae-grown-and-produced-goods-1.500700354', 'Gulf News')}
</div></div></section>

<section class="sec sun"><div class="wrap"><h2>Label rules before artwork</h2><ul class="dots">
<li><strong>Arabic is compulsory, English is optional.</strong> Dubai Municipality asks for product name, net content, ingredients in descending order, allergens, origin, storage, nutrition and the maker’s name and address.</li>
<li><strong>Your label gets checked before it sells.</strong> You upload artwork and a pack photo for registration and assessment together. The municipality’s guide says about five working days.</li>
<li><strong>Arabic stickers can work.</strong> US trade guidance says they need approval first and must go on before export. Production and expiry dates have to be on the original label, and only one set of expiry dates is allowed.</li>
<li><strong>Sugar now has a price.</strong> Since 1 January 2026, sweetened drinks with 5 g to under 8 g of sugar per 100 ml pay AED 0.79 a litre, and 8 g or more pay AED 1.09. Below 5 g there’s nothing to pay.</li>
<li><strong>Takeaway plastics are out.</strong> Plastic plates, cutlery, cups and cup lids joined Dubai’s single-use ban on 1 January 2026. Polystyrene food containers went in 2025.</li></ul>
<p class="note">Selling in Abu Dhabi too? Its Nutri-Mark letter grade covers five food groups there. Reports differ on when it becomes compulsory, so confirm with the Abu Dhabi Quality and Conformity Council before printing.</p></div></section>

<section class="sec"><div class="wrap split"><div><h2>Getting on a shelf</h2>
<p>Spinneys runs a Local Business Incubator. In its fourth edition, 73 businesses applied and five won. Winners had shelf-placement fees waived in Spinneys and Waitrose UAE stores, plus better payment terms and coaching.</p>
<p>In May 2025 the industry ministry signed up Carrefour, LuLu, Union Coop, Spinneys, Grandiose, Noon and Talabat for a push on UAE-made goods, with shelf space, digital shopfronts and some fee waivers. Ask your buyer whether the current version is open.</p></div>
<div><h2>Two shows to plan around</h2>
<p><strong>Gulfood, 15 to 19 March 2027</strong>, across Dubai World Trade Centre and Dubai Exhibition Centre, with 8,500+ exhibitors.</p>
<p><strong>Gulfood Manufacturing, 1 to 3 November 2027</strong>, listed at Dubai Exhibition Centre. It’s where you’ll find machines, films and co-packers.</p>
<p>Work back from March. Arabic copy, label assessment and printing all sit between you and a finished sample.</p></div></div></section>

<section class="sec tint"><div class="wrap split l"><div><h2>Working with us from Dubai</h2></div><div>
<p>Your 9 am is our 10:30 am all year, because neither country changes its clocks. That gives us most of a working day together, on a normal video call.</p>
<p>We design the Arabic and English panels side by side from the first sketch. Arabic that’s squeezed in later always looks like it. You give us the approved translation, or we work with a translator you choose, and a native reader on your side signs off the final file.</p>
<p>Then you photograph the shelf at the Spinneys, Carrefour or baqala you’re aiming for, and we show every design standing in that picture.</p></div></div></section>`,
  faqs: [
    ['Can I sell in Dubai with an English-only label?', 'No. Arabic is the required language and English is the extra one. If your stock is already printed in English, ask your importer about an approved Arabic sticker before you ship.'],
    ['Do you handle Dubai Municipality registration?', 'We prepare the label artwork and pack images that the application needs. The application itself is made by the registered company or its importer.'],
    ['My drink has 8.2 g of sugar per 100 ml. Is it worth reformulating?', 'Do the sum. At 330 ml, the top rate costs about AED 0.36 a can and the middle rate about AED 0.26. Dropping under 5 g takes it to zero, which also gives you something to say on the front.'],
    ['Should the Arabic be a mirror of the English side?', 'Not word for word. Give each language its own proper reading order and the same visual weight. The brand name can stay in one script if it’s easier to recognise that way.'],
  ],
  sources: [
    { name: 'Dubai Municipality: food registration and label assessment guide', url: 'https://www.dm.gov.ae/wp-content/uploads/2023/12/IRS-eng.pdf' },
    { name: 'Dubai Municipality: final phase of the single-use plastic ban', url: 'https://www.dm.gov.ae/dubai-to-enforce-final-phase-of-single-use-plastic-ban-from-2026/' },
    { name: 'UAE Ministry of Finance: excise tax on sweetened drinks', url: 'https://mof.gov.ae/en/news/ministry-of-finance-announces-new-amendments-to-the-excise-tax-for-the-tiered-volumetric-model-on-sweetened-beverages/' },
    { name: 'US Department of Commerce: UAE labelling requirements', url: 'https://www.trade.gov/knowledge-product/united-arab-emirates-labelingmarking-requirements' },
    { name: 'TECOM Group: food investment at Dubai Industrial City, 2024', url: 'https://tecomgroup.ae/press-release/dubai-industrial-city-attracts-more-than-aed-350-million-f-and-b-investments-in-2024' },
    { name: 'Dubai Media Office: Al Bayader at National Industries Park, June 2026', url: 'https://www.mediaoffice.ae/en/news/2026/june/10-06/al-bayader-international' },
    { name: 'Packaging Gateway: VerraPak rebrand, October 2026', url: 'https://packaging-gateway.com/news/aw-rostamani-group-rebrands-verrapak' },
    { name: 'Spinneys: incubator winners, fourth edition', url: 'https://spinneys.com/en-ae/spinneys-announces-five-uae-business-incubator-winners-in-programmes-fourth-edition-' },
    { name: 'The National: retailers back UAE-made products, May 2025', url: 'https://www.thenationalnews.com/business/economy/2025/05/11/uae-ministry-teams-up-with-carrefour-lulu-and-other-retailers-to-promote-local-products' },
    { name: 'The National: Abu Dhabi’s Nutri-Mark, January 2026', url: 'https://www.thenationalnews.com/news/uae/2026/01/30/abu-dhabi-food-labelling-system-encouraging-producers-to-offer-healthier-options' },
    { name: 'Gulfood 2027', url: 'https://www.gulfood.com/?el_ref=profile_visit' },
    { name: 'Showsbee: Gulfood Manufacturing 2027', url: 'https://www.showsbee.com/fairs/90886-Gulfood-Manufacturing-2027.html' },
  ],
  checked: '29 December 2026',
  cta: ['Planning a Gulfood sample?', 'Tell us the product, the pack size and your date. We’ll tell you on a free call whether the timeline works.'],
  tools: ['uae-food-label-checklist', 'noon-profit-calculator-uae', 'amazon-ae-profit-calculator', 'gulf-shelf-life-checker'], toolsTitle: 'Free tools for selling in the UAE',
};
