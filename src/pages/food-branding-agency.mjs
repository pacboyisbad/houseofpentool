import { readStrip } from '../article.mjs';
const O = 'The%20Oat%20Project/img/', F = 'Funtrip%20Mayo%20Range/img/', T = 'Mister%20Truk%20Sauce%20Range/img/';
const pic = (src, alt, w, h) => `<img src="{{root}}${src}" alt="${alt}" loading="lazy" width="${w}" height="${h}">`;
export default {
  path: 'food-branding-agency', short: 'Food branding', nav: 'services', footer: true, updated: '2 January 2027',
  title: 'Food Branding Agency & Food Packaging Design',
  desc: 'Branding and packaging for snacks, sauces, oats and other packaged food. See three real before and afters, what we design, and how to start with one pack.',
  schema: [{ '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Food branding and packaging design', name: 'Food branding', provider: { '@id': 'https://mrpentool.com/#org' }, url: 'https://mrpentool.com/food-branding-agency' }],
  style: `.fx{display:grid;gap:26px;align-items:center;padding:36px 0;border-top:4px solid #000}.fx:first-of-type{margin-top:26px}.fx h3{font-size:clamp(25px,2.6vw,38px);line-height:1.1;margin-bottom:12px}.fx .ps2{display:grid;grid-template-columns:1fr 1fr;border:4px solid #000;box-shadow:8px 8px 0 #000;background:#fff}.fx .ps2 span{position:relative;display:block}.fx .ps2 span+span{border-left:4px solid #000}.fx img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover}.fx .ct img{object-fit:contain;background:#fff;padding:14px}.fx b.k{position:absolute;left:10px;top:10px;background:#fff;border:3px solid #000;padding:2px 9px;font-size:14px;color:#000}.fx span+span b.k{background:var(--lime)}@media(min-width:900px){.fx{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:64px}.fx:nth-of-type(even)>.ps2{order:2}}`,
  faqs: [
    ['Do you work with new food brands?', 'Yes. The Oat Project came with a logo and a patterned cup. If you have even less than that, we can start from the name.'],
    ['Do you only work in India?', 'No. We’re based in India and work remotely with brands worldwide. Tell us where the food will be sold, because the back of the pack changes with the country.'],
    ['Can we start with one pack?', 'Yes, and it’s a good way to begin. Design one flavour properly, with the next ones in mind. Then the rest of the range is quicker.'],
    ['Do you check the food label rules?', 'We leave the right space and follow the size rules we know. The final check on ingredients, claims and nutrition has to come from you or your food consultant.'],
    ['Do you take the food photos?', 'We direct the food image on the pack and tell you what to shoot or buy. For some jobs we build the food picture ourselves.'],
  ],
  body: c => {
    const pick = ['label-requirement-checker', 'thumbnail-test', 'nutrition-facts-label-generator', 'margin-chain-calculator'].map(s => c.tools.find(k => k.slug === s)).filter(Boolean);
    return `<header class="hero two sky"><div class="wrap"><div><p class="crumb"><a href="{{root}}services">Services</a> / Food branding</p>
<h1>Food branding <span class="box">agency.</span></h1>
<p class="sub">House of Pentool designs brands and packs for packaged food. Snacks, sauces, oats, mayo, anything that has to look tasty before anyone has tasted it. We’re based in India and work with food brands worldwide.</p>
<div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a><a class="btn w" href="#work">See the before and afters</a></div></div>
<img src="{{root}}${O}oat_194-23.webp" alt="Three Mixed Berry overnight oats cups designed by House of Pentool" width="1440" height="816"></div></header>
<section class="sec" id="work"><div class="wrap"><h2>Three food brands, before and after</h2>
<div class="fx"><div class="ps2"><span>${pic(O + 'cmp_start.webp', 'The Oat Project cup before, a pink diamond pattern', 1200, 900)}<b class="k">Before</b></span><span>${pic(O + 'cmp_final.webp', 'The Oat Project Mixed Berry cup after the redesign', 1200, 900)}<b class="k">After</b></span></div><div><h3>The Oat Project: a pretty cup that forgot to say oats</h3><p>You could look at the old cup and not know it was food. Now the flavour is the biggest thing on it, with real fruit and the protein right below. The same layout carries five flavours.</p><p><a href="{{root}}The%20Oat%20Project/">See every stage of the job</a></p></div></div>
<div class="fx"><div class="ps2 ct"><span>${pic(F + 'veg_old.webp', 'Funtrip Veg Mayo pouch before', 600, 800)}<b class="k">Before</b></span><span>${pic(F + 'veg_new.webp', 'Funtrip Veg Mayonnaise pouch after the redesign', 600, 800)}<b class="k">After</b></span></div><div><h3>Funtrip: three mayos that didn’t look related</h3><p>Three pouches, designed at three different times. We gave each one a kitchen to serve: restaurants, cafés and street food. The food on the front tells the buyer which one is his.</p><p><a href="{{root}}Funtrip%20Mayo%20Range/">See the whole range</a></p></div></div>
<div class="fx"><div class="ps2 ct"><span>${pic('images/home/truk-old.webp', 'Mister Truk tomato ketchup bottle before', 371, 819)}<b class="k">Before</b></span><span>${pic('images/home/truk-3d.webp', 'Mister Truk tomato ketchup bottle after the redesign', 640, 1440)}<b class="k">After</b></span></div><div><h3>Mister Truk: a ketchup that got its voice back</h3><p>The old label was polite. The new one is loud enough for a food truck. In the launch pictures every sauce has its own colour and its own food, so you never mix up two bottles.</p><p><a href="{{root}}Mister%20Truk%20Sauce%20Range/">See the launch catalogue</a></p></div></div></div></section>
<section class="sec"><div class="wrap"><h2>Food packaging design, by pack type</h2><div class="cards"><a class="card" href="{{root}}label-design"><h3>Product label design</h3><p>Bottles, jars, cups and supplement tubs.</p></a><a class="card" href="{{root}}pouch-packaging-design"><h3>Pouch packaging design</h3><p>Stand-up pouches, pillow packs, sachets and coffee bags.</p></a><a class="card" href="{{root}}product-box-design"><h3>Product box design</h3><p>Cartons, sleeves and gift boxes, all six sides.</p></a></div></div></section>
<section class="sec tint"><div class="wrap"><h2>What people need from a food pack</h2><div class="cards">
<div class="card"><h3>What is it?</h3><p>The food name in plain words, big. “Golden Crunch” means nothing if nobody can tell it’s makhana.</p></div>
<div class="card"><h3>Will I like it?</h3><p>Flavour and a good picture of the food do this job. A small flat drawing rarely makes anyone hungry.</p></div>
<div class="card"><h3>Is it for me?</h3><p>Kids, gym, family, office. One clear clue is enough.</p></div>
<div class="card"><h3>Why this one?</h3><p>One reason on the front. The other six can go to the back.</p></div></div></div></section>
<section class="sec"><div class="wrap split l"><div><h2>What we do</h2><p><a href="{{root}}process">Follow one job through all five steps</a></p></div><ol class="steps">
<li><div><h3>Name, logo and brand look</h3><p>A name people can say to a shopkeeper, a logo that works tiny, colours and type that stay the same everywhere.</p></div></li>
<li><div><h3>The pack</h3><p>Pouch, jar, cup, bottle or carton, on your printer’s template and <a href="{{root}}process/print-files-and-press-check">ready to print</a>.</p></div></li>
<li><div><h3>The range</h3><p>A layout that holds when you add the next flavour, and the one after that.</p></div></li>
<li><div><h3>Pictures that sell it</h3><p>Listing images for Amazon and quick commerce, launch posts and a range sheet for distributors.</p></div></li></ol></div></section>
${readStrip(['chef-boyardee-new-packaging', 'jus-rol-new-packaging', 'morningstar-farms-packaging-redesign'].map(s => c.articles.find(a => a.slug === s)).filter(Boolean), 'Food packs we’ve reviewed')}
<section class="sec lime"><div class="wrap"><h2>Show us your pack</h2><p class="lead">Send one photo and tell us where it’s sold. On the call we’ll say what we’d keep and what we’d change first. It’s free.</p><div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a><a class="btn w" href="{{root}}contact">Send a photo</a></div></div></section>
${pick.length ? `<section class="sec"><div class="wrap"><h2>Free tools for food brands</h2><div class="cards">${pick.map(x => c.toolCard(x)).join('')}</div></div></section>` : ''}`;
  },
};
