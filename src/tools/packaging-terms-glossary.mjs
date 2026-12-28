import { DAY, ex, LISTCSS, filterMount, filterUpdate } from './_kit-helpers.mjs';
const P = '#f33fab', Y = '#fde047', G = '#bef264', S = '#38bdf8', R = '#fb7185';
const svg = (l, s, h = 100) => `<svg viewBox="0 0 160 ${h}" role="img" aria-label="${l}" fill="none" stroke="#000" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
const t = (x, y, s, z = 11) => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans,sans-serif" font-size="${z}" font-weight="700" fill="#000" stroke="none">${s}</text>`;
const wave = (y, a, n) => { let d = `M8 ${y}`; const w = 100 / n; for (let i = 0; i < n; i++) d += `q${w / 4} ${-a} ${w / 2} 0t${w / 2} 0`; return `<path d="${d}"/>`; };
const PIC = {
  bleed: svg('Bleed runs outside the cut line, the safe area sits inside it', `<rect x="6" y="6" width="100" height="88" fill="${P}" stroke="none"/><rect x="16" y="16" width="80" height="68" fill="#fff"/><rect x="26" y="26" width="60" height="48" stroke-dasharray="4 4" stroke-width="2"/>${t(112, 14, 'bleed')}${t(112, 34, 'cut line')}${t(112, 54, 'safe area')}`),
  flute: svg('Three wave heights: B flute 3 mm, E flute 1.5 mm, F flute 1 mm', `<path d="M8 10h100M8 34h100"/>${wave(22, 22, 8)}<path d="M8 52h100M8 64h100"/>${wave(58, 11, 14)}<path d="M8 82h100M8 90h100"/>${wave(86, 7, 20)}${t(114, 26, 'B 3 mm')}${t(114, 62, 'E 1.5 mm')}${t(114, 90, 'F 1 mm')}`),
  tuck: svg('A carton with a flap that tucks into the top', `<path d="M40 40h60v52H40Z" fill="${Y}"/><path d="m100 40 22-14v52l-22 14"/><path d="m40 40 22-14h60"/><path d="M40 40 34 14h60l6 26" fill="#fff"/><path d="M36 20q30-14 56-6"/>`),
  crash: svg('Four bottom flaps that lock into each other', `<path d="M20 10h120v80H20Z"/><path d="M20 10 62 50 20 90M140 10 98 50l42 40" fill="${G}"/><path d="M62 50h36M80 10v80" stroke-dasharray="5 5" stroke-width="2"/>`),
  gusset: svg('A stand-up pouch with a folded base that opens out', `<path d="M46 8h68v72q-34 18-68 0Z" fill="${S}"/><path d="M46 80q34-22 68 0" /><path d="M46 20h68" stroke-dasharray="3 4" stroke-width="2"/>${t(120, 24, 'zip')}${t(120, 84, 'gusset')}`),
  side: svg('A bag with folds down both sides', `<path d="M50 8h50v84H50Z" fill="${Y}"/><path d="m100 8 14 8v76H100M50 8l-14 8v76h14M107 12v80M43 12v80"/>`),
  stick: svg('A thin stick pack beside a square sachet', `<rect x="26" y="8" width="18" height="84" fill="${R}"/><path d="M26 16h18M26 84h18" /><rect x="76" y="24" width="56" height="60" fill="#fff"/><rect x="83" y="31" width="42" height="46" fill="${R}" stroke-width="2"/>${t(48, 52, 'stick')}`),
  quiet: svg('Barcode with empty space on both sides', `<rect x="6" y="14" width="148" height="66" stroke-dasharray="4 4" stroke-width="2"/><path d="M40 20v54M46 20v54M56 20v54M61 20v54M72 20v54M84 20v54M90 20v54M102 20v54M107 20v54M120 20v54" stroke-width="4" stroke-linecap="butt"/><path d="M10 48h20M150 48h-20" stroke="${P}"/>${t(48, 95, 'keep both ends empty')}`),
  trap: svg('Two colours meeting with a gap, and with a small overlap', `<g stroke="none"><rect x="6" y="14" width="30" height="50" fill="${S}"/><rect x="39" y="14" width="30" height="50" fill="${Y}"/><rect x="90" y="14" width="33" height="50" fill="${S}"/><rect x="123" y="14" width="30" height="50" fill="${Y}"/><rect x="119" y="14" width="7" height="50" fill="#3f8f3a"/></g>${t(16, 84, 'gap shows')}${t(98, 84, 'trapped')}`),
  over: svg('A circle printed over a square, and a circle knocked out of it', `<rect x="8" y="10" width="60" height="60" fill="${Y}"/><circle cx="38" cy="40" r="18" fill="#2f9e6e" stroke="none"/><rect x="92" y="10" width="60" height="60" fill="${Y}"/><circle cx="122" cy="40" r="18" fill="${S}" stroke="none"/>${t(12, 90, 'overprint')}${t(94, 90, 'knockout')}`),
  reg: svg('Colours lined up, and colours shifted', `<g stroke="none" font-size="0"><circle cx="38" cy="40" r="24" fill="${P}"/><circle cx="38" cy="40" r="15" fill="${Y}"/><circle cx="118" cy="40" r="24" fill="${P}"/><circle cx="118" cy="40" r="15" fill="#fff"/><circle cx="124" cy="44" r="15" fill="${Y}"/></g>${t(16, 86, 'in register')}${t(104, 86, 'shifted')}`),
  emboss: svg('Raised surface is embossed, sunken is debossed', `<path d="M6 40h20q6-24 14-24t14 24h16v14H54q-6-22-14-22t-14 22H6Z" fill="${G}"/><path d="M88 30h18q6 24 14 24t14-24h18v14h-18q-6 22-14 22t-14-22H88Z" fill="${G}"/>${t(16, 84, 'emboss')}${t(98, 84, 'deboss')}`),
  lam: svg('Layers of a pouch: print film, foil, sealing film', `<path d="M10 24h84l14-10H24Z" fill="${S}"/><path d="M10 48h84l14-10H24Z" fill="#cbd5e1"/><path d="M10 72h84l14-10H24Z" fill="${Y}"/>${t(112, 22, 'print film')}${t(112, 46, 'barrier')}${t(112, 70, 'seal')}`, 84),
  neck: svg('Bottle neck showing the outside width of the thread', `<path d="M58 92V74q0-10 8-14V20h28v40q8 4 8 14v18" fill="${S}"/><path d="M62 28h36M62 38h36M62 48h36"/><path d="M62 10h36M62 6v8M98 6v8" stroke="${P}"/>${t(106, 14, 'width')}${t(106, 42, 'thread')}`),
  tiers: svg('A bottle inside a carton inside a shipping box', `<path d="M62 14h92v80H62Z" fill="${Y}"/><path d="M76 34h50v60H76Z" fill="#fff"/><path d="M92 52h16v6q6 4 6 10v26H86V68q0-6 6-10Z" fill="${P}"/>${t(4, 28, 'transport')}${t(4, 58, 'secondary')}${t(4, 86, 'primary')}`),
  dots: svg('A tint made of small and large dots', [0, 1, 2, 3, 4, 5, 6].map(i => [0, 1, 2, 3].map(j => `<circle cx="${16 + i * 21}" cy="${16 + j * 21}" r="${1.6 + i * 1.45}" fill="#000" stroke="none"/>`).join('')).join(''), 96),
};
// term | meaning | picture
const T = `Aseptic pack|Food and pack are sterilised separately, then joined in a clean space. That’s how long-life milk sits on a shelf without a fridge.
Barrier|How well a pack keeps out moisture, air, light or smell. Chips need a strong one. Atta needs less.
Batch code|The number that says which production run a pack came from. If something goes wrong, you recall one batch instead of everything.
Blank|A box that’s been cut and creased but not folded or glued yet. It arrives flat.
Bleed|Colour that runs past the cut line, so a slightly wobbly cut doesn’t leave a white edge. Often about 3 mm.|bleed
Blister pack|A clear plastic bubble sealed to a card or foil. Tablets, batteries, toothbrushes.
Block-bottom pouch|Also called flat-bottom. Five printed panels and a base like a box, so it stands up very straight. Costs more than a doypack.
Blow moulding|Air pushes hot plastic against a mould to make a hollow bottle.
BOPP|A clear, crisp polypropylene film stretched both ways. It’s the crackly outside of many snack packs.
Bottle finish|The top of a bottle neck, where the cap grips. Two numbers, such as 28/410, tell you the width and thread style.|neck
Burst strength|How much pressure board takes before it breaks. You’ll see it on shipping box quotes.
Caliper|Thickness of board or paper. Two boards can weigh the same and feel quite different.
Carton|A printed box made of thin board, like a cereal box. In India people also say carton for the big brown one, so ask.
Case pack|How many selling units go in one shipping box. Shops order by the case.
Child-resistant closure|A cap made hard for small children to open. Medicines and some cleaning products need one.
Clamshell|A hinged plastic or pulp pack that shuts on itself. Berries, burgers.
CMYK|The four standard printing inks: cyan, magenta, yellow, black. Bright neon colours can’t be mixed from them.
Coated board|Board with a smooth, white, clay-like surface. Colours look sharper than on uncoated.
Cold seal|Glue that sticks to itself under pressure without heat. Used on chocolate, which would melt.
Colour proof|A sample print you approve for colour before the full run.
Compostable|It breaks down in compost under set conditions. Industrial and home are two different tests.
Copacker|A factory that makes or packs your product for you. Also called a contract packer or, in India, a third-party manufacturer.
Corrugated board|Wavy paper glued between flat sheets. The brown shipping box.
Crash-lock base|A glued box bottom that pops into place when you open it. Fast to pack and good for heavier jars.|crash
Crease|A pressed line that helps board fold cleanly. Skip it and the print cracks.
Cylinder|The engraved metal roller used in gravure. You pay for one per colour, so changing artwork later isn’t cheap.
Deboss|A design pressed down into the surface.|emboss
Delamination|When the glued layers of a pouch come apart. It looks like bubbles or wrinkles.
Die|The shaped blade that cuts a box, label or window.
Dieline|The flat outline drawing showing where a pack is cut, folded and glued. Always get it from your printer.
Digital printing|Printing with no plates. Good for short runs and lots of versions. Costs more per piece in big numbers.
Dot gain|Ink dots spread when they land, so pictures print darker than on screen.
Doypack|A stand-up pouch with a folded base. The name began as a brand and people now use it for any stand-up pouch.|gusset
Drop test|Dropping a packed box from a set height to see what survives. Do it before your courier does.
Emboss|A design raised above the surface. You can feel it with a thumb.|emboss
EPR|Extended producer responsibility. Rules that make brands pay for, or prove, what happens to their packs after use.
EVOH|A thin plastic layer that’s very good at blocking oxygen. Found inside sauce pouches and ketchup bottles.
Fill weight|How much product goes in. Sets the pack size and the net weight on the label.
Fin seal|A seal where two inside faces meet and stick out like a fin. The line down the back of a chips packet.
Flexible packaging|Anything that bends: pouches, sachets, wraps and films.
Flexo|Printing from soft raised plates on to film, paper or board. The everyday method for labels, bags and corrugated.
Flute|The wavy layer in corrugated board. Smaller waves print better and bigger waves cushion better.|flute
Foil stamping|Shiny metal foil pressed on with a hot die. It’s decoration and doesn’t protect the food.
Folding carton|Same as a carton: thin printed board, sent flat, folded at packing.
Form fill seal|A machine that turns a roll of film into a pack, fills it and seals it in one go. Runs up and down (VFFS) or flat (HFFS).
Four-side seal|A flat packet sealed on all four edges, like a sauce sachet.
Frangible seal|A weak seal made to break when squeezed, to keep two things apart until use.
Gang run|Several jobs printed on one sheet to share the cost. Cheaper, with less control over colour.
Glue flap|The strip of a box that gets glued. Keep ink and varnish off it.
Gravure|Printing from engraved cylinders. Lovely quality on long pouch runs, high set-up cost.
Grain direction|The way fibres lie in board. Fold along the grain and it’s clean. Fold across it and it can crack.
GSM|Grams per square metre. The weight of paper or board. Heavier usually means stiffer, but not always.
GTIN|The product number under a barcode, issued by GS1. One for each flavour and size.
Gusset|A fold in the side or base that opens out to give a bag more room.|side
Halftone|A picture broken into dots of different sizes, so a few inks can look like many shades.|dots
Hang hole|The slot that lets a pack hang on a shop hook. Round or sombrero-shaped.
Headspace|The empty gap between product and lid or seal. Too little and it won’t seal. Too much and people feel cheated.
Heat seal|Melting two plastic faces together with hot bars.
Hot fill|Filling while the food is still hot, which helps keep it safe. The pack has to take the heat without buckling.
In-mould label|A label placed in the mould so it becomes part of the tub. No edges to peel. Common on ice cream.
Induction seal|The foil disc under a cap, sealed on by a magnetic field. Shows if someone opened it.
Injection moulding|Pushing melted plastic into a closed mould. Caps, tubs, jars.
Inner|A smaller pack inside a shipping box, such as a sleeve of twelve sachets.
Kiss cut|A cut through the sticker but not the backing sheet, so it peels off easily.
Knockout|Removing the colour underneath so the top one prints on clean white. The opposite of overprint.|over
Kraft|Strong brown paper from wood fibre. It looks natural, but the food may still sit against a plastic layer.
Laminate|Two or more films or papers bonded together, each doing its own job.|lam
Lead time|Days between your final yes and packs arriving. Ask if it counts working days.
Leaflet label|A label that opens like a little booklet. Useful when five languages won’t fit.
Lidding film|The peel-off film on a tub or tray.
Mandrel|The rod a tube or label is wrapped around while it’s made.
Matte finish|A flat, non-shiny surface. Feels soft and shows scratches more on dark colours.
MDPE, LDPE, HDPE|Three kinds of polythene, from soft to stiff. Bags and seals use the soft one, shampoo bottles the stiff one.
Metallised film|Plastic film with a whisper-thin metal coat. Shiny and protective, with far less metal than foil.
Modified atmosphere|Swapping the air in a pack for another gas mix, so food keeps longer. The puff in a bag of chips is usually nitrogen.
Mono-material|A pack made from one family of plastic instead of several, so it has a better chance of being recycled.
MOQ|Minimum order quantity. The smallest run a supplier will take, often counted for each design.
Mould cost|What you pay once to make a custom bottle or cap shape. Check who owns the mould.
MVTR|How much moisture gets through a film in a day. Lower is better for crisp things.
Net quantity|The weight or volume of the product alone, without the pack.
Offset printing|Ink goes from a plate to a rubber sheet to the board. Fine detail. The usual choice for cartons.
OTR|How much oxygen gets through a film in a day. Matters for nuts, coffee and oily snacks.
Overprint|Printing one ink on top of another without removing what’s below. Handy for black text, a disaster for white.|over
Pallet|The wooden or plastic platform boxes are stacked on. Size your shipping box to fit one without gaps.
Pantone|A numbered system of ready-mixed inks, so a colour can be asked for by name anywhere.
Peelable seal|A seal that opens by hand without tearing the pack.
PET|Clear, tough plastic. Water bottles and the printed outer layer of many pouches.
Pillow pack|A simple bag with one seal down the back and one at each end. Most chips.
Plate|The surface that carries the image in flexo or offset. One for each colour.
PP|Polypropylene. Handles heat well, so it’s used for microwave tubs and caps.
Pre-press|Everything done to a file between “approved” and “printing”.
Primary packaging|The pack that touches the product.|tiers
Principal display panel|The side a shopper is most likely to see. Many label rules are written around it.
Quiet zone|The empty space each side of a barcode. Scanners need it to find the start.|quiet
Refill pack|A lighter pack used to top up a bottle or jar the customer already owns.
Registration|How well the colours line up. Bad registration looks like a blurry shadow.|reg
Retort pouch|A pouch tough enough to be pressure-cooked after filling. Ready-to-eat dal and curry.
Rigid box|Thick grey board wrapped in printed paper. Phones and gift sets. Doesn’t fold flat, so it costs more to ship.
RSC|Regular slotted container. The ordinary brown box with four flaps top and bottom.
Sachet|A small flat packet for one use. Shampoo, ketchup.|stick
Score|A part-cut or pressed line for folding or tearing.
Secondary packaging|The pack around the first one, such as the carton around a jar.|tiers
Shelf-ready pack|A shipping box that opens into a display tray, so staff put the whole thing on the shelf.
Shelf wobbler|A small sign on a springy strip that sticks out from the shelf.
Shrink sleeve|A printed plastic tube that shrinks with heat to hug the bottle. Art looks squashed on the flat file on purpose.
Slip|How easily film slides. Too little and packs jam on the line. Too much and stacks fall over.
Soft-touch|A velvety coating or film. Feels expensive and marks easily.
Spot colour|One ink mixed in advance, instead of being built from CMYK. Used for brand colours that have to match.
Spot UV|Shiny varnish on chosen parts only. Works best over matte.
Spout pouch|A pouch with a screw cap. Baby food, energy gels, refills.
Stick pack|A thin tube-shaped sachet. Uses less film than a flat one for the same powder.|stick
Substrate|Whatever you’re printing on. Paper, film, board, glass.
Tamper-evident|A feature that shows if the pack has been opened, like a ring that snaps.
Tare weight|The weight of the empty pack.
Tear notch|The little nick that starts a clean tear.
Tertiary packaging|Boxes, wrap and pallets for transport. Shoppers never see it.|tiers
Thermoforming|Heating a plastic sheet and pulling it into a mould. Biscuit trays and yogurt pots.
Total ink coverage|All four ink percentages added up. Go over the printer’s limit and it won’t dry.
Trapping|Making neighbouring colours overlap a hair, so no white gap shows if the print shifts.|trap
Tuck-end box|A carton with flaps that tuck in at the top and bottom. The simplest box there is.|tuck
Uncoated board|Board with no smooth coat. Colours sink in and look softer.
Unit carton|The printed box around one item.
UPC, EAN|The common shop barcodes: 12 digits mostly in North America, 13 nearly everywhere else.
Vacuum pack|Air sucked out before sealing. Paneer, coffee bricks, meat.
Varnish|A clear coat over the print, for shine or to stop scuffing.
Void fill|Paper, pillows or peanuts that stop things rattling in a shipping box.
Web|A long roll of film or paper running through a press, as opposed to single sheets.
White ink|Printed under other colours on clear or metallic film. Without it, colours go see-through.
Window|A clear area that lets people see the product. Also lets light in, which ages oily food.
Wrap-around label|One label that goes right round a bottle or can and overlaps itself.
Zip lock|A press-to-close strip. Keeps an opened pack usable and adds to the cost.`.split('\n').map(l => l.split('|')).sort((a, b) => a[0].localeCompare(b[0], 'en', { sensitivity: 'base' }));
const letters = [...new Set(T.map(x => x[0][0].toUpperCase()))], shown = new Set(), pics = new Set(T.map(x => x[2]).filter(Boolean));
const entry = ([w, d, p]) => { const pic = p && !shown.has(p) ? (shown.add(p), `<div class="gp">${PIC[p]}</div>`) : ''; return `<div class="it g${pic ? ' has' : ''}"><dt>${ex(w)}</dt><dd>${ex(d)}${pic}</dd></div>`; };
export default {
  slug: 'packaging-terms-glossary', short: 'Packaging terms glossary', card: `${T.length} packaging and print words in plain language, with ${pics.size} small drawings.`,
  group: 'kit', region: ['any', 'in', 'us', 'uk', 'eu', 'gulf'], color: '', wide: true,
  title: 'Packaging Glossary: Terms Explained With Drawings',
  desc: `${T.length} packaging and printing terms in plain words, from bleed and dieline to MVTR and gusset, with ${pics.size} simple drawings. Search or jump to a letter.`,
  h1: ['Packaging terms,', 'in plain words.'],
  intro: 'Your printer says “knockout”, your pouch supplier says “MVTR”, and nobody stops to explain. Type the word here.',
  inputs: [{ legend: 'Find a word', fields: [{ id: 'q', label: 'Search', type: 'text', value: '', placeholder: 'Try pouch, seal or barcode' }] }],
  mount: filterMount, update: filterUpdate,
  style: LISTCSS + `.tool.wide fieldset{max-width:520px}.jump{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 28px}.prose .jump a{display:grid;place-items:center;min-width:40px;height:40px;border:2px solid #000;background:#fff;text-decoration:none;font-weight:800;color:#000}.prose .jump a:hover{background:var(--lime)}.gl{margin:0;columns:3 330px;column-gap:40px}.gr>h2{border-bottom:4px solid #000;padding-bottom:4px;margin:30px 0 4px!important;scroll-margin-top:110px}.g{break-inside:avoid;padding:12px 0;border-bottom:2px solid #e2e8f0}.g dt{font-weight:800;color:#000;font-size:18px}.g dd{margin:2px 0 0;font-size:16px;line-height:1.5}.gp svg{display:block;width:100%;max-width:230px;margin:10px 0 4px;background:#fff}`,
  learn: `<nav class="jump" aria-label="Jump to a letter">${letters.map(l => `<a href="#l-${l}">${l}</a>`).join('')}</nav>
${letters.map(l => `<section class="gr"><h2 id="l-${l}">${l}</h2><dl class="gl">${T.filter(x => x[0][0].toUpperCase() === l).map(entry).join('')}</dl></section>`).join('\n')}
<div class="np prose"><h2>Ten words to know before you call a supplier</h2>
<p>You don’t need all ${T.length}. If you’re getting your first quote for a pouch or box, learn these: <b>MOQ, dieline, laminate, barrier, GSM, plate, cylinder, bleed, lead time</b> and <b>batch code</b>. They cover how many you’re forced to buy, what it’s made of, how it’s printed and when it turns up.</p>
<p>A useful sentence to send: “What’s your MOQ per design, is that flexo or gravure, are plates or cylinders extra, and what’s the lead time after I approve the proof?” You’ll sound like someone who has done this before, and the quotes you get back will be easier to compare.</p>
<h2>Words that mean different things to different people</h2>
<p>Carton is the worst. A designer means the printed box, a transporter means the big brown one. “Matte” can be a film, a varnish or an uncoated board. “Recyclable” can mean anything at all. When a word matters to the price, ask for a sample or a photo with it.</p></div>`,
  faqs: [['What’s the difference between flexo, offset and gravure?', 'Flexo uses soft raised plates and suits labels, bags and pouches. Offset uses flat plates and suits cartons. Gravure uses engraved cylinders, costs the most to set up and pays off on very long pouch runs.'], ['What’s the difference between primary, secondary and tertiary packaging?', 'Primary touches the product, like a jar. Secondary goes around it, like the jar’s carton. Tertiary moves it, like the shipping box and pallet.'], ['Is a dieline the same as artwork?', 'No. The dieline is the empty outline with cuts and folds. Artwork is what you design on top of it. They travel in the same file on separate layers.']],
  sources: [{ name: 'GWP: packaging terms and definitions', url: 'https://www.gwp.co.uk/guides/packaging-terminology-terms-definitions/' }, { name: 'GWP: corrugated flute sizes', url: 'https://www.gwp.co.uk/guides/corrugated-board-grades-explained/' }, { name: 'Sonoco: glossary of packaging terms', url: 'https://www.sonoco.com/insights/packaging-101-glossary-packaging-terms' }, { name: 'Refine Packaging: packaging definitions', url: 'https://refinepackaging.com/blog/packaging-definitions-glossary/' }],
  checked: DAY, disclaimer: 'Definitions are in our own words. The sources above were used to check some of them and the flute sizes.',
  related: ['print-ready-file-checklist', 'recycling-symbol-guide', 'dieline-generator', 'pouch-size-calculator'],
  cta: ['Rather not learn all this?', 'Fair enough. Tell us what you’re packing and we’ll explain the choices without the jargon.'],
};
