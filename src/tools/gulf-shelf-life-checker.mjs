import { n, s, sim, table, CHECKED, FIT } from './_in-gulf-helpers.mjs';
const t = {
  slug: 'gulf-shelf-life-checker', short: 'Gulf shelf life checker',
  card: 'Will your food still have enough life left when it lands in the Gulf? Get your last safe sailing date.',
  group: 'ship', region: ['gulf', 'in'], currency: 'AED', locale: 'en-AE', color: 'rose',
  title: 'Gulf Shelf Life Checker: UAE, Saudi and Qatar Imports',
  desc: 'Check how much shelf life your food will have left when it reaches the UAE, Saudi Arabia or Qatar, and the last date you can ship. Dates, rules and sources.',
  h1: ['Gulf shelf life', 'checker.'],
  intro: 'Enter your dates and transit time. You’ll see the shelf life left on arrival, whether it passes the rule and your buyer’s own limit, and the last day you can ship.',
  inputs: [
    { legend: 'Where it’s going', fields: [
      s('to', 'Country', 'shj', [['shj', 'UAE, through Sharjah Airport'], ['uae', 'UAE, another port or airport'], ['sa', 'Saudi Arabia'], ['qa', 'Qatar'], ['kw', 'Kuwait, Oman or Bahrain']]),
      s('food', 'Type of food', 'dry', [['dry', 'Dry, canned, frozen or bottled food'], ['milk', 'Pasteurised milk'], ['yog', 'Plain yoghurt'], ['fyog', 'Flavoured yoghurt or flavoured milk'], ['lab', 'Labneh or cream'], ['chk', 'Chilled chicken'], ['chkv', 'Chilled chicken, vacuum packed'], ['beef', 'Chilled beef'], ['beefv', 'Chilled beef, vacuum packed'], ['egg', 'Fresh eggs, kept at 4 to 10°C'], ['fish', 'Packed fresh fish']]),
    ] },
    { legend: 'Your dates', fields: [ { id: 'made', label: 'Production date', type: 'date', value: '2027-01-05' }, { id: 'exp', label: 'Expiry date', type: 'date', value: '2027-10-05' }, { id: 'ship', label: 'Leaves your warehouse', type: 'date', value: '2027-03-01' } ] },
    { legend: 'The trip', fields: [ n('trans', 'Days to reach the port there', 18, { max: 365, help: 'Truck, port wait and sailing' }), n('clear', 'Days to clear and reach the buyer', 10, { max: 365 }), n('want', 'Buyer wants this much life left (%)', 66, { max: 100, help: 'Ask them. Many UAE chains want about two thirds' }) ] },
  ],
  compute(v, h) {
    const DAY = 864e5, p = x => Date.parse(x + 'T00:00:00Z'), a = p(v.made), b = p(v.exp), s = p(v.ship);
    if (![a, b, s].every(isFinite)) return { verdict: { tone: 'mid', text: 'Fill in all three dates.' } };
    if (b <= a) return { verdict: { tone: 'bad', text: 'The expiry date has to come after the production date.' } };
    const f = x => new Date(x).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
    const life = Math.round((b - a) / DAY), land = s + v.trans * DAY, shop = land + v.clear * DAY, left = x => Math.max(0, Math.round((b - x) / DAY)), pc = x => left(x) / life * 100, L = pc(land), S = pc(shop);
    const rule = { shj: 50, uae: 50, qa: 50, sa: 0, kw: 0 }[v.to], M = { dry: 0, milk: 21, yog: 21, fyog: 28, lab: 21, chk: 9, chkv: 14, beef: 21, beefv: 120, egg: 90, fish: 14 }[v.food];
    const lastFor = (pct, days) => b - Math.ceil(life * pct / 100) * DAY - days * DAY, lr = rule ? lastFor(rule, v.trans) : null, lb = lastFor(v.want, v.trans + v.clear), last = lr == null ? lb : Math.min(lr, lb);
    const ruleOk = !rule || L >= rule, buyOk = S >= v.want, over = v.to === 'sa' && M && life > M, early = s < a;
    const txt = { shj: 'Sharjah Airport refuses food that has used up more than half its shelf life.', uae: 'We found the half-life rule on Sharjah Airport’s page only, so treat 50% as the floor and ask your clearing agent.', qa: 'A Qatari registration firm says customs wants at least 50% left. We couldn’t find the official text.', sa: 'Saudi Arabia dropped its “half the shelf life” rule in December 2005. Your buyer’s limit is what counts.', kw: 'We found no official minimum, so your buyer’s limit decides.' }[v.to];
    const bar = '<div class="card"><h2>Your shelf life as a line</h2><div class="slb" role="img" aria-label="' + h.pct(100 - L, 0) + ' used on landing, ' + h.pct(S, 0) + ' left at the buyer"><i style="width:' + Math.min(100, Math.max(0, (s - a) / (b - a) * 100)) + '%;background:#94a3b8"></i><i style="width:' + Math.min(100, Math.max(0, (land - Math.max(s, a)) / (b - a) * 100)) + '%;background:#38bdf8"></i><i style="width:' + Math.min(100, Math.max(0, (Math.min(shop, b) - Math.min(land, b)) / (b - a) * 100)) + '%;background:#fde047"></i><i style="flex:1;background:#bef264"></i></div><div class="leg"><div><i style="background:#94a3b8"></i>In your warehouse</div><div><i style="background:#38bdf8"></i>Travelling</div><div><i style="background:#fde047"></i>Clearing</div><div><i style="background:#bef264"></i>Left to sell</div></div></div>';
    return {
      raw: { L, S, last: f(last), life },
      headline: [{ label: 'Life left on landing', value: h.pct(L), bad: !ruleOk }, { label: 'Last day to ship', value: last < a ? 'Not possible' : f(last), bad: s > last }],
      stats: [{ label: 'Total shelf life', value: life + ' days' }, { label: 'Lands on', value: f(land) }, { label: 'Left when the buyer gets it', value: h.pct(S) + ', ' + left(shop) + ' days' }, { label: 'Import rule used', value: rule ? rule + '% left' : 'None found' }, { label: 'Buyer’s limit', value: h.pct(v.want, 0) }, { label: 'Date format on pack', value: life <= 92 ? 'Day/month/year' : 'Month/year is fine' }],
      verdict: early ? { tone: 'bad', text: 'The shipping date is before the production date.' } : over ? { tone: 'bad', text: 'Saudi rules cap this food at ' + M + ' days of shelf life. Your label says ' + life + '.' } : !ruleOk ? { tone: 'bad', text: 'Too old on arrival. ' + txt } : !buyOk ? { tone: 'mid', text: 'It can enter, but your buyer may refuse it. Only ' + h.pct(S, 0) + ' will be left when it reaches them. ' + txt } : { text: 'You’re fine, with ' + Math.round((last - s) / DAY) + ' days to spare. ' + txt },
      rowsTitle: 'The dates',
      rows: [['Made', f(a)], ['Leaves you', f(s)], ['Lands', f(land)], ['Reaches the buyer', f(shop)], ['Expires', f(b)], ['Last day to ship for the import rule', lr == null ? 'No rule found' : f(lr)], ['Last day to ship for your buyer', lb < a ? 'Not possible' : f(lb)]],
      html: bar + (M ? '<div class="card"><h2>Fixed limit in Saudi Arabia</h2><p style="margin-top:10px">The standard SFDA.FD 150-1 allows at most <b>' + M + ' days</b> for this food. Yours is ' + life + '.</p></div>' : ''),
    };
  },
  style: FIT + `.rows td:last-child{white-space:nowrap}.slb{display:flex;height:46px;border:3px solid #000;margin-top:14px;overflow:hidden}.slb i{display:block;min-width:0}`,
  tests: [
    { in: {}, has: ['273 days', '73.3%', '69.6%', '10 Mar 2027'] },
    { in: { made: '2027-01-01', exp: '2027-04-11', ship: '2027-02-10', trans: 20, clear: 0, want: 0 }, has: ['100 days', '40.0%', 'Too old on arrival', '31 Jan 2027'] }, // half of 100 days before 11 Apr = 20 Feb, less 20
    { in: { to: 'sa', food: 'milk', made: '2027-01-01', exp: '2027-01-31', ship: '2027-01-02', trans: 2, clear: 1 }, has: ['cap this food at 21 days'] },
  ],
  faqs: [
    ['Does Saudi Arabia still need half the shelf life left?', 'No. A US government report from 2007 says Saudi Arabia replaced that rule in December 2005, and the current US trade guide repeats it. Many exporters still quote the old rule. Buyers can set their own limit, and most do.'],
    ['Can I put a longer expiry date on export packs?', 'Only if you have shelf life test results at Gulf temperatures. A warehouse in Jebel Ali in July is not your store room in Indore. For most dry goods the manufacturer sets the date and has to be able to defend it.'],
    ['Can I add dates with a sticker?', 'No. Both the UAE and Saudi Arabia want dates printed or stamped on the original pack.'],
    ['My product lasts six months. Is the Gulf still worth it?', 'It can be, if you make to order. Sitting in your own warehouse is usually the part you can shorten. If your buyer wants two thirds left, a six-month product has about 60 days to be made, shipped and cleared.'],
  ],
  sources: [
    { name: 'Sharjah Airport: food import requirements, including the 50% rule', url: 'https://www.sharjahairport.ae/en/business/cargo-centre/food-import-requirements/' },
    { name: 'Saudi SFDA.FD 150-1, English translation: fixed shelf life limits', url: 'https://www.mpi.govt.nz/dmsdocument/59830-Expiration-dates-for-food-products-Part-1-Mandatory-expiration-dates' },
    { name: 'US Department of Commerce: Saudi Arabia standards and shelf life', url: 'https://www.trade.gov/country-commercial-guides/saudi-arabia-standards-trade' },
    { name: 'USDA: Saudi Arabia update of 2007 on the end of the half-life rule', url: 'https://apps.fas.usda.gov/newgainapi/api/Report/DownloadReportByFileName?fileName=Annual+Update_Riyadh_Saudi+Arabia_09-30-2007.pdf' },
    { name: 'Product Registration Qatar: 50% on arrival (private firm)', url: 'https://productregistrationqatar.com/avoid-rejection-shelf-life-and-expiry-rules-in-qatar-2025' },
    { name: 'Asia Pro: UAE chains wanting two thirds left (private firm)', url: 'https://asiapro-distribution.com/supermarkets-in-dubai-and-the-uae-chains-buyers-and-how-imported-brands-get-listed/' },
  ], checked: CHECKED,
  disclaimer: 'The UAE figure comes from Sharjah Airport’s page and the Qatar one from a private firm. Confirm with your importer before you ship.',
  related: ['uae-food-label-checklist', 'food-export-price-calculator', 'amazon-ae-profit-calculator', 'noon-profit-calculator-uae'],
  cta: ['A pack that helps food last', 'Foil, valves, seals and headspace all change shelf life. We think about that before the artwork.'],
};
const r = sim(t);
t.learn = `<h2>How much shelf life must be left when food reaches the Gulf?</h2>
<p>Sharjah Airport says food can’t have used more than 50% of its shelf life. That’s the clearest published UAE figure we found. Saudi Arabia has no such rule any more for most food. A Qatari registration firm reports 50%.</p>
<p>Your buyer is usually stricter. One distributor says many UAE chains want two thirds left when goods reach their warehouse, so that’s the number to plan for.</p>
<h2>Your real shipping window</h2>
<p>Made on 5 January 2027, 28 days from your door to theirs, and a buyer who wants 66% left:</p>
${table(['Shelf life', 'Last day to ship', 'Days you have after production'], [['6 months', '2027-07-05'], ['9 months', '2027-10-05'], ['12 months', '2028-01-05'], ['18 months', '2028-07-05']].map(([l, exp]) => { const x = r({ exp }); return [l, x.raw.last, Math.round((Date.parse(x.raw.last + ' UTC') - Date.parse('2027-01-05T00:00:00Z')) / 864e5)]; }))}
<p>With six months of life you have about a month to sell the batch to an importer. Make after the order, not before.</p>
<h2>Fresh food has fixed limits in Saudi Arabia</h2>
<p>The Saudi standard SFDA.FD 150-1 sets the longest shelf life you may print on perishables, whatever your own tests say:</p>
${table(['Food', 'Longest shelf life'], [['Pasteurised milk, plain yoghurt', '21 days'], ['Flavoured yoghurt', '28 days'], ['Chilled chicken', '9 days, or 14 vacuum packed'], ['Chilled beef', '21 days, or 120 vacuum packed'], ['Eggs kept at 4 to 10°C', '90 days']], 1)}
<p>The UAE has its own version, UAE.S 150-1. We couldn’t open its table, so check it separately.</p>`;
export default t;
