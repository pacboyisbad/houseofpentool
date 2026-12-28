import { P, T, R, fig, DATE, CHECKED } from './_draw.mjs';
const hex = (x, y) => { const r = 17, p = [0, 1, 2, 3, 4, 5].map(i => { const a = Math.PI / 180 * (60 * i - 30); return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`; }).join(' '); return `<polygon points="${p}" fill="#dc2626" stroke="#000" stroke-width="2"/>`; };
const front = (x, n) => R(x, 20, 100, 150, P.bg) + R(x + 22, 30, 56, 20, P.pink) + R(x + 12, 58, 76, 16, P.lime) + `<circle cx="${x + 50}" cy="104" r="22" fill="${P.sun}" stroke="#000" stroke-width="2.5"/>` + [...Array(n)].map((_, i) => hex(x + 50 + (i - (n - 1) / 2) * 32, 150)).join('') + T(x + 50, 192, `${n * 5}% gone`, { a: 'middle', w: 800 });
export default {
  slug: 'red-hexagon-food-label-india', type: 'guide', color: 'rose', date: DATE,
  title: 'Red Hexagon Food Label in India: What to Do Now',
  short: 'The red hexagon label: what to do before you print',
  card: 'What the Supreme Court has settled, what FSSAI still has to decide, and how to leave room on your front.',
  desc: 'The Supreme Court wants separate red hexagon warnings for sugar, salt and fat. What’s settled, what’s pending, and how I’d plan a pack before printing.',
  h1: 'A red hexagon is coming to your pack. Leave a seat for it',
  deck: 'It isn’t law yet. But we know enough about the shape, the words and the size to stop printing packs that can’t take it.',
  verdict: 'Don’t redesign for the hexagon today. Keep a plain strip on the front that can take three of them, and print less stock than you normally would.',
  body: `<p>If you sell something sweet, salty or fried in India, your front panel will most likely have to carry a warning. As of today there is no notified rule that makes you print one. But on 26 November 2026 the Supreme Court told FSSAI what the label has to do, and the order is specific enough that I can already plan a layout around it.</p>
<h2>What is settled</h2>
<p>FSSAI had proposed one red hexagon for foods high in fat, sugar or salt. The court kept the hexagon and split it up. Every nutrient gets its own one, so a namkeen that is high in fat and salt carries two, and a really unlucky product carries three. Each has to say High Fat, High Sugar or High Salt, and there has to be a standard picture along with the words. I like that part. A salt shaker works for a person who can’t read English, and the words alone don’t.</p>
<p>What gets counted has changed too. FSSAI wanted to look at added sugar and added fat. The court wants total sugar and saturated fat, along with salt. So if you make a fruit or dairy product and you were relying on “no added sugar”, please check your numbers again.</p>
<p>On size, each hexagon should take at least 4 to 5 per cent of the main display panel. Reports of the order don’t clear up which of the two it is, so I’d plan for 5.</p>
<h2>What is still open</h2>
<p>The limits are the big one. The court looked at a study of 44,109 products where 94.1 per cent crossed at least one of the proposed limits. If almost every pack in the shop has a warning, the warning stops meaning anything, so FSSAI has been told to rework the numbers. The list of exempt foods also has to be written properly, with reasons.</p>
<p>For timing, FSSAI has told the court it needs roughly four months to make the rules, and that includes 60 days for public comments. After the rules are notified, brands get 365 days to switch, and the court doesn’t want that stretched. The next progress report is due after ten weeks, which by my calendar is early February 2027.</p>
<p>So if somebody quotes you the final limit for your chips today, ask them for the gazette notification. There isn’t one.</p>
<h2>How much of your front it eats</h2>
<p>Take a pouch with a 10 by 15 cm front. That’s 150 square centimetres. One hexagon at 5 per cent is 7.5 square centimetres, a little under 3 cm across. It sounds small. Three of them take 22.5 square centimetres, and that is 15 per cent of the front.</p>
${fig(206, front(25, 1) + front(150, 2) + front(275, 3), 'Three pouch fronts drawn to scale with one, two and three red hexagons, taking 5, 10 and 15 per cent of the front', 'A 10 × 15 cm front with hexagons at 5 per cent each, drawn to scale. The position is my guess. FSSAI hasn’t fixed it.')}
<p>Your logo, name, food picture, veg mark, net weight and claims are already fighting for that space. Something has to go out, and I’d start with the claims. A lot of snack packs carry four or five of them, and I doubt anybody reads past the second.</p>
<h2>How I’d design for it now</h2>
<p><b>Keep a quiet strip.</b> Lower down on the front, wide enough for three hexagons in a row. Until the rule is final you can fill it with pattern, or with a food picture that can be cropped without hurting. Keep that area plain, because we don’t know the final rule on borders and contrast, and a plain area will survive any version of it.</p>
<p><b>Watch your own red.</b> If your logo sits inside a red badge, a red warning next to it will look like part of the logo. Or worse, your logo will look like a warning. I wouldn’t drop a red people already know you by, but I would put some distance between the two.</p>
<p><b>Don’t build the whole pack on one health claim.</b> “Natural” in giant letters beside High Sugar makes the brand look dishonest, even when both things are true. Sell the taste or the crunch, those can sit next to a warning without any fight.</p>
<p><b>Test it with paper.</b> Print your current front at real size, cut three hexagons out of red paper and stick them on. Look at it from across the room. It takes ten minutes and it will tell you more than a 3D mockup.</p>
<h2>If your packs go to print soon</h2>
<p>Order less. A longer run is cheaper per pouch, I know, but film lying in the godown becomes waste the day the rule applies. The court has also asked FSSAI to make sure the switching period isn’t used to pile up packs without the label. So a two-year stock is not the clever move it looks like.</p>
<p>And get three numbers from a lab for every product: total sugar, saturated fat and salt, per 100 g or 100 ml. When the limits come out you’ll know in five minutes which packs are affected. You can already play with the proposed limits in our <a href="{{root}}tools/fssai-front-of-pack-label-planner">red hexagon planner</a>.</p>
<p>I wouldn’t change a recipe yet. If you cut the sugar to hit a number and then the number moves, you’ve annoyed your regular buyers for nothing.</p>
<h2>Will it hurt sales?</h2>
<p>I don’t know, and I don’t think anyone does yet. My feeling is that people will get used to it fast. When most of the chips rack has hexagons, the choice goes back to taste, price and which pack looks better. A strong brand with two warnings can still beat a forgettable one with none.</p>
<p>If you sell a sweetened drink, there’s one more thing. A drink that stays below the limits can’t wear a badge that looks like the official warning. So no friendly green hexagon saying Low Sugar. It’s a tempting idea and I’m sure somebody has already mocked it up.</p>`,
  sources: [
    { name: 'SCC Online: the Supreme Court order on front-of-pack warnings, 4 December 2026', url: 'https://www.scconline.com/blog/post/2026/12/04/fssai-food-warning-lables-in-india-article-21-supreme-court/' },
    { name: 'Nyayvidhan: 3S and Our Health Society v. Union of India, 2026 INSC 1275', url: 'https://nyayvidhan.in/judgments/3s-and-our-health-society-v-union-of-india-front-of-pack-labels-2026-insc-1275' },
  ], checked: CHECKED,
  disclosure: 'I read the order through legal reports, not the court’s own PDF. I’m a designer, so take the final call with your food law consultant.',
  tools: ['fssai-front-of-pack-label-planner', 'label-requirement-checker'], related: ['how-many-seconds-shoppers-look-at-packaging', 'shrinkflation-small-pack-pricing-india'],
};
