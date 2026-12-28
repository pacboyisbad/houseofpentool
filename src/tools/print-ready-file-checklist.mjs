import { DAY, CHECKCSS, checks, checkMount, checkUpdate } from './_kit-helpers.mjs';
const F = 'data-how="flexo"', O = 'data-how="offset"', D = 'data-how="digital"', FD = 'data-how="flexo digital"', OD = 'data-how="offset digital"', FO = 'data-how="flexo offset"';
const G = [
  ['Before you open the file', [
    ['die', 'The dieline came from this printer, for this job', 'Not last year’s, not a template from the internet. Check the date and the finished size in mm.'],
    ['spec', 'You have the printer’s own spec sheet', 'Their numbers beat any number on this page. Ask for bleed, smallest type, ink limit and file type in one email.'],
    ['view', 'You know if the dieline shows the inside or the outside', 'Get this wrong and the whole box prints mirrored on the grey side.', O],
    ['wind', 'You know which way the roll unwinds', 'Labels and pouch film can come off the roll head first, foot first or sideways. Your packing line only likes one.', FD],
    ['surf', 'Printed on the surface or in reverse behind clear film?', 'Most laminated pouches print in reverse on the inside of the top layer. The printer usually flips it, so send it reading normally unless they say otherwise.', F],
  ]],
  ['Size, bleed and safe space', [
    ['one', 'The artwork is at 100% scale', 'Measure one panel on screen against the dieline.'],
    ['bleed', 'Colour runs past the cut line on every edge', 'Quad’s carton spec asks for 0.125 inch (about 3 mm), and more on dust flaps. Labelprint24 asks for at least 2 mm.', O],
    ['bleedd', 'Colour runs past the label edge', 'OnlineLabels asks for 1/8 inch (about 3 mm). Avery’s printed labels ask for 1/16 inch (about 1.6 mm).', D],
    ['bleedf', 'Colour runs into the seals the way the supplier wants', 'Sealed Air’s pouch guide runs ink 1/8 inch into the seal and keeps words and pictures 1/4 inch clear of it.', F],
    ['safe', 'No words or logos hug a cut, fold or seal', 'Keep at least 2 to 3 mm away. Cutting moves a little on every machine.'],
    ['zip', 'Zip, tear notch and hang hole are marked, with nothing important under them', 'Fill a sample pouch and look at it standing up. The bottom gusset curves away and hides text.', F],
    ['glue', 'Glue flap has no ink or varnish where the glue goes', 'Glue doesn’t stick well to varnish. Let colour run about 3 mm on to the flap so no white line shows.', O],
    ['folds', 'Artwork that crosses a fold still lines up', 'Print it on paper, cut it, fold it. Ten minutes well spent.', O],
  ]],
  ['Colour and ink', [
    ['cmyk', 'Everything is CMYK or a named spot colour', 'No leftover RGB pictures. Bright screen greens and pinks will go duller, so look at a print, not the laptop.'],
    ['spot', 'Spot colours are real, named once and counted', '“Pantone 211 C” and “Pantone 211 CVC” print as two separate inks. Delete unused swatches.', FO],
    ['spotd', 'You know how spot colours will be matched', 'Many digital presses print them as the nearest CMYK mix. Ask for a sample if your brand colour is fussy.', D],
    ['tac', 'Total ink stays under the printer’s limit', 'Quad allows 300% on coated board and 260% on uncoated. Too much ink dries slowly and rubs off.', O],
    ['tacf', 'Total ink stays under the printer’s limit', 'Quad’s flexo sheet says 300%. Film doesn’t absorb anything, so heavy ink is a drying problem.', F],
    ['blk', 'Small black text is 100% K only', 'Four-colour black text looks fuzzy the moment one plate shifts.'],
    ['rich', 'Large black areas use the printer’s rich black mix', 'Plain K looks grey over a full panel. Ask for their recipe.', OD],
    ['white', 'White ink is its own layer and its own spot colour', 'You need it behind colours on clear or metallic material. Each printer wants its own name for it, such as White_Ink at SinaLite or HPI-White at Avery.', FD],
    ['choke', 'White sits slightly inside the colour above it', 'Otherwise a white halo peeks out. Sealed Air’s pouch guide pulls it in by 1/16 inch.', F],
    ['trap', 'Someone has agreed who does the trapping', 'Usually the printer. Touching colours need a small overlap: 0.010 inch on Quad’s flexo sheet, 0.003 inch on their offset one.', FO],
    ['dot', 'Gradients don’t fade to nothing', 'Flexo can’t hold the tiniest dots, so a soft fade ends in a hard line. Quad’s smallest is a 2% dot.', F],
    ['over', 'You’ve looked at it with overprint preview on', 'White text set to overprint vanishes in print. It looks fine on screen, which is why it catches everyone once.'],
  ]],
  ['Type and lines', [
    ['spell', 'Two people who didn’t design it have read every word', 'One of them reads it backwards, last word first. You’ll find the typo.'],
    ['legal', 'Legal text matches the latest approved document', 'Weights, dates, licence numbers, addresses, allergens. Copy and paste, never retype.'],
    ['min', 'Smallest type is big enough to print', 'Quad’s offset sheet: 4 pt in one colour, 6 pt in two or more. Labelprint24: 5 pt, or 6 pt white on colour.', O],
    ['minf', 'Smallest type is big enough to print', 'Quad’s flexo sheet: 6 pt, or 8 pt when it’s white on a colour. Thin serif letters fill in first.', F],
    ['mind', 'Smallest type is big enough to print', 'Avery says 5 pt or larger, OnlineLabels says 6 pt.', D],
    ['law', 'The legal minimum text size is met too', 'Printable and legal are different tests. Check your country’s rule, such as our <a href="{{root}}tools/legal-metrology-font-size-calculator">Indian font size calculator</a>.'],
    ['line', 'No hairlines', 'Keep lines at 0.5 pt or thicker, and thicker again if they’re white on a colour.'],
    ['font', 'Fonts are outlined or embedded, and you kept a live copy', 'Outlining can’t be undone. Save the editable file separately.'],
  ]],
  ['Pictures and barcode', [
    ['dpi', 'Photos are at least 300 dpi at the size they print', 'Enlarging a small photo doesn’t add detail. Our <a href="{{root}}tools/image-print-size-checker">image size checker</a> tells you in seconds.'],
    ['link', 'All pictures are embedded or sent with the file', 'A missing link prints as a blocky preview.'],
    ['bar', 'Barcode is dark on light, at least 80% size, with clear space each side', 'Never red bars. Never on a curve or a seal. Then scan it from a real print.'],
    ['bard', 'Barcode bars run in the direction the film moves', 'Flexo ink spreads a little across the web. Bars along the web survive it, bars across it fatten. Check the direction with the printer.', F],
    ['qr', 'QR code opens the right page', 'Test the printed size on an old phone in poor light.'],
    ['batch', 'There’s an empty, unvarnished patch for batch and date', 'Coding ink slides off gloss varnish and foil.'],
  ]],
  ['Finishes and handover', [
    ['var', 'Spot varnish, foil and embossing each have their own layer', 'Solid 100% vector shapes in a named spot colour, set to overprint. No soft shadows.', OD],
    ['lock', 'Dieline is on its own layer, as a spot colour, set to overprint', 'So nobody prints the cutting line on your box. It has happened.'],
    ['pdf', 'PDF is the version the printer asked for', 'Usually a press-quality PDF or PDF/X. Send the packed source file as well if they plan to fix traps.'],
    ['name', 'File name has product, size and version', '“makhana-periperi-75g-v7.pdf”. If you send “final-final2.pdf”, someone will print the wrong one.'],
    ['paper', 'You’ve made a paper dummy at full size', 'Cut, taped, filled with rice if it’s a pouch, and stood on a real shelf.'],
    ['proof', 'You’ve signed a proof on the real material', 'A PDF proof checks words. Only a proof on the actual film or board checks colour.'],
    ['who', 'One person has given the final yes in writing', 'With the version number in the email.'],
  ]],
];
const all = G.flatMap(g => g[1]);
export default {
  slug: 'print-ready-file-checklist', short: 'Print-ready packaging file checklist', card: 'Tick off your artwork before it goes to press, for pouches, cartons or digital labels.',
  group: 'kit', region: ['any', 'in', 'us', 'uk', 'eu', 'gulf'], color: 'sun', wide: true,
  title: 'Print-Ready File Checklist for Packaging Artwork',
  desc: 'Tick through a print-ready file checklist made for packaging: flexo pouches, offset cartons and digital labels. Bleed, ink, barcode and proofs. Print or save.',
  h1: ['Print-ready file', 'checklist.'],
  intro: 'Choose how your pack is printed and tick things off as you go. Your ticks stay in this browser, and the list prints on paper if you’d rather use a pen.',
  inputs: [{ legend: 'Your job', fields: [{ id: 'how', label: 'How is it printed?', type: 'select', value: '', options: [['', 'Show everything'], ['flexo', 'Flexo pouch or film'], ['offset', 'Offset carton'], ['digital', 'Digital label']] }] }],
  mount: checkMount, update: checkUpdate, style: CHECKCSS + '.tool.wide fieldset{max-width:440px}',
  learn: `${G.map(([t, i]) => checks(t, i.map(x => [x[0], x[1], x[2], x[3] || '', ({ [F]: 'Flexo', [O]: 'Offset', [D]: 'Digital', [FD]: 'Flexo, digital', [OD]: 'Offset, digital', [FO]: 'Flexo, offset' })[x[3]]]))).join('\n')}
<div class="np prose"><h2>What the numbers look like by method</h2>
<p>These come from printers who publish their specs. They show how much the limits shift between methods. Yours will be different, so treat them as questions to ask.</p>
<div class="scroll"><table class="lt"><thead><tr><th scope="col">Check</th><th scope="col">Flexo</th><th scope="col">Offset carton</th><th scope="col">Digital label</th></tr></thead><tbody>
<tr><th scope="row">Bleed</th><td>3 mm (Quad)</td><td>2 mm (Labelprint24) to 3 mm (Quad)</td><td>1.6 mm (Avery) to 3 mm (OnlineLabels)</td></tr>
<tr><th scope="row">Smallest type</th><td>6 pt</td><td>4 pt in one colour, 6 pt in more</td><td>5 to 6 pt</td></tr>
<tr><th scope="row">Smallest white type on colour</th><td>8 pt</td><td>4 to 6 pt</td><td>Ask</td></tr>
<tr><th scope="row">Total ink</th><td>300%</td><td>300% coated, 260% uncoated</td><td>Ask</td></tr>
<tr><th scope="row">Trap</th><td>0.25 mm</td><td>0.08 mm</td><td>Ask</td></tr></tbody></table></div>
<h2>Why flexo files need more care</h2>
<p>Flexo prints from soft raised plates on to a moving roll of film. The film stretches, the plates squash, and each colour lands a fraction off from the last. So type has to be bigger, fades have to stop earlier and colours need more overlap. Offset cartons sit flat and hold finer detail. Digital has no plates at all, which means you can change the artwork between runs, but white ink and exact brand colours need a conversation first.</p>
<h2>If you only have ten minutes</h2>
<p>Check the dieline date, turn on overprint preview, scan the barcode from a print, and have a stranger read the legal text. Those four catch the mistakes that end in a skip full of pouches.</p></div>`,
  faqs: [['What does print-ready mean?', 'The printer can make plates or start printing without changing anything. The size, bleed, colours, fonts and pictures are all correct for that press, and one person has approved the version.'], ['Can I send a Canva file to a pouch printer?', 'You can export a PDF, but pouch printers normally need spot colours, a white layer and a separate dieline, which simple tools handle badly. Use Canva for the idea and have the press file built in Illustrator or similar.'], ['Who’s responsible if there’s a mistake in print?', 'Usually whoever signed the proof. That’s why the last tick on the list is a written yes with a version number.'], ['Is 3 mm bleed always enough?', 'For many cartons and labels, yes. Pouch seals, wraps and large shipping boxes can need more. The printer’s sheet decides.']],
  sources: [{ name: 'Quad: flexographic print specs (PDF)', url: 'https://www.quad.com/wp-content/uploads/2023/10/quad-packaging-flexographic-print-specs.pdf' }, { name: 'Quad: lithographic print specs (PDF)', url: 'https://www.quad.com/wp-content/uploads/2023/10/quad-packaging-lithographic-print-specs.pdf' }, { name: 'Sealed Air: stand-up pouch art guide (PDF)', url: 'https://prod.sealedair.com/content/dam/protective-equipment/automated-bagging-systems/autobag-guides/SUP-guideline-manual.pdf' }, { name: 'Labelprint24: folding box artwork requirements', url: 'https://www.labelprint24.com/en/data-check/requirements-for-your-folding-boxes-71' }, { name: 'Avery: label artwork guidelines', url: 'https://www.avery.com/custom-printing/resources/artwork-guidelines' }, { name: 'OnlineLabels: print-ready label artwork', url: 'https://www.onlinelabels.com/articles/print-ready-label-artwork' }, { name: 'SinaLite: white ink set-up (PDF)', url: 'https://sinalite.com/media/images/pdf/white-ink-setup-guide.pdf' }, { name: 'Flexopedia: artwork guidelines for flexo', url: 'https://flexopedia.net/artwork-guidelines-for-flexo-prepress' }],
  checked: DAY, related: ['dieline-generator', 'packaging-type-size-calculator', 'barcode-generator', 'image-print-size-checker'],
  cta: ['Want another pair of eyes on it?', 'We design packs and prepare them for press, so the file that reaches your printer is one they can use.'],
};
