import { DATE } from './_draw.mjs';
const p = s => `The%20Oat%20Project/img/${s}.jpg`;
const pic = (s, alt) => `<img src="{{root}}${p(s)}" alt="${alt}" loading="lazy" style="display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border:3px solid #000">`;
export default {
  slug: 'the-oat-project-packaging-redesign', type: 'review', where: 'Our work', color: 'white', date: DATE,
  title: 'The Oat Project Packaging: From Pattern to Product',
  short: 'The Oat Project: the cup that forgot to say oats',
  card: 'A pretty pink cup that didn’t mention flavour or protein. Three directions, one choice, and why the quiet one lost.',
  desc: 'Before and after of The Oat Project overnight oats cup: why a pretty pattern wasn’t selling the food, the three directions we made, and which one won.',
  h1: 'A pretty cup that never told you what was inside',
  deck: 'The Oat Project came to us with a lovely pink pattern. Two weeks later the cup had fruit, a flavour and a reason to pick it up.',
  brand: 'The Oat Project',
  verdict: 'The first cup was friendlier. The new one does the job. With a 60 g cup that has to sell itself in seconds, the job comes first.',
  facts: [['Brand', 'The Oat Project'], ['Category', 'High-protein overnight oats, 60 g cup'], ['Design', 'House of Pentool'], ['When', 'February to March 2026'], ['Range', 'Five flavours']],
  body: ({ slider }) => `<p>I like the old cup. I want to say that first, because before and after stories always make the old pack look stupid and this one wasn’t. Pink diamonds, little leaves, a soft logo in a pill shape. You’d keep pens in it.</p>
<p>But you wouldn’t know it’s food.</p>
${slider([p('cmp_start'), 'The first Oat Project cup, a pink and white diamond pattern with the logo in a pill shape'], [p('cmp_final'), 'The new Mixed Berry cup in deep pink with strawberries, raspberries, oats and a 20g+ protein badge'], 'Drag to compare. What they came with, and the Mixed Berry cup we handed back.', 1200, 900)}
<h2>What was missing</h2>
<p>The cup said the brand name and then it stopped talking. No flavour, no protein, nothing about what you do with it. If you already followed the brand, fine. If you’re standing in front of a shelf for the first time, you see a nice pink cup and you have to turn it around to find out what it is. Most people won’t.</p>
<p>So the question for us was simple. What should do the selling here? The bowl, the word OATS, the fruit, the oats themselves? We sketched eight labels around that one question before going into 3D.</p>
<h2>Three directions on the table</h2>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:20px 0 10px">${pic('oat_136-15', 'Direction 1, a clean pink cup led by type')}${pic('oat_136-3', 'Direction 2, a cup with a strong horizontal band')}${pic('oat_136-6', 'Direction 3, a cup with big fruit and oat splashes')}</div>
<p class="note">Direction 1, 2 and 3, as presented on 28 February.</p>
<p>The first was the quiet one. Bold pink, clean white type, and the fruit kept to one small bowl in the corner. It’s confident because it doesn’t try too hard.</p>
<p>The second had a strong band across the middle for the brand and the flavour. Very organised. Every new flavour would slot in without any thinking.</p>
<p>The third went big. Real looking fruit, oats and milk splashing in from below, bright pink all over. This is the one that was chosen, and it’s built for a person who decides fast on a busy shelf. You see strawberry and you know the flavour before you’ve read Mixed Berry.</p>
<p>I can see why somebody would pick the first one. Quiet packs always look good in a portfolio. But a new brand hasn’t earned quiet yet. When nobody knows your name, the food has to introduce you.</p>
<h2>How the front reads now</h2>
<p>The logo is on top, smaller than before, and that’s fine. Then MIXED BERRY, the biggest thing on the cup. Below it one line that explains the product, High Protein Overnight Oats. A 20g+ protein badge on one side and Zero Refined Sugar on the other. Then “Simple. Filling. Sorted.” and a strip of three claims at the base.</p>
<p>That’s a lot of words for a small cup, I know. What keeps it together is the size difference. The flavour is huge and everything else is clearly smaller, so you can stop reading after two words and still know enough.</p>
<p>The back does the slow work. Overnight oats need a little teaching, so there are three drawn steps: pour milk up to the mark, leave it in the fridge overnight for at least four hours, mix and eat. If your product needs an explanation, draw it. Don’t write a paragraph.</p>
<h2>Built for the next flavour also</h2>
<p>By 11 March the same system was running across five flavours. The layout and the claims stay where they are, and the base colour and the ingredients change. We’d tested this early on with a savoury cup, because if a layout only works with pretty berries, then it’s not a system. It’s one nice label.</p>
<h2>What I’d still miss</h2>
<p>That pattern had charm. The new cup is louder and clearer, and a little of the softness went away with the diamonds. The leaf from the logo survived, it’s in the O and in the small marks on the base strip. If the brand ever does a gift box or a tote bag, I’d bring the diamonds back there, where nobody needs to know the protein.</p>
<p>If you have a pack that everybody calls pretty, try this. Give it to a person who has never seen it, for two seconds, and ask what’s inside. Pretty is nice. But they should be able to answer.</p>
<p>All the sketches, the drafts and the flat label are on <a href="{{root}}The%20Oat%20Project/">The Oat Project page</a>.</p>`,
  disclosure: 'The Oat Project is our client and this is our own design. The claims on the cup are the brand’s. I’m not claiming any sales result.',
  tools: ['packaging-brief-template', 'thumbnail-test'], related: ['funtrip-mayo-packaging-redesign', 'how-many-seconds-shoppers-look-at-packaging'],
};
