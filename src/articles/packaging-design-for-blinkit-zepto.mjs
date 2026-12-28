import { P, T, R, fig, DATE, CHECKED } from './_draw.mjs';
const pouch = (x, mm, px) => R(x, 18, 100, 150, P.lime) + R(x, 18, 100, 9, '#000') + R(x + 28, 36, 44, 16, P.pink) + `<circle cx="${x + 50}" cy="132" r="24" fill="${P.sun}" stroke="#000" stroke-width="2.5"/>` + T(x + 50, 76 + mm / 2, 'CHILLI', { a: 'middle', w: 800, s: +(mm / .7).toFixed(1) }) + T(x + 50, 190, `${mm} mm`, { a: 'middle', w: 800 }) + T(x + 50, 208, `about ${px} px`, { a: 'middle', s: 13 });
export default {
  slug: 'packaging-design-for-blinkit-zepto', type: 'guide', color: 'lime', date: DATE,
  title: 'Packaging Design for Blinkit & Zepto Thumbnails',
  short: 'Designing a pack for a Blinkit thumbnail',
  card: 'How tall your flavour name has to be to survive a phone screen, with the sum and a five-minute test.',
  desc: 'On Blinkit your pack is about a thumb wide. How tall the flavour name has to be, what to keep on the front, and a five-minute test you can do today.',
  h1: 'Your shelf is now 150 pixels wide',
  deck: 'We shop like we scroll. So the pack has to work at the size of a postage stamp, before anybody picks it up.',
  verdict: 'On a 15 cm pouch, make the flavour name at least 12 mm tall and the front no busier than three things. Everything else can go on the second picture.',
  body: `<p>Scroll, scroll, scroll, tap. That’s the whole shopping trip on a quick commerce app. Nobody turns your jar around. They see a colour, one or two big words and a price, and the thumb is already moving.</p>
<p>And this is not some side channel any more. In the last quarter of 2025, online made up 18 per cent of FMCG sales in India’s top eight metros. Across urban India it was 6 per cent. If your buyers live in the big cities, I’d give the thumbnail as much time as the pack itself.</p>
<h2>How tall do the letters have to be?</h2>
<p>I couldn’t find a public image rule book from Blinkit, Zepto or Instamart, and one agency that went looking says the same. Its working test is to shrink your main picture to about 150 pixels wide and see if you can still read it. Another agency uses 200. I’ll take 150 because it’s harsher.</p>
<p>Say your pouch is 15 cm tall and it fills 85 per cent of that square. It gets about 127 pixels of height, so every millimetre of real pack becomes 0.85 of a pixel. Now measure the letters on your front.</p>
${fig(222, pouch(25, 5, 4) + pouch(150, 12, 10) + pouch(275, 20, 17), 'Three identical 15 cm pouches with the flavour name at 5, 12 and 20 mm tall, which become about 4, 10 and 17 pixels in a 150 pixel thumbnail', 'The same 15 cm pouch, letters drawn to scale. Hold your phone at arm’s length and the first one is already gone.')}
<p>A 5 mm flavour name is 4 pixels high. That’s not text, that’s a smudge. At 12 mm you get 10 pixels, which you can just about read. At 20 mm it’s comfortable. So 12 is my minimum for a pouch this size, and the brand should be bigger or at least louder than that. For a small jar the maths is kinder, because the jar fills the same square and everything on it gets scaled up.</p>
<h2>What stays on the front</h2>
<p>First, which brand. I don’t mean the full logo with the tagline and the leaf. I mean the shape and colour of it, because that is what survives.</p>
<p>Second, which flavour, in the same place and same size on every pack in the range. A person buying for the second time isn’t reading, they’re looking for “the green one”.</p>
<p>Third, what it is. So many packs forget this. If your brand is called Nuzo and the front has a lovely pattern, I can’t tell if it’s a snack or a face cream.</p>
<p>The app usually prints the weight next to the price, so your pack doesn’t have to shout it. By law it still has to be there. Protein grams, no palm oil, awards, your grandmother’s story, all of that can go to the second picture. One packaging agency says three elements on the front at most. You can argue about the number, but it’s a healthy argument to have.</p>
<h2>Colour first, reading later</h2>
<p>Search your own category and take a screenshot. If eleven packs out of twelve are brown and gold, then brown and gold is camouflage. You don’t have to go neon. You just have to be the different one in that screenshot.</p>
<p>White packs have their own problem. The apps want a white background, so a white pouch on it has no edge and it just melts. I’d give it a strong band, or a coloured cap, something that draws the outline. Black has the opposite problem. A matte black pack feels great in the hand, but at this size it can turn into a dark box with nothing in it. One bright element saves it.</p>
<h2>You can fix the picture without touching the pack</h2>
<p>Shoot or render it straight from the front, no tilt, filling most of the square. One agency quotes 85 to 90 per cent for Blinkit. And take out the props. That sprig of mint is six green pixels, and it made your bottle smaller.</p>
<p>After the front I’d show what’s inside or how big it is in a hand, and then the back panel, sharp enough to zoom. Please don’t put a bigger flavour name on the picture than the one on the real pack. The delivery is coming in ten minutes and the customer will compare.</p>
<h2>What the warehouse cares about</h2>
<p>A good looking pack that gets sent back from the dark store has sold nothing. Keep the barcode on a flat area, away from the seams, with clear space around it. Print the MRP properly. The agency guides say stickers over the old MRP and handwritten corrections are both reasons to get rejected.</p>
<p>Before you ask for a special size only for the app, run the numbers in the <a href="{{root}}tools/blinkit-profit-calculator">Blinkit profit calculator</a>. A ₹20 packet can sell very well and still lose money on every order.</p>
<h2>The five-minute test</h2>
<ol><li>Put a straight front photo of your pack on white and shrink it to 150 pixels.</li><li>Drop it in a grid with eleven competitors from the app.</li><li>Show it to somebody for two seconds, then take it away.</li><li>Ask them what the product was, and which one they’d tap.</li></ol>
<p>Do it for the whole range as well. Put all your flavours side by side at that size and see if you can still tell the mango from the masala. If you’re reading the names to do it, the colours are too close, and somebody is going to get the wrong one delivered.</p>
<p>Our <a href="{{root}}tools/thumbnail-test">thumbnail test</a> does the shrinking for you. If they can name the product and point at yours, leave the pack alone and go work on your price and ratings. If they can’t, you know where to start.</p>`,
  sources: [
    { name: 'Business Standard with NielsenIQ data: online share of FMCG sales, December 2025 quarter', url: 'https://www.business-standard.com/industry/news/fmcg-sales-growth-moderates-to-7-8-in-december-quarter-amid-gst-revamp-126030600575_1.html' },
    { name: 'Smapit Media: listing images for Blinkit, Zepto and Instamart', url: 'https://smapitmedia.com/blog/quick-commerce-product-listing-images-blinkit-zepto-instamart/' },
    { name: 'Confetti: quick commerce packaging requirements', url: 'https://confetti.design/blog/quick-commerce-packaging-requirements-india' },
  ], checked: CHECKED,
  disclosure: 'The two guides are written by agencies, not by the apps. Ask your category manager for the current image template. The pixel numbers are my own arithmetic.',
  tools: ['thumbnail-test', 'blinkit-profit-calculator', 'pack-colour-contrast-checker'], related: ['how-many-seconds-shoppers-look-at-packaging', 'matte-vs-glossy-packaging'],
};
