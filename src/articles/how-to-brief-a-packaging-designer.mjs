import { P, T, R, fig, table, DATE } from './_draw.mjs';
export default {
  slug: 'how-to-brief-a-packaging-designer', type: 'guide', color: 'white', date: DATE,
  title: 'How to Brief a Packaging Designer (With an Example)',
  short: 'How to brief a packaging designer',
  card: 'What I need to know before I open Illustrator, what I don’t, and weak lines rewritten into useful ones.',
  desc: 'What to put in a packaging design brief, what to leave out, and how to give feedback that helps. With weak brief lines rewritten and a full example.',
  h1: '“Make it premium” is not a brief',
  deck: 'A good brief fits on one page. It tells me who’s buying, what they’ll compare you with, and what has to be on the pack.',
  verdict: 'Tell me the problem and give me the facts. Keep the solution open for a bit. That’s the part you’re paying for.',
  body: `<p>“Premium” is the word I’d ban from every brief. Nobody has ever asked for a cheap looking pack, so the word tells me nothing. And if the pack ends up with “premium” printed on it, that’s even worse. A thing that really is premium doesn’t have to say so.</p>
<p>What I need is much more boring, and it makes the design much better.</p>
<h2>Start with the shopper, not the logo</h2>
<p>Tell me who picks it up and what they’re doing at that moment. “Women 25 to 45, SEC A” gives me nothing to draw. “Somebody ordering a 5 pm snack on Blinkit, with a meeting in ten minutes” gives me a lot. That person won’t read. So the flavour has to be big, and the front has to be quiet.</p>
<p>Then tell me what your pack will sit next to. Three real packs, with links or photos. Honestly this is the most useful line in the whole brief, because I can’t make you look different if I don’t know what you’re different from.</p>
<h2>Give me one reason to buy</h2>
<p>One. Not seven. I know your product is high protein and gluten free and handmade and your nani’s recipe. If all of that goes on the front at the same size, nothing leads, and the shopper takes the one that was easier to understand.</p>
<p>So rank it. First, second, third. This small sketch is worth more to me than two pages about brand values.</p>
${fig(262, R(28, 16, 140, 230, P.bg) + R(28, 16, 140, 14, '#000') + R(58, 42, 80, 30, P.pink) + T(98, 63, '1', { a: 'middle', w: 800, s: 18 }) + R(42, 82, 112, 46, P.lime) + T(98, 113, '2', { a: 'middle', w: 800, s: 22 }) + `<circle cx="98" cy="172" r="34" fill="${P.sun}" stroke="#000" stroke-width="2.5"/>` + T(98, 178, '3', { a: 'middle', w: 800, s: 18 }) + R(42, 216, 56, 18, P.sky) + T(70, 230, '4', { a: 'middle', w: 800 }) + [[57, 'Brand', 'Is it the one I know?'], [105, 'Flavour', 'Is it the one I want?'], [172, 'The food', 'Do I want to eat it?'], [225, 'One claim', 'Why this one?']].map(([y, a, b]) => T(190, y, a, { w: 800, s: 16 }) + T(190, y + 17, b, { s: 13, f: '#475569' })).join(''), 'A pack front with four numbered blocks in order: brand, flavour, the food, one claim', 'Draw this with a pen. Ugly is fine. The order is what I need. Yours can be different from mine.')}
<h2>The facts I can’t guess</h2>
<p>Which pack, which sizes, how many flavours now and how many next year. If you’re planning a fourth flavour by Diwali, please say it today, because the layout has to leave space for it.</p>
<p>The dieline from your supplier, if you have one. The legal text, final and spell-checked. The barcode number. The net weight. And where it will be seen first, a phone screen or a kirana or a supermarket shelf, because those are three different jobs.</p>
<p>Also the boring ones that decide everything: the budget, how many packs you’ll print first, the date the packs have to be in the factory, and the name of the one person who says yes. If five people say yes, add two weeks.</p>
<p>Please don’t be shy about the budget. It’s not a trick question. If I know you’re printing 500 boxes, I won’t waste your time with foil. If you’d like to know what’s normal, I’ve collected <a href="{{root}}articles/packaging-design-cost">published design prices</a>.</p>
<h2>Weak lines, fixed</h2>
${table('The snack brand here is made up', ['Instead of', 'Write'], [
    ['“Make it premium”', '“It costs ₹40 more than the pack next to it. The front has to explain why”'],
    ['“Target is everyone”', '“Office people in Pune ordering a snack on their phone”'],
    ['“Modern but traditional”', '“Keep my father’s signature. Everything else can go”'],
    ['“We want it to pop”', '“Every rival is in a dark pouch. We don’t want to be the fourth one”'],
    ['“Something like Apple”', '“I like how this one shows only one claim” (with a photo)'],
    ['“ASAP”', '“Pouches have to be in the factory by 20 May”'],
  ])}
<h2>References: tell me why</h2>
<p>Send me packs you like, but tell me what you like in each one. If you send ten pictures without a word, I have to guess whether it’s the colour, the type or the bottle. And send one you hate. That usually tells me more.</p>
<p>Just don’t ask for a copy of it. Creativity is costly, I know. But isn’t copying costlier? You’ll spend all your marketing money reminding people of somebody else.</p>
<h2>What you can leave out</h2>
<p>You don’t have to pick the font or the Pantone colour. You don’t need brand archetypes, or a page of adjectives. And you don’t need to solve the layout. If you already know the exact design, then you need an artworker and not a designer. That’s a real job and it costs less.</p>
<h2>Feedback is also a brief</h2>
<p>The brief doesn’t end when the first design comes. “Make the logo bigger” is a solution. “I couldn’t see the brand from across the room” is a problem, and I may have a better fix than a bigger logo.</p>
<p>Look at the design at the size it will be sold. Not zoomed in on a laptop, where everybody becomes an expert on kerning. Put it on a phone, next to the three rivals from your brief, for two seconds. Then collect everyone’s comments into one message. When feedback comes in five voice notes from three people, some of it will fight with the rest.</p>
<p>And please tell me when something is working. If you love how the flavour name sits, say it, otherwise I may move it in the next round while fixing something else.</p>
<h2>If you only have ten minutes</h2>
<p>Write these six lines and send them. It’s already a better brief than a long one full of adjectives.</p>
<ol><li>What it is, the way you’d tell a cousin</li><li>Who buys it and in what moment</li><li>The three packs it will sit next to</li><li>The one reason to choose yours</li><li>Pack, sizes, flavours and first print quantity</li><li>Budget, date, and who says yes</li></ol>
<p>Or use our <a href="{{root}}tools/packaging-brief-template">packaging brief template</a>. It asks twelve plain questions, comes with a filled example, and gives you a clean page to send to any designer. It doesn’t have to be me.</p>`,
  tools: ['packaging-brief-template', 'packaging-design-cost-estimator', 'print-ready-file-checklist'], related: ['packaging-design-cost', 'how-many-seconds-shoppers-look-at-packaging'],
  cta: ['Got a brief half written?', 'Bring it as it is. We’ll go through it together on a free call and I’ll tell you what’s missing.'],
};
