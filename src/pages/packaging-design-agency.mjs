import { readStrip } from '../article.mjs';
const sources = [
  { name: 'FSSAI Labelling and Display Regulations, version IX (4 December 2026)', url: 'https://www.fssai.gov.in/docs/food-law/regulations/Comp_Labelling_Display_Version_IX_04_12_2026.pdf' },
  { name: 'GS1 UK: barcode size, colour and placement for retail', url: 'https://www.gs1uk.org/sites/default/files/barcoding_getting_it_right_for_retail.pdf' },
  { name: 'Awesome Sauce Creative: published packaging timelines in India', url: 'https://www.awesomesauce.in/insights/how-much-does-packaging-design-cost-in-india' },
];
export default {
  path: 'packaging-design-agency', short: 'Packaging design', nav: 'services', footer: true, updated: '2 January 2027',
  title: 'Packaging Design Agency & Services for Consumer Brands',
  desc: 'Packaging design for labels, pouches, jars, cartons and canisters. See what files you get, what changes the price, how long it takes and how to brief us.',
  schema: [{ '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Packaging design', name: 'Packaging design', provider: { '@id': 'https://mrpentool.com/#org' }, url: 'https://mrpentool.com/packaging-design-agency' }],
  faqs: [
    ['Do you do custom packaging design for small brands?', 'Yes. Many jobs start with one product and one pack. We design the artwork for your exact pack. We don’t make or sell the boxes and pouches.'],
    ['Do you print the packs too?', 'No. We design the artwork and prepare the files. You pay your printer or converter directly, and we’ll answer their file questions while the job is being set up.'],
    ['Can you work from a pack I already have?', 'Yes, and it’s often the better job. Send the open artwork file if you have it, plus a photo of the pack on a real shelf. Some of what’s there is worth keeping, because existing buyers look for it.'],
    ['Who checks the label is legal?', 'We leave the right space, follow the size rules we know and use the text you approve. The final sign-off on claims, ingredients and nutrition values has to come from you or your food consultant, since your name is on the licence.'],
  ],
  body: (c) => {
    const t = (s, x) => c.tools.some(k => k.slug === s) ? `<a href="{{root}}tools/${s}">${x}</a>` : x;
    const pick = ['dieline-generator', 'barcode-generator', 'label-requirement-checker', 'margin-chain-calculator'].map(s => c.tools.find(k => k.slug === s)).filter(Boolean);
    return `<header class="hero two lime"><div class="wrap"><div><p class="crumb"><a href="{{root}}services">Services</a> / Packaging design</p>
<h1>Packaging design <span class="box">agency.</span></h1>
<p class="sub">We design labels, pouches, jars, cartons and canisters for food, drink, beauty and home brands. You get a pack people notice, and files your printer can run without calling you six times. Based in India, working remotely with brands worldwide.</p>
<div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a><a class="btn w" href="{{root}}portfolio">See our work</a></div></div>
<img src="{{root}}The%20Oat%20Project/img/cmp_final.jpg" alt="The Oat Project Mixed Berry cup designed by House of Pentool" width="900" height="675"></div></header>

<section class="sec tint"><div class="wrap"><h2>Packaging design services by pack type</h2><div class="cards"><a class="card" href="{{root}}label-design"><h3>Product label design</h3><p>Bottles, jars, cups and supplement tubs.</p></a><a class="card" href="{{root}}pouch-packaging-design"><h3>Pouch packaging design</h3><p>Stand-up pouches, pillow packs, sachets and coffee bags.</p></a><a class="card" href="{{root}}product-box-design"><h3>Product box design</h3><p>Cartons, sleeves and gift boxes, all six sides.</p></a></div></div></section>
<section class="sec"><div class="wrap"><h2>What lands in your inbox</h2>
<div class="scroll"><table class="lt"><thead><tr><th>File</th><th>What it’s for</th></tr></thead><tbody>
<tr><th>Print-ready PDF</th><td>Goes to the printer. Real size, on their dieline, with bleed, outlined fonts and the barcode placed.</td></tr>
<tr><th>Finish layers</th><td>Spot UV, foil or white ink, each on its own named layer so nobody guesses which bit shines.</td></tr>
<tr><th>Open source file</th><td>Illustrator artwork you own. You’ll need it when the address changes or a new flavour comes.</td></tr>
<tr><th>Pack images</th><td>Clean front views for your website, a buyer deck or a marketplace listing.</td></tr>
<tr><th>Colour and type notes</th><td>One page with the exact colours, fonts and rules for adding a variant.</td></tr>
</tbody></table></div>
<p class="note">Your quote lists which of these are included, how many design directions you’ll see and how many rounds of changes. Ask every studio for the same list. It’s the only fair way to compare two prices.</p></div></section>

<section class="sec tint"><div class="wrap split"><div><h2>A real one: The Oat Project</h2>
<p>The brand came with a logo and a friendly pink checked cup. Nice cup. It didn’t say the flavour, the protein or why you’d pick it up.</p>
<p>We sketched labels, built 3D drafts and put three directions on the table. The brand chose the one with big fruit and oats, a huge flavour name and the protein badge up front. Then we fixed that layout and changed only the colour and ingredients, so five flavours look like one family.</p>
<p>From first sketches to the full label system took about two weeks. Don’t plan on that speed for every job. The brand already had its logo and its cup.</p>
<p><a href="{{root}}The%20Oat%20Project/">See every stage, including the labels we threw away</a></p></div>
<div class="card shot"><img src="{{root}}The%20Oat%20Project/img/cmp_start.jpg" alt="The original Oat Project cup with a pink and white check pattern" loading="lazy" width="900" height="675"><div><h3>What they came with</h3><p>No flavour, no protein, no reason to choose it.</p></div></div></div></section>

<section class="sec"><div class="wrap"><h2>What pushes the price up or down</h2>
<div class="cards">
<div class="card"><h3>Number of packs</h3><p>The first one takes the thinking. The fifth flavour on the same layout is far less work, so brief the whole range together.</p></div>
<div class="card"><h3>Type of pack</h3><p>A front and back label is two surfaces. A carton has six, plus flaps. A pouch has seals and a zip eating into the space.</p></div>
<div class="card"><h3>Illustration</h3><p>A mascot or hand-drawn scene is its own job. So is food photography. Good stock costs less, but others can use it too.</p></div>
<div class="card"><h3>Markets</h3><p>An Indian label and a US label need different panels. Add Arabic for the Gulf and the back changes again.</p></div>
<div class="card"><h3>How ready you are</h3><p>Final name, final ingredients and a fixed pack size keep a quote small. Changing the jar after design means starting the layout again.</p></div>
<div class="card"><h3>Strategy</h3><p>If you don’t yet know who it’s for, start with <a href="{{root}}brand-strategy-agency">brand strategy</a>. It’s cheaper than redesigning in a year.</p></div>
</div></div></section>

<section class="sec sun"><div class="wrap"><h2>How long it takes</h2>
<p>You can <a href="{{root}}process">follow one real job step by step</a>, from the first brief to the print file.</p>
<p class="lead">Typical ranges in India, not a promise: one to three weeks for a single label, four to eight weeks for a small range. Printing is extra.</p>
<p>What slows a job is rarely the drawing. It’s a missing nutrition report, a dieline that turns up late, or four partners giving feedback on four different days. Pick one person to collect comments and you’ll save a week. If you have a print date, tell us in the first message and we’ll say honestly if it’s possible.</p></div></section>

<section class="sec"><div class="wrap split l"><div><h2>How to brief us</h2><p>Half a page is enough. If you don’t know something, write “don’t know”. That helps too.</p></div>
<ol class="steps">
<li><div><h3>The product and its price</h3><p>What it is, the weight, the shelf price and what it costs you to make. A ₹20 pack and a ₹400 pack can’t wear the same clothes.</p></div></li>
<li><div><h3>Where it’ll be sold</h3><p>Kirana, supermarket, Blinkit, Amazon, export. A pack that’s mostly bought on a phone needs a bigger name and fewer words.</p></div></li>
<li><div><h3>Three packs it’ll sit next to</h3><p>Send photos. We’re designing against those, not in an empty white room.</p></div></li>
<li><div><h3>The dieline</h3><p>Your printer or pack supplier has it. ${c.tools.some(k => k.slug === 'dieline-generator') ? 'No supplier yet? <a href="{{root}}tools/dieline-generator">Make a rough one here</a> to start the conversation.' : 'No supplier yet? Tell us the pack size and we’ll start from there.'}</p></div></li>
<li><div><h3>The legal text</h3><p>Ingredients, nutrition values, licence number, address, barcode number. The ${t('label-requirement-checker', 'FSSAI label checker')} gives you the list for India.</p></div></li>
</ol></div></section>

<section class="sec tint"><div class="wrap"><h2>Three mistakes we plan around</h2>
<div class="cards">
<div class="card"><h3>No room for the law</h3><p>In India, a main panel bigger than 200 cm² needs text at least 2 mm high, and the veg mark has a set size too. Leave it for last and it’ll wreck your layout.</p></div>
<div class="card"><h3>A red barcode</h3><p>It matches your brand and no shop can scan it, because scanners use red light. Dark bars, light background, clear space on both sides.${c.tools.some(k => k.slug === 'barcode-generator') ? ' <a href="{{root}}tools/barcode-generator">Make a clean one</a>.' : ''}</p></div>
<div class="card"><h3>Approving on a screen</h3><p>Everything looks big at 200% zoom. Print it at actual size, cut it out, stick it on the jar and stand back.</p></div>
</div></div></section>

${readStrip(c.articles, 'What we notice on other packs', 0)}
<section class="sec lime"><div class="wrap"><h2>Show us the pack you’re stuck with</h2><p class="lead">Bring a photo to a free 30-minute call. We’ll tell you what to keep, what to change and if you need a redesign at all.</p><div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a><a class="btn w" href="{{root}}contact">Send a brief</a></div></div></section>
${pick.length ? `<section class="sec"><div class="wrap"><h2>Free tools for this stage</h2><div class="cards">${pick.map(x => c.toolCard(x)).join('')}</div></div></section>` : ''}
<section class="sec tint"><div class="wrap">${c.srcList(sources, '29 December 2026')}</div></section>`;
  },
};
