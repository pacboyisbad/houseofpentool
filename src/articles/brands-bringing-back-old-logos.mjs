import { fig, R, T, P } from './_draw.mjs';
const g = (x, inner, r) => `<g transform="translate(${x} 88)${r ? ` rotate(${r})` : ''}">${inner}</g>`;
const word = (f, h = 22) => R(-46, -h - 3, 92, h, f) + R(-46, 3, 92, h, f);
const sketch = fig(190,
  T(68, 24, 'Then', { a: 'middle', w: 800 }) + T(200, 24, 'In between', { a: 'middle', w: 800 }) + T(332, 24, 'Now', { a: 'middle', w: 800 })
  + g(68, word(P.sun)) + g(200, `<ellipse rx="60" ry="46" fill="none" stroke="#000" stroke-width="5" stroke-dasharray="230 90"/>` + word(P.sky, 18) + `<path d="M-38 -14L-6 -14" stroke="#fff" stroke-width="4"/><path d="M-38 10L-6 10" stroke="#fff" stroke-width="4"/>`, -16) + g(332, word(P.pink, 25))
  + T(68, 168, 'Flat, straight', { a: 'middle', s: 13 }) + T(200, 168, 'Tilt, ring, shine', { a: 'middle', s: 13 }) + T(332, 168, 'Flat again, fatter', { a: 'middle', s: 13 }),
  'Three simple shapes: two flat blocks, then the same blocks tilted with a ring and a shine, then two flat and slightly thicker blocks',
  'My own sketch of the pattern, not anybody’s logo. The third one looks like the first, but it’s a new drawing.');
export default {
  slug: 'brands-bringing-back-old-logos', type: 'review', color: 'rose', where: 'Global',
  title: 'Why every brand is bringing back its old logo', short: 'Why every brand is bringing back its old logo',
  card: 'Mountain Dew, Snapple, Schweppes, Wendy’s, Burger King and a butter brand. Same trick, different results.',
  desc: 'Mountain Dew, Snapple, Schweppes, Wendy’s, J&J and Burger King all went back to old designs. A packaging designer on why it works and when it’s lazy.',
  h1: 'Everybody is raiding their own cupboard', deck: 'Six brands went back to an old look. The good ones didn’t copy it, they redrew it.',
  date: '2026-12-29', checked: '29 December 2026',
  verdict: 'An old logo is a head start and not an idea. Bring back what people remember, then draw it for today.',
  body: `<p>There was a time when logos went to the gym. They got tilted, they got shiny, they got rings and sparks around them. Now a lot of them are coming home, a bit embarrassed, wearing their old clothes.</p>
<p>I put six of them next to each other on my screen, and I kept seeing the same three steps, so I drew them.</p>
${sketch}
<h2>Burger King showed the road</h2>
<p>This is the clearest one. The 1969 logo was red words between two flat orange buns. Then came the tilted version with a shine on the bun and a blue swoosh around it. In 2021 they went back to the flat buns, and <a href="https://creativebloq.com/news/heritage-rebrands" target="_blank" rel="noopener">Creative Bloq</a> puts all three in a row. Look at first and last. They feel the same, but the top bun is rounder and taller, the letters sit tighter, and the orange is hotter.</p>
<p>So even the famous comeback isn’t a copy. Somebody sat and redrew the curves.</p>
<h2>Mountain Dew got its vowels back</h2>
<p>From 2009 the logo said Mtn Dew inside a very sharp, very angry shape. The new one spells out Mountain, uses blocky letters close to the 1996 version, and adds a mountain behind it. It was <a href="https://www.creativebloq.com/design/branding/new-mountain-dew-logo-is-a-nostalgia-tinged-hit" target="_blank" rel="noopener">shown in October 2024</a>.</p>
<p>I like it, mostly because you can now read the name. But they couldn’t resist a thick dark 3D edge under the letters. I’d have left that in the nineties.</p>
<h2>Snapple stopped looking like an app</h2>
<p>The previous Snapple logo was lowercase, rounded and one shade of blue. Take away the bottle and it could have been an app for splitting bills. The 2026 one has a big curly S, serifs and a red outline, and some letters poke out of the frame. That’s a drink. <a href="https://logos-world.net/snapple-unveils-new-logo-and-brand-identity/" target="_blank" rel="noopener">Put the two next to each other</a> and I don’t think many people will choose the first.</p>
<p>For me this is the strongest argument for going back. The older style isn’t better because it’s old. It’s better because it had a voice, and that voice got cleaned away.</p>
<h2>Schweppes went back further than anyone remembers</h2>
<p>No living person misses the 18th century Schweppes. So this one isn’t nostalgia. They used the archive like a designer uses a good book, for shapes. Small serifs, a better S, a real drawing of the fountain. I’ve written <a href="{{root}}articles/schweppes-new-logo-can-redesign">a full review of that can</a> and it’s one of my favourites this year.</p>
<h2>J&J found a flag</h2>
<p>J&J is a kosher dairy brand in the US. The agency M/OTG found a red flag on some of its early packs and <a href="https://thedieline.com/how-kosher-dairy-brand-jj-found-its-comeback-in-its-own-archives/" target="_blank" rel="noopener">put it in the centre of every product</a>. Around it the design is completely modern. BUTTER in black letters as wide as the box, a flat block of yellow, a painted stick of butter.</p>
<p>This is the smartest use of an archive in this whole list. One old thing, everything else new. The flag gives you the age and the big type gives you the speed.</p>
<h2>Wendy’s just turned the yellow on</h2>
<p>From 28 September 2026 Wendy’s started bringing back its <a href="https://www.foxnews.com/food-drink/wendys-revives-nostalgic-yellow-packaging-decades-away.amp" target="_blank" rel="noopener">yellow cups and wrappers</a>, and it plans to keep them into 2027. In photos of the older cup you see a loud yellow, a red sign shape and the girl with the plaits. It’s busy and I wouldn’t design it like that today. But I’d guess for people who grew up there, the yellow is the memory and the drawing is a detail.</p>
<p>There’s a small warning in it too. An end date tells me it’s a season, like a festival box. You can’t run a brand on “remember this” for ever.</p>
<h2>So why now</h2>
<p>I have two reasons and both are boring. First, screens. All that shine and shadow turns to mud on a phone. A lot of old logos were simple and flat before flat was fashionable, so they fit an app icon by accident.</p>
<p>Second, everything clean started looking the same. When ten brands use the same friendly rounded letters, the only thing you have that others don’t is your own past.</p>
<h2>When it’s just laziness</h2>
<p>If you go back and nobody remembers, you’ve only made your pack look old. And if you go back without redrawing, you get all the old problems free, thin lines, bad spacing, colours that don’t print well on film.</p>
<p>So this is my rule. Take one thing from the past, not five. Make sure a real customer can tell you what it is without you hinting. Then draw it again, slowly, for a small screen and a crowded shelf.</p>
<p>And if your brand is three years old, please don’t write “since 2023” in a vintage badge. Wait a little. Make something now that you’ll be proud to bring back in 2046.</p>`,
  sources: [{ name: 'Creative Bloq: heritage rebrands, including Burger King’s three logos', url: 'https://creativebloq.com/news/heritage-rebrands' }, { name: 'Creative Bloq: Mountain Dew’s new logo and its history', url: 'https://www.creativebloq.com/design/branding/new-mountain-dew-logo-is-a-nostalgia-tinged-hit' }, { name: 'Logos World: Snapple logo before and after', url: 'https://logos-world.net/snapple-unveils-new-logo-and-brand-identity/' }, { name: 'DIELINE: Schweppes and JKR', url: 'https://thedieline.com/schweppes-reclaims-its-brand-with-jkr-instead-of-reinventing/' }, { name: 'DIELINE: J&J’s archive redesign', url: 'https://thedieline.com/how-kosher-dairy-brand-jj-found-its-comeback-in-its-own-archives/' }, { name: 'Fox News: Wendy’s yellow packaging returns', url: 'https://www.foxnews.com/food-drink/wendys-revives-nostalgic-yellow-packaging-decades-away.amp' }, { name: 'Complex: Wendy’s yellow packaging, with the older cup', url: 'https://www.complex.com/life/a/bernadette-giacomazzo/wendys-yellow-packaging-return' }],
  tools: ['rebrand-tracker', 'thumbnail-test'], related: ['schweppes-new-logo-can-redesign', 'big-flat-packaging-trend'],
};
