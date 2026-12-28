import { P, fig, R, T, table, DATE, CHECKED } from './_draw.mjs';

const pk = (x, c, lab, big, small, bs, ss) => R(x, 14, 112, 126, c) + T(x + 56, 72, big, { a: 'middle', s: bs, w: 800 }) + T(x + 56, 104, small, { a: 'middle', s: ss }) + T(x + 56, 166, lab, { a: 'middle', s: 13 });
const three = fig(180, pk(14, P.sky, 'Courtesy line', 'MILK', 'दूध', 32, 10) + pk(144, P.lime, 'Partners', 'MILK', 'दूध', 27, 27) + pk(274, P.sun, 'Hindi leads', 'दूध', 'MILK', 40, 15), 'Three drawn packs showing Hindi as a tiny line, at equal size with English, and as the main name', 'The same two words, three relationships. The first one helps nobody.');

export default {
  slug: 'hindi-on-packaging', type: 'guide', color: 'sun', where: 'India',
  title: 'Hindi on packaging: should your front label have it?', short: 'Should your pack speak Hindi?',
  card: 'The law accepts Hindi or English. Your customer may have a stronger opinion.',
  desc: 'Is Hindi needed on food packaging in India? What the FSSAI language rule says, how Mother Dairy and Bisleri use local scripts, and how to set it well.',
  h1: 'Should your packet speak Hindi?', deck: 'You can sell in India with an all English label. Whether you should is a design question, and I have a strong answer.',
  date: DATE, checked: CHECKED,
  verdict: 'If you sell food in India for under a hundred rupees, put the product name in the local script and make it big. If you make it tiny, leave it out.',
  body: `<p>There’s a very common line on Indian packs. The product name in lovely big English, and then the Hindi for the same thing below it, so small that only an ant can read it. I always wonder who it was for. A person who’s comfortable in English doesn’t need it, and a person who needs it can’t see it.</p>
<p>So let’s do this properly.</p>
<h2>What the rule says</h2>
<p>For packed food, <a href="https://taxguru.in/corporate-law/food-safety-standards-labelling-display-regulations-2020.html" target="_blank" rel="noopener">the FSSAI labelling regulations of 2020</a> say that the compulsory information has to be in English or in Hindi in the Devanagari script. One of them is enough. You can add any other language you like, as long as it doesn’t contradict the first one.</p>
<p>So an all English label is allowed, and an all Hindi one is too. A label only in Tamil or only in Bengali isn’t enough by itself, you need the English or Hindi along with it. This is for food. Other products have their own rules, and rules get amended, so check the current text before you print.</p>
<p>That’s the legal part and it’s short. The rest is design.</p>
<h2>Who’s doing it well</h2>
${table('Local script on the front', ['Pack', 'What it says', 'How it’s used'], [['Mother Dairy cow milk', 'गाय का दूध', 'Right under the English name, easy to read'], ['Dinshaw’s ghee', 'दिनशा, गाय का घी', 'The brand and the product, both in Hindi'], ['Bikaji Chana Cracker, older pack', 'चना क्रैकर', 'A second name below the first'], ['Bisleri', 'The brand name itself', 'Labels in many regional languages']])}
<p>I like the new <a href="{{root}}articles/mother-dairy-new-milk-packet-2026">Mother Dairy pouch</a> the most. गाय का दूध sits there like it belongs, in the same panel as the English. It’s not a translation, it’s the name. And honestly, that’s what most people say when they ask for it.</p>
<p>The ghee jar from <a href="{{root}}articles/dinshaws-new-logo-packaging">Dinshaw’s</a> goes further and lets Hindi lead. Ghee is a word from home, and in Devanagari it feels warmer than in capitals. I think many categories have this. Pickle in English is a side dish. अचार is your nani’s balcony.</p>
<h2>Bisleri had a very practical reason</h2>
<p>Back in 2017 Bisleri started putting its name on bottles in local languages. Anjana Ghosh, its director of marketing at the time, <a href="https://www.printweek.in/features/-labels-local-languages-emotionally-appealing-consumers-anjana-ghosh-26317" target="_blank" rel="noopener">told PrintWeek</a> that many customers aren’t comfortable with English, and that this made it easier to be fooled by a bottle with a slightly different spelling.</p>
<p>That’s such a good point. Copycats live in the gap between seeing and reading. If your customer recognises your pack only by its colour, then anyone with the same colour is you. Once they can read your name, you’re the only one.</p>
<h2>Three ways to set it</h2>
${three}
<p>The courtesy line is the one I’d ban. Partners is the safe choice for most brands, both names at the same visual weight. Hindi in the lead is for food with a strong home in the language, like ghee, achaar, papad, sattu, and for the towns where people read it first.</p>
<p>Two technical things that go wrong all the time. Devanagari has a line on top and marks above and below it, so at the same point size it looks smaller than English capitals. You usually have to make it bigger to make it equal. And please don’t stretch it, or put it in some free font which came with the computer. Choose a Hindi typeface with the same mood as your English one, thick with thick, round with round. If you’re paying for a logo, get the Hindi drawn at the same time.</p>
<p>Also give it to someone who reads the language every day before it goes to print. One wrong matra on fifty thousand pouches is a very long year.</p>
<h2>When I’d leave it out</h2>
<p>If the front is already full. If the product is made for export, where that space has other duties. If your buyers are in a state where Hindi isn’t the first language, in which case Hindi isn’t the answer at all. In Chennai it should be Tamil, in Kochi Malayalam. Local language means local.</p>
<p>And if you only want it because it looks cool on Instagram, that’s okay too, but then do it properly and let it be large.</p>
<h2>A test for this evening</h2>
<p>Print your front at real size and hold it at arm’s length. Can you read the Hindi? If you can’t, you have only two options, make it bigger or remove it. If you’re unsure how big things have to be, start with <a href="{{root}}tools/packaging-type-size-calculator">the type size calculator</a> and add a bit for Devanagari.</p>
<p>My own vote is clear. Big, warm, well drawn, on the front. बस इतना ही.</p>`,
  faqs: [['Is Hindi compulsory on food packaging in India?', 'No. Under the FSSAI labelling regulations the required information has to be in English or in Hindi in Devanagari, so one is enough. Other languages can be added next to it.'], ['Can I print a food label only in a regional language?', 'Not by itself. You can use Tamil, Marathi, Bengali and so on, but the compulsory details still have to appear in English or Hindi too.']],
  sources: [{ name: 'TaxGuru: text of the FSS (Labelling and Display) Regulations, 2020', url: 'https://taxguru.in/corporate-law/food-safety-standards-labelling-display-regulations-2020.html' }, { name: 'PrintWeek India: Bisleri’s labels in local languages, 2017', url: 'https://www.printweek.in/features/-labels-local-languages-emotionally-appealing-consumers-anjana-ghosh-26317' }, { name: 'afaqs: Mother Dairy’s new milk pouch', url: 'https://www.afaqs.com/news/mktg/landor-redesigns-mother-dairys-milk-packaging-around-maa-jaisi-care-12013991' }, { name: 'DIELINE: Dinshaw’s redesign', url: 'https://thedieline.com/dinshaws-redesigns-with-its-logo-front-and-center/' }],
  tools: ['packaging-type-size-calculator', 'label-requirement-checker'], related: ['mother-dairy-new-milk-packet-2026', 'how-to-brief-a-packaging-designer'],
};
