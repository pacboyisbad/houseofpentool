import { table, DATE, CHECKED } from './_draw.mjs';

const a = (s, t) => `<a href="{{root}}articles/${s}">${t}</a>`;

export default {
  slug: 'indian-rebrands-2026', type: 'guide', color: 'lime', where: 'India',
  title: 'Indian rebrands of 2026: what they kept, what they changed', short: 'Seven Indian rebrands, compared',
  card: 'Thums Up, Mother Dairy, iD Fresh, Bikaji, Dinshaw’s, India Gate and Lay’s. Who changed the right thing.',
  desc: 'Seven Indian pack and logo changes compared by a packaging designer: Thums Up, Mother Dairy, iD, Bikaji, Dinshaw’s, India Gate and Lay’s, with my pick.',
  h1: 'Seven Indian redesigns, one winner', deck: 'I put the famous Indian pack changes in one table. The good ones have something in common, and it isn’t the budget.',
  date: DATE, checked: CHECKED,
  verdict: 'Dinshaw’s is my favourite, iD Fresh is the cleverest, and Bikaji is the one I’m still arguing with.',
  body: `<p>It was a busy year for people who print cartons. One after another, brands that our parents buy without thinking decided to change their clothes. A cola, a milk, a bhujia, a rice, a dosa batter.</p>
<p>I’ve reviewed them one by one, and after the fifth or sixth I noticed that I was asking the same question every time. What did they refuse to change? So here’s everyone in one table, with that question in the middle.</p>
${table('Seven changes, side by side', ['Brand', 'What they kept', 'What changed', 'My vote'], [
    [a('thums-up-new-logo-2026', 'Thums Up'), 'The red thumb', 'Outline out, shadow in, sharper letters', 'New'],
    [a('mother-dairy-new-milk-packet-2026', 'Mother Dairy'), 'Pink for cow milk', 'Everything around them', 'New'],
    [a('id-fresh-batter-new-packaging', 'iD Fresh'), 'Teal, half and half layout, pouch shape', 'The food photo and the claim strip', 'New'],
    [a('dinshaws-new-logo-packaging', 'Dinshaw’s'), 'The name in script, 1932', 'Logo out of its box, food made from a D', 'New'],
    [a('india-gate-basmati-new-packaging', 'India Gate'), 'Dark brown and gold for Classic', 'White bags became full colour', 'New, with a bowl'],
    [a('bikaji-new-logo-packaging', 'Bikaji'), 'Red, and the heap of bhujia', 'Logo shape, folk drawings', 'New pack, old logo'],
    [a('lays-new-packaging-india', 'Lay’s'), 'The yellow sun and red ribbon', 'Deeper blue, wood, lots of potatoes', 'Not for India'],
  ])}
<p>A small honesty note. Dinshaw’s and India Gate started showing up in 2025 and Bikaji’s logo came at the very end of that year. I’ve kept them because the packs were still arriving and being talked about in 2026.</p>
<h2>The ones that worked knew their one thing</h2>
<p>Mother Dairy had pink. iD had teal. Thums Up had a thumb. These are very small things to own, one colour, one shape, and each of them protected it like the family gold. Because of that they could be quite brutal with everything else, and nobody got lost.</p>
<p>iD went one step further and made a list of what the designers weren’t allowed to touch, and I think that list is the most useful idea of the whole year. I’d ask every founder to write one before spending a rupee on design.</p>
<p>Now look at Bikaji. The packet has the same discipline, it stayed red and it kept the food. But the logo let go of the one shape that nobody else had. That’s my problem with it, and it’s the reason it’s in this table with a split vote.</p>
<h2>What everybody seems to be doing</h2>
<p>There are some habits running through most of them. Logos are getting simpler. The claims are being cut down to a few. The background is becoming one strong colour, which I’m sure has something to do with how small a pack becomes on a phone.</p>
<p>And there’s more drawing. Folk squares on Bikaji, scenes on India Gate, little characters on Dinshaw’s milk. I’m really happy about that one. For a long time the Indian way of looking modern was to look like nowhere, and now the packs are getting their address back.</p>
<p>The risk is that food gets pushed out by all this lovely drawing. India Gate nearly lost its rice. iD did the opposite and brought the food in, and out of all of these it’s the packet that made me hungry.</p>
<h2>So who wins</h2>
<p>Dinshaw’s for me. It’s the one with a real idea in it, one fat letter that can become any food the company makes. It’s also from Nagpur and not from a giant with an office in every city, so it was the nicest surprise.</p>
<p>If I had to give the prize for judgement and not for joy, it would go to iD. Nobody will ever write a thriller about a list of things not to change, but that’s the skill. Most redesigns fail because somebody was bored.</p>
<h2>Which one should you copy?</h2>
<p>None of the designs, all of the method. Write down your one thing. Check with five customers if they agree, because founders are often wrong about this. Then clean everything around it until the one thing is the loudest. If you want to keep following these changes, we log new ones in the <a href="{{root}}tools/rebrand-tracker">rebrand tracker</a>.</p>
<p>There were many others this year, and <a href="https://bestmediainfo.com/mediainfo/mediainfo-marketing/from-godrejs-logo-row-to-vis-comeback-pitch-the-big-brand-makeovers-of-2026-12913497" target="_blank" rel="noopener">BestMediaInfo has a longer list</a> that goes outside food. I’ve stayed with the packs I could look at properly. If your favourite isn’t here, that’s probably why.</p>`,
  sources: [{ name: 'BestMediaInfo: the big brand makeovers of 2026', url: 'https://bestmediainfo.com/mediainfo/mediainfo-marketing/from-godrejs-logo-row-to-vis-comeback-pitch-the-big-brand-makeovers-of-2026-12913497' }, { name: 'afaqs: Thums Up’s logo, old and new', url: 'https://www.afaqs.com/news/mktg/thums-up-refreshes-its-logo-after-over-20-years-11003722' }, { name: 'afaqs: what iD Fresh didn’t touch', url: 'https://www.afaqs.com/news/mktg/why-id-fresh-food-redesigned-its-packaging-and-what-it-didnt-touch-12171137' }, { name: 'DIELINE: Dinshaw’s redesign', url: 'https://thedieline.com/dinshaws-redesigns-with-its-logo-front-and-center/' }],
  tools: ['rebrand-tracker', 'packaging-brief-template'], related: ['dinshaws-new-logo-packaging', 'id-fresh-batter-new-packaging'],
};
