import { DAY } from './_kit-helpers.mjs';
export default {
  slug: 'sku-generator', short: 'SKU generator', card: 'Type your flavours, sizes and pack counts. Get a clean, unique code for every one.',
  group: 'kit', region: ['any', 'in', 'us', 'uk', 'eu', 'gulf'], color: 'lime',
  title: 'SKU Generator: Free Codes for Your Whole Range',
  desc: 'Free SKU generator for food, beauty and home brands. Enter products, flavours, sizes and pack counts, get unique SKU codes and download them as a CSV.',
  h1: ['SKU', 'generator.'],
  intro: 'List what you sell once. You’ll get a short, readable code for every flavour, size and multipack, checked for clashes and ready for your spreadsheet.',
  inputs: [
    { legend: 'Your range', fields: [
      { id: 'brand', label: 'Brand code', help: 'Two or three letters, or leave it empty', type: 'text', value: 'NM' },
      { id: 'prod', label: 'Products', help: 'One per line', type: 'textarea', value: 'Roasted Makhana\nMillet Chips' },
      { id: 'opt', label: 'Flavours, colours or scents', help: 'One per line. Leave empty if you have none', type: 'textarea', value: 'Peri Peri\nPudina\nCheese' },
      { id: 'size', label: 'Sizes', help: 'Separated by commas', type: 'text', value: '30 g, 75 g' },
      { id: 'pack', label: 'Pack counts', help: 'Separated by commas. 1 is a single', type: 'text', value: '1, 6' },
    ] },
    { legend: 'How the code looks', fields: [
      { id: 'len', label: 'Letters per word group', type: 'select', numeric: true, value: '3', options: [['2', '2 letters'], ['3', '3 letters'], ['4', '4 letters']] },
      { id: 'sep', label: 'Between parts', type: 'select', value: '-', options: [['-', 'Dash, NM-RMK-PPR'], ['_', 'Underscore, NM_RMK_PPR'], ['', 'Nothing, NMRMKPPR']] },
      { id: 'num', label: 'Add a running number at the end', type: 'check', value: false },
    ] },
  ],
  compute(v, h) {
    const lines = (s, by) => [...new Set(String(s || '').split(by).map(x => x.trim()).filter(Boolean))];
    const clean = s => s.normalize('NFD').replace(/[^A-Za-z0-9 ]/g, '').toUpperCase();
    // Initials first, then the strongest letters of the last word. Codes already used in the same column get a different ending.
    const code = (name, n, used) => {
      const w = clean(name).split(/\s+/).filter(Boolean);
      if (!w.length) w.push('X');
      const last = w[w.length - 1], strong = x => x[0] + x.slice(1).replace(/[AEIOU]/g, '') + x.slice(1).replace(/[^AEIOU]/g, '');
      const pool = w.slice(0, -1).map(x => x[0]).join('') + strong(last), all = w.join('');
      const tries = [pool.slice(0, n)];
      for (let i = n; i < all.length; i++) tries.push(pool.slice(0, n - 1) + all[i]);
      for (let i = 2; i < 400; i++) tries.push(pool.slice(0, Math.max(1, n - String(i).length)) + i);
      const c = tries.find(x => x && !used.has(x)) || pool; used.add(c); return c;
    };
    const uP = new Set(), uO = new Set(), P = lines(v.prod, /\n/).slice(0, 60).map(x => [x, code(x, v.len, uP)]), O = lines(v.opt, /\n/).slice(0, 60).map(x => [x, code(x, v.len, uO)]);
    const Z = lines(v.size, /[,\n]/).slice(0, 20).map(x => [x, clean(x.replace(/\./g, 'P')).replace(/\s/g, '')]).filter(x => x[1]), K = lines(v.pack, /[,\n]/).map(x => Math.round(parseFloat(x))).filter(x => x > 0 && x < 1000).slice(0, 20);
    const none = [['', '']], brand = clean(v.brand || '').replace(/\s/g, '').slice(0, 6), out = [], seen = {};
    let dup = 0;
    for (const p of P) for (const o of O.length ? O : none) for (const z of Z.length ? Z : none) for (const k of K.length ? [...new Set(K)] : [1]) {
      if (out.length >= 1500) break;
      let sku = [brand, p[1], o[1], z[1], k > 1 ? 'X' + k : '', v.num ? String(out.length + 1).padStart(3, '0') : ''].filter(Boolean).join(v.sep);
      if (seen[sku]) { dup++; sku += v.sep + 'V' + (++seen[sku]); } else seen[sku] = 1;
      out.push([sku, [p[0], o[0], z[0], k > 1 ? 'pack of ' + k : ''].filter(Boolean).join(', ')]);
    }
    const long = out.reduce((a, x) => Math.max(a, x[0].length), 0), warn = [];
    if (long > 40) warn.push('Some codes pass 40 characters, which is Amazon’s limit. Use fewer letters or drop a part.');
    else if (long > 16) warn.push('Your longest code is ' + long + ' characters. Shopify suggests 16 or fewer, so try 2 letters per group.');
    if (dup) warn.push(dup + ' codes clashed, so we added V2, V3 and so on. Check your sizes for near-duplicates.');
    if (/^0/.test((out[0] || [''])[0])) warn.push('Codes starting with 0 lose the zero in spreadsheets. Start with a letter.');
    if (/^\d+$/.test((out[0] || [''])[0])) warn.push('These codes are only numbers. Add a brand code so nobody mixes them up with a barcode.');
    const amb = out.filter(x => /[01]/.test(x[0]) && /[OI]/.test(x[0])).length;
    if (amb) warn.push(amb + ' codes hold both a 0 or 1 and a letter O or I. Read those out carefully on the phone.');
    if (!out.length) return { headline: [{ label: 'Codes made', value: '0' }], verdict: { tone: 'mid', text: 'Type at least one product to start.' } };
    return {
      headline: [{ label: 'Codes made', value: h.num(out.length) }, { label: 'Characters in the longest', value: String(long) }],
      verdict: warn.length ? { tone: 'mid', text: warn.join(' ') } : { text: 'Every code is unique and short enough for Shopify and Amazon.' },
      html: '<div class="card"><h2>Your SKU list</h2><div class="acts" style="margin:12px 0"><button type="button" class="btn" id="csv">Download CSV</button><button type="button" class="btn w" id="cps">Copy codes</button><span class="note" id="cm" role="status"></span></div><div class="skus" tabindex="0" role="region" aria-label="SKU list"><table class="rows"><thead><tr><th scope="col">SKU</th><th scope="col">What it is</th></tr></thead><tbody>' + out.map(x => '<tr><td>' + h.esc(x[0]) + '</td><td>' + h.esc(x[1]) + '</td></tr>').join('') + '</tbody></table></div></div>',
      after(el, h) {
        const q = s => '"' + (/^[=+\-@]/.test(s) ? "'" : '') + s.replace(/"/g, '""') + '"';
        el.querySelector('#csv').onclick = () => h.save('sku-list.csv', '\ufeffSKU,Product\r\n' + out.map(x => q(x[0]) + ',' + q(x[1])).join('\r\n'), 'text/csv');
        el.querySelector('#cps').onclick = () => { const m = el.querySelector('#cm'); (navigator.clipboard ? navigator.clipboard.writeText(out.map(x => x[0]).join('\n')) : Promise.reject()).then(() => { m.textContent = 'Copied'; }, () => { m.textContent = 'Couldn’t copy. Use the CSV instead.'; }); };
      },
    };
  },
  copy: false,
  tests: [
    { in: {}, has: ['"24"', 'NM-RMK-PPR-30G', 'NM-RMK-PPR-30G-X6'] },
    { in: { prod: 'Face Wash', opt: '', size: '', pack: '', brand: '' }, has: ['"1"', 'FWS'] },
    { in: { prod: 'Mango\nMangosteen', opt: '', size: '100 ml', pack: '1', sep: '' }, has: ['"2"'] },
    { in: { prod: 'Tea', opt: 'Mint', size: '2.5 g, 25 g', pack: '1', len: 2 }, has: ['2P5G', '25G'] },
  ],
  style: '.skus{max-height:420px;overflow:auto;border:3px solid #000;padding:0 12px}.skus .rows{margin:0}.skus .rows th{position:sticky;top:0;background:#fff;color:#000;font-weight:800}.skus .rows td:first-child{font-weight:800;color:#000;overflow-wrap:anywhere}.skus .rows td:last-child{text-align:left;font-weight:600}.skus .rows td,.skus .rows th{padding-right:12px}',
  learn: `<h2>What a SKU is for</h2>
<p>A SKU is your own private name for one exact thing on your shelf. “Peri Peri makhana, 75 g, pack of six” is a mouthful for a packer at 7pm. <b>NM-RMK-PPR-75G-X6</b> isn’t. The shopper never needs it. Your warehouse, your spreadsheet and your marketplace listings all do.</p>
<p>The rule that saves you later: if two things can’t be swapped in a box without the customer noticing, they need two codes. A new flavour, size or multipack is a new SKU. A small artwork change usually isn’t, unless old and new stock have to be kept apart.</p>
<h2>How the codes above are built</h2>
<ol><li><b>Brand.</b> Two or three letters. Useful once you run a second brand.</li><li><b>Product.</b> First letters of each word, then the strongest letters of the last one. Roasted Makhana becomes RMK.</li><li><b>Flavour or colour.</b> Same method. If two would give the same code, one gets a different ending.</li><li><b>Size.</b> Kept as you say it, so 75 g is 75G. A decimal point turns into P, so 2.5 g is 2P5G.</li><li><b>Pack count.</b> X6 means six. Singles get nothing.</li></ol>
<h2>Rules worth sticking to</h2>
<ul><li>Shopify suggests 16 characters or fewer and warns against spaces and symbols. Dashes and underscores are fine.</li><li>Amazon seller SKUs have to stay within 40 characters.</li><li>Don’t start with a zero. Spreadsheets drop it and your stock count quietly breaks.</li><li>Don’t reuse the code of something you’ve stopped selling. Last year’s returns will turn up under this year’s product.</li><li>Leave out prices, suppliers and dates. They change and the code can’t.</li></ul>`,
  faqs: [['Is a SKU the same as a barcode?', 'No. A SKU is a code you make up and only you use. A barcode number, the GTIN, belongs to you worldwide and comes from GS1. Shops scan the barcode, and your own system can then look up the SKU. Our <a href="{{root}}tools/gs1-barcode-cost-calculator">GS1 cost calculator</a> shows what the real numbers cost.'], ['Should the SKU be printed on the pack?', 'It helps on the outer carton, where packers read it. On the retail pack it’s optional. If you print it, keep it small and near the barcode, away from the batch and date area.'], ['Can I change a SKU later?', 'You can, but it hurts. Orders, returns and ads are all tied to the old one, and some marketplaces make you create a new listing. Settle the pattern before you list anything.'], ['How many SKUs should a new brand start with?', 'As few as you can sell. Three flavours in two sizes with singles and a six-pack is already twelve codes, twelve stock counts and possibly six print plates or files. The generator makes that sum very visible.']],
  sources: [{ name: 'Shopify Help: SKU formats', url: 'https://help.shopify.com/en/manual/products/details/sku' }, { name: 'QuickBooks: Amazon seller SKU limit', url: 'https://quickbooks.intuit.com/za/resources/e-commerce/seller-sku-amazon/' }, { name: 'Zentail: choosing SKU values, zeros and symbols', url: 'https://help.zentail.com/catalog/sku-management/best-practices-for-creating-a-sku-value' }],
  checked: DAY, related: ['barcode-generator', 'gs1-barcode-cost-calculator', 'pack-size-price-calculator'],
  cta: ['Twelve SKUs, one family', 'We design ranges so a shopper can tell the flavours apart and still see one brand. Bring us the list you just made.'],
};
