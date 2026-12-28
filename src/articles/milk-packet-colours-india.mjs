import { P, fig, R, T, table, DATE, CHECKED } from './_draw.mjs';

const drops = fig(150, [['1.5%', 'Double toned', P.rose], ['3%', 'Toned', P.sky], ['4.5%', 'Standardised', P.lime], ['6%', 'Full cream', '#fb923c']].map(([n, l, c], i) => {
  const x = 14 + i * 95; return R(x, 14, 86, 92, c) + T(x + 43, 68, n, { a: 'middle', s: 22, w: 800 }) + T(x + 43, 130, l, { a: 'middle', s: 12.5 });
}).join(''), 'Four milk packets: double toned about 1.5 per cent fat in red, toned about 3 per cent in blue, standardised about 4.5 per cent in green, full cream about 6 per cent in orange', 'The usual colours and fat levels, going by Patrika’s explainer. Your dairy may not agree.');

export default {
  slug: 'milk-packet-colours-india', type: 'guide', color: 'sky', where: 'India',
  title: 'Milk packet colours in India: what blue, green, orange mean', short: 'What milk packet colours mean',
  card: 'Blue is usually toned and orange is usually full cream. Then you change cities and it all falls apart.',
  desc: 'What the colours on Indian milk packets mean, with fat levels, why Dinshaw’s and others don’t follow them, and the new FSSAI milk logo coming in 2028.',
  h1: 'Blue milk, green milk, and one big mess', deck: 'The colour on your milk packet tells you the fat inside. Mostly. Here’s the usual code and who breaks it.',
  date: DATE, checked: CHECKED,
  verdict: 'The colours are a habit and not a rule. Buy by the fat percentage, and if you design these pouches, print it bigger.',
  body: `<p>My favourite packaging system in India has no designer’s name on it. It’s the milk packet. Nobody reads the word standardised at six in the morning. People ask for the blue one or the green one, and the shopkeeper hands it over without looking up.</p>
<p>It’s brilliant, and it’s also not official. Here’s how the colours usually go.</p>
${drops}
<p><a href="https://www.patrika.com/lifestyle-news/milk-packet-colour-code-india-20808059" target="_blank" rel="noopener">Patrika’s explainer</a> gives this same code, with red or purple for double toned. It also says clearly that it can change from brand to brand. That small warning is the most important part.</p>
<h2>Then you meet other dairies</h2>
<p>I compared this with two brands whose new pouches I’ve reviewed, and the code broke immediately.</p>
${table('The same colour, different milk', ['Colour', 'Usually', 'On Dinshaw’s'], [['Red', 'Double toned', 'Standardised'], ['Orange', 'Full cream', 'Double toned'], ['Purple', 'Double toned', 'Toned'], ['Green', 'Standardised', 'Full cream']])}
<p>Look at orange. In one city it’s the richest milk in the crate, and in the <a href="{{root}}articles/dinshaws-new-logo-packaging">new Dinshaw’s range</a> from Nagpur it’s the lightest one, with a runner drawn on it. If you’ve shifted cities and your tea suddenly tastes thin, you may have been loyal to a colour and not to a milk.</p>
<p>Mother Dairy’s <a href="{{root}}articles/mother-dairy-new-milk-packet-2026">cow milk is pink</a>, with 4 per cent written in the corner. Pink isn’t in the usual code at all, and that’s a good decision, because cow milk is a different thing and it got a colour nobody was using.</p>
<p>Sanchi, the cooperative brand from Madhya Pradesh, showed new packs in August with artwork inspired by Gond painting. <a href="https://www.freepressjournal.in/indore/sanchi-unveils-new-brand-identity-packaging-with-gond-art-inspired-design-in-indore" target="_blank" rel="noopener">The launch pictures</a> show types called Gold, Shakti, Taaza, Smart and Chah. I love Chah. A milk that tells you it’s for tea has understood its customer better than any fat percentage.</p>
<h2>So why does nobody fix it?</h2>
<p>I would say because it works well enough inside one city. Your local dairy trained you, you’re trained, finished. If a dairy changes its colours to match the rest of the country, it’ll confuse every person who already buys from it, and confuse them before breakfast, which is unforgivable.</p>
<p>So if I was designing a milk pouch, I would first go and see what the biggest dairy in that city does and follow the same code. This is one of the few places where being different is a bad idea. Be different in the logo, in the drawing, in the name. Don’t be different in the colour that tells people the fat.</p>
<h2>Print the number like you mean it</h2>
<p>The fat percentage is the only thing on the pouch that means the same thing everywhere. And on most pouches it sits in a corner at the size of a bus ticket. I’d put it right under the name. 3%. 6%. Even a child who’s been sent to the booth can match a number.</p>
<p>If you’re doing this for your own dairy, check that the number and the colour both survive on wet plastic. Print on film is never as sharp as on your laptop, and pale text on a pale panel vanishes. The <a href="{{root}}tools/pack-colour-contrast-checker">contrast checker</a> is a good place to start.</p>
<h2>A new logo is coming on the front</h2>
<p>The food regulator has also given milk its own symbol. It’s a blue square with a white drop, and <a href="https://www.goodreturns.in/news/fssai-new-milk-logo-rule-milk-paneer-ghee-butter-packs-to-carry-new-logo-soon-check-new-packag-1546601.html" target="_blank" rel="noopener">Goodreturns reports</a> that it becomes compulsory from 1 July 2028 on the main panel of the pack. The minimum size depends on how big that panel is.</p>
${table('Minimum size of the FSSAI milk logo', ['Main panel area', 'Each side at least'], [['Up to 100 sq cm', '6 mm'], ['100 to 500 sq cm', '8 mm'], ['500 to 2,500 sq cm', '12 mm'], ['Above 2,500 sq cm', '16 mm']], [1])}
<p>If you’re redesigning a dairy pack in 2027, leave a blue square’s worth of space on the front today. It’s much easier than finding a place for it later, between the cow and the scissors. And do read the actual notification before you print, a news report is a news report.</p>
<h2>The short version</h2>
<p>Blue is usually toned, green is usually standardised, orange is usually full cream. New city, read the number. And if anyone at the dairy is listening, please draw a tea cup on the one that’s good for tea.</p>`,
  faqs: [['Which colour milk packet is full cream?', 'Usually orange, at about 6 per cent fat. Some dairies use another colour. Dinshaw’s puts its full cream milk in green, for example, so check the fat percentage printed on the pouch.'], ['Is the milk packet colour code a law in India?', 'I haven’t found a rule that fixes the colours, and brands clearly use them differently. The name of the milk and the fat on the label are what you should go by.']],
  sources: [{ name: 'Patrika: milk packet colour code', url: 'https://www.patrika.com/lifestyle-news/milk-packet-colour-code-india-20808059' }, { name: 'Goodreturns: FSSAI’s new milk logo rule', url: 'https://www.goodreturns.in/news/fssai-new-milk-logo-rule-milk-paneer-ghee-butter-packs-to-carry-new-logo-soon-check-new-packag-1546601.html' }, { name: 'DIELINE: Dinshaw’s redesign', url: 'https://thedieline.com/dinshaws-redesigns-with-its-logo-front-and-center/' }, { name: 'afaqs: Mother Dairy’s new milk pouch', url: 'https://www.afaqs.com/news/mktg/landor-redesigns-mother-dairys-milk-packaging-around-maa-jaisi-care-12013991' }, { name: 'Free Press Journal: Sanchi’s new identity', url: 'https://www.freepressjournal.in/indore/sanchi-unveils-new-brand-identity-packaging-with-gond-art-inspired-design-in-indore' }],
  tools: ['pack-colour-contrast-checker', 'colour-memory-shelf'], related: ['mother-dairy-new-milk-packet-2026', 'dinshaws-new-logo-packaging'],
};
