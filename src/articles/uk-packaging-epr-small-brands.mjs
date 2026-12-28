import { P, fig, bars, table, DATE, CHECKED } from './_draw.mjs';
export default {
  slug: 'uk-packaging-epr-small-brands', type: 'guide', color: 'sun', date: DATE,
  title: 'UK Packaging EPR & Plastic Tax for Small Brands',
  short: 'UK packaging EPR and plastic tax for small brands',
  card: 'The two limits to check, what a small producer pays in 2027, and why a jar and a pouch get very different bills.',
  desc: 'Many small brands owe nothing yet. The two UK packaging EPR limits to check, the 2026 to 2027 fees by material, plastic tax, and what it means for design.',
  h1: 'UK packaging EPR: weigh your jar first',
  deck: 'Two numbers decide if any of this touches you. You can work out both with a kitchen scale and last year’s sales.',
  verdict: 'Under £1 million turnover, or under 25 tonnes of packaging a year, and the big scheme most likely asks nothing of you. But know how close you are.',
  body: `<p>There are two separate things here and people mix them up. EPR is about paying for the waste your packaging turns into. Plastic Packaging Tax is a tax on plastic that doesn’t have enough recycled material in it. Different limits, different forms, different offices.</p>
<p>I look at both as a designer, because the pack you choose on day one decides which side of the line you land on. For the legal side, the government pages are linked at the bottom.</p>
<h2>EPR: are you in?</h2>
<p>You’re looked at as a producer if your UK business sells goods in packaging under its own brand, fills packs or imports packed goods, among other things. If a factory packs for you and your name is on it, that still counts as yours.</p>
<p>Then there are two tests, and you have to meet both. Turnover of £1 million or more, and more than 25 tonnes of packaging in the year before.</p>
${table('Who has to do something', ['Turnover', 'Up to 25 t', '25 to 50 t', 'Over 50 t'], [['Under £1m', 'Nothing', 'Nothing', 'Nothing'], ['£1m to £2m', 'Nothing', 'Small producer', 'Small producer'], ['Over £2m', 'Nothing', 'Small producer', 'Large producer']])}
<p>If you’re sitting exactly on £1 million or 25 tonnes, read the government page yourself. Its text and its table don’t fully agree on the edge.</p>
<h2>How much is 25 tonnes?</h2>
<p>Take one full set of packaging and weigh it. Jar, lid, label and its share of the outer box. Say a glass jam jar comes to 210 g. Then 25 tonnes is about 119,000 jars a year, or 2,300 a week. That’s a good small business, not a giant.</p>
<p>Put the same jam in a 9 g pouch with a 16 g share of the carton, and you’d have to sell a million.</p>
${fig(122, bars([['Glass jar set, 210 g each', 119, '119,000 packs', P.sky], ['Pouch set, 25 g each', 1000, '1 million', P.pink]], 1000), 'Bars: a 210 g glass set reaches 25 tonnes at about 119,000 packs, a 25 g pouch set at 1 million', 'Packs you can sell in a year before you reach 25 tonnes. Example weights.')}
<p>Same jam, same sales, completely different paperwork. It’s a packaging decision, and it’s easy to make it without knowing.</p>
<h2>If you’re a small producer</h2>
<p>You register every year, send your packaging data and pay a fee. For 2027 that fee is £1,303 if you register directly, or £696 through a compliance scheme, which will charge for its own work on top. Registration and your 2026 data are both due on 1 April 2027. Miss it and there’s a £386 late fee.</p>
<p>The waste disposal fee, the big scary one, is for large producers. You don’t pay it.</p>
<p>The job itself is a spreadsheet with the material and weight of every part. If you ask for those weights along with the artwork, it’s an afternoon of work. If you leave it till March, you’ll be weighing lids at midnight.</p>
<h2>If you’re heading for large</h2>
<p>Then you pay for household packaging by the tonne, and the rate depends on how easy the pack is to recycle. Green is the lowest and red is the highest.</p>
${table('2026 to 2027 fees, per tonne', ['Material', 'Green', 'Amber', 'Red'], [['Glass', '£192', '£207', '£249'], ['Paper and card', '£199', '£215', '£258'], ['Plastic', '£467', '£505', '£606'], ['Aluminium', '£269', '£290', '£349'], ['Steel', '£274', '£296', '£356'], ['Fibre-based composite', '£480', '£518', '£622']], [1, 2, 3])}
<p>Plastic looks terrible in that table, but plastic is light. A 180 g glass jar at the amber rate costs about 3.7p. An 8 g pouch at amber is about 0.4p, and even on red it stays under half a penny. So plastic costs more per tonne and glass costs more per pack.</p>
<p>I’m not saying plastic is better for the planet. I’m saying that’s how this particular bill adds up. You can put your own packs into the <a href="{{root}}tools/uk-packaging-epr-calculator">UK EPR calculator</a>.</p>
<h2>Plastic Packaging Tax</h2>
<p>This one doesn’t care about turnover. It starts when you make or import 10 tonnes or more of finished plastic packaging in 12 months, or expect to in the next 30 days. The rate is £228.82 a tonne now and goes to £236.56 from 1 April 2027.</p>
<p>Plastic with at least 30 per cent recycled content isn’t taxed. On that 8 g pouch the tax would be around 0.18p, and 10 tonnes is 1.25 million pouches. So for most small brands it’s something to keep an eye on. If you import filled goods in heavy plastic jars, then count properly.</p>
<p>From April 2027 factory offcuts stop counting as recycled content, and some chemically recycled plastic starts to count. So when a supplier says “30 per cent recycled”, ask which kind.</p>
<h2>What I’d change in the design</h2>
<p>Use one material where you can. A card box with a plastic window glued on is harder to recycle than plain card. Do you need the window, or do you need a better picture on the box? Nine times out of ten I’d vote for the picture.</p>
<p>Take weight out. A shorter flap, a thinner jar, a box that fits. You’ll save on material and freight long before you save on any fee.</p>
<p>And go easy on decoration. Metallic film and full plastic sleeves can make a pack harder to sort, so ask how yours would be graded before you fall in love with the finish. I say this as a person who loves a good finish.</p>
<h2>Selling into the UK from India</h2>
<p>If you don’t have a UK company, the importer is usually the one who has to deal with this. But they will ask you for the weight and material of every part, and some of them will push the cost back into your price. Send a clean sheet before they ask.</p>
<p>While you’re at it, leave room on the label for a UK address. Packed food sold in Great Britain needs one, either the business or the importer, and an email address doesn’t count.</p>
<p>So this week, weigh one of each pack and multiply by last year’s sales. If the total is under 15 tonnes and the plastic is under 5, close the sheet and look again next year. That’s my own comfort line, not a legal one. If you’re near 25 or 10, call a compliance scheme now and not in March.</p>`,
  sources: [
    { name: 'GOV.UK: check if you must comply with packaging EPR', url: 'https://www.gov.uk/guidance/check-if-you-must-comply-with-epr-for-packaging--2' },
    { name: 'GOV.UK: what a small producer must do', url: 'https://www.gov.uk/guidance/epr-for-packaging-what-you-must-do-as-a-small-producer' },
    { name: 'GOV.UK: confirmed EPR fees 2026 to 2027', url: 'https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027' },
    { name: 'GOV.UK: Plastic Packaging Tax rates', url: 'https://www.gov.uk/government/publications/introduction-of-plastic-packaging-tax/plastic-packaging-tax' },
    { name: 'ERP UK: plastic tax changes from April 2027', url: 'https://erp-recycling.org/uk/news-and-events/2026/01/plastic-packaging-tax-changes-in-2026/' },
    { name: 'GOV.UK: food label information', url: 'https://www.gov.uk/guidance/food-labelling-giving-food-information-to-consumers' },
  ], checked: CHECKED,
  tools: ['uk-packaging-epr-calculator', 'uk-plastic-packaging-tax-calculator'], related: ['ppwr-dates-for-small-brands', 'pouch-vs-jar-vs-bottle'],
};
