import { P, T, R, L, fig, table, DATE, CHECKED } from './_draw.mjs';
const W = [2, 1, 3, 1, 1, 2, 2, 1, 1, 3, 2, 1, 2, 2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2, 2, 1, 1, 1, 3, 2, 1, 2];
const bc = (x, y, w, h, v) => { const sum = W.reduce((a, b) => a + b, 0); let p = 0, o = ''; W.forEach((n, i) => { const k = (v ? h : w) / sum; if (i % 2 === 0) o += v ? `<rect x="${x}" y="${(y + p * k).toFixed(1)}" width="${w}" height="${(n * k).toFixed(1)}"/>` : `<rect x="${(x + p * k).toFixed(1)}" y="${y}" width="${(n * k).toFixed(1)}" height="${h}"/>`; p += n; }); return o; };
const jar = (x, v) => `<path d="M${x + 22} 52h36v16q16 8 16 26v74q0 8-8 8H${x + 14}q-8 0-8-8V94q0-18 16-26z" fill="${v ? P.lime : P.rose}" stroke="#000" stroke-width="2.5"/>` + (v ? R(x + 24, 98, 32, 60, '#fff', 'stroke-width="0"') + bc(x + 28, 104, 24, 48, true) : R(x + 7, 106, 66, 38, '#fff', 'stroke-width="0"') + bc(x + 8, 112, 64, 26, false));
export default {
  slug: 'how-to-get-a-barcode', type: 'guide', color: 'white', date: DATE,
  title: 'How to Get a Barcode in India, UK & US: Real Costs',
  short: 'How to get a barcode, and what it costs',
  card: 'What GS1 charges in India, the UK and the US, how many codes you need, and the size and colour that scan.',
  desc: 'What GS1 charges for a barcode in India, the UK and the US, how many you need, why cheap ones are risky, and the size and colours that will scan.',
  h1: 'The barcode picture is free. The number isn’t',
  deck: 'Once you see that these are two different things, the whole topic gets simple.',
  body: `<p>A barcode is a number and a drawing of that number. Anybody can make the drawing in ten seconds, and there’s a <a href="{{root}}tools/barcode-generator">free generator</a> on this site that does it. The number is what you pay for, because it has to belong to you and to nobody else in the world.</p>
<p>It’s called a GTIN, and it comes from GS1, a non-profit with an office in most countries.</p>
<h2>What it costs</h2>
${table('Smallest GS1 plans, checked December 2026', ['Where', 'What you get', 'First year', 'Later'], [
    ['India', '100 numbers, sales up to ₹5 crore', '₹48,135 with tax and a ₹3,000 deposit', 'About ₹14,455, my own sum'],
    ['UK', '10 numbers, turnover under £100,000', '£50 plus VAT', '£50 plus VAT'],
    ['US', '1 number', '$30', 'Nothing'],
    ['US', '10 numbers', '$250', '$50'],
    ['US', '100 numbers', '$750', '$150'],
  ])}
<p>India stings if you’re selling one kind of pickle. Out of that ₹48,135, ₹26,000 is a registration fee you pay once. The yearly subscription is ₹12,250, so with 18 per cent GST the second year should be around ₹14,455. The fee sheet doesn’t print a renewal price, so please confirm that with GS1. If you’re sure you’ll stay in business, the three-year plan is ₹72,709 in total and works out cheaper than paying year by year.</p>
<p>Our <a href="{{root}}tools/gs1-barcode-cost-calculator">barcode cost calculator</a> has the other turnover slabs.</p>
<h2>How many do you need?</h2>
<p>One for each different thing a customer can buy. Two flavours in two sizes is four numbers. A gift box with both flavours inside is a fifth. The outer carton that goes to a distributor usually has a code of its own.</p>
<p>A new batch doesn’t need a new number, and neither does a new MRP on the same product. If the weight or recipe changes, ask GS1, because it depends on how big the change is. And count for two years, not for today. Three flavours in two sizes is already six, and you know you’re going to add another flavour.</p>
<h2>“I found one online for ₹200”</h2>
<p>Yes, and it may even scan. Some of these sellers are passing on old numbers that were given to another company. So when a marketplace looks it up, somebody else’s name can come up. For jam at a local fair, nobody will care. For Amazon, a supermarket or an export order it’s a silly place to save money, because the reprint of 10,000 pouches will cost more than the real number.</p>
<p>If you still want to buy one, ask the seller a single question. When I look this up at GS1, whose company name do I see? If it’s not yours, walk away.</p>
<h2>Now my part, the design</h2>
<p>This is where designers ruin a perfectly good number. We hate barcodes, honestly. They’re ugly and they always come late. But there are a few things you can’t negotiate.</p>
${fig(226, bc(40, 40, 120, 74, false) + `<rect x="18" y="32" width="164" height="90" fill="none" stroke="${P.pink}" stroke-width="2.5" stroke-dasharray="6 5"/>` + T(100, 22, '37.29 mm with margins', { a: 'middle', s: 13 }) + T(100, 142, 'Nothing else inside the line', { a: 'middle', s: 13 }) + T(100, 164, '80% is the smallest:', { a: 'middle', s: 13 }) + T(100, 182, 'about 30 × 18 mm', { a: 'middle', s: 13, w: 800 }) + L(204, 16, 204, 210) + jar(216, false) + jar(306, true) + T(256, 200, 'Fence: risky', { a: 'middle', s: 13 }) + T(346, 200, 'Ladder: safe', { a: 'middle', s: 13 }) + T(301, 32, 'On a thin bottle', { a: 'middle', s: 13 }), 'Left, a barcode with its empty margins marked. Right, two bottles: bars standing like a fence wrap around the curve, bars stacked like a ladder stay readable', 'The width GS1 gives already includes the empty margins, so cropping the white box breaks the code.')}
<p><b>Size.</b> Full size is 37.29 mm wide and 22.85 mm tall. GS1 UK says you can go down to 80 per cent and no lower. On a lip balm that’s a real fight, so plan the space on day one. For tiny packs there’s a shorter code called EAN-8, ask GS1 if you qualify.</p>
<p><b>Colour.</b> Scanners read with red light, so red or orange bars simply vanish. Dark bars on a light background is the rule. Black on white is boring and it works every single time. If your pack is black or metallic, give the code a solid white patch, don’t reverse it.</p>
<p><b>Place.</b> Lower right of the back is the usual spot, away from seams, folds and the zip. On a round bottle, turn it so the bars sit like the steps of a ladder. Otherwise the curve hides both ends.</p>
<p><b>Height.</b> Designers love chopping the bars short to save space. It may still scan, but the cashier has to aim, and an annoyed cashier is not a person you want near your product.</p>
<h2>Test it before you print ten thousand</h2>
<p>Print the label at real size, not “fit to page”, and measure the code with a ruler. Scan it with two phones. Then stick it on the real jar and scan it again, because flat and curved are two different animals. Phones are forgiving and supermarket scanners less so. For a big order, ask your printer for a barcode grade report.</p>
<h2>What to hand over to your designer</h2><p>Keep one simple sheet with every product, flavour, size and its number. Never reuse a number from a product you’ve stopped, and never let two people keep two versions of that sheet. The mistake I’d worry about most is the right barcode on the wrong flavour. It scans perfectly, so nobody notices until the billing says mango and the customer is holding chilli.</p><p>Send the code as a vector file at its final size, and not as a screenshot from a website. A screenshot gets blurry at the edges when it’s scaled, and the edges are exactly what the scanner is reading. If the designer is making the code, send only the number as text, copied and pasted and not typed again.</p><h2>A barcode is not a QR code</h2><p>This one gets mixed up a lot. A QR code that opens your Instagram is not a billing barcode. You’ll need space for both. India also has the plastic waste rule, where brand owners using plastic packs give registration details through a code on the pack, a leaflet or a number. That’s a third thing.</p>
<p>So if you do only one thing this week, get the number and send it to your designer before the back panel is started. Please. That one is personal.</p>`,
  sources: [
    { name: 'GS1 India: fee sheet from October 2025', url: 'https://admin.gs1india.org/uploads/GCP_Barcodes_Fee_structure_effective_from_Oct_2025_34e8624051.pdf' },
    { name: 'GS1 UK: licence fees', url: 'https://www.gs1uk.org/knowledge-hub/membership/how-much-does-gs1-uk-membership-cost' },
    { name: 'GS1 US: prices', url: 'https://www.gs1us.org/upcs-barcodes-prefixes/how-to-get-a-upc-barcode' },
    { name: 'GS1 UK: barcode size', url: 'https://gs1uk.org/knowledge-hub/barcodes/how-big-should-a-point-of-sale-barcode-be' },
    { name: 'GS1 UK: colour, placement and minimum size', url: 'https://www.gs1uk.org/sites/default/files/barcoding_getting_it_right_for_retail.pdf' },
    { name: 'Packaging Europe: India’s plastic packaging code rule', url: 'https://www.packagingeurope.com/india-updates-plastic-waste-rules-for-packaging-traceability-and-compliance/' },
  ], checked: CHECKED,
  tools: ['barcode-generator', 'gs1-barcode-cost-calculator', 'qr-code-for-packaging'], related: ['how-to-launch-a-sauce-brand-in-india', 'fda-nutrition-label-indian-exporters'],
};
