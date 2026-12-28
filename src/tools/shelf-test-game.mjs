// The game itself is in js/games/shelf-test-game.js
export default {
  slug: 'shelf-test-game', short: 'Supermarket shelf game', card: 'Grab the right pack before the clock runs out. Then see which design trick your eye fell for.',
  group: 'play', region: ['any'], color: 'sun', wide: true, form: false, inputs: [],
  title: 'Supermarket Shelf Game: Find the Product, Beat the Clock',
  desc: 'Free find-the-product game. Spot the right pack on a crowded supermarket shelf, beat your time, and see whether colour, type or shape catches your eye.',
  h1: ['Supermarket', 'shelf game'],
  intro: 'Find the pack, grab it, beat the clock.',
  game: ['kit', 'pack-art', 'shelf-test-game'],
  style: `.sg-b{position:absolute;left:10px;right:10px;bottom:10px;display:flex;justify-content:space-between;pointer-events:none}.sg-b button{pointer-events:auto}.gs-over.low{background:none;align-items:flex-end}.gs-over.low .gs-pane{margin:auto auto 6px}.gs-over.solid{background:#2b2440}@media(min-width:768px){.gs-over.low .gs-pane{margin:auto}}`,
  learn: `<h2>What this game is really testing</h2>
<p>Every shelf has four show-offs on it. One pack has a colour to itself, one shouts in huge letters, one has an odd outline and one has a face on it. The rest are ordinary. Each aisle sends you after one of each, plus one ordinary pack, in a shuffled order. We time every find from the moment the shelf stops moving.</p>
<p>So the result at the end isn’t a personality quiz. It’s your own middle time for each kind of pack. The ordinary ones are the comparison, and for most products in a real shop, ordinary is normal life. When nothing sets a pack apart you read names one by one, and that’s slow.</p>
<h2>How to score more</h2>
<ul><li>Find a pack in under three seconds without a wrong grab and your combo goes up, to a maximum of five times the points.</li><li>Quick finds add time. A wrong grab costs three seconds and your combo.</li><li>In the fridge, rub the glass. In the night shop, drag the torch around, then tap.</li></ul>
<h2>What researchers have found</h2>
<p>A 2024 study in Attention, Perception, &amp; Psychophysics split searching into two jobs. Colour did most of the work of steering people towards the right object. Shape helped more with the second job, confirming that they’d found it. A Copenhagen Business School study of people in real shops saw contrast and shape take over in the first moments of a search.</p>
<h2>How to use it on your own pack</h2>
<ol><li>Photograph the shelf you’ll sit on and count the colours. Look for one that’s missing or rare.</li><li>Put that colour on most of the front, not on a thin band.</li><li>Make the brand name readable from two steps away. Stacking a six-letter name in two rows nearly doubles the letter size.</li><li>Change the outline only if your filling line and your budget can take it.</li></ol>
<p>Then print it, tape it to a box, put it on a real shelf and time a friend. Our <a href="{{root}}tools/thumbnail-test">thumbnail test</a> does the same job for shopping apps.</p>`,
  faqs: [['How is the time worked out?', 'The clock runs only while the shelf is still and waiting for you. You start with 20 seconds. Each find adds between half a second and two and a half, depending on how quick you were, and finishing an aisle adds three.'], ['Can I play without a timer?', 'Yes. Pick “No clock, please” on the start screen. You get five aisles and 25 packs. We still time each find quietly so we can tell you what caught your eye.'], ['Does this replace proper shelf testing?', 'No. A few minutes on one screen tells you about your own eye today. A brand making a big decision should test its real design with real shoppers, beside its real rivals.'], ['Are these real brands?', 'No. Every name and pack here is made up and drawn in code for the game.']],
  sources: [{ name: 'Attention, Perception, & Psychophysics (2024): colour and form in visual search', url: 'https://link.springer.com/article/10.3758/s13414-024-02899-2' }, { name: 'Copenhagen Business School: how package design features affect attention in store', url: 'https://research.cbs.dk/en/publications/understanding-consumers-in-store-visual-perception-the-influence-' }], checked: '29 December 2026',
  related: ['truck-loading-puzzle-game', 'colour-memory-shelf', 'thumbnail-test'],
  cta: ['Want to be the pack they find first?', 'We design food, drink and home packs around the shelf they’ll actually sit on.'],
};
