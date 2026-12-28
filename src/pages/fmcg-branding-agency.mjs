import { readStrip } from '../article.mjs';
const sources = [
  { name: 'Outlook Business: Britannia, GST and the ₹5 and ₹10 packs', url: 'https://www.outlookbusiness.com/corporate/how-britannia-turned-a-gst-disruption-into-a-3qfy26-comeback' },
  { name: 'Business Standard: online share of urban FMCG sales, December 2025 quarter', url: 'https://www.business-standard.com/industry/news/fmcg-sales-growth-moderates-to-7-8-in-december-quarter-amid-gst-revamp-126030600575_1.html' },
  { name: 'GST Council: rate changes from 22 September 2025', url: 'https://gstcouncil.gov.in/sites/default/files/2025-09/press_release_press_information_bureau.pdf' },
  { name: 'GOV.UK: food information that must be on the pack', url: 'https://www.gov.uk/guidance/food-labelling-giving-food-information-to-consumers' },
  { name: 'GOV.UK: check if packaging EPR applies to you', url: 'https://www.gov.uk/guidance/check-if-you-must-comply-with-epr-for-packaging--2' },
  { name: 'US Commerce Department: UAE labelling rules', url: 'https://www.trade.gov/knowledge-product/united-arab-emirates-labelingmarking-requirements' },
];
export default {
  path: 'fmcg-branding-agency', short: 'FMCG branding', nav: 'services', footer: true, updated: '29 December 2026',
  title: 'FMCG Branding Agency for India, the UK & the Gulf',
  desc: 'FMCG branding for kirana shelves, supermarkets and quick commerce. How we plan MRP packs, range colours and labels for India, the UK and the Gulf.',
  schema: [{ '@context': 'https://schema.org', '@type': 'Service', serviceType: 'FMCG branding', name: 'FMCG branding', provider: { '@id': 'https://mrpentool.com/#org' }, areaServed: ['India', 'United Kingdom', 'United Arab Emirates', 'Saudi Arabia'], url: 'https://mrpentool.com/fmcg-branding-agency' }],
  faqs: [
    ['Do I need a different pack for quick commerce?', 'Usually not a different design, but often a different size and a better listing image. Keep one front that works everywhere, then plan a pack size whose price still leaves money after the app’s fees.'],
    ['Can one label work for India, the UK and the UAE?', 'One front can. The back usually can’t, because each place asks for its own address, date format or language. We design a fixed front and a back panel that changes by market.'],
    ['We have old stock with the old design. What do we do?', 'Plan the switch by batch. Finish the old printed material first, launch the new look on your fastest seller, and tell distributors the date so they don’t return “fake” packs.'],
  ],
  body: (c) => {
    const t = (s, x) => c.tools.some(k => k.slug === s) ? `<a href="{{root}}tools/${s}">${x}</a>` : x;
    const pick = ['blinkit-profit-calculator', 'quick-commerce-fee-comparison', 'margin-chain-calculator', 'label-requirement-checker'].map(s => c.tools.find(k => k.slug === s)).filter(Boolean);
    return `<header class="hero two sun"><div class="wrap"><div><p class="crumb"><a href="{{root}}services">Services</a> / FMCG branding</p>
<h1>FMCG branding <span class="box">agency.</span></h1>
<p class="sub">Your pack has to work in a dark kirana, a bright supermarket and a tiny square on Blinkit. We build FMCG brands that hold up in all three.</p>
<div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a><a class="btn w" href="{{root}}portfolio">See our work</a></div></div>
<img src="{{root}}Mister%20Truk%20Sauce%20Range/img/thumb.jpg" alt="Mister Truk sauce range, seven squeeze bottles with a different label colour for each flavour" width="900" height="900"></div></header>

<section class="sec"><div class="wrap"><h2>Three shops, three different jobs</h2>
<div class="cards">
<div class="card"><h3>Kirana and general trade</h3><p>The shopkeeper stands between your pack and the buyer. People ask by name or point, so the name must be easy to say and the colour easy to point at. Half the time your pack is hanging, or lying on its side behind a jar of toffees.</p></div>
<div class="card"><h3>Modern trade</h3><p>Now the shopper is alone with twenty options. Four packs side by side should make one block of colour. The variant has to be readable without picking it up, and the outer case should look decent when staff just cut it open and leave it there.</p></div>
<div class="card"><h3>Quick commerce</h3><p>Your pack is a thumbnail. Small claims vanish. Brand, variant and weight are all anyone reads, and the photo does the selling your front panel used to do.</p></div>
</div>
<p class="note" style="margin-top:22px">That third shop isn’t small any more. In the December 2025 quarter, online was 18% of FMCG sales in India’s top eight metros, against 6% across all of urban India. If you sell in Bengaluru and in Bareilly, you’re selling in two different markets.</p></div></section>

<section class="sec tint"><div class="wrap split"><div><h2>The MRP comes before the mood board</h2>
<p>In FMCG the price is part of the design. Around 60 to 65% of Britannia’s portfolio sits at ₹5 and ₹10. When the 2025 GST cut turned some of those prices into odd numbers like ₹4.45, the biscuit industry worked its way back to round ones. That’s how strong a coin is.</p>
<p>So we start with what a ₹10 pack can afford. In the example, you’re paid ₹7.88. If the printed film costs 80 paise, a tenth of your money is already gone on the wrapper. That decides how many colours you print, if matte is possible, and if a foil logo is a silly idea.</p>
<p>Put your own numbers into the ${t('margin-chain-calculator', 'trade margin calculator')} before we talk. It makes the first call twice as useful.</p></div>
<div class="scroll"><table class="lt"><caption>Example: where a ₹10 MRP goes</caption><thead><tr><th>Step</th><th class="n">Left</th></tr></thead><tbody>
<tr><th>MRP</th><td class="n">₹10.00</td></tr><tr><th>After 5% GST</th><td class="n">₹9.52</td></tr><tr><th>After a 12% retailer margin</th><td class="n">₹8.38</td></tr><tr><th>After a 6% distributor margin</th><td class="n">₹7.88</td></tr><tr><th>After 80 paise of film</th><td class="n">₹7.08</td></tr></tbody></table>
<p class="note">Margins and film cost here are made-up round numbers. Yours will differ. 5% is the GST rate on namkeen since 22 September 2025.</p></div></div></section>

<section class="sec"><div class="wrap split"><div class="card shot"><img src="{{root}}Mister%20Truk%20Sauce%20Range/img/truk_04.jpg" alt="Mister Truk BBQ sauce post on a green background with the line Made for Smokey Bites" loading="lazy" width="1200" height="1600" style="aspect-ratio:1;object-position:top"><div><h3>Mister Truk</h3><p>BBQ gets green, and one promise.</p></div></div>
<div><h2>A real one: Mister Truk</h2>
<p>Seven sauces, one squeeze bottle. The risk in a range like this is that two flavours get mixed up at the shelf, in the warehouse and in the app.</p>
<p>So colour does the sorting. In the launch catalogue every flavour has its own background: tomato red, smoky green, makhani cyan. Each bottle is shown with the food it belongs with, and most carry one short line such as “Made for smokey bites”. You know the flavour before you’ve read a word.</p>
<p>The same rule helps a salesman with a phone in a noisy market, and that’s worth more than a clever tagline.</p>
<p><a href="{{root}}Mister%20Truk%20Sauce%20Range/">Flip through the Mister Truk catalogue</a> or see how we gave <a href="{{root}}Funtrip%20Mayo%20Range/">three Funtrip mayo pouches</a> three separate jobs.</p></div></div></section>

<section class="sec tint"><div class="wrap"><h2>What changes when you cross a border</h2>
<div class="scroll"><table class="lt"><thead><tr><th>Market</th><th>What we plan for on the pack</th></tr></thead><tbody>
<tr><th>India</th><td>MRP including all taxes, unit sale price, net quantity, FSSAI logo and licence number, veg or non-veg mark near the name, consumer care details. Text in English or Hindi.</td></tr>
<tr><th>United Kingdom</th><td>A UK business or importer address for food sold in Great Britain, allergens stood out in the ingredients list, percentages for the ingredients you shout about, and text with letters at least 1.2 mm tall. No printed MRP. Packaging EPR starts to matter above £1 million turnover and 25 tonnes of packaging.</td></tr>
<tr><th>UAE and the Gulf</th><td>Arabic, or Arabic with English. In the UAE an approved Arabic sticker can work, but it goes on before export, and the production and expiry dates must be on the original label.</td></tr>
</tbody></table></div>
<p class="note">A Gulf plan drawn on day one is just a wider back panel. Drawn on day ninety, it’s a sticker over your ingredients. Rules change, so have your importer confirm before you print.</p></div></section>

<section class="sec"><div class="wrap split l"><div><h2>What we do for an FMCG brand</h2></div><ol class="steps">
<li><div><h3>Walk the shelf</h3><p>We look at the packs around yours, in shops and on apps, and find the colour or idea nobody has claimed.</p></div></li>
<li><div><h3>Fix the range</h3><p>Which sizes, which prices, which flavour leads. Our <a href="{{root}}brand-strategy-agency">brand strategy</a> page shows how that works with numbers.</p></div></li>
<li><div><h3>Build the brand</h3><p>Name, logo, colours, and a layout strict enough that flavour nine still looks like flavour one.</p></div></li>
<li><div><h3>Draw the packs</h3><p>Pouch, bottle, carton, outer case and the ₹10 sachet, <a href="{{root}}packaging-design-agency">ready for the printer</a>.</p></div></li>
<li><div><h3>Make the selling pictures</h3><p>Listing images for the apps, plus a simple range sheet your distributor can forward on WhatsApp.</p></div></li></ol></div></section>

${readStrip(c.articles, 'FMCG packs we’ve reviewed', 9)}
<section class="sec lime"><div class="wrap"><h2>Tell us your MRP</h2><p class="lead">Bring the price, the pack size and one photo of the shelf. Thirty minutes, free, and you’ll know if your pack is fighting the right battle.</p><div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a><a class="btn w" href="{{root}}contact">Send a brief</a></div></div></section>
${pick.length ? `<section class="sec"><div class="wrap"><h2>Check your numbers first</h2><div class="cards">${pick.map(x => c.toolCard(x)).join('')}</div></div></section>` : ''}
<section class="sec tint"><div class="wrap">${c.srcList(sources, '29 December 2026')}</div></section>`;
  },
};
