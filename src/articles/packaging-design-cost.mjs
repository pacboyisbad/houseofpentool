import { P, fig, bars, table, DATE, CHECKED } from './_draw.mjs';
export default {
  slug: 'packaging-design-cost', type: 'guide', color: 'sun', date: DATE,
  title: 'Packaging Design Cost in India, UK & US (2026)',
  short: 'What packaging design costs in India, the UK and the US',
  card: 'Real published prices from ₹300 to ₹8 lakh, why they’re so far apart, and how to compare two quotes.',
  desc: 'Published 2026 prices for label, pouch and carton design in India, the UK and the US, why two quotes for one pack differ so much, and how to compare them.',
  h1: 'One pouch, two quotes: ₹2,000 and ₹40,000',
  deck: 'Both people call it packaging design. They are not selling you the same thing.',
  verdict: 'Pay for the stage you’re at. Testing needs a tidy label. Selling in shops needs a proper pack. Ten products need a system.',
  body: `<p>You ask two people to design the same pouch and one quote is twenty times the other. It feels like somebody is cheating you. Mostly nobody is. The cheap one and the costly one are different jobs, and the word “design” is hiding that.</p>
<p>I collected prices that sellers have put on their own websites. This is not my rate card, and it’s not a survey of the whole market. Read it as a rough map.</p>
<h2>The published prices</h2>
${table('Design fee only. No printing, no tax.', ['Where', 'Who', 'Published price'], [
    ['India', 'Marketplace listings', '₹300 to ₹12,000 a job'],
    ['India', 'Experienced freelancer', '₹5,000 to ₹15,000 a label'],
    ['India', 'Small studio', '₹20,000 to ₹50,000 a pack'],
    ['India', 'Premium studio', '₹40,000 to ₹1 lakh and up'],
    ['India', 'Full range system', '₹1.5 lakh to ₹8 lakh and up'],
    ['UK', 'Freelancer, one basic label', '£500 to £1,500'],
    ['UK', 'Freelancer, startup pack', '£1,500 to £4,000'],
    ['UK', 'Small studio', '£3,500 to £14,000'],
    ['US guide', 'Freelancer', '$500 to $4,000 a pack'],
    ['US guide', 'Agency', '$5,000 to $40,000 and up'],
  ])}
<p>The marketplace line needs a small warning. Those were IndiaMART listings checked by another agency in October 2026, and the units are all over the place. Some are per design, some per piece, one is per user. A listing price is there to make you call. It’s not a quote.</p>
<p>By format, the same Indian guide puts a jar or bottle label at ₹10,000 to ₹30,000, a pouch at ₹15,000 to ₹40,000 and a carton at ₹20,000 to ₹50,000 with a small studio. The number I find most useful is the extra flavour. Once the first pack is approved, another flavour on the same layout is ₹4,000 to ₹15,000. In the US guide it’s $600 to $1,500. So the first pack is where your money goes, and it should be.</p>
<h2>What the bigger quote is buying</h2>
<p>Mostly it’s thinking. A ₹2,000 job starts with your logo and ends with your logo on a pouch. Nobody asks what’s sitting next to it on the shelf or what the shopper needs to read first. Sometimes that’s completely fine. If you’re testing a chutney at a weekend market, please don’t spend a lakh on it.</p>
<p>Then there’s the part nobody posts on Instagram. Somebody has to fit the nutrition table, licence number, address, dates and barcode at the right sizes. Somebody has to set up the bleed, and the white ink if your pouch is clear. In a cheap job that somebody is you, and you find out when the printer calls.</p>
<p>And then ownership. Low quotes often leave out the open file, and you only notice a year later when the address changes and you can’t edit your own pack. Ask on day one.</p>
<h2>Do the sum per pack</h2>
<p>Let’s take three flavours in pouches from a small studio, somewhere in the middle of that range. First pack ₹30,000, two more flavours at ₹8,000 each, and I’ve kept ₹10,000 aside for listing images. That’s ₹56,000 plus GST. It’s an example, not a quote from me.</p>
<p>It sounds like a lot until you divide it by the number of packs.</p>
${fig(172, bars([['200 jars for one exhibition', 280, '₹280 a pack', P.rose], ['2,000 packs', 28, '₹28 a pack', P.sun], ['15,000 packs, 5,000 of each flavour', 3.73, '₹3.73 a pack', P.lime]], 280), 'Bar chart: ₹56,000 of design works out to ₹280 a pack over 200 packs, ₹28 over 2,000 and ₹3.73 over 15,000', 'The same ₹56,000 spread over different first runs. On the second run it’s zero.')}
<p>At 15,000 packs it’s under four rupees each, and that’s only on the first run. At 200 jars it’s silly money and I’d say don’t do it. Get a neat label from a good freelancer, sell the 200 jars, listen to what people say, and come back when you know what you’re selling.</p>
<h2>How to compare two quotes</h2>
<p>Send both people the same list and ask for the answers in writing. How many packs and sizes. How many directions, and how many rounds of changes. Who writes the words. Who gives the dieline. If illustration, photos and font licences are included. Which files you get at the end. If they will check the printer’s proof. What another flavour costs in six months.</p>
<p>Now the two quotes are next to each other and usually the gap explains itself. The cheaper one had one idea and no proof check. Or it had everything and the expensive one is just expensive. That happens too.</p>
<p>Look at the portfolio, but look for photos of printed packs. A 3D render never has a crooked seal or a colour that came out muddy. I love a good render, but it is the pack on its best day.</p>
<p>Also check the tax and the payment steps. “₹40,000” and “₹40,000 plus GST, half now” sound the same on a call.</p>
<h2>Hiring from another country</h2>
<p>If you’re a UK or US founder, hiring in India can save you money. Clutch puts typical American agencies at $100 to $149 an hour. I’m an Indian designer, so of course I’d like you to do it. But ask to see a Nutrition Facts panel or a UK back label they have actually laid out, and ask how they’ll talk to your printer. If they can’t answer, the saving goes into the reprint.</p>
<p>It works the other way too. A brilliant designer in Indore may not know that packed food sold in Britain needs a UK address on it. Keep some money for a label check by a person in that market.</p>
<p>If you’d rather build the budget from hours and rounds, I’ve put the working inside our <a href="{{root}}tools/packaging-design-cost-estimator">design cost estimator</a>. And whatever number you land on, keep a little back. There is always one more flavour.</p>`,
  sources: [
    { name: 'Awesome Sauce Creative: packaging design prices in India', url: 'https://www.awesomesauce.in/insights/how-much-does-packaging-design-cost-in-india' },
    { name: 'Marketlube: IndiaMART listings checked on 7 October 2026', url: 'https://marketlube.in/blog/packaging-design-cost-india' },
    { name: 'Dave Jones Design: UK food packaging prices', url: 'https://www.davejonesdesign.co.uk/blog-old/food-packaging-design-cost-uk' },
    { name: 'Alkeme Design: UK studio prices', url: 'https://www.alkemedesign.co.uk/blog/how-much-does-packaging-design-cost/' },
    { name: 'ManyPixels: freelancer and agency prices, with Clutch hourly rates', url: 'https://www.manypixels.co/blog/print-design/packaging-design-cost' },
    { name: 'GOV.UK: the UK address rule for packed food', url: 'https://www.gov.uk/guidance/food-labelling-giving-food-information-to-consumers' },
  ], checked: CHECKED,
  disclosure: 'Every price here was published by somebody who sells design, and I sell design too. Keep that in mind.',
  tools: ['packaging-design-cost-estimator', 'packaging-brief-template'], related: ['how-to-brief-a-packaging-designer', 'pouch-vs-jar-vs-bottle'],
};
