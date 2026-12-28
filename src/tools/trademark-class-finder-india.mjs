import { n, s, c, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'trademark-class-finder-india', short: 'Trademark class finder (India)',
  card: 'Type what you sell. Get the trademark classes to file in and the government fee.',
  group: 'brand', region: ['in'], currency: 'INR', locale: 'en-IN', color: 'sun',
  title: 'Trademark Class Finder India: Classes and 2026 Fees',
  desc: 'Type your products to find the right trademark classes in India, from namkeen to skincare, with the government fee for startups, individuals and companies.',
  h1: ['Trademark class', 'finder for India.'],
  intro: 'List what you sell in plain words. You’ll see which classes to file in, what each one covers, and the fee you’d pay the Trade Marks Registry.',
  inputs: [
    { legend: 'What you sell', fields: [
      { id: 'items', label: 'Your products, separated by commas', type: 'textarea', value: 'namkeen, masala, pickle, fruit juice' },
      c('own', 'I sell other brands too, in a shop or online', false), c('cafe', 'I run a café, restaurant or cloud kitchen', false),
    ] },
    { legend: 'Who’s filing', fields: [
      s('who', 'Applicant', 'small', [['small', 'Individual, startup or small enterprise'], ['big', 'Any other company, LLP or trust']]),
      s('mode', 'How', 'e', [['e', 'Online'], ['p', 'On paper']]),
      n('marks', 'Marks to protect', 1, { min: 1, max: 20, help: 'Name and logo filed separately count as 2' }),
      c('fast', 'Ask for faster processing (online only)', false),
    ] },
  ],
  compute(v, h) {
    const D = [
      [3, 'Cosmetics, soaps, perfume, cleaning products', 'shampoo soap skincare skin serum lotion cosmetic makeup lipstick kajal perfume attar deodorant toothpaste detergent dishwash cleaner hair oil agarbatti incense dhoop face wash sunscreen talc essential oil room freshener body wash'],
      [4, 'Candles, wax, lamp oil', 'candle wax diya'],
      [5, 'Supplements, medicines, baby food, sanitary goods', 'supplement protein powder vitamin gummies medicine ayurvedic sanitary diaper baby food disinfectant nutraceutical whey capsule tablet infant'],
      [9, 'Software, apps, electronics', 'software mobile app electronics headphone charger'],
      [14, 'Jewellery and watches', 'jewellery jewelry watch ring necklace'],
      [16, 'Paper, stationery, packaging bags', 'stationery notebook book paper packaging bag carry bag gift wrap'],
      [18, 'Bags and leather goods', 'handbag backpack wallet luggage leather'],
      [21, 'Kitchenware, bottles, brushes', 'bottle mug cookware kitchenware tableware lunch box toothbrush comb utensil glassware'],
      [24, 'Bedsheets, towels, fabric', 'bedsheet towel fabric curtain linen'],
      [25, 'Clothing, shoes, caps', 'clothing clothes t-shirt tshirt shirt kurta saree shoes footwear cap garment apparel'],
      [28, 'Toys, games, sports goods', 'toy game sports'],
      [29, 'Dairy, pickles, jam, nuts, potato chips, oils, meat', 'pickle achar ghee milk paneer curd cheese butter jam potato chips peanut butter dry fruit dryfruit cooking oil edible oil soup meat fish egg tofu almond milk oat milk soy milk fruit chips milkshake lassi raisin mushroom makhana seeds'],
      [30, 'Spices, tea, snacks, bakery, sweets, sauces, rice', 'namkeen masala spice tea coffee biscuit cookie chocolate mithai sweet candy sauce ketchup mayonnaise rice atta flour noodle pasta honey bread cake ice cream salt vinegar cereal bar muesli granola oats popcorn corn chips nachos sugar jaggery bhujia chutney'],
      [31, 'Fresh produce, raw grain, seeds, pet food', 'fresh fruit fresh vegetable pet food dog food cat food raw grain plant animal feed'],
      [32, 'Water, juice, soft drinks, energy drinks, beer', 'juice water soft drink soda energy drink beer syrup sharbat mocktail kombucha'],
      [33, 'Alcohol other than beer', 'wine whisky whiskey rum vodka gin liqueur'],
      [34, 'Tobacco and smoking goods', 'tobacco cigarette cigar vape hookah'],
    ];
    // longest phrase wins, so "potato chips" beats "chips" and "fruit juice" lands in juice
    const P = []; const two = 'face wash|hair oil|essential oil|room freshener|body wash|protein powder|baby food|mobile app|packaging bag|carry bag|gift wrap|lunch box|potato chips|peanut butter|dry fruit|cooking oil|edible oil|almond milk|oat milk|soy milk|fruit chips|ice cream|cereal bar|corn chips|fresh fruit|fresh vegetable|pet food|dog food|cat food|raw grain|animal feed|soft drink|energy drink'.split('|');
    D.forEach(d => { let w = ' ' + d[2] + ' '; two.forEach(k => { if (w.includes(' ' + k + ' ')) { P.push([k, d]); w = w.replace(' ' + k + ' ', ' '); } }); w.trim().split(/\s+/).forEach(k => P.push([k, d])); });
    P.sort((a, b) => b[0].length - a[0].length);
    const items = String(v.items).toLowerCase().split(/[,\n;]+/).map(x => x.trim()).filter(Boolean).slice(0, 40), hit = {}, miss = [];
    items.forEach(it => { const t = ' ' + it.replace(/[^a-z0-9 -]/g, ' ').replace(/\s+/g, ' ').trim() + ' '; const f = P.filter(p => t.includes(' ' + p[0] + ' ') || t.includes(' ' + p[0] + 's ') || t.includes(' ' + p[0] + 'es ') || t.includes(' ' + p[0].replace(/y$/, 'ies') + ' '));
      if (!f.length) { miss.push(it); return; } const last = f.reduce((a, b) => b[0].split(' ').length > a[0].split(' ').length ? b : b[0].split(' ').length === a[0].split(' ').length && t.lastIndexOf(b[0]) > t.lastIndexOf(a[0]) ? b : a); const d = last[1]; (hit[d[0]] = hit[d[0]] || { d, items: [] }).items.push(it); });
    if (v.own) hit[35] = { d: [35, 'Shops and online stores that carry many brands'], items: ['selling other brands'] };
    if (v.cafe) hit[43] = { d: [43, 'Restaurants, cafés and catering'], items: ['serving food'] };
    const L = Object.keys(hit).map(Number).sort((a, b) => a - b), k = L.length, small = v.who === 'small', on = v.mode === 'e', one = small ? (on ? 4500 : 5000) : (on ? 9000 : 10000), ex = v.fast && on ? (small ? 20000 : 40000) : 0, m = x => h.money(x, 'INR', 0), marks = Math.round(v.marks), file = one * k * marks, extra = ex * k * marks;
    return {
      raw: { L, file, extra },
      headline: [{ label: k === 1 ? 'File in class' : 'File in classes', value: k ? L.join(', ') : 'None yet' }, { label: 'Government fee', value: m(file + extra) }],
      stats: [{ label: 'Fee per class, per mark', value: m(one) }, { label: 'Number of filings', value: h.num(k * marks) }, { label: 'Renewal fee, later on', value: m((on ? 9000 : 10000) * k * marks) }].concat(ex ? [{ label: 'Faster processing', value: m(extra) }] : []),
      verdict: miss.length ? { tone: 'mid', text: 'We couldn’t place: ' + miss.join(', ') + '. Try a plainer word, such as “snacks” as “namkeen”, or search the official class list.' } : !k ? { tone: 'mid', text: 'Type at least one product.' } : k > 3 ? { tone: 'mid', text: 'That’s a lot of classes for a new brand. File first where your main product sits, then add the rest as they launch.' } : { text: 'File first in the class of the product that brings in most of your sales.' },
      html: k ? '<div class="card"><h2>What goes where</h2><div class="scroll"><table class="rows"><tbody>' + L.map(x => '<tr><td><b style="color:#000">Class ' + x + '</b><br>' + h.esc(hit[x].d[1]) + '</td><td style="white-space:normal">' + h.esc(hit[x].items.join(', ')) + '</td></tr>').join('') + '</tbody></table></div></div>' : '',
    };
  },
  style: FIT,
  tests: [
    { in: {}, has: ['29, 30, 32', '₹13,500'] },
    { in: { items: 'potato chips, corn chips, dog food', who: 'big' }, has: ['29, 30, 31', '₹27,000'] },
    { in: { items: 'face serum\nwhey protein, zzz', marks: 2, cafe: true }, has: ['3, 5, 43', '₹27,000', 'zzz'] },
    { in: { items: 'ghee', fast: true }, has: ['₹24,500'] },
  ],
  faqs: [
    ['Do I need class 35 because I sell online?', 'Not if you only sell your own products. The product’s own class covers that. Class 35 is for running a shop or site that brings many brands together.'],
    ['Are chips in class 29 or 30?', 'Both, which surprises people. Potato chips are in 29 because potatoes count as a preserved vegetable. Corn chips and other grain snacks sit in 30. A snack brand that plans to sell both should file in both.'],
    ['Who counts as a small enterprise for the lower fee?', 'The registry groups individuals, startups and small enterprises together at half price. Expect to show proof of that status. A company that doesn’t fit any of the three pays the full rate.'],
    ['Should I file my logo or my name?', 'If money is tight, file the name in plain text first. It protects the word however you draw it. A logo filing protects that drawing, and you may redesign it in two years.'],
  ],
  sources: [
    { name: 'IP India: trademark forms and official fees', url: 'https://www.ipindia.gov.in/pages/trade-marks/learn/forms-and-official-fees' },
    { name: 'WIPO: Nice Classification class headings, 2026', url: 'https://nclpub.wipo.int/enfr/pdf-download.pdf?lang=en&tab=class_headings&dateInForce=20260101' },
    { name: 'WIPO: full list of goods in class 29, 2026', url: 'https://nclpub.wipo.int/enfr/pdf-download.pdf?lang=en&tab=&viewMode=flat&dateInForce=20260101&classNumber=29' },
    { name: 'IP India: classification of goods', url: 'https://ipindia.gov.in/classification-of-goods' },
    { name: 'CalcGuru: Indian examples for food classes, including namkeen and ghee', url: 'https://calcguru.in/trademark-class-for-food-products/' },
  ], checked: CHECKED,
  disclaimer: 'A starting point, not legal advice. The class depends on exactly how a product is made and described. Search for similar marks before you file.',
  related: ['fssai-licence-finder', 'label-requirement-checker', 'barcode-generator', 'mrp-calculator'],
  cta: ['Check the name before we draw it', 'We’d rather find a clash in week one than after your packs are printed. Naming and logo work starts with a search.'],
};
const r = sim(t);
t.learn = `<h2>How much does a trademark cost in India?</h2>
<p>You pay per class and per mark. Filing online costs an individual, startup or small enterprise ₹4,500 a class. Everyone else pays ₹9,000. Paper filing costs more. A lawyer’s or agent’s charge is separate.</p>
${table(['What you file', 'Startup or small enterprise', 'Other companies'], [['One name, one class', 'ghee', 1], ['One name, three classes', 'ghee, masala, juice', 1], ['Name and logo, three classes', 'ghee, masala, juice', 2]].map(([l, items, marks]) => [l, r({ items, marks }).headline[1].value, r({ items, marks, who: 'big' }).headline[1].value]))}
<h2>Trademark class for food products</h2>
<ul class="dots"><li><b>Class 29:</b> ghee, milk, paneer, pickles, jam, edible oil, dry fruit, potato chips.</li><li><b>Class 30:</b> masala, tea, coffee, namkeen, biscuits, chocolate, sauces, honey, rice, flour.</li><li><b>Class 31:</b> fresh produce, raw grain and pet food.</li><li><b>Class 32:</b> water, juice, soft drinks, energy drinks and beer.</li><li><b>Class 5:</b> protein powders sold as supplements, vitamins and baby food.</li></ul>
<h2>Choose for the next two years</h2>
<p>File for what you sell now and what you’ll surely launch soon. A masala brand planning pickles should add class 29 early, because someone else can take the name there while you wait. Filing in ten classes “to be safe” just burns ₹45,000 or more.</p>`;
export default t;
