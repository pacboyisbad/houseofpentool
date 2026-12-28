import { P, fig, ranges, table, DATE, CHECKED } from './_draw.mjs';
export default {
  slug: 'spot-uv-foil-matte-finish-cost', type: 'guide', color: 'white', date: DATE,
  title: 'Spot UV vs Foil vs Matte: Which Finish to Pay For',
  short: 'Spot UV, foil or matte: which finish to pay for',
  card: 'What each finish adds to a box, why 500 boxes and 5,000 boxes get different answers, and my pick by product.',
  desc: 'What matte, spot UV, foil and embossing add to the cost of a box, why the run size decides it, and which finish I’d pick for each kind of product.',
  h1: 'Foil is lovely. How many boxes are you printing?',
  deck: 'The run size answers most finish questions before taste gets a chance.',
  verdict: 'Small run, take matte and stop there. Bigger run, add one special finish on one thing. If you sell mainly on an app, spend it on photos.',
  body: `<p>Everybody wants foil. I understand it, I like shiny things too. But a finish has two prices, and founders usually hear only one of them. There’s a small cost added to every box. And there’s a one-time tool, a metal die or a plate, that you pay for even if you print ten boxes.</p>
<p>That second price is what hurts small brands. Say the foil die is $200. On 500 boxes it adds 40 cents to each one, before any foil has touched the box. On 5,000 boxes it’s 4 cents. Same foil, same shine.</p>
<h2>What each finish adds</h2>
<p>These come from a 2026 guide by a box supplier, for a run of about 500 boxes. They are international prices in dollars. I couldn’t find a public rupee list I’d trust, so use this to compare one finish with another and get the real figure from your printer.</p>
${fig(268, ranges([['Matte lamination', .05, .15, '$0.05 to 0.15', P.lime], ['Soft-touch lamination', .2, .5, '$0.20 to 0.50', P.sky], ['Spot UV', .2, .6, '$0.20 to 0.60', P.sun], ['Emboss or deboss', .2, .6, '$0.20 to 0.60', P.rose], ['Hot foil', .3, 1, '$0.30 to 1.00', P.pink]], 1), 'Range chart of extra cost per box: matte 5 to 15 cents, soft-touch 20 to 50, spot UV 20 to 60, emboss 20 to 60, foil 30 cents to 1 dollar', 'Extra cost per box at around 500 boxes, before the one-time tool.')}
${table('The one-time tool', ['Finish', 'Setup'], [['Matte, soft-touch', 'None'], ['Spot UV', '$80 to $150 a design'], ['Emboss or deboss', '$150 to $400 a die'], ['Hot foil', '$150 to $400 a die']])}
<p>So foil costs roughly six times what matte does on the same box, and then the die comes on top. When somebody in a meeting says “just add a little foil”, this is the chart to open.</p>
<h2>Matte</h2>
<p>Matte cuts the glare, so photos and type look calmer. It has no tool cost, which makes it the safe choice when you’re small. But colours go a bit dull under it, and dark colours suffer the most. If your orange has to scream from a kirana rack, matte is working against you.</p>
<p>The other thing is rubbing. Dark matte boxes can show shiny lines where one box has scraped against the next. If your brand is black, ask for a scratch-resistant film and rub two samples together before you say yes. I’ve written separately about <a href="{{root}}articles/matte-vs-glossy-packaging">what matte does to how people judge your food</a>, because there’s real research on it.</p>
<h2>Soft-touch</h2>
<p>This is the peach skin feel, where you pick up the box and keep stroking it for no reason. It suits skincare, candles and gifts, things people open slowly. It also scuffs more easily than a normal laminate, by that supplier’s own admission. On a snack carton that lives for nine minutes it’s a waste.</p>
<h2>Spot UV</h2>
<p>A glossy layer on selected parts. It needs something dull around it to shine against, so put it on matte. Gloss on gloss is money you can’t see.</p>
<p>Give it to one thing on the pack. Logo, or the sauce drip, or the fruit. If five things are shining then nothing is. And keep the shape a bit bold, because the shiny layer can land slightly off from the print below it, and on thin lines that looks like a mistake.</p>
<p>It shows up only when light moves across the pack. In the hand it’s beautiful. In a Blinkit thumbnail it doesn’t exist. If most of your sales come from an app, spot UV is a gift to yourself.</p>
<h2>Foil</h2>
<p>Nothing says “special” faster than foil, which is why it lives on wedding cards and whisky. It’s also why bad foil looks so cheap. Yellow gold on a busy red box is a mithai dabba from 1998, and not in the charming way.</p>
<p>Keep it on one element with empty space around it. Don’t go below 6 point type, thin serifs won’t come out clean. I’d look at copper or a coloured foil before going to gold by default. And take a phone photo of the sample, because foil can turn into a black patch when the light hits it wrong.</p>
<h2>Emboss</h2>
<p>The design is raised or pressed into the board. You need a thick board for it, 350 gsm or more. It’s useless in a thumbnail. In the hand it feels honest, there’s no shine to go out of fashion, and I honestly think more brands should try it before they run to foil.</p>
<h2>What I’d pick</h2>
${table('My opinion, by product', ['Product', 'What I’d do'], [
    ['Snacks and biscuits for kirana', 'Gloss film, strong colour, no extras'],
    ['Sauce, jam or pickle label', 'Matte label, maybe one foil line for a gift version'],
    ['Good tea, coffee, chocolate', 'Matte plus foil or emboss. Not both on the first run'],
    ['Skincare box', 'Matte with spot UV on the logo. Test it with an oily thumb'],
    ['Festive gift box', 'Foil. The box is half the gift'],
    ['Sold mainly on apps', 'None of it. Better photos'],
  ])}
<h2>Before you say yes to the printer</h2>
<p>Ask for a sample with the actual finish on it, not a flat colour proof. Look at it in tube light, in sunlight and through your phone. Bend it, rub it, put a thumbprint on it.</p>
<p>If you’re unsure, print the first run plain and keep the finish for the second. By then you know which flavour sells, and the die cost sits on a bigger number of boxes.</p>
<p>Get the price as two numbers, setup and per piece. On a reorder the setup should be gone. Suppliers store the die for you, but this guide says 12 to 24 months, so ask how long yours will be kept.</p>
<p>And the finish needs its own layer in the print file, clearly named, in one solid spot colour. If your designer sends a JPG with a glow around the logo and says “this part foil”, stop the job. Our <a href="{{root}}tools/print-ready-file-checklist">print file checklist</a> covers the rest.</p>`,
  sources: [{ name: 'Crateform: custom packaging finishes guide, 2026', url: 'https://crateform.com/blog/custom-packaging-finishes-guide' }], checked: CHECKED,
  disclosure: 'One supplier’s price guide, so treat the figures as a comparison and not as a quote. The picks by product are only my opinion.',
  tools: ['print-ready-file-checklist', 'packaging-cost-per-unit-calculator'], related: ['matte-vs-glossy-packaging', 'packaging-design-cost'],
};
