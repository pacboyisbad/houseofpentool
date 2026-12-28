import { P, fig, split, table, DATE, CHECKED } from './_draw.mjs';
export default {
  slug: 'shrinkflation-small-pack-pricing-india', type: 'guide', color: 'lime', date: DATE,
  title: 'Shrinkflation or Price Rise? How to Price Small Packs',
  short: 'Shrink the pack or raise the price?',
  card: 'What research says about cutting grams, why ₹5 and ₹10 are special in India, and how to price three sizes.',
  desc: 'Cutting grams feels safer than raising the MRP. What the research says, why ₹5 and ₹10 packs are special in India, and how I’d price three pack sizes.',
  h1: 'Your costs went up. Cut the grams or raise the price?',
  deck: 'Cutting grams works better than people admit. Until somebody puts the two packs side by side.',
  verdict: 'At ₹5 to ₹20 move the grams a little and be open about it. Above ₹50 raise the price once, in one clean step.',
  body: `<p>The price of oil goes up, your ₹10 packet stops making money, and you’ve got two choices. Charge ₹12, or put less inside. Almost everyone picks the second one and hopes nobody notices.</p>
<p>I expected the research to say never do this. It doesn’t say that, and I think it’s better to tell you honestly.</p>
<h2>It works, and that’s the uncomfortable part</h2>
<p>A study of ten years of American grocery data found that nearly 2 per cent of products had been made smaller. Shoppers cared far less about the smaller size than they would have about a higher price. In the year after the cut, those products earned about 6 per cent more on average.</p>
<p>Now the other side. In experiments with more than 1,700 shoppers in the UK and Italy, people who were told their supermarket was shrinking products trusted it 4.5 per cent less. And in a Barclays survey, eight in ten British shoppers said shrinkflation was hurting their finances.</p>
<p>Put the two together and you get the truth of it. It works while nobody notices, and it hurts once they do. A giant with fifty brands can live with that risk. If you have one product and 4,000 followers who comment on everything, somebody will post both packs together.</p>
<h2>The sum people skip</h2>
<p>You cut a ₹20 pack from 100 g to 80 g. It feels like a 20 per cent saving. For the buyer it’s a 25 per cent price rise, because the same 100 g now costs ₹25.</p>
<p>And you didn’t save 20 per cent either. Only the food got cheaper. The film, the sealing, the carton, the truck and the shopkeeper’s margin are all exactly where they were. If the food was ₹6 of your cost, you’ve saved ₹1.20. That’s a lot of trust to spend on ₹1.20.</p>
<p>Charging ₹22 for the full 100 g is only a 10 per cent rise, and it would bring in more. The problem is the coin.</p>
<h2>₹5 and ₹10 are habits, not prices</h2>
<p>Around 60 to 65 per cent of Britannia’s portfolio sits at ₹5 and ₹10. When GST was cut in September 2025, Parle’s ₹5 biscuit packet became ₹4.45 and the ₹10 one ₹8.90, and the company said it would go back to round prices once new wrappers arrived. Hindustan Unilever kept the round price and put more in the pack.</p>
<p>There’s a funny detail here. Some brands stayed at the odd prices, and in a few regions they gained volume because the shopkeeper simply kept the change. Fifty-five paise doesn’t sound like much, but it adds up at a busy counter.</p>
<p>So at ₹5, ₹10 and ₹20 the price is stuck and the grams have to move. Above ₹50 you’re much freer, because UPI doesn’t care about coins.</p>
<h2>If you have to cut</h2>
<p>Keep the net weight as easy to read as before. In France, shops have had to put up a notice for shrunken products since July 2024, so you can see which way the mood is going.</p>
<p>Make the packet smaller too. If you keep the same big pouch with more air inside, the buyer feels it in the hand before reading any number. A smaller pouch is honest, and you save film.</p>
<p>And don’t launch it as “new look”. If you change the design and the weight on the same day, the design gets the blame. As a designer I take this one personally.</p>
<h2>Give every size one job</h2>
<p>The small pack is for a first taste. It’s not there to make you rich. Here’s what’s left of a ₹10 pack if the shop keeps 12 per cent and the distributor 6. Example margins, use your own.</p>
${fig(204, split([['You receive', 7.88, '₹7.88', P.lime], ['Shop', 1.14, '₹1.14', P.sky], ['Distributor', .5, '₹0.50', P.rose], ['GST at 5%', .48, '₹0.48', P.grey]], 10), 'A ₹10 pack split up: you receive ₹7.88, the shop ₹1.14, the distributor 50 paise and GST 48 paise', 'That ₹7.88 has to pay for the food, the film, the carton, the truck and you.')}
<p>If you can’t make money on that, call it marketing and put a limit on how many you’ll sell.</p>
<p>The regular pack pays the bills. Your best photo and most of your shelf space belong to it. And the big pack is for people who already love you, so it has to be cheaper per 100 g, or nobody has a reason to move up.</p>
${table('A made-up namkeen with sensible steps', ['Pack', 'MRP', 'Per 100 g'], [['25 g', '₹10', '₹40.00'], ['140 g', '₹50', '₹35.71'], ['400 g', '₹130', '₹32.50']], [1, 2])}
<p>Check that the last column keeps going down. If your middle pack came out at ₹42 per 100 g, a smart shopper would just buy four small ones. And with a <a href="{{root}}tools/unit-sale-price-calculator">unit sale price</a> printed on the pack, they don’t even need to be smart.</p>
<h2>Try the wrapper before the food</h2>
<p>If your film costs 80 paise and you receive ₹7.88, a tenth of your income is the wrapper. So look there first. A slightly smaller pouch, one colour less, a better fit in the carton. There’s often money sitting in the empty space, and taking it from there costs the buyer nothing.</p>
<p>The design has to change with the size too. A small pack is not the big pack at 40 per cent. I’d keep the logo, the colour and the flavour, and drop the rest of the story. If it hangs in a strip, people mostly see the top half, so put the brand there.</p>
<p>Then tell people. One line on your page and a reply ready for the comments is enough: what changed, by how much, and why. If you write it yourself on the first day, it’s news from the brand. If a customer finds it first, it’s a scandal with your logo on it.</p>
<p>And if you’ve had to shrink or raise twice in one year, the pack isn’t the problem. It’s the recipe, or the business.</p>`,
  sources: [
    { name: 'Tilburg University: shoppers react more to price than to size', url: 'https://www.tilburguniversity.edu/magazine/overview/consumers-react-more-price-product-size-changes' },
    { name: 'The Conversation: shopper experiments, Barclays survey and the French rule', url: 'https://theconversation.com/puny-chocolate-bars-and-miniature-crisps-is-shrinkflation-the-worst-business-practice-ever-238014' },
    { name: 'Outlook Business: Britannia after the GST change', url: 'https://www.outlookbusiness.com/corporate/how-britannia-turned-a-gst-disruption-into-a-3qfy26-comeback' },
    { name: 'Deccan Chronicle: Parle and Hindustan Unilever after the GST cut', url: 'https://www.deccanchronicle.com/business/some-fmcg-cos-move-out-of-fixed-priced-packs-while-some-increase-volume-to-stay-1905702' },
  ], checked: CHECKED,
  disclosure: 'The shopper research is from the US, the UK and Italy. I haven’t found an equally good study from India.',
  tools: ['pack-size-price-calculator', 'unit-sale-price-calculator', 'margin-chain-calculator'], related: ['packaging-design-for-blinkit-zepto', 'pouch-vs-jar-vs-bottle'],
};
