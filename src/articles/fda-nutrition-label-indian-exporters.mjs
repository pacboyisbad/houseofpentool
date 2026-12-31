import { P, T, R, L, fig, DATE, CHECKED } from './_draw.mjs';
export default {
  slug: 'fda-nutrition-label-indian-exporters', type: 'guide', color: 'white', date: DATE,
  title: 'FDA Nutrition Facts Label: Guide for Indian Exporters',
  short: 'The US nutrition label, for Indian exporters',
  card: 'Per serving instead of per 100 g, a 22 point calorie number, sesame, and the paperwork that stops a shipment.',
  desc: 'Your Indian nutrition table won’t pass in the US. What changes, how big the type has to be, who can skip it, and what to give your designer first.',
  h1: 'Your back panel won’t clear America',
  deck: 'India counts per 100 g. America counts per serving. That one difference changes the whole back of your pack.',
  verdict: 'Place the Nutrition Facts panel first, at real size, and design the rest of the label around it. On a small jar it runs the show.',
  body: `<p class="warn">If your factory is registered with FDA, check that it was renewed. The last renewal window closed on 31 December 2026, and a registration that wasn’t renewed by then counts as expired.</p>
<p>I’m a designer, not a food lawyer. So I’ll explain the American panel the way I look at it, as a box that has to fit on a pack, and you should get the final numbers checked by a US labelling consultant or your importer.</p>
<h2>Everything is per serving</h2>
<p>In India we’re used to a table per 100 g or 100 ml. In the US it’s built around one serving, and you can’t choose a small serving to look healthy. FDA has a list of how much people normally eat of each kind of food, and your serving comes from there.</p>
<p>Say your pickle has 240 calories in 100 g and the serving is 15 g. The label says 36 before rounding, and a 200 g jar holds about 13 servings. That’s only an example, so find your own category first with the <a href="{{root}}tools/fda-serving-size-calculator">serving size calculator</a>. Everything else on the panel depends on it.</p>
<h2>Ask the lab before you pay the lab</h2>
<p>The panel needs calories, total fat, saturated fat, trans fat, cholesterol, sodium, total carbohydrate, fibre, total sugars, added sugars, protein, vitamin D, calcium, iron and potassium.</p>
<p>Two of these are easy to miss when you’re coming from an Indian label. Added sugars gets its own line, with a daily percentage beside it. Your murabba will have a big number there, and it’s better that you see it before your buyer does. And the vitamin line needs vitamin D and potassium, so tell the lab it’s for a US label before you order the test, or you’ll pay twice.</p>
<h2>The type sizes will eat your label</h2>
<p>This is where the designer starts sweating. The calorie number has to be at least 22 point. That’s huge on a small jar. The word Calories next to it is at least 16 point.</p>
${fig(288, R(16, 16, 176, 256) + T(26, 40, 'Nutrition Facts', { w: 800, s: 19.5 }) + L(26, 48, 182, 48) + T(26, 64, '13 servings per container', { s: 10 }) + T(26, 78, 'Serving size 1 tbsp (15g)', { s: 10, w: 800 }) + R(26, 84, 156, 7, '#000') + T(26, 122, 'Calories', { s: 19, w: 800 }) + T(182, 122, '36', { a: 'end', s: 29, w: 800 }) + R(26, 129, 156, 4, '#000') + [0, 1, 2, 3, 4, 5].map(i => `<rect x="26" y="${144 + i * 15}" width="${[80, 100, 70, 90, 110, 64][i]}" height="5" fill="#94a3b8"/><rect x="164" y="${144 + i * 15}" width="18" height="5" fill="#94a3b8"/>`).join('') + R(26, 234, 156, 5, '#000') + `<rect x="26" y="248" width="150" height="3" fill="#94a3b8"/><rect x="26" y="255" width="130" height="3" fill="#94a3b8"/>` + [[74, 'Serving lines', '10 pt or more', 70], [116, 'The word Calories', '16 pt or more', 112], [160, 'The calorie number', '22 pt or more', 118], [254, 'The footnote', '6 pt or more', 252]].map(([y, a, b, to]) => L(194, to, 214, y - 4, `stroke="${P.pink}"`) + T(220, y, a, { s: 13 }) + T(220, y + 17, b, { w: 800 })).join(''), 'Sketch of a Nutrition Facts panel with minimum type sizes: serving lines 10 point, the word Calories 16, the calorie number 22, the footnote 6', 'A sketch of the standard panel with the pickle example. The grey bars stand for the nutrient lines. Don’t copy it as a template.')}
<p>You can’t squeeze the box because your label is slim. So I’d draw the panel first, at real size, and let the design grow around it.</p>
<p>There is some mercy for small packs. If the total label space is 40 square inches or less, about 258 square centimetres, you may use a sideways table or run the information in lines, with some short forms. Below 12 square inches you may be able to leave it off, if you make no nutrition claim and give a phone number or address where people can ask.</p>
<h2>The “just one more” packs</h2>
<p>If a single pack holds between two and three standard servings, the US generally wants a second column showing the whole pack. I like the honesty of it. Nobody stops halfway through that packet of chips. But a second column makes the panel wider, so check this before you fix the pack weight. A slightly smaller pack may save you a lot of trouble.</p>
<h2>Can a small company skip all this?</h2>
<p>Sometimes. A company with fewer than 100 full-time staff, selling fewer than 100,000 units of a product in the US in a year, can file for an exemption. The notice goes to FDA every year. There’s an even easier route for tiny firms with under 10 staff and under 10,000 units, who can skip the notice, but importers don’t get that one.</p>
<p>The moment your pack makes a nutrition claim like “high protein” or “low fat”, the exemption is gone. And a serious shop will probably ask for the panel anyway. My advice is to do it once and do it properly.</p>
<h2>Check your masala for allergens</h2>
<p>The US names nine major allergens: milk, eggs, fish, shellfish, tree nuts, peanuts, wheat, soy and sesame. Sesame joined in January 2023, so an old label template will miss it. For Indian food that’s a big one. Think of til in your chikki, the ghee, the cashews, and hing that may be cut with wheat flour. Go through every ingredient with the person who makes it, including the ready-made blends you buy.</p>
<h2>The things not on the label</h2>
<p>A factory outside the US that makes, packs or stores food for the American market has to be registered with FDA and needs an agent who is physically in the US. It’s renewed every two years, and that’s the window I warned about at the top. You’ll also need a unique facility number. FDA accepts the DUNS number for this.</p>
<p>Ask your importer early how they want their name and address printed. On the Indian side, one compliance guide says exporters need a central FSSAI licence whatever their turnover, so check that with your consultant.</p>
<p>There’s also a front-of-pack nutrition box that FDA proposed in January 2025. In early October 2026 it was still only a proposal, with the final rule targeted for December. I haven’t seen a final version. Don’t design for it yet, just don’t fill every millimetre of your front either.</p>
<h2>What to send your designer</h2>
<ul><li>A lab report with every nutrient on the US list</li><li>The serving size and how you got it</li><li>Ingredients from most to least, with the blends broken open</li><li>Allergens</li><li>The importer’s name and address, exactly as it should print</li><li>One UPC number for each size and flavour</li><li>The dieline with the true label area</li></ul>
<p>And no, I wouldn’t try one pack for both countries. You’d need two nutrition tables, an MRP that means nothing in New Jersey and a green dot nobody there knows. Keep the front the same so the brand stays one brand, and change the back. If your quantity is small, print the US back as a separate label.</p>`,
  sources: [
    { name: '21 CFR 101.9: the US nutrition label rule', url: 'https://www.law.cornell.edu/cfr/text/21/101.9' },
    { name: 'FDA: small business nutrition labelling exemption', url: 'https://www.fda.gov/food/labeling-nutrition-guidance-documents-regulatory-information/small-business-nutrition-labeling-exemption' },
    { name: 'FDA: sesame, the ninth major allergen', url: 'https://www.fda.gov/food/food-allergies/faster-act-sesame-ninth-major-food-allergen' },
    { name: 'FDA: food facility renewal, October to December 2026', url: 'https://www.fda.gov/food/hfp-constituent-updates/fda-reminds-food-facilities-biennial-renewal-requirements' },
    { name: 'FDA: food facility registration questions and answers', url: 'https://www.fda.gov/files/food/published/Questions-and-Answers-Regarding-Food-Facility-Registration-(Seventh-Edition).pdf' },
    { name: 'Vita ea Rete: status of the FDA front-of-pack proposal, October 2026', url: 'https://vitaearete.substack.com/p/delayed-not-denied-labels-and-sodium' },
    { name: 'FoodRaksha: which FSSAI licence exporters need', url: 'https://foodraksha.com/guides/fssai-new-rules-2026/' },
  ], checked: CHECKED,
  tools: ['nutrition-facts-label-generator', 'fda-serving-size-calculator', 'us-food-label-checklist'], related: ['how-to-get-a-barcode', 'ppwr-dates-for-small-brands'],
};
