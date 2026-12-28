import { P, T, R, L, fig, DATE, CHECKED } from './_draw.mjs';
const D = [['12 Aug 2026', 'PFAS limits, signed declaration', 'Already here', P.rose], ['12 Feb 2027', 'Green Dot type marks go digital', 'Scheme marks', P.sun], ['12 Feb 2028', 'Compostable tea bags, less air', 'In the box you sell', P.sun], ['12 Aug 2028', 'One sorting label for the EU', 'Likely to slip into 2029', P.sky], ['1 Jan 2030', 'Recyclable by design', 'Some formats go away', P.lime]];
export default {
  slug: 'ppwr-dates-for-small-brands', type: 'guide', color: 'lime', date: DATE,
  title: 'PPWR Dates: What Changes for Brands Selling in the EU',
  short: 'EU packaging law (PPWR): the dates that matter',
  card: 'What already applies, why the new sorting label is late, and what I’d change on a pack this year.',
  desc: 'The EU packaging law began applying on 12 August 2026. What applies now, what comes in 2027, 2028 and 2030, and what to change on your pack this year.',
  h1: 'The EU packaging law in five dates',
  deck: 'It’s called the PPWR, which sounds like a radio station. If you send even a few cartons of papad to Berlin, it’s for you.',
  verdict: 'Don’t redesign yet. Get the papers in order now, free up space on the back, and stop printing two years of stock.',
  body: `<p>The EU now has one packaging law for all its countries, and the first big part of it started on 12 August 2026. It’s a long one, so let me put it in order. Most of what a shopper will see on the pack comes later. What’s already here is paperwork and one chemical rule.</p>
${fig(296, L(30, 26, 30, 262) + D.map(([d, a, b, c], i) => { const y = 14 + i * 56; return R(20, y + 4, 20, 20, c) + T(56, y + 13, d, { w: 800 }) + T(56, y + 30, a, { s: 13 }) + T(384, y + 13, b, { a: 'end', s: 12, f: '#475569' }); }).join(''), 'Timeline of five PPWR dates: August 2026, February 2027, February 2028, August 2028 and January 2030', 'The 2028 label date moves with the official design, which is late. More on that below.')}
<h2>What applies already</h2>
<p><b>PFAS in food packs.</b> These are chemicals that help paper and board resist grease. The limits are 25 parts per billion for any single one tested, 250 for the group, and 50 parts per million for all of them together. There’s no grace period for packs that reach the market after the date, even if they were made before. So if you use greaseproof paper, coated board or moulded bowls, ask your supplier for a test. The Commission’s guidance starts with a total fluorine test, and a result below 50 mg per kg is a good sign.</p>
<p><b>A signed declaration.</b> Somebody has to declare that each type of pack follows the rules, and keep technical papers behind it. Five years for single-use packs.</p>
<p><b>And that somebody may be you.</b> This one surprises people. If packaging is designed or made under your brand, the law sees you as its manufacturer, not the pouch factory. There’s a softer rule for very small companies, but it only passes the job to a supplier in the same EU country. An Indian brand with an Indian pouch maker shouldn’t count on it.</p>
<p>The manufacturer’s name and postal address also have to be on the pack, or behind a QR code if there’s no space.</p>
<h2>February 2027: goodbye, green arrows</h2>
<p>From 12 February 2027, marks of waste schemes, like the Green Dot, can only be shown digitally. If your back panel has a row of small recycling symbols copied from a competitor, this is a good time to ask what each of them is doing there. Usually nobody knows.</p>
<h2>2028: less air, one label</h2>
<p>By 12 February 2028 the box you sell can’t have more empty space than the product needs, and paper stuffing or air pillows count as empty. So those tall boxes with a tiny jar at the bottom are living on borrowed time. Tea and coffee bags and fruit stickers have to be compostable from the same date.</p>
<p>Then the big visible one. The EU wants the same sorting label in every country, so a person in Lisbon and a person in Riga see the same picture on the pack and on the bin. It applies from 12 August 2028, or two years after the rules for the design come into force, whichever is later.</p>
<p>That design was supposed to be adopted by August 2026. It wasn’t. In November the trade press was reporting the second quarter of 2027. If that holds, two years later puts the label in 2029. So if somebody sells you “PPWR ready icons” today, keep your wallet closed.</p>
<h2>2030: the hard part</h2>
<p>From 1 January 2030 packaging has to be designed so that it can be recycled, and it will be graded. Plastic packs need a share of recycled material. Shipping and grouped boxes can’t be more than half empty.</p>
<p>Some formats go away. Single portions of ketchup, mayo, jam or sugar in plastic for people eating inside a restaurant are on the list, with exceptions for takeaway food and hospitals. So are small hotel shampoo bottles. If ketchup sachets for hotels are your business, this is a business question and not a design change. I’d start looking at pumps and refills now.</p>
<h2>What I’d do to a pack this year</h2>
<p><b>Cut the air.</b> Fit the box to the product. You save on freight from the first shipment, so you don’t even need a law to do this one.</p>
<p><b>Clear some space at the back.</b> You’ll need room for an address, a code and one day a sorting label. I’d keep around 2 by 2 cm free for the label. That’s only my guess at a sensible size, since nobody has the real one. If the back is full of your brand story, shorten the story.</p>
<p><b>Question mixed materials.</b> A pouch made of plastic, foil and paper stuck together is hard to recycle. Ask your supplier for a version from one family of plastic and test the shelf life properly. It won’t suit every product. Better to learn that in 2027 than in 2029.</p>
<p><b>Say things you can prove.</b> “Eco-friendly” with a leaf tells me nothing. “This box is 100% cardboard” tells me something.</p>
<p><b>Print less, more often.</b> With this many dates coming, two years of printed cartons is a bad idea.</p>
<h2>What about waste fees?</h2>
<p>If you’re outside the EU and you put the goods on the market in a country yourself, you need an authorised person there for the waste scheme, one for each country. If your EU importer is the one placing them, much of it sits with the importer. Get it written into the contract, don’t leave it as an understanding.</p>
<p>Northern Ireland is covered too. Great Britain runs its own system, and I’ve written about <a href="{{root}}articles/uk-packaging-epr-small-brands">UK packaging fees</a> separately.</p>
<h2>Two questions for your buyer</h2>
<p>Write to your EU buyer and ask who the manufacturer of the packaging is in your deal, and which document they need from you. You’ll know within a week if you have a problem.</p>
<p>And please don’t let this scare you out of Europe. It’s a lot of dates, but for a small brand with a simple pack, most of it is one folder of papers and a cleaner back panel.</p>`,
  sources: [
    { name: 'German packaging register: who counts as the manufacturer', url: 'https://www.verpackungsregister.org/en/ppwr/distinguishing-between-manufacturers-producers' },
    { name: 'Osborne Clarke: duties from August 2026', url: 'https://www.osborneclarke.com/insights/packaging-regulation-set-transform-eu-market-access-businesses-august' },
    { name: 'Food Packaging Forum: PFAS limits', url: 'https://foodpackagingforum.org/news/ppwr-pfas-limits-apply-from-august-12' },
    { name: 'Valpak: name and address on the pack, and Northern Ireland', url: 'https://www.valpak.co.uk/who-is-a-manufacturer-under-ppwr/' },
    { name: 'EPR Representative: timeline from 2026 to 2040', url: 'https://eprrepresentative.com/blog/ppwr-timeline-2026-2040-deadlines-producers' },
    { name: 'PPWR Article 24: empty space', url: 'https://lxgesetze.de/ppwr/24' },
    { name: 'FoodTimes: the sorting label is delayed, 21 November 2026', url: 'https://www.foodtimes.eu/food-system/ppwr-harmonised-packaging-label-delay/' },
    { name: 'Latham & Watkins: summary of the regulation', url: 'https://www.lw.com/en/insights/european-packaging-and-packaging-waste-regulation-summary-of-provisions-and-new-guidance' },
    { name: 'eCopv: portion packs and the 2030 restriction', url: 'https://www.ecopv-eu.com/en/blog-en/ppwr-portion-packs-ketchup-sachets-ban-2030/' },
  ], checked: CHECKED,
  disclosure: 'I’m a designer reading a complicated law, so have a specialist check who the manufacturer is in your own case.',
  tools: ['eu-food-label-checklist', 'recycling-symbol-guide'], related: ['uk-packaging-epr-small-brands', 'fda-nutrition-label-indian-exporters'],
};
