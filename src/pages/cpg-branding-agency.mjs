import { readStrip } from '../article.mjs';
const sources = [
  { name: '21 CFR 101.9, nutrition labeling of food (Cornell Law School)', url: 'https://www.law.cornell.edu/cfr/text/21/101.9' },
  { name: 'FDA: the nine major food allergens', url: 'https://www.fda.gov/food/food-allergies/faster-act-sesame-ninth-major-food-allergen' },
  { name: 'GS1 US: barcode pricing', url: 'https://www.gs1us.org/upcs-barcodes-prefixes/how-to-get-a-upc-barcode' },
  { name: 'Whole Foods Market: information for potential suppliers', url: 'https://www.wholefoodsmarket.com/information-potential-suppliers' },
  { name: 'Target Accelerators: signals buyers look for', url: 'https://accelerators.target.com/learning-center/signals-buyers-look-for-when-they-say-yes/' },
  { name: 'Modern Retail: what startups change for a Costco launch', url: 'https://www.modernretail.co/operations/what-it-takes-for-startups-to-pull-off-a-costco-launch/' },
  { name: 'Packaging Digest: club store packaging', url: 'https://www.packagingdigest.com/packaging-design/5-not-so-secret-elements-of-successful-club-store-packaging' },
  { name: 'SPS Commerce: becoming a UNFI supplier', url: 'https://www.spscommerce.com/community/articles/how-to-become-a-supplier-for-unfi' },
  { name: 'Eightx: distributor and broker fees for CPG brands', url: 'https://eightx.co/blog/cpg-broker-distributor-fees' },
];
export default {
  path: 'cpg-branding-agency', short: 'CPG branding', nav: 'services', footer: true, updated: '29 December 2026',
  title: 'CPG Branding Agency for US Food & Beverage Brands',
  desc: 'CPG branding and packaging design for US grocery, natural and club. Nutrition Facts, UPCs, Costco sizes, and how we work with American teams from India.',
  schema: [{ '@context': 'https://schema.org', '@type': 'Service', serviceType: 'CPG branding', name: 'CPG branding', provider: { '@id': 'https://mrpentool.com/#org' }, areaServed: 'United States', url: 'https://mrpentool.com/cpg-branding-agency' }],
  faqs: [
    ['Will you check that my label meets FDA rules?', 'We lay out the Nutrition Facts panel to the published format and flag anything that looks off. We’re designers, not regulatory counsel, so have a labeling consultant or your co-packer’s compliance team approve the final file.'],
    ['Do you work in US measurements and print standards?', 'Yes. We work in inches and ounces, and on your converter’s own template. If they want a particular color profile or trap setting, send us their spec sheet and we’ll build to it.'],
    ['What do we need before talking to you?', 'A product, a target shelf price and one retailer you’d love to be in. A formula that’s still changing is fine for brand work, but hold the final label until the nutrition numbers are locked.'],
  ],
  body: (c) => {
    const t = (s, x) => c.tools.some(k => k.slug === s) ? `<a href="{{root}}tools/${s}">${x}</a>` : x;
    const us = c.tools.filter(k => k.region.includes('us')).slice(0, 4);
    const pick = us.length ? us : c.tools.filter(k => k.slug === 'margin-chain-calculator');
    return `<header class="hero two"><div class="wrap"><div><p class="crumb"><a href="{{root}}services">Services</a> / CPG branding</p>
<h1>CPG branding <span class="box">agency.</span></h1>
<p class="sub">Brand and packaging design for food, beverage and wellness products heading for American shelves. Built for the buyer meeting first, then for the shopper who gives you about a second.</p>
<div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a><a class="btn w" href="{{root}}portfolio">See our work</a></div></div>
<img src="{{root}}images/services_melty.webp" alt="Delight Melty mozzarella cheese block carton designed by House of Pentool, marked net weight 7.05 oz" width="1200" height="1200"></div></header>

<section class="sec"><div class="wrap"><h2>Each retailer reads your pack differently</h2>
<div class="cards">
<div class="card"><h3>Whole Foods and natural</h3><p>You apply through the supplier portal, and products are judged against the store’s quality standards. Shoppers here turn the pack around. Short ingredient lists deserve a good spot, and certification marks need a planned home, not a sticker pile.</p></div>
<div class="card"><h3>Target</h3><p>Target’s own advice to founders is blunt: a pack that can’t explain itself right away starts behind. Buyers also look for early signs that the product already sells. One idea on the front, said fast.</p></div>
<div class="card"><h3>Costco and club</h3><p>It’s usually not the same pack, made bigger. Hiyo built an 18-can variety pack for Costco, and Clean Cult made a new bottle size with new artwork. Your product sells off a pallet, so the tray and case become the billboard.</p></div>
<div class="card"><h3>Your own site and Amazon</h3><p>No shelf neighbors, but also no way to pick it up. Size, count and flavor must survive a phone screen, and the carton should arrive looking like the picture.</p></div>
</div></div></section>

<section class="sec tint"><div class="wrap split"><div><h2>Design has to pay for the shelf</h2>
<p>Many emerging brands reach natural grocery through UNFI or KeHE. One 2026 fee guide puts their effective margin at 20 to 28% of the price they charge stores, before freight, promotions and deductions.</p>
<p>In the example here, a $6.99 item brings you $3.41. Everything comes out of that: ingredients, co-packer, box, broker and samples. A 40-cent carton upgrade isn’t a design choice at that point. It’s 12% of your revenue on the unit.</p>
<p>Once you’re in, you’re measured on velocity, meaning units per store per week. A pack that shoppers can find and understand helps with that. It can’t rescue a price that’s wrong, so we look at price first.</p></div>
<div class="scroll"><table class="lt"><caption>Example: a $6.99 shelf price</caption><thead><tr><th>Step</th><th class="n">Left</th></tr></thead><tbody>
<tr><th>Shelf price</th><td class="n">$6.99</td></tr><tr><th>After a 35% store margin</th><td class="n">$4.54</td></tr><tr><th>After a 25% distributor margin</th><td class="n">$3.41</td></tr><tr><th>After a $0.40 carton</th><td class="n">$3.01</td></tr></tbody></table>
<p class="note">The store margin and carton cost are example numbers. Try your own in the ${t('margin-chain-calculator', 'margin calculator')}, with tax set to 0.</p></div></div></section>

<section class="sec"><div class="wrap"><h2>The parts of a US label that decide your layout</h2>
<div class="scroll"><table class="lt"><thead><tr><th>Panel</th><th>Why we place it early</th></tr></thead><tbody>
<tr><th>Nutrition Facts</th><td>The calorie number alone has to be at least 22 point, and serving size at least 10 point. The box doesn’t shrink because your label is pretty. Labels with 40 square inches or less of space can use a tabular layout.</td></tr>
<tr><th>Two-column panel</th><td>If one pack holds between two and three standard servings, FDA generally wants a second column for the whole container. It’s wider than people expect.</td></tr>
<tr><th>Allergens</th><td>There are nine major ones. Sesame joined in 2023, and it still gets missed on imported recipes.</td></tr>
<tr><th>UPC</th><td>One barcode number costs $30 at GS1 US with no renewal. Ten cost $250, then $50 a year. Every flavor and every size needs its own, so count before you buy.</td></tr>
</tbody></table></div></div></section>

<section class="sec sun"><div class="wrap split"><div><h2>Up close: Delight Melty</h2>
<p>The mozzarella carton at the top of this page is our design. Dairy cases are full of white, blue and polite cows. This one is tomato red, with a mustached cheesemaker leaning on a block as tall as he is, and a pizza slice showing you what it’s for.</p>
<p>The brand name also runs up the side panel, so it still reads when a store stacks it sideways. Weight is in ounces, sitting at the bottom edge where shoppers look for it.</p>
<p>For wellness, see <a href="{{root}}cloudpop-packaging-design-for-womens-wellness-gummies">CloudPop gummies</a>, a bottle label with a supplement facts panel. For snacks, see the <a href="{{root}}potapop-chips-canister-packaging-design">Potapop chips canister</a>.</p></div>
<div><h2>Five feet, five seconds</h2><p>Club packaging people use a handy test: from five feet away, in five seconds, can someone say what it is and why they’d want it? We use it on every pack, not just the pallet-sized ones.</p><p>Try it now. Put your pack on a kitchen counter, step back, and ask someone who’s never seen it. If they name the brand but not the product, the front is in the wrong order.</p></div></div></section>

<section class="sec"><div class="wrap split l"><div><h2>Working with a studio in India</h2><p>We’re 10.5 hours ahead of New York in winter and 9.5 in summer. Used well, that’s handy. Used badly, it’s a day lost per question.</p></div>
<ol class="steps">
<li><div><h3>One live call a week</h3><p>9 a.m. in New York is 7:30 p.m. here in winter. For the West Coast we take a late-evening slot. Big decisions happen live.</p></div></li>
<li><div><h3>Overnight rounds</h3><p>Send notes at the end of your day. We work while you sleep, so there’s something to react to in the morning.</p></div></li>
<li><div><h3>Notes in one place</h3><p>One marked-up PDF from one person. Comments scattered over email, text and a deck are where mistakes come from.</p></div></li>
<li><div><h3>Straight to your converter</h3><p>We talk to your printer or co-packer directly on templates and proofs, with you copied in.</p></div></li></ol></div></section>

${readStrip(c.articles, 'CPG rebrands, old against new', 6)}
<section class="sec lime"><div class="wrap"><h2>Got a buyer meeting coming up?</h2><p class="lead">Send the date and the current pack. We’ll tell you what can be fixed before it, and what should wait for the next print run.</p><div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a><a class="btn w" href="{{root}}packaging-design-agency">What you get</a></div></div></section>
${pick.length ? `<section class="sec"><div class="wrap"><h2>Free tools for US sellers</h2><div class="cards">${pick.map(x => c.toolCard(x)).join('')}</div></div></section>` : ''}
<section class="sec tint"><div class="wrap">${c.srcList(sources, '29 December 2026')}</div></section>`;
  },
};
