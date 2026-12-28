import { inject, data, gameKit, gameCss } from './_game-helpers.mjs';

const SRC = {
  gs1: ['GS1: does the barcode prefix show the country of origin?', 'https://support.gs1.org/support/solutions/articles/43000734188-does-the-gs1-prefix-first-3-digits-of-the-ean-13-barcode-number-show-the-country-of-origin-'],
  barcol: ['GS1 UK: what colour should a barcode be', 'https://gs1uk.org/knowledge-hub/barcodes/what-colour-should-a-barcode-be'],
  quiet: ['GS1 UK: what is a quiet zone', 'https://www.gs1uk.org/knowledge-hub/barcodes/what-is-a-quiet-zone'],
  fssai: ['FSSAI: Labelling and Display Regulations compendium, 4 December 2026', 'https://www.fssai.gov.in/docs/food-law/regulations/Comp_Labelling_Display_Version_IX_04_12_2026.pdf'],
  lm: ['Legal Metrology (Packaged Commodities) Rules 2011 (Khaitan & Co copy)', 'https://www.khaitanco.com/sites/default/files/2026-03/Legal%20Metrology%20%28Packaged%20Commodities%29%20Rules%202011.pdf'],
  net: ['US 21 CFR 101.7: net quantity (Cornell LII)', 'https://www.law.cornell.edu/cfr/text/21/101.7'],
  ing: ['US 21 CFR 101.4: ingredients (Cornell LII)', 'https://www.law.cornell.edu/cfr/text/21/101.4'],
  alg: ['FDA: food allergies, read the label', 'https://www.fda.gov/consumers/consumer-updates/have-food-allergies-read-label'],
  uk: ['GOV.UK: packaging and labelling of food', 'https://www.gov.uk/government/publications/packaging-and-labelling/packaging-and-labelling'],
  ukdate: ['GOV.UK: giving food information to consumers', 'https://www.gov.uk/guidance/food-labelling-giving-food-information-to-consumers'],
  emark: ['GOV.UK: packaged goods weights and measures', 'https://www.gov.uk/guidance/packaged-goods-weights-and-measures-regulations'],
  ric: ['ANSI: what resin codes mean', 'https://blog.ansi.org/ansi/resin-identification-codes-rics-astm-d7611/'],
  pao: ['HPRA Ireland: cosmetic product labelling', 'https://www.hpra.ie/regulation/cosmetics/labelling-and-claims/cosmetic-products-labelling'],
  barrier: ['Packaging Gateway: choosing barrier packaging', 'https://www.packaging-gateway.com/features/how-to-choose-the-right-barrier-packaging/'],
  print: ['Refine Packaging: choosing a printing method', 'https://refinepackaging.com/?p=6169'],
  grav: ['EcoPackables: digital and gravure pouches compared', 'https://www.ecopackables.com/blogs/news/pouches-digital-vs-gravure-printing'],
  finish: ['Packaging Digest: choosing a carton finish', 'https://www.packagingdigest.com/packaging-design/how-to-choose-the-right-finish-for-your-carton'],
  rigid: ['PackMojo: rigid box or folding carton', 'https://packmojo.com/blog/rigid-box-vs-folding-carton/'],
  bleed: ['3M: packaging dieline requirements (PDF)', 'https://multimedia.3m.com/mws/media/2619412O/global-packaging-dieline-requirements.pdf'],
  gloss: ['University of Wisconsin: print glossary', 'https://kb.wisc.edu/doitprint/glossary.php'],
  pms: ['Fujifilm: Pantone and CMYK compared', 'https://print-us.fujifilm.com/news-updates/pantone-vs-cmyk/'],
  de: ['Konica Minolta: what is ΔE', 'https://sensing.konicaminolta.eu/mi-en/colourblogtop/colour-blog/whatisdeltae'],
  corr: ['Fibre Box Association: what is corrugated', 'https://www.fibrebox.org/what-is-corrugated'],
  xr: ['X-Rite: colour consistency on packs', 'https://www.xrite.com/blog/cpg-color-accuracy-consistency'],
  srch: ['Attention, Perception, & Psychophysics (2024): colour and form in search', 'https://link.springer.com/article/10.3758/s13414-024-02899-2'],
};
// [level, question, right answer, wrong, wrong, wrong, why, source]
const BANK = [
  [0, 'A barcode number starts with 890. What does that tell you?', 'Which GS1 office gave out the number', 'The product was made in India', 'The product passed a quality check', 'The price band', 'The first digits show which GS1 member organisation issued the number. The product itself can be made anywhere.', 'gs1'],
  [0, 'Which barcode is safest to print?', 'Black bars on white', 'Red bars on white', 'White bars on black', 'Gold foil bars on cream', 'Scanners shine red light and look for contrast. Red bars vanish and reversed ones can’t be read.', 'barcol'],
  [0, 'You sell at ₹100. A shop wants a 20% margin on the selling price. What do you charge the shop, ignoring tax?', '₹80', '₹83.33', '₹120', '₹75', 'A margin is a share of the selling price. 20% of 100 is 20, so the shop pays 80.'],
  [0, 'Same shop, but now it wants a 25% mark-up on what it pays you. Shelf price is still ₹100. What does it pay?', '₹80', '₹75', '₹125', '₹77.50', 'Pay ₹80, add 25% of 80, and you reach ₹100. A 25% mark-up and a 20% margin are the same deal.'],
  [0, 'A triangle of arrows with a 5 inside is on a tub. What does it promise?', 'Only the type of plastic', 'It will be recycled', 'It’s made of recycled plastic', 'It can be reused five times', 'It’s a resin code: 5 is polypropylene. It says nothing about whether your town can recycle it.', 'ric'],
  [0, 'Which printing method usually suits a first run of 300 boxes?', 'Digital', 'Gravure', 'Flexo', 'Offset with five spot colours', 'Digital needs no plates, so you aren’t spreading a big set-up bill over 300 boxes.', 'print'],
  [0, 'Your chips go soft two weeks after packing. What’s the first suspect?', 'Moisture getting through the pack or seal', 'The colour of the ink', 'The size of the logo', 'Too much air in the design', 'Dry snacks soften when they take up water vapour. Check the film’s moisture barrier and the seal.', 'barrier'],
  [0, 'Your pack will be sold mainly on a phone app. What matters most?', 'The name reads at thumbnail size', 'A long story on the front', 'Six awards on the front', 'Very fine line drawing', 'On an app your pack is about the size of a stamp. If the name doesn’t read there, nothing else gets a chance.'],
  [0, 'A dieline is', 'the flat outline that shows where to cut and fold', 'the date a pack expires', 'a queue at the printer', 'the line under a logo', 'It’s the map of the pack laid flat. The artwork is placed on it before printing.'],
  [0, 'Which two dates must an Indian packed food show?', 'Date of making or packing, and use-by or expiry', 'Best before, and date of sale', 'Date of design, and date of printing', 'Only best before', '“Best before” is an optional extra in India. It can’t replace the use-by or expiry date.', 'fssai'],
  [0, 'In India, what sits around the green dot on vegetarian food?', 'A green square outline', 'Nothing', 'A green triangle', 'A white circle', 'The mark is a filled green circle inside a green-outlined square, on the front near the name.', 'fssai'],
  [0, 'You made 5,000 pouches at ₹6 and changed the recipe. The ingredient list is now wrong. What’s the honest cost?', '₹30,000 of pouches plus the reprint', 'Nothing, people don’t read it', 'Only the new artwork', 'Only the ink', '5,000 × ₹6 = ₹30,000 of packs you can’t use as they are. Lock the recipe before you print.'],
  [0, 'Which question should you answer before “what colour should it be?”', 'Who picks it up, where, and next to what', 'Which font is trending', 'Should the logo be bigger', 'Gloss or matte', 'A colour only stands out against its neighbours. You can’t choose it until you know who they are.'],
  [0, 'What is a “primary pack”?', 'The one that touches the product', 'The biggest box', 'The first design you made', 'The one the courier sees', 'The bottle, pouch or tube is primary. The carton around it is secondary, and the shipping box comes after that.'],
  [0, 'How many units do you sell to earn back a ₹60,000 design bill if you keep ₹12 on each?', '5,000', '500', '7,200', '50,000', '60,000 ÷ 12 = 5,000 units.'],
  [0, 'Which is usually cheaper to ship empty to your factory?', 'Folding cartons, because they travel flat', 'Rigid gift boxes', 'Both cost the same', 'It depends on the logo', 'Rigid boxes don’t collapse, so you pay to move air.', 'rigid'],
  [0, 'In people’s first glance at a crowded shelf, what guides them to an item most?', 'Its colour', 'Its small print', 'Its barcode', 'Its weight', 'In lab search tasks, knowing the colour helped people reach the right object faster than knowing its form.', 'srch'],

  [1, 'US food: where does the net weight go on a normal front panel?', 'In the bottom 30%', 'Next to the logo', 'Top left corner', 'Anywhere on the back', 'It goes in the bottom 30% of the front panel, in lines parallel to the base. Tiny panels of 5 square inches or less are let off.', 'net'],
  [1, 'US food: in what order do ingredients go?', 'Heaviest first', 'A to Z', 'Healthiest first', 'In the order you add them', 'Descending order by weight. Things at 2% or less can be grouped at the end.', 'ing'],
  [1, 'Which is the newest of the nine major US food allergens?', 'Sesame', 'Mustard', 'Soy', 'Celery', 'Sesame joined the list, with labelling needed from 1 January 2023.', 'alg'],
  [1, 'UK packed food: how should allergens appear?', 'Picked out inside the ingredient list', 'Only on the website', 'In a box on the lid', 'In red ink by law', 'They must stand out in the list, for example in bold. No particular colour is required.', 'uk'],
  [1, 'UK food: which two things must a shopper see without turning the pack?', 'Name of the food and net quantity', 'Price and barcode', 'Logo and slogan', 'Address and date', 'They have to be in the same field of vision. Drinks over 1.2% alcohol add their strength too.', 'ukdate'],
  [1, 'UK food: “use by” is for', 'foods that could be unsafe after the date', 'all foods', 'dry foods only', 'foods that lose their crunch', '“Use by” is about safety. Selling food past that date is a criminal offence. “Best before” is about quality.', 'ukdate'],
  [1, 'Your two-colour label becomes four spot colours. Ordered by offset, what changes?', 'More plates and set-up, so it costs more', 'Nothing', 'It gets cheaper', 'It must be printed on foil', 'In offset, every spot colour needs its own unit on the press and its own clean-up.', 'pms'],
  [1, 'You want 3,000 pouches in each of four flavours. Gravure or digital?', 'Digital, because there are no cylinders to pay for', 'Gravure, because it’s older', 'Gravure, because 3,000 is a huge run', 'Neither can print pouches', 'Gravure needs an engraved cylinder for each colour, and each flavour may need its own. It pays off on long runs.', 'grav'],
  [1, 'Which finish adds a separate step after printing?', 'Hot foil stamping', 'Water-based varnish on the press', 'Cold foil on the press', 'Plain black ink', 'Hot foil is stamped later with its own metal die. Cold foil and varnish can go on during the print run.', 'finish'],
  [1, 'Why does film lamination cost more than a varnish on the same box?', 'It’s an extra step after printing', 'It needs a designer', 'It’s always imported', 'It uses more ink', 'The printed sheets go through another machine to have the film stuck on.', 'finish'],
  [1, 'Shelf price is £2.40 with 20% VAT inside. What’s the price before VAT?', '£2.00', '£1.92', '£2.20', '£2.16', 'Divide by 1.20. Taking 20% off gives £1.92, which is the usual mistake.'],
  [1, 'A brand reorders its red pouch from a new printer. What should it send?', 'A colour reference and a signed sample', 'A phone photo', 'The words “same red”', 'A screenshot of the website', 'Each printer and material shifts colour. Measured values with a physical sample keep them close.', 'xr'],
  [1, 'You have five flavours. How should the packs relate?', 'Same layout, one clear thing changes', 'Five unrelated designs', 'Identical, with the flavour on the back', 'Different logos', 'Shoppers should spot the family first and the flavour second. If too much changes, you lose the block of colour on the shelf.'],
  [1, 'What does ℮ next to a weight mean?', 'Packed under the average quantity system', 'Made in Europe', 'Eco-friendly', 'Can be sold online', 'It’s the packer’s statement that the batch meets the average-weight rules. It’s voluntary.', 'emark'],
  [1, 'A face cream shows an open jar with 12M. It means', 'good for 12 months after opening', 'made 12 months ago', '12 ml inside', 'expires in December', 'The open-jar symbol gives the months of use after opening.', 'pao'],
  [1, 'Your case holds 24 packs and the shop sells 6 a week. How long does one case last?', 'Four weeks', 'Two weeks', 'Six weeks', 'A day', '24 ÷ 6 = 4. If your use-by date is close, a smaller case saves the shop from throwing stock away.'],
  [1, 'Which claim is safest to print?', 'One you can prove with a document today', 'One a rival is using', 'One your printer suggested', 'One that rhymes', 'If someone asks for proof, you need it on file. “Everyone else says it” isn’t proof.'],
  [1, 'Indian MRP: which wording is complete?', 'MRP ₹50.00 (incl. of all taxes)', 'Price ₹50', 'MRP ₹50 + GST', '₹50 only', 'It must be clear that it’s the maximum price and that all taxes are in it.', 'lm'],

  [2, 'What bleed does 3M’s packaging guide give as an example for paperboard?', '3 mm', '0.5 mm', '15 mm', 'None', '3 mm for paperboard and 8 mm for corrugated. Always check your own printer’s figure.', 'bleed'],
  [2, 'How should cut and crease lines be set up in the file?', 'Each type as its own named spot colour', 'All in plain black', 'As a flattened JPEG', 'In RGB', 'Separate spot colours let the printer pick out each line type and keep them out of the printed image.', 'bleed'],
  [2, 'What is trapping?', 'Spreading one ink slightly under its neighbour to hide gaps', 'Locking the file', 'Holding stock at customs', 'Sealing a pouch', 'Presses never line up perfectly. A small overlap stops white slivers showing.', 'gloss'],
  [2, 'What causes moiré?', 'Dot patterns meeting at a bad angle', 'Cheap paper', 'Too much varnish', 'Old software', 'When screens of dots clash you get an unwanted wavy pattern, often on photos of fabric.', 'gloss'],
  [2, 'A quiet zone on an EAN-13 at 100% size is at least', '3.63 mm left and 2.31 mm right', '1 mm all round', '10 mm left and right', 'Not needed', 'Uneven, and easy to forget when the code is squeezed into a corner.', 'quiet'],
  [2, 'Two printed reds measure ΔE 0.6 apart. Side by side, most people will', 'see no difference', 'see a clear difference', 'think one is orange', 'reject the batch', 'Under 1 is taken as invisible. Around 3 and above it’s clearly visible.', 'de'],
  [2, 'Which ink job can’t be done with CMYK alone?', 'A true metallic', 'A photo of a mango', 'A pale grey', 'A brown', 'Metallics and fluorescents sit outside what four process inks can make.', 'pms'],
  [2, 'You’re printing a pale yellow logo on brown kraft board. What do you ask for?', 'White ink underneath', 'More yellow', 'A bigger logo', 'Matte varnish', 'Inks are see-through, so the brown shows. A white base gives the yellow something to sit on.', 'xr'],
  [2, 'On a normal tuck-end carton, why might the top lid art sit upside down on the dieline?', 'It has to read properly once folded', 'Printers like it', 'To save ink', 'It’s a mistake every time', 'It depends which wall the lid hinges on. A lid hinged at the back often needs turning. Fold a paper copy to check.'],
  [2, 'Corrugated board gets its stacking strength when', 'the flutes stand upright', 'the flutes lie flat', 'the board is painted', 'the box is square', 'On end, the arches act like small columns.', 'corr'],
  [2, 'Which flutes give the best print surface for a retail box?', 'Small ones such as E and F', 'The biggest you can find', 'Any size prints the same', 'Flutes don’t affect print', 'Finer flutes give better graphics. Bigger ones give more cushioning and stacking strength.', 'corr'],
  [2, 'Aluminium foil is a superb barrier until', 'it gets pinholes or cracks from flexing', 'it’s printed', 'it meets paper', 'it’s cooled', 'Handling damage lets oxygen and moisture through.', 'barrier'],
  [2, 'India: front panel is 300 cm². Minimum height of the net quantity numerals?', '2.5 mm', '1 mm', '4 mm', '6 mm', 'From above 100 up to 500 cm², it’s 2.5 mm for normal printing.', 'lm'],
  [2, 'UK: minimum x-height of required text on a pack whose biggest side is 200 cm²?', '1.2 mm', '0.5 mm', '2 mm', '3 mm', 'It drops to 0.9 mm only when the largest surface is under 80 cm².', 'uk'],
  [2, 'You place a 900 pixel wide photo at 3 inches wide. What resolution prints?', '300 pixels per inch', '900 pixels per inch', '72 pixels per inch', '2,700 pixels per inch', '900 ÷ 3 = 300. Stretch it to 6 inches and you’re down to 150.'],
  [2, 'A round jar is 70 mm across. Roughly how long is a label that wraps all the way?', '220 mm', '140 mm', '70 mm', '350 mm', 'Pi times 70 is about 220 mm. Add a few millimetres for the overlap.'],
  [2, 'Small emboss, centred on the panel. What might save a separate press run?', 'Striking it while the box is die cut', 'Printing it twice', 'Using thinner board', 'Skipping the dieline', 'A small centred emboss can be struck in the cutting step. One near a crease needs its own run.', 'finish'],
];

function mount(out, h) {
  const K = gameKit(out, h, 'packaging-designer-quiz', 'Packaging quiz'), E = K.E, LV = ['New founder', 'Brand manager', 'Designer'], N = 15; let G;
  // 15 questions, mostly from the chosen level with a few from the next one over
  const pick = (lv, r) => { const by = [0, 1, 2].map(l => K.shuffle(BANK.filter(q => q[0] === l), r)), mix = [[11, 4, 0], [3, 9, 3], [0, 4, 11]][lv]; return mix.flatMap((n, l) => by[l].slice(0, n)).map(q => ({ q, o: K.shuffle([2, 3, 4, 5], r) })); };
  function home() {
    const c = K.link(), lv = c && /^[012]$/.test(c.opt) ? +c.opt : K.get('level', 0), b = K.get('best-' + lv, null);
    K.show(`<div class="gm-start"><div>${c ? `<p class="gm-dare">Your friend got ${c.score} of ${N}. Same questions for you.</p>` : ''}<h2>15 questions. How many will you get?</h2><p>Shelf, print, labels and a bit of money maths. You’ll see why after every answer, so you can’t really lose.</p><fieldset class="gm-opts"><legend>Pick your level</legend>${LV.map((t, i) => `<label><input type="radio" name="lv" value="${i}"${i === lv ? ' checked' : ''}><span>${t}</span></label>`).join('')}</fieldset><div class="gm-btns" style="margin-top:0"><button type="button" class="btn" data-go>Start the quiz</button>${b != null ? `<span class="note">Your best at this level: ${b} of ${N}</span>` : ''}</div></div><div class="qz-t" aria-hidden="true"><b>Which barcode won’t scan?</b><div>${['#000', '#ef4444'].map((c, i) => `<span><svg viewBox="0 0 100 60"><rect width="100" height="60" fill="#fff"/><g fill="${c}">${[14, 19, 27, 32, 40, 44, 53, 58, 66, 71, 79, 84].map((x, j) => `<rect x="${x}" y="8" width="${j % 3 ? 2.5 : 5}" height="44"/>`).join('')}</g></svg>${'AB'[i]}</span>`).join('')}</div></div></div>`, true);
    K.$('[data-go]').onclick = () => { const lv = +K.$('[name=lv]:checked').value, seed = c ? c.seed : K.seed(); K.set('level', lv); G = { lv, seed, dare: c, i: 0, ok: 0, run: 0, top: 0, log: [], q: pick(lv, K.rng(seed)) }; ask(); };
  }
  function ask() {
    const { q, o } = G.q[G.i];
    K.show(`<div class="gm-hud"><span>Question <b>${G.i + 1}</b> of ${N}</span><span>Right <b>${G.ok}</b></span></div><div class="qz-p" aria-hidden="true"><i style="width:${G.i / N * 100}%"></i></div><h2 tabindex="-1" data-f class="qz-q">${E(q[1])}</h2><div class="qz-o">${o.map((k, i) => `<button type="button" data-k="${k}"><b>${i + 1}</b><span>${E(q[k])}</span></button>`).join('')}</div><div data-why></div>`);
    K.$$('.qz-o button').forEach(b => { b.onclick = () => {
      const ok = b.dataset.k === '2'; K.$$('.qz-o button').forEach(x => { x.disabled = true; if (x.dataset.k === '2') x.classList.add('ok'); }); if (!ok) b.classList.add('no'); G.log.push([q[0], ok]); if (ok) { G.ok++; G.run++; G.top = Math.max(G.top, G.run); } else G.run = 0;
      const s = q[7] && SRC[q[7]]; K.$('[data-why]').innerHTML = `<div class="gm-why ${ok ? 'ok' : 'no'}"><p><b>${ok ? 'Right.' : 'Not quite.'}</b> ${E(q[6])}</p>${s ? `<p class="qz-s">Source: <a href="${s[1]}" target="_blank" rel="noopener">${E(s[0])}</a></p>` : ''}</div><div class="gm-btns"><button type="button" class="btn" data-next>${G.i < N - 1 ? 'Next question' : 'See your result'}</button></div>`;
      K.say((ok ? 'Right. ' : `Not quite. The answer is ${q[2]}. `) + q[6]); const n = K.$('[data-next]'); n.focus({ preventScroll: true }); if (n.getBoundingClientRect().bottom > innerHeight) n.scrollIntoView({ block: 'end', behavior: K.still ? 'auto' : 'smooth' }); n.onclick = () => { K.box.onkeydown = null; G.i++; G.i < N ? ask() : finish(); };
    }; });
    K.box.onkeydown = e => { const b = /^[1-4]$/.test(e.key) && K.$$('.qz-o button')[e.key - 1]; if (b && !b.disabled) b.click(); };
  }
  function finish() {
    const b = K.best(G.lv, G.ok), d = G.dare && +G.dare.opt === G.lv ? (G.ok > G.dare.score ? 'You beat your friend' : G.ok === G.dare.score ? 'Level with your friend' : 'Your friend did better') : '', T = G.ok >= 13 ? ['Print-ready', 'You could run a press check on your own.'] : G.ok >= 10 ? ['Shelf-ready', 'You know your packs. A few print terms to brush up on.'] : G.ok >= 6 ? ['Second proof', 'Good base. The answers you missed are the ones that cost money.'] : ['First sketch', 'Everyone starts here. Play again and watch how fast it climbs.'];
    const bars = [0, 1, 2].map(l => { const a = G.log.filter(x => x[0] === l), k = a.filter(x => x[1]).length; return a.length ? { label: LV[l] + ' questions', text: `${k} of ${a.length}`, v: k / a.length, c: ['#fde047', '#38bdf8', '#f33fab'][l] } : 0; }).filter(Boolean);
    K.result({ kicker: d || (b.win ? 'New best' : 'Your result'), big: `${G.ok} of ${N}`, line: `${T[0]}. ${T[1]} Longest run: ${G.top}.`, bars, bg: '#38bdf8', seed: G.seed, score: G.ok, opt: String(G.lv), onAgain: home, html: `<div class="gm-bars">${bars.map(x => `<div><span>${x.label}<b>${x.text}</b></span><i><u style="width:${x.v * 100}%;background:${x.c}"></u></i></div>`).join('')}</div>`, share: `I got ${G.ok} of ${N} on the packaging quiz (${LV[G.lv]} level). Verdict: ${T[0]}.`, dare: 'Same questions, your turn' });
  }
  home();
}

export default {
  slug: 'packaging-designer-quiz', short: 'Packaging design quiz', card: '15 questions on print, labels and shelves, at three levels, with the reason after each one.',
  group: 'play', region: ['any'], color: 'white', wide: true, form: false, inputs: [],
  title: 'Packaging Design Quiz: 15 Questions With Answers',
  desc: 'Free packaging design quiz with answers explained. Pick founder, brand manager or designer level and test what you know about print, labels and barcodes.',
  h1: ['Packaging design', 'quiz.'],
  intro: 'Pick your level and see where you stand. Every answer comes with the reason, and a source where one’s needed.',
  style: gameCss + `.qz-p{height:12px;border:3px solid #000;background:#fff;margin:-4px 0 18px}.qz-p i{display:block;height:100%;background:var(--pink)}.gm .qz-q{text-transform:none;font-size:clamp(22px,2.4vw,31px);line-height:1.2;max-width:30em}.qz-o{display:grid;gap:12px;margin-top:18px;max-width:860px}@media(min-width:768px){.qz-o{grid-template-columns:1fr 1fr}}
.qz-o button{display:grid;grid-template-columns:34px minmax(0,1fr);gap:12px;align-items:center;text-align:left;border:3px solid #000;background:#fff;padding:11px 14px;min-height:62px;font:700 16.5px/1.35 "Plus Jakarta Sans",sans-serif;color:#000;cursor:pointer}.qz-o button:hover:not(:disabled){box-shadow:4px 4px 0 #000}.qz-o button b{display:grid;place-items:center;width:34px;height:34px;border:2px solid #000;background:#f1f5f9;font-weight:800}.qz-o .ok{background:var(--lime)}.qz-o .no{background:var(--rose)}[data-why] .gm-why{max-width:860px}.qz-s{font-size:14.5px}.qz-s a{font-weight:700}
.qz-t{border:3px solid #000;background:var(--sun);padding:22px;color:#000}.qz-t b{font-size:20px;font-weight:800}.qz-t>div{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:14px;font-weight:800}.qz-t svg{display:block;width:100%;border:3px solid #000;margin-bottom:6px}`,
  mount: inject(mount, gameKit, data('SRC', SRC), data('BANK', BANK)),
  learn: `<h2>What the quiz covers</h2>
<p>There are ${BANK.length} questions in the bank and you get 15 at a time, mostly from the level you pick. They come from the arguments that happen on real packaging jobs: which date to print, why the red came back orange, whether foil is worth it, and who keeps what from the shelf price.</p>
<h3>New founder</h3>
<p>The basics before you spend money. Margin and mark-up, barcodes, dates, and why 300 boxes and 30,000 boxes shouldn’t be printed the same way.</p>
<h3>Brand manager</h3>
<p>Label rules in India, the US and the UK, plus what makes a print quote go up. Every extra spot colour, foil or film is a step somebody has to do.</p>
<h3>Designer</h3>
<p>File set-up, bleed, trapping, white ink, flutes and colour measurement. If you’re preparing for a packaging design interview, this is the level to practise on.</p>
<h2>Three answers people miss most often</h2>
<p>We’d bet on these. First, the barcode prefix doesn’t tell you where a thing was made. Second, the number in the little triangle names the plastic and doesn’t say it’ll be recycled. Third, taking 20% off a price isn’t the same as removing 20% tax. On £2.40, one gives £1.92 and the other gives £2.00, and only £2.00 is right.</p>
<h2>How to use it with a team or a class</h2>
<ol><li>One person plays and presses “Copy result”.</li><li>Send that link round. Everyone who opens it gets the same 15 questions.</li><li>Talk about the ones that split the room. That’s where the learning is.</li></ol>
<p>If the folding question caught you out, try the <a href="{{root}}tools/fold-the-box-puzzle">box folding test</a>. If it was labels, go to <a href="{{root}}tools/spot-the-label-mistake">spot the label mistake</a>.</p>`,
  faqs: [['Do I need to be a designer to play?', 'No. The first level is written for someone launching their first product. If you’ve ever argued about a label, you’ll manage.'], ['Will I get the same questions again?', 'Some of them. Each game draws a new mix, so you’ll meet new ones for a few rounds. A challenge link always repeats the same 15.'], ['Do the answers apply in every country?', 'Print and maths questions do. Label questions name the country they’re about, and each one links to its source.'], ['Do I get a certificate?', 'You get a result card you can save as an image. It’s for fun and isn’t a qualification.']],
  sources: Object.values(SRC).map(([name, url]) => ({ name, url })), checked: '29 December 2026',
  related: ['fold-the-box-puzzle', 'spot-the-label-mistake', 'colour-memory-shelf'],
  cta: ['Got a packaging question that isn’t here?', 'Bring it to a free call. We’ll give you a straight answer, even if it’s “don’t spend that yet”.'],
};
