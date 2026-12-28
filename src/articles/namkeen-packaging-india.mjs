import { P, fig, R, T, L, table, DATE, CHECKED } from './_draw.mjs';

const pk = (x, c, lab, inner) => R(x, 14, 112, 156, c) + inner(x) + T(x + 56, 194, lab, { a: 'middle', s: 13 });
const shelf = fig(208, [
  pk(14, P.rose, 'What most do', x => R(x + 30, 24, 52, 24, '#fff') + T(x + 56, 41, 'Logo', { a: 'middle', s: 12 }) + `<path d="M${x} 92L${x + 112} 66V88L${x} 114Z" fill="${P.sun}" stroke="#000" stroke-width="2.5"/>` + R(x, 122, 112, 48, '#fbbf24') + T(x + 56, 151, 'Food photo', { a: 'middle', s: 12 })),
  pk(144, P.sky, 'Change the ground', x => R(x + 30, 24, 52, 24, '#fff') + T(x + 56, 41, 'Logo', { a: 'middle', s: 12 }) + T(x + 56, 92, 'NAME', { a: 'middle', s: 24, w: 800 }) + R(x, 122, 112, 48, '#fbbf24') + T(x + 56, 151, 'Food photo', { a: 'middle', s: 12 })),
  pk(274, P.white, 'Change the top', x => [0, 1, 2, 3].map(i => R(x + i * 28, 14, 28, 28, i % 2 ? P.lime : P.pink)).join('') + T(x + 56, 74, 'NAME', { a: 'middle', s: 24, w: 800 }) + R(x + 30, 86, 52, 24, '#fff') + T(x + 56, 103, 'Logo', { a: 'middle', s: 12 }) + R(x, 122, 112, 48, '#fbbf24') + T(x + 56, 151, 'Food photo', { a: 'middle', s: 12 })),
].join(''), 'Three drawn packets: the common namkeen layout with a slanted band, one with a different ground colour, one with a pattern on top', 'The usual recipe on the left, and two cheap ways out of it. Food stays at the bottom in all three.');

export default {
  slug: 'namkeen-packaging-india', type: 'guide', color: 'rose', where: 'India',
  title: 'Namkeen packaging in India: why every packet looks alike', short: 'Why every namkeen packet looks alike',
  card: 'Red ground, logo on top, slanted band, heap of sev. I looked at one shelf to see who breaks the recipe.',
  desc: 'I looked at the namkeen shelf on BigBasket, Haldiram’s and Bikaji included, to see what every packet does the same and where a small brand can be different.',
  h1: 'One shelf, two thousand packets, one design', deck: 'The namkeen aisle has a recipe, and it isn’t only for the bhujia. What everybody copies, and what I’d leave alone.',
  date: DATE, checked: CHECKED,
  verdict: 'Keep the big heap of food, that part is earned. The red, the slant and the bowl are only habits.',
  body: `<p>Open the namkeen section on BigBasket and it’ll tell you there are more than two thousand items in it. 2,392 on the day I looked. Now push your chair back a little. It starts to look like one very long red packet.</p>
<p>I say this with love. This is the snack of every train journey and every guest who came without calling. But as a designer, I wanted to see what exactly everybody is doing the same, and if any of it is there for a reason.</p>
<h2>What I had on screen</h2>
<p>I looked closely at a handful of packets from two names everybody knows, Haldiram’s and Bikaji.</p>
${table('A few packets from one shelf', ['Packet', 'Ground', 'Food photo'], [['Haldiram’s Aloo Bhujia', 'Red', 'Lower half'], ['Haldiram’s Bhujia', 'Dark red', 'Lower half'], ['Haldiram’s All in One', 'Blue', 'Lower half'], ['Haldiram’s Takatak', 'Pink', 'Lower half'], ['Bikaji Bhujia, new', 'Red', 'Lower half'], ['Bikaji Chana Cracker, older', 'Brown', 'Top half']])}
<p>So the recipe is a hot colour, a logo inside a red shape at the top, a name on a slant, and a heap of the actual thing filling the lower half. In the listing photo there’s very often a bowl of the same snack standing next to the packet as well, in case the heap wasn’t enough.</p>
${shelf}
<h2>The part that’s earned</h2>
<p>The food photo deserves its place. Bhujia, sev, mixture, dal, all of these have completely different textures, and the picture tells you faster than the name. It also crosses languages. A person who can’t read the word can still pick the right packet, and in our country that’s a very large and very important customer.</p>
<p>So if somebody tells you to be modern, remove the food and use a small line drawing on a beige pouch, please be careful. That works for a ₹400 almond. For a ₹60 bhujia the appetite is the whole sale.</p>
<h2>The part that’s only habit</h2>
<p>Red, I understand. It’s hot, it’s hungry, and it’s been on this shelf forever. But when all the neighbours are red, red stops being a signal and becomes the wall. Haldiram’s itself uses blue for All in One and pink for Takatak, and in a page full of thumbnails those two are the ones you can find again.</p>
<p>The slanted band is the thing I’d drop first. It was a nice trick once, it gives energy to a flat packet. Today it says namkeen in general and no brand in particular. A straight, big name is easier to read, and on a phone it’s a lot easier.</p>
<p>The bowl beside the packet is the third one. In a square thumbnail it steals half the width, so the packet becomes small, so nobody can read the name, so the brand adds text on the image. If the food is already printed on the pouch you’re showing it twice. I’ve explained that more in <a href="{{root}}articles/packaging-design-for-blinkit-zepto">the piece on Blinkit and Zepto thumbnails</a>.</p>
<h2>Who got out of it</h2>
<p>From the ones I saw, the new Bikaji bhujia is the best escape. It stayed red. It kept the heap of food at the bottom. But the top half is made of little squares with white folk drawings, and the slant is gone. It’s the same family and a completely different person. I have a problem with the new logo on it, and <a href="{{root}}articles/bikaji-new-logo-packaging">that’s a separate fight</a>, but the packet is excellent.</p>
<p>And it proves the point I wanted to make. You don’t have to break every rule on the shelf, only one of them, and very visibly.</p>
<h2>If you’re launching a namkeen brand</h2>
<p>Take a screenshot of the first page of the category, and put your design in it at the same size. Then choose one rule to break. A ground colour nobody’s using, or a pattern from your own town, or your name in Hindi at double the size of the English. Keep the heap of food and keep it real, no computer made bhujia please, everybody can tell.</p>
<p>You can also show it to strangers for a few seconds with the <a href="{{root}}tools/shelf-test-game">shelf test</a> and see if they find you. If they can’t, don’t add a starburst. Take something away.</p>
<p>This was one shelf on one app, and mostly two brands, so don’t treat it as a census. But open the page yourself and squint. I think you’ll see that long red packet too.</p>`,
  sources: [{ name: 'BigBasket: namkeen and savoury snacks', url: 'https://www.bigbasket.com/pc/snacks-branded-foods/snacks-namkeen/namkeen-savoury-snacks/' }, { name: 'BigBasket: Bikaji namkeen', url: 'https://www.bigbasket.com/pb/bikaji/namkeen-savoury-snacks/' }, { name: 'BigBasket: Bikaji Bikaneri Bhujia, new pack', url: 'https://www.bigbasket.com/pd/30011836/bikaji-bikaneri-bhujia-200-g-pouch/' }],
  tools: ['shelf-test-game', 'thumbnail-test'], related: ['bikaji-new-logo-packaging', 'lays-new-packaging-india'],
};
