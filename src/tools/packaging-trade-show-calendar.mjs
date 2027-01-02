import { DAY, ex, LISTCSS, filterUpdate } from './_kit-helpers.mjs';
// [name, start, end, city, venue, country, region, kinds, who it's for, organiser link, note]
const S = [
  ['Gulf Print & Pack', '2027-01-12', '2027-01-14', 'Dubai', 'Dubai World Trade Centre', 'UAE', 'gulf', 'pack', 'Printers, label makers and converters. Handy if you want to meet a Gulf pouch or label supplier in person.', 'https://www.gulfprintpack.com/faqs'],
  ['Winter FancyFaire', '2027-01-17', '2027-01-19', 'San Francisco', 'Moscone Center', 'USA', 'us', 'food', 'Speciality food brands and the shop buyers who stock them.', 'https://www.specialtyfood.com/fancy-food-shows/winter-fancyfaire/'],
  ['Foodex Saudi, Riyadh', '2027-01-26', '2027-01-28', 'Riyadh', 'The Arena Riyadh', 'Saudi Arabia', 'gulf', 'food', 'Food and drink brands looking for Saudi importers, retailers and hotels. Open 4pm to 11pm.', 'https://foodexsaudiexpo.com/'],
  ['Printpack India', '2027-01-30', '2027-02-03', 'Greater Noida', 'India Expo Centre & Mart', 'India', 'in', 'pack', 'Printing, converting and packing machinery. More for factories than for brand owners.', 'https://printpackipama.com/'],
  ['ISM Cologne', '2027-01-31', '2027-02-03', 'Cologne', 'Cologne exhibition grounds', 'Germany', 'eu', 'food', 'Sweets, chocolate and snacks. Buyers, importers and private-label teams.', 'https://www.ism-cologne.com/trade-fair/ism/'],
  ['Fruit Logistica', '2027-02-03', '2027-02-05', 'Berlin', 'Messe Berlin', 'Germany', 'eu', 'food', 'Fresh fruit and vegetables, from growers to supermarket buyers.', 'https://www.fruitlogistica.com/'],
  ['Paris Packaging Week', '2027-02-03', '2027-02-04', 'Paris', 'Paris Expo Porte de Versailles', 'France', 'eu', 'pack beauty', 'Beauty, perfume, drinks and premium packs. Strong for designers and pack developers.', 'https://www.parispackagingweek.com/en/'],
  ['The Packaging Conference', '2027-02-15', '2027-02-17', 'Miami', 'Miami Marriott Dadeland', 'USA', 'us', 'pack', 'A sit-down conference for consumer goods companies, resin suppliers and container makers.', 'https://www.thepackagingconference.com/'],
  ['BIOFACH', '2027-02-16', '2027-02-19', 'Nuremberg', 'Exhibition Centre Nuremberg', 'Germany', 'eu', 'food', 'Organic food brands, certifiers and the buyers who only deal in organic.', 'https://www.biofach.de/en'],
  ['Anuga FoodTec', '2027-02-23', '2027-02-26', 'Cologne', 'Cologne exhibition grounds', 'Germany', 'eu', 'pack food', 'Food and drink processing, filling and packing technology.', 'https://www.anugafoodtec.com/'],
  ['Luxe Pack Los Angeles', '2027-02-23', '2027-02-24', 'Los Angeles', 'LA Convention Center', 'USA', 'us', 'pack beauty', 'Premium packs for beauty, skincare, wine, spirits and fine food.', 'https://www.luxepacklosangeles.com/'],
  ['Packaging Innovations & Empack', '2027-02-24', '2027-02-25', 'Birmingham', 'NEC, Halls 6 to 8', 'UK', 'uk', 'pack', 'UK brands, buyers and pack technologists. A good first show if you’ve never been to one.', 'https://www.packagingbirmingham.com/'],
  ['AAHAR', '2027-03-02', '2027-03-06', 'New Delhi', 'Bharat Mandapam', 'India', 'in', 'food', 'Food, drink, hotel and kitchen supply, run by the India Trade Promotion Organisation.', 'https://www.exhibitionshowcase.com/?p=19067', 'Dates come from a trade report of the organiser’s announcement. We couldn’t open the organiser’s own page, so check before you book.'],
  ['Natural Products Expo West', '2027-03-02', '2027-03-05', 'Anaheim', 'Anaheim Convention Center', 'USA', 'us', 'food beauty', 'Natural food, supplements and personal care. Talks start on 2 March and the show floor opens on the 3rd.', 'https://www.expowest.com/about/general-information/'],
  ['FOODEX Japan', '2027-03-09', '2027-03-12', 'Tokyo', 'Tokyo Big Sight', 'Japan', 'asia', 'food', 'Food and drink exporters who want Japanese importers. Trade visitors only.', 'https://foodex.jma.or.jp/en/'],
  ['ProPak Vietnam', '2027-03-10', '2027-03-12', 'Ho Chi Minh City', 'Saigon Exhibition and Convention Center', 'Vietnam', 'asia', 'pack', 'Processing and packing machinery for factory owners and engineers.', 'https://www.propakvietnam.com/'],
  ['Gulfood', '2027-03-15', '2027-03-19', 'Dubai', 'Dubai World Trade Centre and Dubai Exhibition Centre', 'UAE', 'gulf', 'food', 'Food brands, importers, distributors and retail buyers. It’s spread over two venues, so plan your days by hall.', 'https://www.gulfood.com/'],
  ['Cosmopack Bologna', '2027-03-18', '2027-03-20', 'Bologna', 'Bologna Fair District', 'Italy', 'eu', 'pack beauty', 'Beauty contract makers, ingredients, bottles, pumps and packs.', 'https://www.cosmoprof.com/en/the-fair/cosmopack/'],
  ['IFE', '2027-04-05', '2027-04-07', 'London', 'Excel London', 'UK', 'uk', 'food', 'Food and drink brands meeting UK shops, wholesalers and caterers.', 'https://www.ife.co.uk/'],
  ['Speciality & Fine Food Fair', '2027-04-05', '2027-04-07', 'London', 'Excel London', 'UK', 'uk', 'food', 'Small-batch producers and the delis, farm shops and restaurants that buy from them. Same days and building as IFE.', 'https://www.specialityandfinefoodfairs.co.uk/where-when'],
  ['PACK EXPO Southeast', '2027-04-12', '2027-04-14', 'Atlanta', 'Georgia World Congress Center', 'USA', 'us', 'pack', 'Packing lines and materials for consumer goods companies in the American south-east.', 'https://www.packexposoutheast.com/'],
  ['Warsaw Pack', '2027-04-13', '2027-04-15', 'Warsaw', 'Halls E and F, Nadarzyn', 'Poland', 'eu', 'pack', 'Packing machines, films, labels and coding. Central European suppliers.', 'https://warsawpack.pl/en/'],
  ['FHA, Food & Hospitality Asia', '2027-04-20', '2027-04-23', 'Singapore', 'Singapore Expo', 'Singapore', 'asia', 'food', 'Distributors, retailers and hotels from across South-East Asia.', 'https://www.foodnhotelasia.com/'],
  ['Saudi Plastics, Petrochem, Print & Pack', '2027-04-26', '2027-04-29', 'Riyadh', 'Riyadh International Convention & Exhibition Center', 'Saudi Arabia', 'gulf', 'pack', 'Plastics makers, printers, converters and packaging engineers.', 'https://saudi-pppp.com/'],
  ['Hispack', '2027-05-04', '2027-05-07', 'Barcelona', 'Fira Gran Via', 'Spain', 'eu', 'pack', 'Packaging, labelling and logistics for makers of food and non-food goods.', 'https://www.hispack.com/en/'],
  ['CIBUS', '2027-05-04', '2027-05-06', 'Parma', 'Fiere di Parma', 'Italy', 'eu', 'food', 'Italian food companies and the international buyers looking for them.', 'https://www.cibus.it/en/'],
  ['Luxe Pack New York', '2027-05-05', '2027-05-06', 'New York', 'Javits Center', 'USA', 'us', 'pack beauty', 'Premium packs for beauty, drinks and fine food, with designers and agencies in the crowd.', 'https://www.luxepacknewyork.com/'],
  ['Global Food Pro', '2027-05-13', '2027-05-15', 'Bengaluru', 'BIEC', 'India', 'in', 'food', 'A first-time show for food makers, retail chains and overseas buyers. Free visitor registration.', 'https://globalfoodpro.com/'],
  ['Sweets & Snacks Expo', '2027-05-18', '2027-05-20', 'Indianapolis', 'Indiana Convention Center', 'USA', 'us', 'food', 'Candy and snack brands, brokers and US retail buyers.', 'https://sweetsandsnacks.com/'],
  ['PLMA World of Private Label', '2027-05-25', '2027-05-26', 'Amsterdam', 'Check with the organiser', 'Netherlands', 'eu', 'food', 'Factories that make own-brand products for supermarkets.', 'https://www.plmainternational.com/'],
  ['THAIFEX – Anuga Asia', '2027-05-25', '2027-05-29', 'Bangkok', 'IMPACT Muang Thong Thani', 'Thailand', 'asia', 'food', 'Asian food and drink producers with international buyers.', 'https://thaifex-anuga.com/'],
  ['EXPO PACK Guadalajara', '2027-06-08', '2027-06-10', 'Guadalajara', 'Check with the organiser', 'Mexico', 'us', 'pack', 'Processing and packing suppliers for western Mexico.', 'https://www.pmmi.org/trade-shows'],
  ['ProPak Asia', '2027-06-09', '2027-06-12', 'Bangkok', 'IMPACT Muang Thong Thani', 'Thailand', 'asia', 'pack', 'Food, drink and pharma processing, filling, coding and labelling.', 'https://propakasia.com/ppka/2027/en/about.asp'],
  ['PackPlus', '2027-07-22', '2027-07-24', 'New Delhi', 'Bharat Mandapam', 'India', 'in', 'pack', 'Pouch, carton, label and corrugated suppliers under one roof. The easiest Indian show for a brand owner who needs quotes.', 'https://www.packplus.in/'],
  ['Summer Fancy Food Show', '2027-07-25', '2027-07-27', 'New York', 'Check with the organiser', 'USA', 'us', 'food', 'Speciality food makers, shop buyers, distributors and investors.', 'https://www.specialtyfood.com/fancy-food-shows/summer/'],
  ['Newtopia Now', '2027-09-14', '2027-09-16', 'Rosemont, near Chicago', 'Rosemont', 'USA', 'us', 'food beauty', 'Newer natural brands and independent retailers. The show floor opens on the 15th.', 'https://www.newtopianow.com/en/home.html'],
  ['FACHPACK', '2027-09-21', '2027-09-23', 'Nuremberg', 'Exhibition Centre Nuremberg', 'Germany', 'eu', 'pack', 'Everyday working packaging for food, pharma and consumer goods. The big German packaging date of 2027.', 'https://www.fachpack.de/en/'],
  ['London Packaging Week', '2027-09-22', '2027-09-23', 'London', 'Excel London', 'UK', 'uk', 'pack beauty', 'Packaging for food, drink, beauty and luxury, with designers and brand teams walking the floor.', 'https://www.londonpackagingweek.com/'],
  ['PACK EXPO Las Vegas', '2027-09-27', '2027-09-29', 'Las Vegas', 'Las Vegas Convention Center', 'USA', 'us', 'pack', 'Packing and processing machinery at a very large scale. Pick your booths before you land.', 'https://www.packexpolasvegas.com/'],
  ['Saudi Food Show', '2027-09-27', '2027-09-29', 'Riyadh', 'Riyadh Front Exhibition & Conference Center', 'Saudi Arabia', 'gulf', 'food', 'Food and drink, ingredients and packing for Saudi retail and catering. Back in Riyadh after Jeddah in 2026.', 'https://www.thesaudifoodshow.com/'],
  ['NACS Show', '2027-10-05', '2027-10-08', 'Atlanta', 'Georgia World Congress Center', 'USA', 'us', 'food', 'Convenience stores and fuel stations. Drinks and snacks people buy on the move. The expo floor runs 6 to 8 October.', 'https://www.nacsshow.com/'],
  ['Anuga', '2027-10-09', '2027-10-13', 'Cologne', 'Cologne exhibition grounds', 'Germany', 'eu', 'food', 'Ten food and drink shows in one place, for exporters, importers and supermarket buyers.', 'https://www.anuga.com/trade-fair/anuga/'],
  ['Gulfood Manufacturing', '2027-11-02', '2027-11-04', 'Dubai', 'Dubai Exhibition Centre, Expo City', 'UAE', 'gulf', 'pack food', 'Ingredients, processing and packing lines for food factories.', 'https://gulfoodmanufacturing.com/'],
  ['Anuga Select India', '2027-11-26', '2027-11-28', 'Mumbai', 'Bombay Exhibition Centre', 'India', 'in', 'food pack', 'Indian food and drink brands and importers. Anuga FoodTec India, on machinery and packing, runs alongside.', 'https://anuga-india.com/dates-and-opening-hours.html'],
  ['Cosmoprof India', '2027-12-09', '2027-12-11', 'Mumbai', 'Jio World Convention Centre', 'India', 'in', 'beauty pack', 'Beauty brands, contract makers, ingredients and packs.', 'https://cosmoprofindia.com/'],
];
const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], sm = i => M[i].slice(0, 3);
const span = (a, b) => { const [, m1, d1] = a.split('-').map(Number), [, m2, d2] = b.split('-').map(Number); return m1 === m2 ? `${d1}–${d2} ${sm(m1 - 1)}` : `${d1} ${sm(m1 - 1)} – ${d2} ${sm(m2 - 1)}`; };
const KIND = { pack: 'Packaging', food: 'Food and drink', beauty: 'Beauty' };
const card = ([name, a, b, city, venue, country, reg, kind, who, url, note]) => {
  const ms = [...new Set([a, b].map(x => +x.split('-')[1]))].join(' ');
  return `<article class="show it" data-region="${reg}" data-month="${ms}" data-kind="${kind}" data-n="${ex(name)}" data-s="${a}" data-e="${b}" data-l="${ex([venue, city, country].filter(x => !/^Check/.test(x)).join(', '))}" data-u="${ex(url)}">
<p class="dt"><time datetime="${a}">${span(a, b)}</time></p><div><h3>${ex(name)}</h3><p class="wh">${ex(city)}, ${ex(country)}${/^Check/.test(venue) ? '' : ` · ${ex(venue)}`}</p><p>${ex(who)}</p>${note ? `<p class="flag">${ex(note)}</p>` : ''}<p class="ln">${kind.split(' ').map(k => `<span class="tag">${KIND[k]}</span>`).join('')}<a href="${ex(url)}" rel="noopener" target="_blank">${/exhibitionshowcase/.test(url) ? 'Report of the dates' : 'Organiser’s page'}</a></p></div></article>`;
};
const months = [...new Set(S.map(s => +s[1].split('-')[1]))];
export default {
  slug: 'packaging-trade-show-calendar', short: 'Packaging and food trade shows 2027', card: `${S.length} shows in India, the Gulf, UK, Europe, US and Asia, with dates you can add to your calendar.`,
  group: 'kit', region: ['any', 'in', 'us', 'uk', 'eu', 'gulf'], color: 'sun', wide: true,
  title: 'Packaging and Food Trade Shows 2027: Dates Calendar',
  desc: `${S.length} packaging, food and beauty trade shows in 2027 across India, the Gulf, UK, Europe, US and Asia. Filter by region and month, then add dates to your calendar.`,
  h1: ['Packaging and food trade', 'shows 2027.'],
  intro: `Pick a region and a month. You’ll see what’s on, who it suits and where the date came from, and you can save any show to your phone’s calendar.`,
  inputs: [{ legend: 'Find a show', fields: [
    { id: 'region', label: 'Region', type: 'select', value: '', options: [['', 'Everywhere'], ['in', 'India'], ['gulf', 'Gulf'], ['uk', 'United Kingdom'], ['eu', 'Europe'], ['us', 'US and Mexico'], ['asia', 'Rest of Asia']] },
    { id: 'month', label: 'Month', type: 'select', value: '', options: [['', 'All of 2027'], ...months.map(m => [String(m), M[m - 1]])] },
    { id: 'kind', label: 'About', type: 'select', value: '', options: [['', 'Anything'], ['pack', 'Packaging'], ['food', 'Food and drink'], ['beauty', 'Beauty']] },
    { id: 'q', label: 'Search', type: 'text', value: '', placeholder: 'City, country or show' },
  ] }],
  mount(out, h) {
    out.innerHTML = '<p class="cnt" id="cnt"></p><div class="acts"><button type="button" class="btn" id="all">Add these to my calendar</button><button type="button" class="btn w" id="prn">Print this list</button></div>';
    var d = function (x) { return x.replace(/-/g, ''); };
    var t = function (x) { return x.replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1'); };
    // calendar files allow 75 bytes a line; longer ones carry on after a line break and a space
    var fold = function (l) { var o = '', n = 0, e = new TextEncoder(); Array.from(l).forEach(function (c) { var b = e.encode(c).length; if (n + b > 73) { o += '\r\n '; n = 1; } o += c; n += b; }); return o; };
    var ev = function (e) {
      var a = e.dataset, end = new Date(a.e + 'T00:00:00Z'); end.setUTCDate(end.getUTCDate() + 1);
      return ['BEGIN:VEVENT', 'UID:' + a.n.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-2027@mrpentool.com', 'DTSTAMP:20261229T000000Z', 'DTSTART;VALUE=DATE:' + d(a.s), 'DTEND;VALUE=DATE:' + d(end.toISOString().slice(0, 10)), 'SUMMARY:' + t(a.n), 'LOCATION:' + t(a.l), 'DESCRIPTION:' + t('Check the dates with the organiser before you book: ' + a.u), 'TRANSP:TRANSPARENT', 'END:VEVENT'];
    };
    var file = function (list, name) { h.save(name, ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//House of Pentool//Trade shows 2027//EN'].concat([].concat.apply([], list.map(ev)), ['END:VCALENDAR']).map(fold).join('\r\n') + '\r\n', 'text/calendar'); };
    var now = new Date(), today = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2);
    document.querySelectorAll('.show').forEach(function (e) {
      var p = e.querySelector('.ln');
      if (e.dataset.e < today) { var s = document.createElement('span'); s.className = 'tag over'; s.textContent = 'Finished'; p.prepend(s); return; }
      var b = document.createElement('button'); b.type = 'button'; b.className = 'ad'; b.textContent = 'Add to calendar'; b.setAttribute('aria-label', 'Add ' + e.dataset.n + ' to my calendar');
      b.addEventListener('click', function () { file([e], e.dataset.n.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-2027.ics'); }); p.appendChild(b);
    });
    document.getElementById('all').addEventListener('click', function () { var l = Array.from(document.querySelectorAll('.show:not([hidden])')); if (l.length) file(l, 'trade-shows-2027.ics'); });
    document.getElementById('prn').addEventListener('click', function () { window.print(); });
  },
  update: filterUpdate,
  style: LISTCSS + `.shows{max-width:1080px}.show{display:grid;grid-template-columns:150px minmax(0,1fr);gap:20px;padding:18px 0;border-top:3px solid #000}.show .dt{margin:0;font-weight:800;color:#000;font-size:18px;font-variant-numeric:tabular-nums}.show h3{margin:0 0 2px!important}.show .wh{font-weight:700;color:#000;margin:0 0 6px}.show p{margin:0 0 8px;max-width:72ch}.show .flag{background:var(--sun);border:2px solid #000;padding:6px 10px;color:#000;font-size:15px;font-weight:600}.show .ln{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;margin:0}.ad{border:2px solid #000;background:var(--lime);font:800 13px/1.2 "Plus Jakarta Sans",sans-serif;padding:7px 12px;min-height:36px;cursor:pointer;color:#000}.tag.over{background:#e2e8f0}.gr>h2{margin:36px 0 12px!important}
@media(max-width:600px){.show{grid-template-columns:minmax(0,1fr);gap:4px}}
@media print{.hero{background:#fff!important;border:0}.hero .wrap,.sec{padding:8px 0}.hero .sub,.tool form,.np,.sec.lime,.prose .faq,.prose .faq~*,.ad{display:none!important}.hero h1{font-size:22px}.hero h1 .box{border:0;box-shadow:none;padding:0}.sec{border:0!important}.show{padding:6px 0;font-size:12px;break-inside:avoid;gap:12px;grid-template-columns:110px 1fr}.show h3{font-size:14px}.show .dt{font-size:13px}.gr>h2{font-size:15px;margin:10px 0 4px!important;break-after:avoid}}`,
  learn: `<div class="shows">${months.map(m => `<section class="gr"><h2>${M[m - 1]} 2027</h2>${S.filter(s => +s[1].split('-')[1] === m).map(card).join('\n')}</section>`).join('\n')}</div>
<div class="np prose"><p class="warn">Shows move. We opened each link on ${DAY}. On 2 January 2027 we looked again at the shows from January to April, and every date we could recheck was the same. FOODEX Japan and ProPak Vietnam are the two we couldn’t confirm a second time. Check the organiser’s page before you pay for flights or a stand.</p>
<h2>Which kind of show do you need?</h2>
<p>If you’re looking for a pouch, box or bottle supplier, go to a packaging show. If you’re looking for shops and distributors, go to a food show. Founders mix these up all the time and spend two days talking to machine salespeople when they wanted a retail buyer. A few shows, such as Anuga Select India with its FoodTec neighbour, let you do both on one ticket to Mumbai.</p>
<p>For a first trip, walk the show before you book a stand. You’ll learn which halls your buyers actually visit, what the good stands bring, and whether your pack looks right beside its neighbours.</p>
<h2>What to take with you</h2>
<ul><li>Two or three finished packs, filled. An empty pouch tells a supplier nothing about how it stands.</li><li>Your fill weight, shelf life target and first order size. Without those three, every quote you get will be a guess.</li><li>A one-page brief. Our <a href="{{root}}tools/packaging-brief-template">packaging brief template</a> prints on a sheet or two.</li><li>A phone photo of every sample next to the supplier’s card. By evening they all look the same.</li></ul>
<h2>Shows we left out on purpose</h2>
<p>Sino-Pack in Guangzhou (early March) and Prod&amp;Pack in Lyon (mid November) are both planned for 2027, but on the day we looked their own pages gave two different sets of dates. PackPlus South in Bengaluru hadn’t put up a 2027 date. We’d rather leave a gap than send you on the wrong day.</p></div>`,
  faqs: [['When is the next interpack?', 'Not in 2027. The show in Düsseldorf last ran in 2026, and the organisers have set the next one for 10 to 15 June 2029. For a large German packaging show in 2027, look at FACHPACK in Nuremberg in September.'], ['Which 2027 show suits a small Indian food brand?', 'PackPlus in New Delhi in July if you need packaging suppliers. AAHAR in New Delhi in March or Anuga Select India in Mumbai in November if you want distributors and buyers. Gulfood in Dubai makes sense once you can already fill an export order.'], ['Can I visit without a stand?', 'Yes, most of these are open to trade visitors who register online. Many ask for a business card or company details, and some don’t let in under-16s or under-18s.'], ['How do I add a show to my calendar?', 'Press “Add to calendar” beside it. Your phone or laptop gets a small .ics file, which Google Calendar, Apple Calendar and Outlook can all open. “Add these to my calendar” saves everything your filters are showing.']],
  sources: [...S.map(s => ({ name: s[0] + (/exhibitionshowcase/.test(s[9]) ? ', Exhibition Showcase report' : ''), url: s[9] })), { name: 'Interempresas: interpack 2029 dates', url: 'https://www.interempresas.net/Envase/651641-Interpack-2029-se-celebrara-del-10-al-15-de-junio-y-estrenara-nuevo-formato-de-seis-dias.html' }],
  checked: DAY, disclaimer: 'We aren’t connected to any of these shows and nobody paid to be listed.',
  related: ['packaging-brief-template', 'print-ready-file-checklist', 'product-launch-checklist'],
  cta: ['Showing at one of these?', 'We design the packs, samples and sell sheets that go on the table. Tell us your show date and we’ll work back from it.'],
};
