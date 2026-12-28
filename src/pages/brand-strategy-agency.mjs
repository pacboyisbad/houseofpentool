import { readStrip } from '../article.mjs';
export default {
  path: 'brand-strategy-agency', short: 'Brand strategy', nav: 'services', footer: true, updated: '29 December 2026',
  title: 'Brand Strategy Agency for Consumer Products',
  desc: 'Brand strategy for FMCG and CPG founders: positioning, naming, range planning and price packs, shown step by step on a made-up chilli crisp brand.',
  schema: [{ '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Brand strategy', name: 'Brand strategy', provider: { '@id': 'https://mrpentool.com/#org' }, url: 'https://mrpentool.com/brand-strategy-agency' }],
  faqs: [
    ['Can I skip strategy and go straight to design?', 'Yes, if you can finish this sentence without a meeting: “People who buy ___ will switch to us because ___.” If two founders write two different answers, do the strategy first.'],
    ['Do you do market research surveys?', 'No. We study shelves, app listings, prices and reviews, and we’ll tell you which questions to ask real buyers. If you need a proper survey with a large sample, hire a research firm and we’ll work from their findings.'],
    ['Will you check if the name is free to use?', 'We do a first search of the trademark register, domains and marketplaces to drop the obvious clashes. A trademark lawyer has to clear the final name before you print it.'],
  ],
  body: (c) => {
    const t = (s, x) => c.tools.some(k => k.slug === s) ? `<a href="{{root}}tools/${s}">${x}</a>` : x;
    const pick = c.tools.filter(k => k.group === 'brand').concat(c.tools.filter(k => k.group === 'price')).slice(0, 4);
    return `<header class="hero two rose"><div class="wrap"><div><p class="crumb"><a href="{{root}}services">Services</a> / Brand strategy</p>
<h1>Brand strategy <span class="box">agency.</span></h1>
<p class="sub">Strategy is a short list of decisions you make before spending on design: who it’s for, what it replaces, what it’s called, what sizes you sell and at what price.</p>
<div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a><a class="btn w" href="{{root}}process">See our process</a></div></div>
<img src="{{root}}Funtrip%20Mayo%20Range/img/scene_lineup.webp" alt="Funtrip Premium, Veg and Lite mayo pouches, each planned for a different kind of kitchen" width="2600" height="942"></div></header>

<section class="sec"><div class="wrap"><h2>The five decisions</h2>
<div class="cards">
<div class="card"><h3>Positioning</h3><p>Who buys it, what they buy today, and the one reason they’d switch. If your reason also fits your competitor, it isn’t a reason.</p></div>
<div class="card"><h3>Naming</h3><p>Easy to say to a shopkeeper, easy to spell in a search box, short enough to be huge on a label.</p></div>
<div class="card"><h3>Architecture</h3><p>One brand on everything, or a family of names. Most small companies need one. Two brands means two budgets.</p></div>
<div class="card"><h3>Range plan</h3><p>Which product leads, what comes next, and what you’re saying no to this year.</p></div>
<div class="card"><h3>Price packs</h3><p>A size to try, a size to live with, a size to stock up on. Each needs a price that makes sense next to the others.</p></div>
</div></div></section>

<section class="sec sun"><div class="wrap"><h2>Worked example: a chilli crisp called Karara</h2>
<p class="warn">Karara is made up. It isn’t a client and we haven’t checked the name. The prices are invented too, so you can follow the thinking.</p>
<div class="split" style="margin-top:28px"><div><h3>The starting point</h3><p>Two founders have a crunchy garlic chilli oil. Friends love it. Their first idea is “premium artisanal chilli oil, for food lovers”. That describes about forty other jars.</p>
<h3 style="margin-top:22px">Who and instead of what</h3><p>We ask what it replaces at dinner. Not another chilli oil. It’s the achaar jar, next to dal chawal and Maggi. So the buyer isn’t a gourmet cook. It’s someone of 25 eating a plain dinner on a weekday, who wants it to be less plain.</p></div>
<div><h3>The line everyone works from</h3><p><b>For people eating simple food at home, Karara is the crunchy spoonful that fixes a boring plate, because it stays crisp and isn’t only hot.</b></p>
<h3 style="margin-top:22px">What that changes</h3><p>The hero picture is dal chawal, not dumplings. The front says “crunchy” before it says “garlic”. It asks to sit beside pickles, not in the imported aisle. And “artisanal” goes in the bin.</p></div></div></div></section>

<section class="sec"><div class="wrap split"><div><h2>Karara’s range</h2>
<p>The founders want six flavours at launch. We’d start with two: Original, and a milder one for the parents who’ll be sharing the jar. Peanut can come later. Six flavours means six print runs, six barcodes and six half-sold cartons in the garage.</p>
<p>Both jars say KARARA at the same size in the same place. Colour separates them. When the third flavour comes, nobody has to invent a new layout.</p>
<p>The company name goes on the back. Nobody buys chilli crisp from a private limited.</p></div>
<div><h2>Karara’s price packs</h2>
<div class="scroll"><table class="lt"><thead><tr><th>Pack</th><th class="n">Price</th><th class="n">Per 100 g</th><th>Its job</th></tr></thead><tbody>
<tr><th>30 g sachet</th><td class="n">₹49</td><td class="n">₹163</td><td>First taste</td></tr>
<tr><th>150 g jar</th><td class="n">₹199</td><td class="n">₹133</td><td>The main seller</td></tr>
<tr><th>300 g jar</th><td class="n">₹349</td><td class="n">₹116</td><td>For repeat buyers</td></tr></tbody></table></div>
<p>The price per 100 g falls as the jar grows, so moving up feels fair. In India the unit price goes on the pack, so people can check. Now test the ₹49 sachet against real costs. If it loses money, call it a sample and give it a budget, or drop it. The ${t('margin-chain-calculator', 'trade margin calculator')} shows what’s left after each middleman.</p></div></div></section>

<section class="sec tint"><div class="wrap split"><div class="card shot"><img src="{{root}}Funtrip%20Mayo%20Range/img/scene_lite.webp" alt="Funtrip Mayo Lite pouch on a momo cart at night" loading="lazy" width="2200" height="1228"><div><h3>Mayo Lite</h3><p>Planned for the momo cart, and shown there.</p></div></div>
<div><h2>A real one: Funtrip mayo</h2>
<p>Funtrip sells three eggless mayos to professional kitchens in 1 kg pouches. They’d been designed at different times and looked like three companies.</p>
<p>The easy answer was good, better, best. But that makes Lite the pack you settle for. So we planned the range by kitchen: Premium for restaurants, Veg for cafés and sandwich shops, Lite for street food. Each is the right choice for somebody, and nobody is trading down.</p>
<p>Only after that did we draw. A burger, a sandwich and a plate of momos tell each buyer which pouch is theirs. The layout stays the same on all three.</p>
<p><a href="{{root}}Funtrip%20Mayo%20Range/">Read the full Funtrip range story</a></p></div></div></section>

<section class="sec"><div class="wrap split l"><div><h2>What you walk away with</h2><p>A short document you’ll use, not an 80-page deck you’ll file.</p></div>
<ol class="steps">
<li><div><h3>One positioning line</h3><p>Plus the reasons behind it and the two we rejected, so the argument doesn’t restart next month.</p></div></li>
<li><div><h3>A name shortlist</h3><p>If you need one. Each comes with how it sounds, how it looks big, and clashes we found.</p></div></li>
<li><div><h3>A range and size map</h3><p>What launches now, what waits, and how each pack stays part of the family.</p></div></li>
<li><div><h3>The front-of-pack order</h3><p>First, second and third thing a shopper should read. This is where strategy turns into <a href="{{root}}packaging-design-agency">packaging design</a>.</p></div></li></ol></div></section>

${readStrip(c.articles, 'Rebrands we’ve picked apart', 3)}
<section class="sec lime"><div class="wrap"><h2>Bring the argument you keep having</h2><p class="lead">Name, flavour count, price, who it’s for. Tell us the one your team can’t settle and we’ll work on it live in a free 30-minute call.</p><div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a><a class="btn w" href="{{root}}fmcg-branding-agency">FMCG branding</a></div></div></section>
${pick.length ? `<section class="sec"><div class="wrap"><h2>Free tools for planning a range</h2><div class="cards">${pick.map(x => c.toolCard(x)).join('')}</div></div></section>` : ''}`;
  },
};
