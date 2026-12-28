import { DAY, CHECKCSS, checks, checkMount, checkUpdate } from './_kit-helpers.mjs';
const c = (...x) => `data-place="${x.join(' ')}"`, food = 'data-type="food"', care = 'data-type="care"';
const T = { in: 'India', us: 'US', uk: 'UK', eu: 'EU', uae: 'UAE', sa: 'Saudi' };
const tag = at => { const m = /data-place="([^"]+)"/.exec(at || ''); return m ? m[1].split(' ').map(x => T[x]).join(', ') : ''; };
const G = [
  ['1. Prove somebody wants it', [
    ['taste', 'Twenty strangers have tried it and paid something', 'Friends are too kind. Sell a small batch at a market, a society stall or through a WhatsApp group.'],
    ['price', 'You’ve worked the price back from the shelf', 'Start with what the shopper pays, then take off tax, shop, distributor and delivery app. Our <a href="{{root}}tools/margin-chain-calculator">margin calculator</a> does the sums.'],
    ['one', 'You can say why it’s different in one sentence', 'If it takes two, the pack can’t say it either.'],
    ['rival', 'You’ve bought and used the five closest products', 'Note their price per 100 g or ml, pack size, claims and worst reviews.'],
    ['cash', 'You know how much cash you need until money comes back', 'Shops pay late. Count stock, packs, samples and three months of waiting. The <a href="{{root}}tools/product-launch-budget-calculator">launch budget calculator</a> helps.'],
  ]],
  ['2. Name and paperwork', [
    ['name', 'Name searched on the official trademark register', 'For every country you’ll sell in, and every class you need. Then file before you print.'],
    ['co', 'Business, tax number and bank account are open', 'Marketplaces and distributors will ask for all three on day one.'],
    ['ins', 'Product liability insurance quoted', 'Supermarkets and overseas buyers often won’t start without it.'],
    ['fssai', 'FSSAI registration or licence is in hand', 'Food businesses need one, and which one depends on size and what you do. Our <a href="{{root}}tools/fssai-licence-finder">licence finder</a> sorts it out.', `${c('in')} ${food}`],
    ['lmpc', 'Registered as a packer, maker or importer of packed goods', 'Rule 27 of the packaged goods rules gives you 90 days from when you start packing. The fee is ₹500.', c('in')],
    ['epr', 'Checked whether plastic packaging registration applies', 'Producers, importers and brand owners who use plastic packs can need to register with the pollution board. Try our <a href="{{root}}tools/epr-plastic-packaging-calculator-india">plastic EPR calculator</a>.', c('in')],
    ['cosin', 'Cosmetics licence sorted', 'Making it in India needs a licence from the state authority. Importing needs each product registered with CDSCO first.', `${c('in')} ${care}`],
    ['fda', 'Food facility registered with FDA', 'Places that make, pack or hold food for sale in the US register before they start. Restaurants, farms and shops are among the exceptions.', `${c('us')} ${food}`],
    ['prior', 'Prior notice planned for each shipment', 'If the food is made outside the US, FDA has to be told before it arrives.', `${c('us')} ${food}`],
    ['state', 'State and local permits checked', 'They differ by state and by product. Call the local health department before you sign a kitchen lease.', c('us')],
    ['mocra', 'Cosmetics facility and products listed with FDA', 'Facilities renew every two years and listings are updated each year. Some small businesses are exempt, but not for eye-area products.', `${c('us')} ${care}`],
    ['ukreg', 'Registered with the local council', 'At least 28 days before you start trading. It’s free and can’t be refused.', `${c('uk')} ${food}`],
    ['ukcos', 'UK responsible person named, safety report signed, product notified', 'All three come before the cosmetic goes on sale in Great Britain.', `${c('uk')} ${care}`],
    ['eureg', 'Food business registered with the national authority', 'Every EU country needs to know about each place where you make, store or sell food.', `${c('eu')} ${food}`],
    ['cpnp', 'EU responsible person named and product notified in CPNP', 'One notification covers all EU countries.', `${c('eu')} ${care}`],
    ['dm', 'Label checked against UAE rules before import', 'Arabic is the required language on the label in Dubai. Some foods, such as those with health claims, need a label assessment. See our <a href="{{root}}tools/uae-food-label-checklist">UAE label checklist</a>.', `${c('uae')} ${food}`],
    ['sfda', 'Importer and each food registered with SFDA', 'Both are done on its Ghad platform before the goods arrive. The label has to be in Arabic.', `${c('sa')} ${food}`],
    ['gulfcos', 'Cosmetics registration checked with your importer', 'Ask for the current steps in writing before you print. We haven’t listed them here because we couldn’t confirm them.', `${c('uae', 'sa')} ${care}`],
  ]],
  ['3. Recipe, factory and shelf life', [
    ['lock', 'Recipe is locked with weights, not cups', 'And every ingredient has a supplier spec sheet.'],
    ['life', 'Shelf life tested in the real pack', 'A glass jar in your kitchen tells you nothing about a pouch in a godown in May.', food],
    ['lab', 'Nutrition and safety tests booked at a proper lab', 'Results take time and the label can’t be finished without them.', food],
    ['stab', 'Stability and compatibility tests done', 'Creams can separate, and some formulas attack certain plastics.', care],
    ['moq', 'Factory minimums, lead time and payment terms are in writing', 'Ask what happens if a batch fails.'],
    ['batch', 'You can trace any pack to its batch in ten minutes', 'Try it as a drill, before a customer makes you.'],
  ]],
  ['4. Packaging', [
    ['brief', 'Packaging brief written', 'Use our <a href="{{root}}tools/packaging-brief-template">free template</a>.'],
    ['fit', 'Real product has been packed in the sample pack', 'Check filling, sealing, dropping and re-closing.'],
    ['label', 'Every legal item is on the label', 'Net weight, ingredients, allergens, dates, address, licence number. The list changes by country.'],
    ['usl', 'Checked with the US label list', 'Our <a href="{{root}}tools/us-food-label-checklist">US food label checklist</a> gives sizes too.', `${c('us')} ${food}`],
    ['eul', 'Checked with the EU label list and in the right language', 'Our <a href="{{root}}tools/eu-food-label-checklist">EU food label checklist</a> covers both.', `${c('eu')} ${food}`],
    ['inl', 'Checked with the FSSAI label list', 'Our <a href="{{root}}tools/label-requirement-checker">FSSAI label checker</a> builds it for your product.', `${c('in')} ${food}`],
    ['bar', 'Barcodes bought from GS1 and tested', 'One number for each flavour and size.'],
    ['claim', 'You have proof for every claim', 'File it with the artwork. Marketplaces do ask.'],
    ['thumb', 'Pack is readable as a phone thumbnail', 'Our <a href="{{root}}tools/thumbnail-test">thumbnail test</a> shows it at app size.'],
    ['press', 'Print file checked and proof signed', 'Go through the <a href="{{root}}tools/print-ready-file-checklist">print-ready checklist</a> first.'],
  ]],
  ['5. Ready to sell', [
    ['sku', 'Every product has a SKU code', 'Make them in our <a href="{{root}}tools/sku-generator">SKU generator</a>.'],
    ['ph', 'Photos done: front, back, open pack, in use, size next to a hand', 'Marketplaces reject blurry or text-heavy main photos.'],
    ['list', 'Listings written and live before launch day', 'Approval can take longer than you’d think.'],
    ['ship', 'Outer carton tested by posting it to yourself', 'Send three. Open them with someone who wasn’t involved.'],
    ['stock', 'Stock for eight weeks at your honest guess', 'Selling out on day three looks like success and feels like failure by day ten.'],
    ['help', 'Someone answers messages every day', 'Including the first Sunday.'],
  ]],
  ['6. Launch week and after', [
    ['fifty', 'A list of fifty people you’ll contact by name', 'Shops, writers, old customers, chefs. A personal note beats a poster.'],
    ['samp', 'Samples set aside, with a limit', 'Decide the number now or you’ll give away the profit.'],
    ['date', 'One date everyone has agreed', 'Factory, courier, designer, marketplace. Keep two spare weeks before it.'],
    ['num', 'Three numbers to watch each week', 'Units sold, repeat orders, money left. Everything else can wait.'],
    ['rev', 'A review day booked for week six', 'Read every complaint out loud. Then decide what changes on the next print run.'],
  ]],
];
export default {
  slug: 'product-launch-checklist', short: 'Product launch checklist', card: 'From first sample to launch week, with the paperwork for India, US, UK, EU, UAE or Saudi.',
  group: 'kit', region: ['any', 'in', 'us', 'uk', 'eu', 'gulf'], color: 'rose', wide: true,
  title: 'Product Launch Checklist for Food and Beauty Brands',
  desc: 'A product launch checklist for food, drink and beauty brands. Pick India, US, UK, EU, UAE or Saudi Arabia, tick off each job, and print or save your progress.',
  h1: ['Product launch', 'checklist.'],
  intro: 'Choose your country and what you’re making. The list drops what doesn’t apply, remembers your ticks in this browser and prints cleanly for the factory wall.',
  inputs: [{ legend: 'Your launch', fields: [
    { id: 'place', label: 'Selling first in', type: 'select', value: '', options: [['', 'Show every country'], ['in', 'India'], ['us', 'United States'], ['uk', 'United Kingdom'], ['eu', 'European Union'], ['uae', 'UAE'], ['sa', 'Saudi Arabia']] },
    { id: 'type', label: 'What you’re selling', type: 'select', value: '', options: [['', 'Anything'], ['food', 'Food or drink'], ['care', 'Beauty or personal care']] },
  ] }],
  mount: checkMount, update: checkUpdate, style: CHECKCSS + '.tool.wide fieldset{max-width:760px}',
  learn: `${G.map(([t, i]) => checks(t, i.map(x => [x[0], x[1], x[2], x[3] || '', tag(x[3])]))).join('\n')}
<div class="np prose"><h2>What to do first</h2>
<p>Most first launches slip for the same reason: the slow jobs start late. Lab tests, trademark filing, licences and printed packs all depend on somebody else’s queue. Start those four in the first week, even while the recipe is still being argued over, and the rest fits around them.</p>
<p>Work backwards from your date. If you want packs on a shelf for Diwali or Christmas, ask your printer when final artwork must be approved, then put the design, the legal text and the lab report before that. Write the dates on the printed list. People respect a wall.</p>
<h2>Things that can wait</h2>
<p>A big website, a fifth flavour, custom tape, a film. None of them sells the first thousand units. A pack that explains itself, a price that leaves you a margin and a listing with clear photos do.</p>
<h2>A word on the legal items</h2>
<p>We’ve listed the main registrations for each country, not every rule. Meat, dairy, supplements, baby food, alcohol and anything with a health claim have more. Use this to know what to ask, then get a yes from the authority or a consultant.</p></div>`,
  faqs: [['How long does it take to launch a food product?', 'It depends mostly on shelf-life testing, licences and your printer, and none of those is in your hands. Ask each for a date in writing, take the latest one, and add two weeks. That’s a more honest answer than any average.'], ['Do I need a barcode for my first launch?', 'If you’re selling at a stall or on your own site, no. Supermarkets and most large marketplaces ask for one, so leave the space on the pack from day one.'], ['Will I lose my ticks if I close the page?', 'No. They’re saved in this browser on this device. They won’t follow you to another phone, and clearing your browsing data removes them. Print or save a PDF for a shared copy.'], ['Can I launch in two countries at once?', 'You can, but do one label at a time. Pick the country with the stricter label rules, finish it, then adapt. Launching two half-checked packs costs more than waiting a month.']],
  sources: [{ name: 'Legal Metrology rule 27: who registers and when', url: 'https://corpbiz.io/learning/rule-27-of-legal-metrology-packaged-commodities-rules-2011/' }, { name: 'CDSCO: cosmetics in India', url: 'https://cdsco.gov.in/opencms/opencms/en/Cosmetics/cosmetics/' }, { name: 'FDA: how to start a food business', url: 'https://www.fda.gov/food/food-industry/how-start-food-business' }, { name: 'FDA: cosmetics law (MoCRA)', url: 'https://www.fda.gov/cosmetics/cosmetics-laws-regulations/modernization-cosmetics-regulation-act-2022-mocra' }, { name: 'GOV.UK: starting a food business', url: 'https://www.gov.uk/guidance/starting-a-food-business' }, { name: 'GOV.UK: cosmetics rules in Great Britain', url: 'https://www.gov.uk/government/publications/cosmetic-products-enforcement-regulations-2013/regulation-20091223-and-the-cosmetic-products-enforcement-regulations-2013-great-britain' }, { name: 'Regulation 852/2004, Article 6: registering a food business', url: 'https://www.legislation.gov.uk/eur/2004/852/article/6' }, { name: 'European Commission: cosmetic product notification portal', url: 'https://single-market-economy.ec.europa.eu/sectors/cosmetics/cosmetic-product-notification-portal_en?prefLang=nl' }, { name: 'Dubai Municipality: food registration and labels (PDF)', url: 'https://www.dm.gov.ae/wp-content/uploads/2023/12/IRS-eng.pdf' }, { name: 'SFDA: food clearance conditions (PDF)', url: 'https://sfda.gov.sa/sites/default/files/2025-04/ConditionsRequirementsFoodClearanceE.pdf' }],
  checked: DAY, related: ['packaging-brief-template', 'product-launch-budget-calculator', 'print-ready-file-checklist', 'sku-generator'],
  cta: ['Stuck at step four?', 'Packaging is the part we do. Send your brief and your date, and we’ll tell you if it can be done in time.'],
};
