import { P, fig, bars, table, DATE, CHECKED } from './_draw.mjs';
export default {
  slug: 'how-many-seconds-shoppers-look-at-packaging', type: 'guide', color: 'sun', date: DATE,
  title: 'How Many Seconds Do Shoppers Look at Packaging?',
  short: 'How many seconds does your pack really get?',
  card: 'The famous 3 to 7 seconds, checked. What the studies measured, and which numbers I’d stop repeating.',
  desc: 'Is it 3 seconds, 7 or 13? I checked the famous numbers on how long shoppers look at packaging, what each study measured, and which ones are weak.',
  h1: '“You have 3 seconds.” Says who?',
  deck: 'Designers love this number, me included. So I went looking for where it comes from.',
  verdict: 'A shopper gives a whole category about 13 seconds in the studies we have. One pack gets a second or two of that. The famous “3 to 7” is a slogan, not a measurement.',
  body: `<p>Every packaging deck has this slide. You have three seconds. Or five, or seven, depending on who made the slide. I use the idea all the time myself, that our attention span is gone and the pack has to work fast. I still believe it. But I wanted to see what’s under the number, and some of it is quite thin.</p>
<h2>The 3 to 7 seconds</h2>
<p>This one usually gets tied to Procter & Gamble, which made the phrase “first moment of truth” famous in 2005. The idea is the short window when a shopper meets your product on the shelf and decides.</p>
<p>As an idea it’s great. As a number it’s weak. Different pages say 3 to 5 or 3 to 7 or just 7, and when I followed the links they ended at other articles and not at a study. Maybe P&G had good data inside the company. I couldn’t find it in public. So if you use the line, use it as a saying.</p>
<h2>The 13 seconds</h2>
<p>This one has more behind it. The Ehrenberg-Bass Institute, as quoted by Nielsen, puts an average brand purchase in a shop at 13 seconds. Online it’s 19 on average, though most people took under 10.</p>
<p>Older studies land in the same place. In 1984 researchers watched people buy detergent in American shops, and it took about 13 seconds. A repeat in Singapore in 1993 gave about 12. And in 1990, a study of 800 supermarket shoppers buying coffee, toothpaste, cereal and margarine found that 42 per cent spent five seconds or less. Most of them, 85 per cent, only ever picked up the one they bought.</p>
<p>That last number should scare you more than any “3 seconds”. For most shoppers there’s no comparing at all. The hand goes to one pack.</p>
${fig(272, bars([['US shops, detergent, 1984', 13.2, '13.2 seconds', P.lime], ['Singapore shops, detergent, 1993', 12.2, '12.2 seconds', P.lime], ['Brand purchase in shops, Ehrenberg-Bass', 13, '13 seconds', P.lime], ['US lab, detergent shelf', 18, '18 seconds', P.sky], ['US lab, juice shelf', 25.1, '25.1 seconds', P.sky]], 25.1), 'Time per category: US shops 13.2 seconds, Singapore 12.2, Ehrenberg-Bass 13, lab detergent 18, lab juice 25.1', 'Seconds for the whole shelf, not for one pack. Green is real shops, blue is a lab with eye tracking. People look longer in a lab.')}
<h2>But that’s the shelf, not your pack</h2>
<p>Here’s where most slides go wrong. Those 13 seconds are for the whole choice. Find the shelf, look around, pick one, move on. Your pack has to share them with everyone else.</p>
<p>In the lab study in that chart, 309 women in American shopping centres looked at a shelf while a camera followed their eyes. On the juice shelf they took 25 seconds and looked at about 11 packs. That’s my own rough division, but it comes to around 2 seconds a pack. For detergent it was 18 seconds and 7 packs, so again about two and a half.</p>
<p>And that’s in a lab, where people were paying attention. The part I’d remember is that the average brand on the shelf was missed completely by about a third of the shoppers. They didn’t dislike it. They never saw it.</p>
<p>A Swedish team at Lund University, who also tracked shoppers’ eyes, says a pack has about 1.5 seconds to catch attention, and the one that gets chosen receives around 7. The article doesn’t say how many people they tested, so I’d treat it as a hint. But I like how it explains the thing. You get a second or so to be noticed. If you win that, you get a few more to be read.</p>
<h2>How strong is each number?</h2>
${table('My rating, after reading what’s public', ['Number', 'What it measures', 'How far I trust it'], [
    ['3 to 7 seconds', 'I couldn’t find how it was measured', 'Weak. Use it as a saying'],
    ['13 seconds', 'One brand purchase in a shop', 'Good, older studies land close'],
    ['5 seconds or less, 42%', '800 shoppers, four everyday categories', 'Good, but from 1990'],
    ['About 2 seconds a pack', 'My division from a lab test', 'Rough, for the feel of it'],
    ['1.5 and 7 seconds', 'Being noticed, then being chosen', 'Useful idea, sample not given'],
  ])}
<p>A few of these are 30 or 40 years old, and none of them is from India. A kirana works differently anyway. You stand at the counter and ask, and the shopkeeper’s hand decides. If somebody has timed that properly, please send it to me.</p>
<h2>What I’d do with this</h2>
<p>Design for two moments. The first is from far away and lasts about a second. It’s only colour, shape and one big word. Nobody reads at this stage, so don’t put anything there that needs reading.</p>
<p>The second moment comes only if you win the first. Now they want the flavour, the food and one reason to pick you. After that they’re gone. The story of how your grandfather started the company goes on the back, for the person who already bought it.</p>
<p>It’s also why I’m careful with redesigns. If 85 per cent of people pick up only the one they came for, then your regular buyer isn’t studying your pack. That buyer is searching for a colour and a shape they already know. You can clean up a lot. But if you change the thing they search by, you become one of the packs that a third of the shoppers never saw.</p>
<p>And if somebody shows you a slide with a number of seconds on it, ask three things. Is it for the whole shelf or for one pack? Was it a real shop or a lab? And what were they buying? People can take their time over juice and grab detergent half asleep, so a number from one category doesn’t travel to another. If the slide can’t answer, enjoy the design of the slide and move on.</p>
<p>You can test your own pack in our <a href="{{root}}tools/thumbnail-test">thumbnail test</a>, or put it in a photo of the real shelf and show it to a friend for two seconds. Don’t ask if they like it. Ask what they saw.</p>`,
  sources: [
    { name: 'Nielsen, quoting the Ehrenberg-Bass Institute: 13 seconds in store, 19 online', url: 'https://www.nielsen.com/insights/2015/make-the-most-of-your-brands-20-second-window/' },
    { name: 'Chandon, Hutchinson and Young, INSEAD: eye tracking at the shelf, with the 1984 and 1993 shop studies', url: 'https://flora.insead.edu/fichiersti_wp/inseadwp2001/2001-19.pdf' },
    { name: 'Agricultural economics paper describing Dickson and Sawyer’s 800 shoppers, 1990', url: 'https://ageconsearch.umn.edu/record/119147/files/1467-8489.00026.pdf' },
    { name: 'Lund University: split-second decisions at the supermarket, 2013', url: 'https://www.fokusforskning.lu.se/?p=1182' },
    { name: 'Monash University: first moment of truth', url: 'https://www.monash.edu/business/marketing/marketing-dictionary/f/first-moment-of-truth-fmot' },
    { name: 'Wikipedia: moment of truth in marketing', url: 'https://en.wikipedia.org/wiki/Moment_of_truth_(marketing)' },
  ], checked: CHECKED,
  tools: ['thumbnail-test', 'shelf-test-game', 'colour-memory-shelf'], related: ['packaging-design-for-blinkit-zepto', 'matte-vs-glossy-packaging'],
};
