import { DAY } from './_kit-helpers.mjs';
// Word parts shown on the page and read by the script. kind: food drink beauty home any; lang: in / en
const W = [
  ['Swad', 'taste', 'food', 'in'], ['Zaika', 'flavour', 'food', 'in'], ['Rasa', 'juice, essence', 'food drink', 'in'], ['Chatpat', 'tangy, quick', 'food', 'in'], ['Karari', 'crisp', 'food', 'in'], ['Namak', 'salt', 'food', 'in'], ['Mirch', 'chilli', 'food', 'in'], ['Kesar', 'saffron', 'food beauty', 'in'], ['Anna', 'grain, food', 'food', 'in'], ['Bhoj', 'feast', 'food', 'in'], ['Rasoi', 'kitchen', 'food home', 'in'], ['Tadka', 'tempering', 'food', 'in'], ['Meetha', 'sweet', 'food', 'in'], ['Til', 'sesame', 'food', 'in'], ['Ragi', 'finger millet', 'food', 'in'], ['Dhaan', 'paddy', 'food', 'in'], ['Chai', 'tea', 'drink', 'in'], ['Kahwa', 'spiced green tea', 'drink', 'in'], ['Ghoont', 'a sip', 'drink', 'in'], ['Pyaas', 'thirst', 'drink', 'in'], ['Sharbat', 'cooling syrup drink', 'drink', 'in'], ['Pudina', 'mint', 'food drink', 'in'], ['Thanda', 'cold', 'drink', 'in'], ['Jal', 'water', 'drink', 'in'], ['Roop', 'form, beauty', 'beauty', 'in'], ['Noor', 'light, glow', 'beauty', 'in'], ['Kaya', 'body', 'beauty', 'in'], ['Haldi', 'turmeric', 'food beauty', 'in'], ['Chandan', 'sandalwood', 'beauty', 'in'], ['Gulab', 'rose', 'beauty drink', 'in'], ['Mogra', 'jasmine', 'beauty home', 'in'], ['Neem', 'neem tree', 'beauty home', 'in'], ['Itr', 'perfume', 'beauty', 'in'], ['Resham', 'silk', 'beauty home', 'in'], ['Ghar', 'home', 'home', 'in'], ['Aangan', 'courtyard', 'home', 'in'], ['Diya', 'lamp', 'home', 'in'], ['Saaf', 'clean', 'home', 'in'], ['Mitti', 'earth, clay', 'any', 'in'], ['Taaza', 'fresh', 'food drink', 'in'], ['Desi', 'home-grown', 'any', 'in'], ['Vana', 'forest', 'any', 'in'], ['Surya', 'sun', 'any', 'in'], ['Chand', 'moon', 'any', 'in'], ['Hara', 'green', 'any', 'in'], ['Tara', 'star', 'any', 'in'],
  ['Crumb', 'a small bite', 'food', 'en'], ['Grain', '', 'food', 'en'], ['Salt', '', 'food', 'en'], ['Toast', '', 'food', 'en'], ['Pickle', '', 'food', 'en'], ['Pantry', '', 'food', 'en'], ['Nibble', '', 'food', 'en'], ['Crunch', '', 'food', 'en'], ['Harvest', '', 'food', 'en'], ['Spoon', '', 'food', 'en'], ['Oat', '', 'food', 'en'], ['Ember', 'glowing coal', 'food home', 'en'], ['Sip', '', 'drink', 'en'], ['Brew', '', 'drink', 'en'], ['Fizz', '', 'drink', 'en'], ['Zest', '', 'food drink', 'en'], ['Pour', '', 'drink', 'en'], ['Orchard', '', 'drink food', 'en'], ['Spring', '', 'drink', 'en'], ['Steep', 'to soak tea', 'drink', 'en'], ['Bloom', '', 'beauty', 'en'], ['Dew', '', 'beauty drink', 'en'], ['Glow', '', 'beauty', 'en'], ['Petal', '', 'beauty', 'en'], ['Balm', '', 'beauty', 'en'], ['Velvet', '', 'beauty home', 'en'], ['Nectar', '', 'beauty drink', 'en'], ['Bare', '', 'beauty', 'en'], ['Hearth', 'fireplace floor', 'home', 'en'], ['Linen', '', 'home', 'en'], ['Nook', '', 'home', 'en'], ['Wick', 'candle thread', 'home', 'en'], ['Suds', 'soap foam', 'home beauty', 'en'], ['Tidy', '', 'home', 'en'], ['Wild', '', 'any', 'en'], ['Copper', '', 'any', 'en'], ['Meadow', '', 'any', 'en'], ['Clay', '', 'any', 'en'], ['Stone', '', 'any', 'en'], ['North', '', 'any', 'en'], ['Honest', '', 'any', 'en'], ['Little', '', 'any', 'en'],
];
const A = [['Purana', 'old', 'in'], ['Naya', 'new', 'in'], ['Asli', 'real', 'in'], ['Chhota', 'small', 'in'], ['Meri', 'my', 'in'], ['Apna', 'our own', 'in'], ['Nani', 'grandmother', 'in'], ['Gaon', 'village', 'in'], ['Seedha', 'straight', 'in'], ['Pehla', 'first', 'in'], ['Good', '', 'en'], ['Slow', '', 'en'], ['Plain', '', 'en'], ['Two', '', 'en'], ['Loud', '', 'en'], ['Sunday', '', 'en'], ['Odd', '', 'en'], ['Bright', '', 'en'], ['Second', '', 'en'], ['Red', '', 'en']];
const E = [['& Co', 'pair'], ['House', 'pair'], ['Works', 'pair'], ['Theory', 'pair'], ['Club', 'pair'], ['Street', 'pair'], ['Wala', 'pair'], ['Ghar', 'pair'], ['a', 'coin'], ['o', 'coin'], ['ly', 'coin'], ['ora', 'coin'], ['ista', 'coin'], ['ino', 'coin'], ['ika', 'coin'], ['eva', 'coin'], ['oro', 'coin'], ['una', 'coin']];
const li = (w, m, at) => `<li ${at}><b>${w}</b>${m ? ` <span>${m}</span>` : ''}</li>`;
const list = l => `<ul class="wl">${W.filter(x => x[3] === l).map(([w, m, k]) => li(w, m, `data-w="${w}" data-k="${k}" data-l="${l}"`)).join('')}</ul>`;
export default {
  slug: 'brand-name-generator', short: 'Brand name generator', card: 'Name ideas for food, drink, beauty and home brands, with checks for label fit and how they sound.',
  group: 'brand', region: ['any', 'in', 'us', 'uk', 'eu', 'gulf'], color: 'rose',
  title: 'Brand Name Generator for Food, Beauty and Home',
  desc: 'Free brand and product name generator for food, drink, beauty and home. Mixes Indian and English words, checks label fit and sound.',
  h1: ['Brand name', 'generator.'],
  intro: 'Choose what you sell and how the name should feel. You’ll get twelve ideas at a time, each checked for label fit, sound and spelling. Save the ones you like.',
  inputs: [
    { legend: 'What you’re naming', fields: [
      { id: 'cat', label: 'Kind of product', type: 'select', value: 'food', options: [['food', 'Food and snacks'], ['drink', 'Drinks'], ['beauty', 'Beauty and personal care'], ['home', 'Home products']] },
      { id: 'own', label: 'A word that must be in it', help: 'Leave empty if you’re open', type: 'text', value: '', placeholder: 'For example makhana' },
    ] },
    { legend: 'How it should feel', fields: [
      { id: 'lang', label: 'Words from', type: 'select', value: '', options: [['', 'Indian languages and English'], ['in', 'Indian languages only'], ['en', 'English only']] },
      { id: 'kind', label: 'Type of name', type: 'select', value: '', options: [['', 'A mix'], ['pair', 'Two words, like “Slow Grain”'], ['join', 'Two words joined, like “Saltmitti”'], ['coin', 'Made-up, like “Rasora”']] },
      { id: 'max', label: 'Longest name (letters)', type: 'number', value: 12, min: 4, max: 24 },
      { id: 'first', label: 'Starts with', help: 'One letter, or leave empty', type: 'text', value: '' },
    ] },
    { legend: 'Your label', fields: [
      { id: 'wide', label: 'Space for the name (mm wide)', type: 'number', value: 70, min: 10, max: 600 },
      { id: 'test', label: 'Check a name you already have', type: 'text', value: '', placeholder: 'Type it here' },
    ] },
  ],
  mount(out, h, run) {
    var saved = []; try { saved = JSON.parse(localStorage.getItem('hop-names') || '[]'); } catch (e) {}
    if (!Array.isArray(saved)) saved = [];
    window.kitNames = { saved: saved.filter(function (x) { return typeof x === 'string'; }), seed: 0, key: '', list: [] };
    out.innerHTML = '<div class="card" id="own1" hidden></div><div class="card"><h2>Name ideas</h2><div id="names"></div><div class="acts" style="margin-top:16px"><button type="button" class="btn" id="more">Show twelve more</button></div></div><div class="card"><h2>Your shortlist</h2><div id="keep"></div><div class="acts" style="margin-top:12px"><button type="button" class="btn w" id="cpn">Copy shortlist</button><span class="note" id="nm" role="status"></span></div></div>';
    document.getElementById('more').onclick = function () { window.kitNames.seed++; run(); };
    out.addEventListener('click', function (e) {
      var b = e.target.closest('[data-save]'); if (!b) return;
      var K = window.kitNames, n = b.getAttribute('data-save'), i = K.saved.indexOf(n);
      if (i < 0) K.saved.push(n); else K.saved.splice(i, 1);
      try { localStorage.setItem('hop-names', JSON.stringify(K.saved)); } catch (x) {}
      run();
      var again = Array.from(out.querySelectorAll('[data-save]')).find(function (x) { return x.getAttribute('data-save') === n; }); if (again) again.focus();
    });
    document.getElementById('cpn').onclick = function () { var m = document.getElementById('nm'); (navigator.clipboard ? navigator.clipboard.writeText(window.kitNames.saved.join('\n')) : Promise.reject()).then(function () { m.textContent = 'Copied'; }, function () { m.textContent = 'Couldn’t copy. Select the names instead.'; }); };
  },
  update(v, h) {
    var K = window.kitNames, get = function (s) { return Array.from(document.querySelectorAll(s)); };
    var low = function (s) { return s.toLowerCase().replace(/[^a-z]/g, ''); };
    var key = JSON.stringify([v.cat, v.own, v.lang, v.kind, v.max, v.first, K.seed]);
    var check = function (n) {
      var l = low(n), len = n.replace(/\s/g, '').length, syl = (l.replace(/e$/, '').match(/[aeiouy]+/g) || ['']).length, r = [], bad = 0;
      if (len > 14) { r.push('long for a small label'); bad += 2; }
      if (/[^aeiouy]{4,}/.test(l)) { r.push('hard to say, too many consonants together'); bad += 2; }
      if (/([a-z])\1\1/.test(l)) { r.push('three of the same letter in a row'); bad += 2; }
      if (/(..)\1/.test(l)) { r.push('a sound repeats'); bad += 1; }
      if (syl > 4) { r.push(syl + ' beats when spoken'); bad += 1; }
      if (/[iljtf]{4,}/.test(l)) { r.push('thin letters blur together in small type'); bad += 1; }
      if (/(ph|gh|ough|eigh|x|q)/.test(l)) { r.push('people may misspell it'); bad += 1; }
      return { len: len, syl: syl, notes: r, bad: bad, mm: v.wide / Math.max(n.length, 1) * .95 };
    };
    var row = function (n, inList) {
      var c = check(n), on = K.saved.indexOf(n) > -1;
      return '<div class="nm"><div><b>' + h.esc(n) + '</b><small>' + c.len + ' characters, ' + c.syl + (c.syl === 1 ? ' beat' : ' beats') + ', about ' + h.num(c.mm, 1) + ' mm tall on your label' + (c.notes.length ? '. Watch out: ' + h.esc(c.notes.join('; ')) : '. Easy to say and spell') + '.</small></div><button type="button" data-save="' + h.esc(n) + '" aria-pressed="' + on + '">' + (inList ? 'Remove' : on ? 'Saved' : 'Save') + '</button></div>';
    };
    if (K.key !== key) {
      K.key = key;
      var ok = function (k) { return !k || k === 'any' || k.split(' ').indexOf(v.cat) > -1; };
      var W = get('.wl:not(.al):not(.el) [data-w]').filter(function (e) { return ok(e.dataset.k) && (!v.lang || e.dataset.l === v.lang); }).map(function (e) { return e.dataset.w; });
      var A = get('.al [data-w]').filter(function (e) { return !v.lang || e.dataset.l === v.lang; }).map(function (e) { return e.dataset.w; });
      var E = get('.el [data-w]').map(function (e) { return [e.dataset.w, e.dataset.k]; }).filter(function (e) { return !(v.lang === 'en' && (e[0] === 'Wala' || e[0] === 'Ghar')); });
      var pairE = E.filter(function (e) { return e[1] === 'pair'; }).map(function (e) { return e[0]; }), coinE = E.filter(function (e) { return e[1] === 'coin'; }).map(function (e) { return e[0]; });
      var s = 7 + K.seed * 7919 + key.length * 131; key.split('').forEach(function (c) { s = (s * 31 + c.charCodeAt(0)) >>> 0; });
      var rnd = function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
      var pick = function (a) { return a[Math.floor(rnd() * a.length)]; };
      var cap = function (x) { return x.charAt(0).toUpperCase() + x.slice(1).toLowerCase(); };
      var own = v.own.trim().replace(/[^A-Za-z\u00C0-\u024F\u0900-\u097F' ]/g, '').slice(0, 20), f = low(v.first).charAt(0), got = {}, list = [], i = 0;
      while (list.length < 12 && i++ < 6000) {
        var type = v.kind || pick(['pair', 'pair', 'join', 'coin']), a = own ? cap(own) : pick(W), n;
        if (type === 'pair') { var z = rnd(); n = z < .45 ? pick(A) + ' ' + a : z < .7 ? a + ' ' + pick(pairE) : z < .85 && own ? pick(W) + ' ' + a : a + ' ' + pick(W); }
        else if (type === 'join') { var b = pick(W); n = own && rnd() < .5 ? b + a.toLowerCase() : a + b.toLowerCase(); }
        else { var end = pick(coinE); n = (/^[aeiou]/.test(end) ? a.replace(/[aeiou]+$/i, '') : a) + end; }
        if (low(n) === low(a)) continue;
        var parts = n.toLowerCase().split(' ');
        if (got[n] || n.length < 3 || n.replace(/\s/g, '').length > v.max || (parts[1] && parts[0] === parts[1]) || (f && low(n).charAt(0) !== f)) continue;
        if (check(n).bad > (i > 3000 ? 3 : 1)) continue;
        got[n] = 1; list.push(n);
      }
      K.list = list;
    }
    document.getElementById('names').innerHTML = K.list.map(function (n) { return row(n); }).join('') || '<p>Nothing fits. Allow a longer name, clear the first letter, or try another type.</p>';
    document.getElementById('keep').innerHTML = K.saved.map(function (n) { return row(n, 1); }).join('') || '<p>Press Save on any name and it’ll stay here, even if you close the page.</p>';
    var o = document.getElementById('own1'), t = v.test.trim().slice(0, 40); o.hidden = !t; o.innerHTML = t ? '<h2>Your own name</h2>' + row(t) : '';
  },
  style: `[hidden]{display:none!important}.mbar{display:none!important}.tool .out{position:static}.nm{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;padding:12px 0;border-bottom:2px solid #e2e8f0}.nm b{font-size:21px;color:#000;overflow-wrap:anywhere;line-height:1.2}.nm small{display:block;font-size:14px;line-height:1.4;color:var(--mute)}.nm button{border:2px solid #000;background:#fff;font:800 13px "Plus Jakarta Sans",sans-serif;padding:8px 12px;min-height:40px;cursor:pointer;color:#000}.nm button[aria-pressed=true]{background:var(--lime)}.prose .wl{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:0 18px;font-size:15.5px}.prose .wl li{margin:0;padding:5px 0;border-bottom:1px solid #cbd5e1;line-height:1.35}.wl b{color:#000}.wl span{color:var(--mute)}`,
  learn: `<h2>Before you fall in love with a name</h2>
<p class="warn">These names are put together from the word lists below. We don’t check whether anyone already uses them, and plenty of short, nice names are taken. Search before you print anything.</p>
<p>Do it in this order, because the free searches kill most ideas in five minutes.</p>
<ol><li><b>Search the web and the marketplaces.</b> Type the name plus your product on Google, Amazon and Instagram. If another food brand has it, stop.</li>
<li><b>Search the official register where you’ll sell.</b> India: <a href="https://tmrsearch.ipindia.gov.in/tmrpublicsearch/" rel="noopener" target="_blank">IP India public search</a>. US: <a href="https://www.uspto.gov/trademarks/search/federal-trademark-searching" rel="noopener" target="_blank">USPTO search guide</a>. UK: <a href="https://trademarks.ipo.gov.uk/ipo-tmcase" rel="noopener" target="_blank">UK IPO search</a>. Europe: <a href="https://www.euipo.europa.eu/en/trade-marks/before-applying/availability" rel="noopener" target="_blank">EUIPO on TMview</a>. Many countries at once: <a href="https://www.wipo.int/en/web/global-brand-database" rel="noopener" target="_blank">WIPO’s Global Brand Database</a>.</li>
<li><b>Search the sound, too.</b> “Kripsy” and “Crispy” look different and sound the same. The US office treats marks that look alike, sound alike or mean the same as possible conflicts, and looks at related goods even in another class. India’s search has a phonetic option for this.</li>
<li><b>Search each class you’ll need.</b> Snacks and drinks usually sit in different ones. Our <a href="{{root}}tools/trademark-class-finder-india">trademark class finder</a> covers the Indian ones.</li>
<li><b>Pay a trademark lawyer for the last two names.</b> It costs far less than reprinting 20,000 pouches.</li></ol>
<h2>What makes a name work on a pack</h2>
<p>Length decides size. On a pouch with 70 mm of room, a six-letter name can be printed roughly 11 mm tall and a fourteen-letter one gets under 5 mm in the same bold capitals. From two metres away, that’s the difference between being read and being skipped. The height we show is an estimate for ordinary bold capitals. A narrow typeface or two lines will change it.</p>
<p>Say it out loud to someone over a bad phone line and ask them to spell it back. If they can’t, nobody will find you after hearing about you from a friend. Then ask an auntie, a teenager and a Tamil, Bengali or Arabic speaker whether it means anything odd.</p>
<p>Plain words like “Tasty Chips” are easy to understand and hard to own. A made-up word is easier to protect but costs more to explain. Most good food names sit between the two: a real word used in a slightly unexpected place.</p>
<h2>Indian word parts and what they mean</h2>
${list('in')}
<h2>English word parts</h2>
${list('en')}
<h2>Openers and endings</h2>
<ul class="wl al">${A.map(([w, m, l]) => li(w, m, `data-w="${w}" data-l="${l}"`)).join('')}</ul>
<ul class="wl el">${E.map(([w, k]) => li(k === 'coin' ? '-' + w : w, '', `data-w="${w.replace('&', '&amp;')}" data-k="${k}"`)).join('')}</ul>`,
  faqs: [['Are these names free to use?', 'We don’t know, and no generator can promise that. A name can be unregistered and still belong to a business that’s been using it for years. Treat every idea here as a starting point, then search and get legal advice.'], ['Is this made by AI?', 'No. It joins words from the lists on this page using fixed rules, in your browser. Nothing you type is sent to us, and your shortlist is stored only on your own device.'], ['Should my brand name say what the product is?', 'The brand name doesn’t have to. The pack does. Put a plain description right under the name, such as “Roasted makhana, peri peri”, and your name is free to be memorable.'], ['Does an Indian word work abroad?', 'Often, if it’s short and said the way it’s spelled. Rasa and Noor travel well. Words with “gh”, “dh” or “chh” usually get mangled, so test them on someone from that market first.']],
  sources: [{ name: 'USPTO: federal trademark searching', url: 'https://www.uspto.gov/trademarks/search/federal-trademark-searching' }, { name: 'EUIPO: checking availability with TMview', url: 'https://www.euipo.europa.eu/en/trade-marks/before-applying/availability' }, { name: 'WIPO: Global Brand Database', url: 'https://www.wipo.int/en/web/global-brand-database' }, { name: 'Intepat: how to run the IP India public search', url: 'https://www.intepat.com/blog/trademark-search' }],
  checked: DAY, related: ['trademark-class-finder-india', 'packaging-brief-template', 'label-size-calculator'],
  cta: ['Got a name? Now make it look like one', 'We draw logos and packs for food, drink, beauty and home brands. Bring your shortlist to a free call.'],
};
