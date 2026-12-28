const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const card = (d, h, p, use, u, src) => `<div class="card"><span class="tag">${d}</span><h3 style="margin-top:12px">${h}</h3><p>${p}</p><p>${use}</p><p>${a(u, src)}</p></div>`;
export default {
  slug: 'new-york', city: 'New York', country: 'United States',
  line: 'Where copying a pastel ice cream pint cost $23.8 million and five of ten Whole Foods picks live.',
  title: 'CPG Packaging Design Agency for New York Brands',
  desc: 'CPG packaging design for New York founders: what the Van Leeuwen ruling means for your pack, routes to local shelves, state rules and FDA basics.',
  h1: ['CPG packaging design agency for', 'New York brands.'],
  area: { '@type': 'City', name: 'New York' },
  body: `<header class="hero"><div class="wrap"><p class="crumb"><a href="{{root}}locations">Locations</a> / United States</p>
<h1>CPG packaging design agency for <span class="box">New York brands.</span></h1>
<p class="sub">We design packaging and brand identities for food, drink and beauty founders in the five boroughs and beyond. House of Pentool is a studio in India. We don’t keep a New York address, and we work your evenings and mornings instead.</p></div></header>

<section class="sec"><div class="wrap split l"><div><h2>Read this before you pick a color</h2></div><div>
<p>On July 16, 2026, a federal judge in Brooklyn’s Eastern District ruled that Rebel Creamery had copied the look of Van Leeuwen’s ice cream pints. The protected look came down to four things: single-color pints with matching lids, a mostly pastel palette, black script lettering with an oversized capital, and a very bare layout.</p>
<p>Rebel was told to redesign and to hand over $23.785 million in profits. By mid-August it had filed for Chapter 11 and appealed (${a('https://www.mayerbrown.com/en/insights/publications/2026/08/trade-dress-in-the-ice-cream-aisle-23785-million-disgorgement-award-underscores-packaging-risk', 'Mayer Brown')}, ${a('https://www.tastingtable.com/2238541/popular-ice-cream-rebel-bankruptcy-after-lawsuit/?zsource=aol', 'Tasting Table')}).</p>
<p>No single one of those four features sounds like property. The combination did. So we keep a dated record of rivals’ packs at the start of a project and note how ours differs on color, type, layout and format. Have a trademark attorney look at the final route before you print. We’re designers, and this isn’t legal advice.</p></div></div></section>

<section class="sec tint"><div class="wrap"><h2>New York packs on the move</h2><p class="lead">Local companies, none of them our clients.</p><div class="cards">
${card('October 2025', 'Pipcorn becomes Pip’s Heirloom Snacks', 'The popcorn brand had grown into cheese balls, corn chips and cornmeal fries, so “corn” in the name no longer fit. The rustic kraft-paper look gave way to a brighter one.', '<strong>Your move:</strong> say your brand name with three products you might sell in 2030. If it sounds silly, fix the name while you’re small.', 'https://www.foodbusinessnews.net/articles/29144-pipcorn-rebrands-to-pips-heirloom-snacks', 'Food Business News')}
${card('2026', 'Five New Yorkers in one Whole Foods class', 'Bonny, Cotto, HEYDOH, HOL Health Club and Sababa Foods made up half of the ten brands in the chain’s 2026 LEAP group.', '<strong>Your move:</strong> look up all five and lay their packs side by side. That’s your competition for the same buyer’s attention next year.', 'https://www.preparedfoods.com/articles/131929-whole-foods-market-selects-10-brands-for-2026-leap-cohort', 'Prepared Foods')}
${card('July 2026', 'Fruit Bliss goes west', 'The Brooklyn dried-fruit company reached all 12 Erewhon stores in Southern California with a product made from fruit and water.', '<strong>Your move:</strong> when the ingredient list is that short, put it on the front. It’s the cheapest claim you’ll ever make.', 'https://www.nosh.com/pr/2026/07/14/fruit-bliss-now-available-in-all-12-erewhon-locations', 'Nosh')}
</div></div></section>

<section class="sec"><div class="wrap"><h2>From first shelf to chain</h2>
<div class="scroll"><table class="lt"><thead><tr><th>Stage</th><th>Where</th><th>What the pack has to prove</th></tr></thead><tbody>
<tr><th>Discovery</th><td>Pop Up Grocer, which settled in the city in 2023 after 30-day pop-ups carrying 120 to 150 brands</td><td>That it’s worth a photo. Shoppers there come to find something new</td></tr>
<tr><th>Neighborhood</th><td>Independent grocers, bodegas and cafés</td><td>That a clerk can shelve it anywhere, face-out or spine-out, under bad light</td></tr>
<tr><th>Regional chain</th><td>Whole Foods through LEAP: a 12-week program, mentoring, possible $25,000 investment, then a review for placement</td><td>That it holds up next to ten rivals with a price tag covering the bottom inch</td></tr>
<tr><th>National buyers</th><td>Summer Fancy Food Show, July 25 to 27, 2027, Javits Center</td><td>That the line works as a block of four or more flavors</td></tr>
</tbody></table></div></div></section>

<section class="sec lime"><div class="wrap split"><div><h2>What Albany did, and didn’t</h2><ul class="dots">
<li><strong>PFAS:</strong> paper and plant-fiber packaging that touches food can’t have PFAS added on purpose. That’s been the law since December 31, 2022. It covers pastry boxes, wrappers and soup cups, so ask your supplier for a certificate.</li>
<li><strong>Packaging fees:</strong> the state’s packaging reduction bill failed again in 2026. There’s no New York producer fee to register for today.</li>
<li><strong>Additives:</strong> in November 2026 the governor vetoed a bill that would have banned red dye 3, potassium bromate and propylparaben and forced more ingredient disclosure. Other states may still act, so think twice before launching with any of them.</li></ul></div>
<div><h2>Federal basics</h2>
<p>If your brand has fewer than 100 full-time staff and sells under 100,000 units of a product a year in the US, you may be able to skip the Nutrition Facts panel by filing a yearly notice with the FDA. The catch is claims. Print “high protein” anywhere and the exemption disappears.</p>
<p>The FDA’s front-of-pack nutrition box is still a proposal. We’d leave a quiet spot at the lower front of the panel and carry on.</p>
<p>New federal label rules issued in 2027 and 2028 share one deadline, January 1, 2030, so you’ll usually have time to use up old film.</p></div></div></section>

<section class="sec"><div class="wrap split"><div><h2>Bodega light</h2>
<p>New York shelves are narrow, tall and lit by something that hums. In our view the design that wins here has one large shape, one strong color and a flavor name you can read from the register.</p>
<p>The city speaks many languages, and a visual flavor cue does more than a clever English line. A drawing of a calamansi beats the word “tropical.”</p>
<p>Avoid the look everyone calls “DTC”: chunky serif, two flat colors, a wink on the back flap. It was fresh once.</p></div>
<div><h2>How the hours work</h2>
<p>In winter we’re 10 and a half hours ahead. In daylight time it’s nine and a half. When it’s 9 am in Queens it’s 7:30 pm or 6:30 pm here.</p>
<p>We do one live call early in your day, and you find new work waiting the next morning. Comments you leave at 6 pm get handled while you sleep.</p>
<p>For press checks you’ll need a person in the room. We’ll write them a one-page list of what to look for, with the color targets.</p></div></div></section>`,
  faqs: [
    ['Can we use pastel packaging after the Van Leeuwen case?', 'Pastels aren’t banned. The ruling was about a specific combination of features in ice cream pints. Check your whole look against others in your category and ask a trademark attorney if it feels close.'],
    ['Do we need to put New York on the pack?', 'Only if it adds something true. A borough, a street or a family shop is more memorable than a skyline. The legal requirement is the name and place of business of the maker, packer or distributor.'],
    ['How early should artwork be done for the Fancy Food Show?', 'For the July 25, 2027 opening, we’d want final artwork by mid-April. That leaves time for proofs, print, filling and shipping samples to Javits.'],
    ['Will you sign an NDA before seeing the recipe?', 'Yes. We rarely need the recipe itself. The ingredient list, the claims you can support and the pack format are enough to start.'],
  ],
  sources: [
    { name: 'NYSDEC: PFAS in food packaging', url: 'https://dec.ny.gov/environmental-protection/pollution-prevention/pfas-in-food-packaging' },
    { name: 'Packaging Dive: New York’s packaging bill, June 2026', url: 'https://www.packagingdive.com/news/new-york-epr-packaging-2026-fails-bottle-bill-dsny/822145/' },
    { name: 'Food Safety Magazine: the additives veto, November 2026', url: 'https://www.food-safety.com/articles/12056-governor-hochul-vetoes-new-york-bill-targeting-gras-ingredients-food-additives' },
    { name: 'FDA: small business nutrition labeling exemption', url: 'https://www.fda.gov/food/labeling-nutrition-guidance-documents-regulatory-information/small-business-nutrition-labeling-exemption-guide' },
    { name: 'Covington: FDA’s 2026 priorities and front-of-pack labels', url: 'https://www.cov.com/en/news-and-insights/insights/2026/01/fda-releases-its-human-foods-program-2026-priority-deliverables-and-guidance-agenda' },
    { name: 'Keller and Heckman: the 2030 uniform compliance date', url: 'https://www.khlaw.com/fda-publish-uniform-compliance-date-2027-2028-food-labeling-regulations' },
    { name: 'Supermarket News: how Pop Up Grocer works', url: 'https://www.supermarketnews.com/retail-financial/pop-grocer-drives-brand-discovery-temporary-stores' },
    { name: 'Retail Brew: Pop Up Grocer’s permanent store, March 2023', url: 'https://www.retailbrew.com/stories/2023/03/02/after-three-years-on-the-road-pop-up-grocer-goes-permanent-in-new-york-city' },
    { name: 'Food Dive: 2027 trade show dates', url: 'https://www.fooddive.com/news/top-food-beverage-industry-trade-shows-2027/832232/' },
    { name: 'Time.is: clock changes in 2027', url: 'https://time.is/DST_2027' },
  ],
  checked: '29 December 2026',
  cta: ['Not sure if your pack looks too familiar?', 'Send it over with the three brands you’re compared to. We’ll tell you where it stands apart and where it doesn’t.'],
  tools: ['us-food-label-checklist', 'nutrition-facts-label-generator', 'faire-wholesale-calculator', 'amazon-fba-calculator-us'], toolsTitle: 'Free tools for US brands',
};
