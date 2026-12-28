const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const card = (d, h, p, use, u, src) => `<div class="card"><span class="tag">${d}</span><h3 style="margin-top:12px">${h}</h3><p>${p}</p><p>${use}</p><p>${a(u, src)}</p></div>`;
export default {
  slug: 'toronto', city: 'Toronto', country: 'Canada',
  line: 'Two languages on every pack, a gap-toothed soda and a grocer that pays small suppliers in seven days.',
  title: 'Bilingual Packaging Design Agency for Toronto Brands',
  desc: 'Bilingual packaging design for Toronto food and wellness brands: CFIA and Quebec French rules, the nutrition symbol, Loblaw’s supplier route and examples.',
  h1: ['Bilingual packaging design for', 'Toronto brands.'],
  area: { '@type': 'City', name: 'Toronto' },
  body: `<header class="hero sun"><div class="wrap"><p class="crumb"><a href="{{root}}locations">Locations</a> / Canada</p>
<h1>Bilingual packaging design for <span class="box">Toronto brands.</span></h1>
<p class="sub">We design packs that carry English and French without looking like a government form. House of Pentool is a packaging and branding studio in India, working remotely. We have no Toronto office.</p></div></header>

<section class="sec"><div class="wrap split"><div><h2>French is a design problem</h2>
<p>Federal rules want the mandatory information on consumer prepackaged food in both English and French. Your company name and address can stay in one language. There are narrow exceptions, such as local foods, some specialty foods and approved test-market products.</p>
<p>French usually runs longer than English. So a layout approved in English and translated later always breaks somewhere, and it’s usually the flavour name.</p>
<p>We write both languages in from the first sketch. Our favourite trick is choosing product words that work in both: vanille and vanilla, citron and citrus, chocolat and chocolate.</p></div>
<div><h2>Quebec goes further</h2>
<p>If you’ll sell in Montréal, no other language on the product can be more prominent than French. Since 1 June 2025, a trademark in English can stay, but any generic word or description inside it has to appear in French too.</p>
<p>So “Maple Row” can stay as it is, while “Maple Row Crunchy Granola” needs its last two words in French on the pack.</p>
<p>Some older stock has a grace period that ends on 1 June 2027. Food labels printed today shouldn’t count on it. One pack that satisfies Quebec will do for the whole country, and it saves you a second print run.</p></div></div></section>

<section class="sec sky"><div class="wrap"><h2>Four Toronto and Ontario launches to learn from</h2><p class="lead">All from the last 15 months. We didn’t design any of them.</p><div class="cards">
${card('October 2025', 'Organic Traditions drops its leaf', 'The Toronto superfoods company turned 25 and cleared up more than 100 products. Out went the leaf in the logo, which it saw as a cliché. In came a banner naming the product, one benefit per pack and certifications moved to the back.', '<strong>Lesson:</strong> list every message on your front panel and cross out all but three. Give certifications a home on the back.', 'https://strategyonline.ca/2025/10/22/organic-traditions-gets-first-total-redesign/', 'Strategy')}
${card('March 2026', 'soul7 gives more for $3.99', 'The company once called Sher Produce renamed its fruit and vegetable squares, refreshed the pack and went from 312 g to 320 g without raising the price.', '<strong>Lesson:</strong> shoppers expect a redesign to hide a smaller pack. If yours got bigger, print that on the front for the first few months.', 'https://www.bnnbloomberg.ca/press-releases/2026/03/31/soul7-puts-affordable-nutrition-at-the-centre-of-its-rebrand/', 'BNN Bloomberg')}
${card('April 2026', 'Gaptooth Soda smiles badly on purpose', 'A Toronto botanical soda built its whole identity on the founder’s gap-toothed grin, with crooked type and hand-drawn characters.', '<strong>Lesson:</strong> look for the odd true thing about you. A rival can copy a colour palette. It can’t copy your teeth.', 'https://www.bevnet.com/pr/2026/04/29/gaptooth-soda-launches-with-bold-new-identity-created-by-sainturbain', 'BevNET')}
${card('March 2026', 'Reach draws the glass on the can', 'Cool Brewing’s Ontario hard iced tea shows a comic-book drawing of a classic iced tea glass, flavoured three ways.', '<strong>Lesson:</strong> a picture of the serve explains a new drink faster than a paragraph, and it needs no translation.', 'https://thedieline.com/good-times-are-in-a-can-of-reach-the-new-hard-iced-tea-brand-that-celebrates-easy-living-in-ontario/', 'DIELINE')}
</div></div></section>

<section class="sec"><div class="wrap"><h2>The magnifying glass is here</h2>
<p style="max-width:72ch">Since 1 January 2026, prepackaged food that’s high in saturated fat, sugars or sodium needs Health Canada’s symbol on the front, unless it’s exempt. The CFIA says there’s no grace left. Its size and position are set by the rules, so your designer has to plan for it before anything else goes on the panel.</p>
<div class="scroll"><table class="lt"><caption>Check these in order</caption><thead><tr><th>Question</th><th>If yes</th></tr></thead><tbody>
<tr><th>Does the lab result cross a threshold?</th><td>Reserve the symbol’s space first, then build the front around it</td></tr>
<tr><th>Are you just over the line?</th><td>Ask your food scientist about the recipe before the artwork. A small change could remove the symbol</td></tr>
<tr><th>Is your food in an exempt group?</th><td>Get the reason in writing. Some exemptions can be lost</td></tr>
<tr><th>Does Ontario revenue reach $2 million a year?</th><td>Blue Box producer duties start to apply. Below that, most of them don’t for the next two years</td></tr>
</tbody></table></div></div></section>

<section class="sec lime"><div class="wrap split"><div><h2>Shelves that take a chance</h2>
<p><strong>Loblaw’s small supplier program</strong> offers seven-day payment terms, six months on the shelf for new small suppliers and help with some fees. It aims to answer listing requests within 90 days. Eligibility isn’t published, so you have to write in.</p>
<p><strong>The Ontario circuit</strong> is easiest to see through soul7’s list: Sobeys, Farm Boy, Longo’s, Fiesta Farms, Healthy Planet, Goodness Me, Commisso’s and Denninger’s. If you’re making a hit list of stores, start by visiting those.</p>
<p>Healthy Planet even tested a full shelf reset for Organic Traditions, so ask independents for that kind of trial.</p></div>
<div><h2>Meet buyers in person</h2>
<p><strong>SIAL Canada</strong>, 27 to 29 April 2027, Enercare Centre.</p>
<p><strong>CHFA NOW Toronto</strong>, 24 to 26 September 2027, Exhibition Place. The trade show days are the 25th and 26th.</p>
<p>The region’s food and drink sector employs more than 64,000 people, and over half work inside the city. Bakeries and tortilla makers account for more than a third of those jobs. George Brown College’s Food Innovation & Research Studio helps new products get to market, and the city runs buyer missions a few times a year.</p></div></div></section>

<section class="sec"><div class="wrap split l"><div><h2>Across ten time zones</h2></div><div>
<p>We’re ten and a half hours ahead in winter and nine and a half in summer. Your 8:30 am is our 7 pm or 6 pm, and that’s when we meet.</p>
<p>There’s a comfortable fit here for South Asian founders in Brampton, Scarborough and Mississauga. You can brief us in Hindi, and we won’t need achaar explained. The pack will still have to work for a shopper in Leaside who has never tried it, so we’ll test it on that person first.</p>
<p>You supply a certified French translation, or we bring in a Canadian French translator and you approve it. We don’t let software write your legal copy. European French and Quebec French aren’t the same, and shoppers notice.</p></div></div></section>`,
  faqs: [
    ['Can I launch in Toronto with English only and add French later?', 'In most cases no. The federal bilingual rule covers mandatory information across Canada, not just Quebec. The local-food and test-market exceptions are narrow, so confirm with the CFIA before relying on one.'],
    ['Does my brand name have to be translated for Quebec?', 'A recognised trademark can stay in another language. Descriptive or generic words within it need French on the product. Have a Quebec lawyer check the exact name.'],
    ['Will the nutrition symbol ruin our design?', 'It won’t if it’s planned. Trouble starts when it gets dropped onto a finished front. Treat it like a barcode: fixed size, fixed place, and everything else moves.'],
    ['Can one pack serve Canada and the US?', 'It’s hard. The nutrition tables, front symbol and language rules differ. We usually design one look with two dielines, so the brand matches while each country gets its own legal panel.'],
  ],
  sources: [
    { name: 'CFIA: bilingual food labelling', url: 'https://inspection.canada.ca/food-labels/labelling/industry/bilingual-food-labelling/eng/1627499530063/1627499821742' },
    { name: 'CFIA: front-of-package nutrition symbol', url: 'https://inspection.canada.ca/en/food-labels/labelling/industry/nutrition-labelling/fop-nutrition-symbol' },
    { name: 'DLA Piper: Quebec’s language rules from June 2025', url: 'https://www.dlapiper.com/en/insights/publications/2025/06/quebecs-language-laws-changed-this-week' },
    { name: 'BLG: French on products and trademarks', url: 'https://www.blg.com/en/insights/2024/10/the-regulation-respecting-the-language-of-commerce-and-business-in-quebec-markings-on-products' },
    { name: 'Government of Ontario: Blue Box regulation', url: 'https://www.ontario.ca/laws/regulation/210391' },
    { name: 'Loblaw: small supplier program', url: 'https://loblaw.ca/en/small-supplier' },
    { name: 'Retail Insider: Organic Traditions rebrand', url: 'https://retail-insider.com/retail-insider/2025/10/organic-traditions-celebrates-25-years-with-major-rebrand/' },
    { name: 'City of Toronto: food and beverage sector', url: 'https://www.toronto.ca/business-economy/industry-sector-support/food-beverage' },
    { name: 'SIAL Canada 2027', url: 'https://sialcanada.com/en/rebooking-2027/' },
    { name: 'CHFA: upcoming events', url: 'https://chfa.ca/events-and-courses/upcoming-events/' },
    { name: 'Time.is: clock changes in 2027', url: 'https://time.is/DST_2027' },
  ],
  checked: '29 December 2026',
  cta: ['Is your French fighting your English?', 'Send us the front and back of the pack. We’ll show you on a free call where the two languages could work together.'],
  tools: ['dieline-generator', 'barcode-generator', 'thumbnail-test', 'margin-chain-calculator'], toolsTitle: 'Tools that work in any country',
};
