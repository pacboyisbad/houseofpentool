import { P, T, R, fig, DATE, CHECKED } from './_draw.mjs';
const G = [['Ketchup', 4.52, 3.43], ['Raspberry soda', 2.84, 2.34]];
const ch = G.map(([l, m, g], i) => { const y = 40 + i * 74, k = 300 / 7; return T(16, y + 10, l, { w: 800 }) + R(16, y + 16, (m * k).toFixed(1), 18, P.lime) + T((22 + m * k).toFixed(1), y + 30, `Matte ${m}`, { s: 13.5 }) + R(16, y + 37, (g * k).toFixed(1), 18, P.rose) + T((22 + g * k).toFixed(1), y + 51, `Glossy ${g}`, { s: 13.5 }); }).join('');
export default {
  slug: 'matte-vs-glossy-packaging', type: 'guide', color: 'rose', date: DATE,
  title: 'Matte vs Glossy Packaging: Which One Sells Your Food?',
  short: 'Matte or glossy: what the research says',
  card: 'Matte made ketchup and soda feel more natural in tests, but it did nothing for iced tea. When I’d use which.',
  desc: 'Matte or glossy packaging? A 2019 study found matte made ketchup and soda seem more natural, but not iced tea. What that means and when I’d go glossy.',
  h1: 'Matte or shiny? Depends how fake people think your food is',
  deck: 'I’m on the matte side for processed food. Don’t trust me on that, trust the research. But read the small print too.',
  verdict: 'If people think your product is too processed, go matte. If it already looks natural, or it has to shout from a kirana rack, matte isn’t doing you a favour.',
  body: `<p>Put the same ketchup in two bottles, one with a matte coating and one glossy. Same shape, no brand on either. People looked at the matte one and said the ketchup inside was more natural.</p>
<p>Nobody touched the recipe. Only the shine changed.</p>
<p>That’s from a study by Eva Marckhgott and Bernadette Kamleitner of WU Vienna, published in Marketing Letters in 2019. I keep coming back to it, because it’s one of those rare cases where a finish, which founders treat as decoration, changes what people think about the food.</p>
<h2>What they found</h2>
<p>There were three experiments. The first was the ketchup, with 136 students. On a scale from 1 to 7 for how natural it seemed, matte got 4.52 and glossy got 3.43. It didn’t matter if they were allowed to touch the bottle. Seeing it was enough.</p>
<p>The second used 240 students and two drinks, a raspberry soda and a raspberry iced tea. Matte helped the soda. For the iced tea it did nothing.</p>
${fig(196, T(16, 24, 'How natural does it seem? (1 to 7)', { s: 13.5 }) + ch, 'Naturalness scores out of 7: ketchup matte 4.52 and glossy 3.43, raspberry soda matte 2.84 and glossy 2.34', 'Scores from Marckhgott and Kamleitner, 2019. There was no such difference for the iced tea.')}
<p>That second result is the one I find most useful. People already thought of iced tea as natural, so matte had nothing to fix. Soda feels artificial, and there matte pulled the feeling a little towards natural. A little. Look at the bars, a matte soda is still far away from natural.</p>
<p>The third was online, a protein bar shown to 231 people in the US. Matte raised how much of the bar they believed was natural, from about 46 per cent to 59 per cent. But once the pack said “All Natural” in words, matte stopped adding anything.</p>
<p>And when the food seemed more natural, people also expected it to taste better, and in the last two experiments they leaned more towards buying it.</p>
<h2>So when does matte win?</h2>
<p>When people suspect your product is too processed. The tests covered ketchup, soda and a protein bar. I’d expect the same with instant noodles, flavoured drinks and mayonnaise, but that part is my guess. Matte lowers that plastic, factory feeling before anybody has read a word.</p>
<p>It’s the wrong tool if your product already feels honest. If you sell plain oats or raw honey, the finish isn’t going to make it more natural in anybody’s head. Pick what looks good and what your printer does well.</p>
<p>And if your front already says “100% natural” in big letters, the matte is probably not adding much on that point. Though I’d ask why you need to shout it.</p>
<h2>There’s a second study, and it’s messier</h2>
<p>In 2020, researchers at Ghent University tested matte and glossy chocolate packs with 178 shoppers in a real store. Matte did well there. People expected less fat, rated the quality higher, thought it looked more expensive, and after tasting they even scored the taste higher, 5.92 against 5.07.</p>
<p>But on naturalness there was no real difference, 3.03 for matte and 2.97 for glossy. So the exact effect from Vienna didn’t show up with chocolate. The shoppers also weren’t split randomly, the packs were rotated by the hour, so I’d hold these results a bit loosely.</p>
<p>What I take from the two together is that matte usually makes food feel a step better. It’s not a magic trick that turns junk into health food, and please don’t use it like one. If the food is full of sugar, matte film doesn’t change the sugar. The researchers themselves point out that this can mislead people.</p>
<h2>When I’d go glossy</h2>
<p>Matte has a price. Colours lose some punch, and dark colours lose the most. For a ₹10 packet hanging in a strip outside a kirana, I want that shine. It catches the light, the colour stays loud, and the packet has half a second to work.</p>
<p>Glossy also suits food that should feel fun or juicy or cold. A cold drink needs to feel cold. If you take the shine out of a fizzy orange drink, some of the fizz goes with it.</p>
<p>On a phone screen the finish mostly disappears, unless your photo shows it. If you sell mainly on apps, then your render is your finish. The third Vienna test worked with only a picture, where the reflections were taken out for the matte version. So a softer, less shiny product image might do some of the same job for free.</p>
<h2>You don’t have to choose one</h2>
<p>My favourite is a matte pack with one glossy thing on it. The body stays calm, and the sauce drip or the fruit shines. Your eye goes straight to the food. For a box, that extra layer has a setup cost, and I’ve put the numbers in my piece on <a href="{{root}}articles/spot-uv-foil-matte-finish-cost">which finish to pay for</a>.</p>
<p>Before you decide, ask your printer for the same artwork on both films. Put them next to your competitors, in the light where it will really be sold, and stand three steps back. If everyone around you is shiny, matte will stand out just by being quiet. If everyone has gone matte, and in some categories they have, maybe shiny is the brave choice now.</p>
<p>Check the practical side too. Handle both samples with slightly oily fingers, because that’s how a snack pack gets handled. Rub two of them together to see which one marks. And look at the smallest text on both, since glare on a shiny back panel can make the ingredients list hard to read under tube light. I’d rather lose a little richness on the front than have a mother give up on reading the allergens.</p>
<p>So, matte or shiny for yours?</p>`,
  faqs: [
    ['Is matte packaging more expensive than glossy?', 'It depends on the material and the printer. For boxes, one supplier’s 2026 guide lists matte lamination at $0.05 to $0.15 a box on a run of about 500, with no setup cost. Ask your printer to quote both on the same artwork.'],
    ['Does matte packaging make food look healthier?', 'In the 2020 chocolate test, shoppers rated the matte pack as healthier and expected less fat. The food was the same, so treat it as a first impression and never as a health claim.'],
  ],
  sources: [
    { name: 'Marckhgott and Kamleitner: Matte matters, Marketing Letters, 2019', url: 'https://dx.doi.org/10.1007/s11002-019-09488-6' },
    { name: 'WU Vienna: short summary of the same research', url: 'https://www.wu.ac.at/fileadmin/wu/d/i/mcore/5_Forschung/3_Scientific_Engagement/Matte-Paper_EACR_ShortAbstract_online.pdf' },
    { name: 'De Kerpel, Kobuszewski Volles and Van Kerckhove: glossy and matte food packs, Foods, 2020', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7022501' },
    { name: 'Crateform: finish prices for boxes, 2026', url: 'https://crateform.com/blog/custom-packaging-finishes-guide' },
  ], checked: CHECKED,
  tools: ['packaging-terms-glossary', 'pack-colour-contrast-checker'], related: ['spot-uv-foil-matte-finish-cost', 'packaging-design-for-blinkit-zepto'],
};
