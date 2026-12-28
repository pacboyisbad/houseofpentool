import { DATE } from './_draw.mjs';
const im = (v, w) => `Funtrip%20Mayo%20Range/img/ba_${v}_${w}.webp`;
export default {
  slug: 'funtrip-mayo-packaging-redesign', type: 'review', where: 'Our work', color: 'sun', date: DATE,
  title: 'Funtrip Mayo Packaging Redesign: Before and After',
  short: 'Funtrip mayo: three packs that finally look related',
  card: 'Three eggless mayos, three unrelated pouches. How we sorted them by kitchen, with the before and after of each.',
  desc: 'Before and after of the Funtrip 1 kg mayo pouches: why three packs looked like three brands, and how a burger, a sandwich and momos sorted the range.',
  h1: 'Three mayos walk into a kitchen, and nobody knows they’re brothers',
  deck: 'We redesigned Funtrip’s 1 kg food-service pouches. This is what was wrong, what we chose, and what we said no to.',
  brand: 'Funtrip',
  verdict: 'The old packs had more going on. The new ones tell you which kitchen they’re for before you’ve read a word, and for a 1 kg pouch in a store room I’d take that.',
  facts: [['Brand', 'Funtrip'], ['Category', 'Food-service mayonnaise, 1 kg pouches'], ['Country', 'India'], ['Design', 'House of Pentool'], ['What we did', 'Range architecture and packaging']],
  body: ({ slider }) => `<p>This one is our own work, so I’m not a neutral judge. But I can tell you what we were looking at and why the packs came out the way they did.</p>
<p>Funtrip sells three eggless mayonnaises to professional kitchens in India. The three pouches had been designed at different times and it showed. One was dark purple with a burger exploding out of a milk splash. One was flat yellow with a bowl. One was pale green with a heart. If you covered the logo, you’d say three companies.</p>
${slider([im('premium', 'old'), 'Old Funtrip Eggless Mayonnaise pouch in dark purple, script lettering over a burger in a milk splash'], [im('premium', 'new'), 'New Funtrip Premium Mayo pouch in teal with a dark slate window, a spoon pouring mayo on a burger'], 'Drag to compare. The purple pack became Premium Mayo, for restaurant kitchens.', 1000, 1150)}
<h2>What was wrong</h2>
<p>I don’t think any of the old packs was terrible on its own. The purple one had real energy, I’ll give it that. The trouble started when you put them together.</p>
<p>The product name changed from pack to pack. It was “Mayonnaise” on two and “Mayo” on the third. “Lite” was sitting in a small red ribbon where you could miss it. And the one claim every buyer of eggless mayo cares about was written in more than one way, “Eggless” here and “Egg less” there, with a “Pure” badge as well.</p>
<p>The food didn’t help either. A bowl of mayo tells you that it’s mayo. You knew that. It doesn’t tell a café owner why this pouch and not the one beside it.</p>
<h2>The easy answer we didn’t take</h2>
<p>With three variants the obvious move is good, better, best. Lite at the bottom, Veg in the middle, Premium on top. It’s tidy and everybody understands it.</p>
<p>But look at it from the buyer’s side. If you run a momo cart and you buy Lite, that ladder is telling you that you bought the cheap one. And Veg just becomes a compromise in the middle.</p>
<p>So we sorted them by kitchen instead. A restaurant, a café and a street cart all buy a kilo of mayo, for different reasons, and each should feel that their pouch is the right one and not the lower one. Burger for the restaurant, open sandwich for the café, momos for the cart. The food on the pack does the explaining.</p>
${slider([im('veg', 'old'), 'Old Funtrip Veg Mayo pouch in yellow with a bowl of mayo and lettuce leaves'], [im('veg', 'new'), 'New Funtrip Veg Mayo pouch in yellow with a sky blue window and an open vegetable sandwich'], 'Veg Mayo. The yellow stayed, so the pack still feels like itself.', 1000, 1150)}
<h2>What stays, what moves</h2>
<p>Every pouch now has the same skeleton. The logo sits in the same place at the same size. The name is stacked in heavy white letters, and MAYO is always the biggest word. A spoon pours thick mayo in the same spot on every pack. The egg claim is said once, in one way: 100% eggless.</p>
<p>Only the colours, the variant name and the food change. That’s how you get a family and still don’t pick up the wrong one.</p>
<p>The colours come in pairs. The outer colour is loud, teal or yellow or green, so you can find your pouch from across a store room. The window inside has its own colour behind the name, so the white letters have something solid to sit on. Outside for finding, inside for reading.</p>
${slider([im('lite', 'old'), 'Old Funtrip Eggless Mayonnaise Lite pouch in pale green with a heart, a bowl and a small red Lite ribbon'], [im('lite', 'new'), 'New Funtrip Mayo Lite pouch in green with a plate of momos under a spoon of pouring mayo'], 'Mayo Lite. The word Lite moved out of its ribbon and into the name.', 1000, 1150)}
<h2>If I argue with myself</h2>
<p>The old purple pack had more character. Dark purple in the mayo section is a brave colour, and the new range is more disciplined than brave. It’s the trade I notice in almost every redesign, you gain order and you lose a little madness. For a snack I might have fought to keep more of it. For a pouch that a cook grabs with one busy hand, I’d choose order again.</p>
<h2>If you have three packs like this</h2>
<p>Put all your packs in one photo and cover the logo with your thumb. If they don’t look related, don’t start with colours. First decide what each one is for and write it in five words. Then fix what must never move, usually the logo, the name and one picture idea. Whatever is left can change.</p>
<p>The full project, with the grid and the colour pairs, is on the <a href="{{root}}Funtrip%20Mayo%20Range/">Funtrip project page</a>. So, purple or teal, which one would you grab?</p>`,
  disclosure: 'Funtrip is our client and this is our own design. I don’t have sales numbers to share, so I’m not claiming any.',
  tools: ['colour-memory-shelf'], related: ['mister-truk-ketchup-label-redesign', 'pouch-vs-jar-vs-bottle'],
  cta: ['Packs that don’t look related?', 'Send me one photo of your whole range. I’ll tell you what I’d fix first, on a free call.'],
};
