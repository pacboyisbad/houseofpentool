export default {
  slug: 'every-man-jack-new-packaging', type: 'review', color: 'white', brand: 'Every Man Jack', where: 'USA',
  title: 'Every Man Jack new packaging: better scent, worse contrast', short: 'Every Man Jack took a walk in the woods',
  card: 'A frame around the logo, a strip of forest and the scent name up front. Plus white text on yellow, sadly.',
  desc: 'Every Man Jack redesigned its body wash, shampoo and deodorant packs in 2026. I compare old and new bottles and the one text colour I’d change today.',
  h1: 'Every Man Jack went outdoors and forgot its sunglasses', deck: 'The scent is easier to find. The product name is harder to read. Both happened on the same yellow label.',
  date: '2026-12-29', checked: '29 December 2026',
  verdict: 'Good thinking on scent, but white words on a yellow label is a mistake you can see from across the room. Or can’t see, actually.',
  facts: [['Brand', 'Every Man Jack'], ['Country', 'USA'], ['Category', 'Men’s grooming'], ['Design', 'In-house team'], ['When', 'July 2026']],
  xray: {
    before: { shape: 'bottle', note: 'Product type and scent in dark type.', blocks: [['logo', 8, 4, 62, 28, 'Brand name'], ['claim', 8, 38, 62, 11, 'Natural note'], ['name', 6, 60, 86, 20, 'Product'], ['info', 6, 84, 60, 11, 'Size']] },
    after: { shape: 'bottle', note: 'Logo in a frame, scent first.', blocks: [['art', 0, 40, 100, 16, 'Forest strip'], ['logo', 16, 4, 66, 31, 'Brand name'], ['name', 6, 60, 86, 26, 'Scent, then product'], ['info', 6, 89, 60, 10, 'Size']] },
    see: ['DesignRush', 'https://news.designrush.com/every-man-jack-packaging-redesign'],
  },
  body: `<p>There’s a picture of the old and new Every Man Jack range standing next to each other, and I kept going back to the yellow part of the label. That’s where this redesign gets one thing right and one thing wrong, on the same bottle.</p>
<p>The old sandalwood bottle was a dark, nearly black shape with a wood print at the top and a yellow block at the bottom. On the yellow you had the product name in dark, condensed capitals. The scent was sometimes big and sometimes a tiny word on a black strip, depending on which product you picked up. So if you came for sandalwood, you had to search for it.</p>
<h2>The good part</h2>
<p>Now the scent comes first. “Sandalwood Teak” in dark bold type on both big bottles, in the same place, and below it a small line with the notes, warm woods and amber. If you buy soap by smell, this is a real improvement. You find your scent once and then you can grab the whole family.</p>
<p>The bottle changed as well. The big ones went from that near black to a clear amber brown, and the wood print looks warmer on it. DesignRush reports that key products are moving to PET with <a href="https://news.designrush.com/every-man-jack-packaging-redesign" target="_blank" rel="noopener">50% recycled plastic</a>. The logo got a thin white frame, which sounds like nothing, but the old one was just three words floating on wood. Now it looks stamped.</p>
<h2>The part I’d send back</h2>
<p>Right under the scent, the product type is in white. On yellow. “2in1 Shampoo Conditioner” in white on yellow. “Hydrating Body Wash” in white on yellow.</p>
<p>This is one of the first things you learn to avoid. White and yellow are both very light, so there’s almost nothing separating them. It gets worse in a shower, where the light is bad, there’s steam and you’ve got water in your eyes. And this is exactly the line that stops you washing your hair with body wash.</p>
<p>The old pack had dark type on the same yellow. It was a bit dry, but you could read it with one eye closed. The brand says it surveyed nearly 2,000 shoppers for this redesign, so maybe nobody minded. I still mind.</p>
<h2>One family, three houses</h2>
<p>The big bottles have wood and a strip of green forest. The beard wash has a bark texture and a cream logo box. The deodorant has a full desert sunset, orange dunes and all, and its scent is called Desert Sandalwood. Each one looks nice alone. Together they look like cousins who meet once a year.</p>
<p>The old range was plain, but you could see from far that it was one brand. I’m torn on this because I like that they gave each product a place. I’d just fix one thing in all of them, for example keep the wood panel behind the logo everywhere, and let the scene change below it.</p>
<p>There’s also a new line on the front, “Clean. Effective. Made for Men.” It’s small, it’s sitting on top of a forest photo and it could belong to any brand in the aisle. I’d give that space to the scent notes, which are the interesting part.</p>
<h2>Check your own label tonight</h2>
<p>Take a photo of your pack and turn it black and white on your phone. Any text that melts into the background is a problem, whatever colour it was. Yellow with white, kraft with orange, light pink with grey, these are the usual suspects. You can put your exact colours into the <a href="{{root}}tools/pack-colour-contrast-checker">contrast checker</a> and get a number for it, so it’s no longer my opinion against your printer’s.</p>
<p>Get the scent idea from Every Man Jack. Get your text colour from the old bottle.</p>`,
  sources: [{ name: 'DesignRush: Every Man Jack redesign, with old and new range', url: 'https://news.designrush.com/every-man-jack-packaging-redesign' }],
  tools: ['pack-colour-contrast-checker', 'label-size-calculator'], related: ['bar-keepers-friend-new-packaging', 'big-flat-packaging-trend'],
};
