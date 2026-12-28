import { n, s, c, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'uae-food-label-checklist', short: 'UAE food label checklist',
  card: 'A tick-list for your exact product: Arabic text, dates, stickers and Dubai label approval.',
  group: 'law', region: ['gulf'], currency: 'AED', locale: 'en-AE', color: 'lime',
  title: 'UAE Food Label Checklist: Arabic, Dates, Dubai Approval',
  desc: 'Build a label checklist for selling food in the UAE. Covers Arabic text, dates, stickers, halal and nutrition rules, plus Dubai Municipality label approval.',
  h1: ['UAE food label', 'checklist.'],
  intro: 'Answer a few questions about your product. You’ll get the points a UAE label needs, sorted into what goes on the pack, what to file and what gets shipments rejected.',
  inputs: [
    { legend: 'Where and how', fields: [
      s('em', 'First emirate you’ll sell in', 'dubai', [['dubai', 'Dubai'], ['ad', 'Abu Dhabi'], ['shj', 'Sharjah'], ['other', 'Another emirate']]),
      s('ar', 'How will you add Arabic?', 'sticker', [['print', 'Printed on the pack'], ['sticker', 'Sticker on the existing pack']]),
      s('life', 'Shelf life', 'long', [['short', '3 months or less'], ['long', 'More than 3 months']]),
    ] },
    { legend: 'Your product', fields: [
      s('type', 'Type of food', 'bake', [['bake', 'Bread, biscuits, pastry'], ['dairy', 'Dairy'], ['drink', 'Drinks'], ['oil', 'Cooking oil or spread'], ['kids', 'Food aimed at children'], ['other', 'Something else']]),
      c('animal', 'Contains meat, gelatine, rennet or animal fat', false), c('halal', 'I want to show a halal logo', false), c('claim', 'Makes a health or nutrition claim', true), c('organic', 'Says organic', false), c('fat', 'Contains vegetable fat or oil', true),
    ] },
    { legend: 'Languages', fields: [ c('en', 'Pack also has English or Hindi', true) ] },
  ],
  compute(v, h) {
    const P = [], F = [], R = [], add = (L, t, w) => L.push([t, w]);
    add(P, 'Product name and what it is', 'In Arabic. A fancy brand name on its own isn’t enough.');
    add(P, 'Ingredients, largest first', 'Name each additive or give its E number, with what it does.');
    add(P, 'Allergens', 'Milk, gluten cereals, nuts, sesame and the rest of the standard’s list.');
    if (v.animal) add(P, 'Which animal it comes from', 'Say so for meat, fat, gelatine and rennet.');
    add(P, 'Net weight or volume in metric units', 'Match the figure on your invoice.');
    add(P, 'Nutrition table', 'Needed on prepackaged food under UAE.S/GSO 2233.');
    add(P, 'Production date and expiry date', v.life === 'short' ? 'Day, month and year, in that order.' : 'Month and year is enough. Day, month and year is fine too.');
    add(P, 'Storage, and instructions for use if needed', 'For example “store in a cool, dry place”.');
    add(P, 'Country of origin', 'Write “India” in full, not just a city.');
    add(P, 'Maker or packer name and address', 'As registered. Importer details are optional.');
    add(P, 'Batch number and a barcode', 'The barcode is how Dubai’s system finds your product.');
    if (v.en) add(P, 'Arabic and the other language say the same thing', 'Every claim, weight and ingredient has to match.');
    if (v.fat) add(P, 'Trans fat on the nutrition table', v.type === 'oil' ? 'The limit is 2% of total fat for vegetable oils and soft spreads.' : 'The limit is 5% of total fat for most foods, and 2% for oils and soft spreads.');
    if (v.claim) add(P, 'Proof for every claim', '“High protein” or “good for immunity” needs evidence and must follow the claims standard.');
    if (v.organic) add(P, 'Organic certificate that matches the label', 'Covered by its own Gulf standard, GSO 2374.');
    if (v.halal) add(P, 'UAE national halal logo only', 'You need a certificate from an approved body before you use it.');
    if (v.em === 'ad' && v.type !== 'other') add(P, 'Nutri-Mark grade on the front', 'Compulsory in Abu Dhabi for the first food groups since June 2025. Check your exact product with ADQCC.');
    if (v.em === 'dubai') { add(F, 'Company account on Dubai Municipality’s system', 'Your importer usually holds this.'); add(F, 'Upload the label artwork and a photo of the full pack', 'Clear, straight and high resolution.'); add(F, 'HS code, barcode and every ingredient', 'Type them exactly as they appear on the label.'); add(F, 'Wait for approval before you print', 'The guide says about 5 working days with label assessment.'); }
    else add(F, 'Register the product before it ships', v.em === 'ad' ? 'Ask your importer which federal and Abu Dhabi registrations they’ll file.' : 'Imported food is registered on ZAD or the emirate’s own portal.');
    add(F, 'Health certificate and certificate of origin', 'From the authority in your country, with the packing list.');
    if (v.animal) add(F, 'Halal certificate for meat and poultry', 'From an Islamic body the UAE recognises.');
    if (v.ar === 'sticker') { add(R, 'Get the sticker approved first', 'It has to be on the pack before export, not added on arrival.'); add(R, 'One sticker, hard to peel off', 'Don’t cover any original text with it.'); }
    add(R, 'No dates on a sticker', 'Dates must be printed or stamped on the original pack.');
    add(R, 'One production date, one expiry date', 'If the carton and the pack disagree, expect questions.');
    add(R, 'No hand-written or corrected dates', 'They can’t be changed after arrival.');
    if (v.em === 'shj') add(R, 'At least half the shelf life left', 'Sharjah Airport turns away food that has used up more than 50%.');
    const all = P.length + F.length + R.length, sec = (t, L, k) => '<div class="card"><h2>' + t + '</h2>' + L.map((x, i) => '<label class="ck"><input type="checkbox" data-k="' + k + h.esc(x[0]) + '"><span><b>' + x[0] + '</b><small>' + x[1] + '</small></span></label>').join('') + '</div>';
    return {
      raw: { all },
      headline: [{ label: 'Points for your label', value: h.num(all) }, { label: 'Done', value: '0 of ' + all }],
      stats: [{ label: 'On the pack', value: h.num(P.length) }, { label: 'To file', value: h.num(F.length) }, { label: 'Rejection risks', value: h.num(R.length) }],
      verdict: v.ar === 'sticker' ? { tone: 'mid', text: 'A sticker is allowed for the translation, but never for dates. If you’ll ship more than once, print Arabic on the pack.' } : { text: 'Printing Arabic on the pack is the cleanest route. Leave room for it to run as long as the English.' },
      html: sec('On the pack', P, 'p') + sec('To file', F, 'f') + sec('What gets goods rejected', R, 'r'),
      after(out, h) {
        const S = out._ticks = out._ticks || {}, box = [...out.querySelectorAll('.ck input')], d = out.querySelectorAll('.heads b')[1];
        const show = () => { d.textContent = box.filter(b => b.checked).length + ' of ' + box.length; };
        box.forEach(b => { b.checked = !!S[b.dataset.k]; b.addEventListener('change', () => { S[b.dataset.k] = b.checked; show(); }); }); show();
      },
    };
  },
  style: FIT + `.ck{display:grid;grid-template-columns:26px minmax(0,1fr);gap:12px;align-items:start;padding:12px 0;border-bottom:2px dashed #cbd5e1;cursor:pointer}.ck:last-child{border-bottom:0}.ck input{width:22px;height:22px;margin:2px 0 0;accent-color:#000}.ck b{display:block;color:#000}.ck small{display:block;font-size:14.5px;line-height:1.45}.ck:has(:checked) b{text-decoration:line-through}`,
  tests: [
    { in: {}, has: ['"0 of 23"', 'Month and year is enough', 'about 5 working days'] },
    { in: { em: 'shj', ar: 'print', life: 'short', claim: false, fat: false, en: false }, has: ['more than 50%', 'Day, month and year, in that order', '"0 of 16"'] },
    { in: { em: 'ad' }, has: ['Nutri-Mark'] },
  ],
  faqs: [
    ['Can I use my Indian pack in Dubai?', 'Only with changes. You’ll need the Arabic text, and the nutrition table and dates have to follow Gulf rules. The Indian veg dot and FSSAI number mean nothing to a shopper there. Many brands make one export pack and stop stickering.'],
    ['Is English compulsory as well?', 'Dubai Municipality’s guide says Arabic is a must and English is optional. Keep both anyway. A lot of UAE shoppers read English and not Arabic, and your buyer will ask for it.'],
    ['How much space does Arabic take?', 'Plan for the same area as your English. It reads right to left, so your back panel needs a mirrored layout, not one more paragraph at the bottom. The weight, ingredients and numbers have to line up between the two.'],
    ['What does Dubai label approval cost?', 'The guide we read lists no fee, so ask your importer or the municipality. It does say registration takes about 1 working day, and about 5 with a label assessment.'],
  ],
  sources: [
    { name: 'Dubai Municipality: guide to food item registration and label assessment', url: 'https://www.dm.gov.ae/wp-content/uploads/2023/12/IRS-eng.pdf' },
    { name: 'USDA: UAE food import rules, annual country report 2025', url: 'https://apps.fas.usda.gov/newgainapi/api/Report/DownloadReportByFileName?fileName=FAIRS+Country+Report+Annual_Dubai_United+Arab+Emirates_TC2025-0008.pdf' },
    { name: 'Sharjah Airport: food import requirements', url: 'https://www.sharjahairport.ae/en/business/cargo-centre/food-import-requirements/' },
    { name: 'Abu Dhabi Quality and Conformity Council: Nutri-Mark guideline, August 2025', url: 'https://jawdah.qcc.abudhabi.ae/en/Registration/QCCServices/Services/ProductCS/General/Nutri-Mark%20Guideline%20V2%20Aug%202025.pdf' },
    { name: 'Business Dubai: label elements, standards and sticker rules with references', url: 'https://www.businessdubai.ae/blogs/food-labelling-requirements-uae' },
    { name: 'Khaleej Times: Nutri-Mark compulsory in Abu Dhabi from June 2025', url: 'https://khaleejtimes.com/uae/abu-dhabi-launches-new-mandatory-nutrition-grading-system-for-some-foods-from-june-1-2025?amp=1' },
  ], checked: CHECKED,
  disclaimer: 'The Gulf and UAE standards are sold, not published free, so we worked from official guides and reports that describe them. Supplements, alcohol and non-halal food follow other routes. Get the final label approved before you print.',
  related: ['gulf-shelf-life-checker', 'food-export-price-calculator', 'noon-profit-calculator-uae', 'barcode-generator'],
  cta: ['Arabic and English, planned together', 'We design Gulf packs with both languages laid out from the first sketch, and artwork ready for label approval.'],
};
t.learn = `<h2>What must a food label in the UAE show?</h2>
<p>Arabic comes first. After that it’s the usual facts: name, ingredients, allergens, nutrition, net weight, dates, storage, origin, maker and batch. Dubai applies UAE.S 9 for labels, UAE.S 150 for expiry dates and UAE.S 2233 for nutrition.</p>
<h2>How to write the dates</h2>
${table(['Shelf life', 'Format', 'Example'], [['3 months or less', 'Day / month / year', '05/01/2027'], ['More than 3 months', 'Month / year, or with the day', '01/2027']], 1)}
<p>American style with the month first will confuse everyone. Print or stamp the dates on the pack itself. A sticker that carries only dates will be refused.</p>
<h2>Getting a label approved in Dubai</h2>
<ol><li>Finish the artwork, Arabic included, but don’t print yet.</li><li>Your importer uploads the artwork and a pack photo to Dubai Municipality’s system.</li><li>They enter the barcode, HS code and each ingredient.</li><li>Fix whatever comes back, then print.</li></ol>
<p>Printing 50,000 pouches before step 3 is the expensive way to learn that your additive needs an E number.</p>
<h2>Nutri-Mark in Abu Dhabi</h2>
<p>Abu Dhabi grades some foods from A to E on the front of the pack. It started in June 2025 with baked goods, oils, dairy, and children’s food and drinks. If Abu Dhabi is on your list, leave a spot for it on the front.</p>`;
export default t;
