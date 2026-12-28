// The game itself is in js/games/shelf-test-game.js
export default {
  slug: 'shelf-test-game', short: 'Supermarket shelf game', card: 'Find the right pack on a crowded shelf, then see which design trick your eye fell for.',
  group: 'play', region: ['any'], color: 'sun', wide: true, form: false, inputs: [],
  title: 'Supermarket Shelf Game: Find the Product, Beat the Clock',
  desc: 'Free find-the-product game. Spot the right pack on a crowded supermarket shelf, beat your time, and see whether colour, type or shape catches your eye.',
  h1: ['Find the product', 'shelf game.'],
  intro: 'One pack to find, up to 24 on the shelf. Your own times show what makes a pack easy to spot.',
  game: ['kit', 'pack-art', 'shelf-test-game'],
  style: `.sg-b{position:absolute;left:10px;right:10px;bottom:10px;display:flex;justify-content:space-between;pointer-events:none}.sg-b button{pointer-events:auto}.gs-over.low{background:none;align-items:flex-end}.gs-over.low .gs-pane{margin:auto auto 6px}.gs-over.solid{background:#2b2440}@media(min-width:768px){.gs-over.low .gs-pane{margin:auto}}`,
  learn: `<h2>What this game is really testing</h2>
<p>Every shelf hides a small experiment. On some rounds the pack you want is the only one in its colour. On others it’s the only one with big type, or the only one with that outline. And on a quarter of the rounds it has no advantage at all: same colours, same shapes and same small lettering as everything around it. You weren’t told which was which. That last group is your control, and for most packs in a real shop it’s normal life.</p>
<p>When a pack has a colour to itself, you don’t have to read anything. Your eye lands on it and you check the name afterwards. When nothing sets it apart, you read names one by one, which is why those rounds drag as the shelf fills up.</p>
<h2>What researchers have found</h2>
<p>A 2024 study in Attention, Perception, &amp; Psychophysics split searching into two jobs. Colour did most of the work of steering people towards the right object. Shape helped more with the second job, confirming that they’d found it. A Copenhagen Business School study of people in real shops saw contrast and shape take over in the first moments of a search.</p>
<h2>How to use it on your own pack</h2>
<ol><li>Photograph the shelf you’ll sit on and count the colours. Look for one that’s missing or rare.</li><li>Put that colour on most of the front, not on a thin band.</li><li>Make the brand name readable from two steps away. Stacking a six-letter name in two rows nearly doubles the letter size.</li><li>Change the outline only if your filling line and your budget can take it.</li></ol>
<p>Then print it, tape it to a box, put it on a real shelf and time a friend. Our <a href="{{root}}tools/thumbnail-test">thumbnail test</a> does the same job for shopping apps.</p>`,
  faqs: [['How is the time worked out?', 'The clock starts when the shelf opens and stops when you tap the right pack. A wrong tap adds two seconds. If you haven’t found it in 15 seconds the shelf shows you where it was and counts 15.'], ['Can I play without a timer?', 'Yes. Pick “Relaxed, no clock” on the start screen. There’s no limit, and your score is how many packs you found with the first tap. The page still notes your pace quietly so it can draw the comparison at the end.'], ['Does this replace proper shelf testing?', 'No. Twelve quick rounds on one screen tell you about your own eye today. A brand making a big decision should test its real design with real shoppers, beside its real rivals.'], ['Are these real brands?', 'No. Every name and pack here is made up and drawn in code for the game.']],
  sources: [{ name: 'Attention, Perception, & Psychophysics (2024): colour and form in visual search', url: 'https://link.springer.com/article/10.3758/s13414-024-02899-2' }, { name: 'Copenhagen Business School: how package design features affect attention in store', url: 'https://research.cbs.dk/en/publications/understanding-consumers-in-store-visual-perception-the-influence-' }], checked: '29 December 2026',
  related: ['thumbnail-test', 'colour-memory-shelf', 'pack-colour-contrast-checker'],
  cta: ['Want to be the pack they find first?', 'We design food, drink and home packs around the shelf they’ll actually sit on.'],
};
