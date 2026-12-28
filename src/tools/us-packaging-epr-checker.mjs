import { US, table, defaults, DAY } from './_consumer-helpers.mjs';
function compute(v, h) {
  // code, state, revenue limit, live?, what happens now
  const S = [
    ['or', 'Oregon', 5e6, 1, 'Fees since July 2025. Yearly data report to Circular Action Alliance (CAA); the 2026 one was due May 31.'],
    ['co', 'Colorado', 5506200, 1, 'Fees since January 2026, billed in January and July. Yearly data report to CAA.'],
    ['ca', 'California', 1e6, 1, 'Program and fees start in January 2027. Register with CAA and report supply data.'],
    ['mn', 'Minnesota', 2e6, 0, 'Join the producer organization (CAA) now. Program starts in 2029.'],
    ['md', 'Maryland', 2e6, 0, 'Registration has started. Program and fees expected from July 2028.'],
    ['wa', 'Washington', 5e6, 0, 'Registration was due July 1, 2026. Full program expected around 2029 to 2030.'],
    ['me', 'Maine', 2e6, 0, 'On hold. The state has no program operator yet, so watch for new dates.'],
  ].filter(s => v[s[0]]);
  const rows = S.map(s => {
    const t = v.t_same, ca = s[0] === 'ca', rev = ca ? v.casales : v.rev; let st, why;
    if (!v.owner) { st = 'ask'; why = 'The brand owner is usually the producer. Get it in writing who reports.'; }
    else if (ca) { st = rev < 1e6 ? 'apply' : 'yes'; why = rev < 1e6 ? 'Under $1 million in sales, so you can apply for an exemption. It isn’t automatic.' : 'Over $1 million in California sales.'; }
    else if (rev < s[2]) { st = 'no'; why = `Under the ${h.money(s[2], 'USD', 0)} revenue limit.`; }
    else if (t < 1) { st = 'no'; why = 'Under one ton of packaging into the state.'; }
    else if (s[0] === 'me' && v.fresh && t < 15) { st = 'no'; why = 'Perishable food with under 15 tons of packaging.'; }
    else { st = 'yes'; why = `Over ${h.money(s[2], 'USD', 0)} revenue and at least one ton.`; }
    return { s, st, why, near: st !== 'ask' && !ca && Math.abs(rev / s[2] - 1) < .12 };
  });
  const yes = rows.filter(r => r.st === 'yes'), live = yes.filter(r => r.s[3]), ap = rows.filter(r => r.st === 'apply'), N = { yes: 'You’re covered', no: 'Exempt for now', apply: 'Apply for exemption', ask: 'Check who reports' };
  return {
    headline: [{ label: 'States where you’re covered', value: `${yes.length} of ${S.length}`, bad: yes.length > 0 }, { label: 'Charging fees now or from January', value: String(live.length), bad: live.length > 0 }],
    verdict: !S.length ? { tone: 'mid', text: 'Tick the states you sell into. Seven have packaging laws so far.' } : !v.owner ? { tone: 'mid', text: 'If you make products under someone else’s brand, they normally report. Confirm it with them.' } : live.length ? { tone: 'bad', text: `Act now in ${live.map(r => r.s[1]).join(', ')}. If you haven’t registered with Circular Action Alliance, start there.` } : yes.length ? { tone: 'mid', text: 'Nothing to pay yet, but you need to register and start weighing your packaging.' } : ap.length ? { tone: 'mid', text: 'You look exempt, but California wants an application first.' } : { text: 'You look exempt in every state you picked. Check again after each financial year.' },
    html: rows.length ? `<div class="card ep"><h2>State by state</h2>${rows.map(r => `<div><p><b>${r.s[1]}</b> <span class="tag ${r.st}">${N[r.st]}</span></p><p>${r.why}${r.near ? ' You’re close to the line, so confirm the current figure.' : ''}</p>${r.st === 'yes' || r.st === 'apply' ? `<p>${r.s[4]}</p>` : ''}</div>`).join('')}</div>` : '',
  };
}
const ck = (id, label, value, help) => ({ id, label, type: 'check', value, ...(help ? { help } : {}) });
const inputs = [
  { legend: 'Your business', fields: [
    { id: 'rev', label: 'Yearly revenue, worldwide ($)', type: 'number', value: 3200000, min: 0 },
    { id: 'casales', label: 'Yearly sales in California ($)', type: 'number', value: 600000, min: 0, show: v => v.ca },
    { id: 't_same', label: 'Packaging sold into each state (tons a year)', help: 'Your smallest state. 1 ton is about 40,000 pouches of 23 g', type: 'number', value: 1.5, min: 0 },
    ck('owner', 'The products carry my own brand', true), ck('fresh', 'I sell perishable food', false),
  ] },
  { legend: 'States you sell into, online included', fields: [ck('ca', 'California', true), ck('co', 'Colorado', true), ck('me', 'Maine', false), ck('md', 'Maryland', true), ck('mn', 'Minnesota', true), ck('or', 'Oregon', true), ck('wa', 'Washington', true)] },
];
export default {
  slug: 'us-packaging-epr-checker', short: 'US packaging EPR checker', card: 'Which of the seven state packaging laws cover your brand, and what’s due.',
  group: 'law', region: ['us'], currency: 'USD', locale: 'en-US',
  title: 'US Packaging EPR Checker: Which States Cover You?',
  desc: 'Check which US state packaging EPR laws apply to your brand. Compares your revenue and tonnage with limits in seven states and shows what’s due next.',
  h1: ['US packaging EPR', 'checker.'],
  intro: 'Seven states now make brands pay for recycling their packaging. Type your revenue and tonnage, tick where you sell, and see which laws reach you.',
  style: '.ep>div{padding:14px 0;border-bottom:2px solid #e2e8f0}.ep>div:last-child{border:0;padding-bottom:0}.ep p{margin:0 0 6px}.ep b{color:#000;font-size:17px;margin-right:6px}.ep .yes{background:#fb7185}.ep .no{background:#bef264}.ep .apply,.ep .ask{background:#fde047}',
  inputs, compute,
  tests: [
    { in: {}, has: ['2 of 6', 'Minnesota', 'Apply for exemption', 'Under the $5,000,000'] }, // $3.2M clears only the $2M states: MD, MN
    { in: { rev: 8e6, casales: 2e6, me: true, t_same: 3 }, has: ['7 of 7', 'California'] },
    { in: { rev: 8e6, t_same: .5, ca: false }, has: ['0 of 5', 'Under one ton'] },
    { in: { rev: 8e6, me: true, fresh: true, ca: false, co: false, md: false, mn: false, or: false, wa: false }, has: ['0 of 1', '15 tons'] },
  ],
  learn: `<h2>The seven states and their limits</h2>
${table('Small producer limits and status, December 2026', ['State', 'You’re exempt if', 'Status'], [['Oregon', 'Under $5M revenue worldwide, or under 1 metric ton', 'Charging fees'], ['Colorado', 'Under about $5.5M revenue, or under 1 ton', 'Charging fees'], ['California', 'Under $1M in sales, by application', 'Fees from January 2027'], ['Minnesota', 'Under $2M revenue worldwide, or under 1 ton', 'Program from 2029'], ['Maryland', 'Under $2M revenue worldwide, or under 1 ton', 'Fees from July 2028'], ['Washington', 'Under $5M revenue worldwide, or under 1 ton', 'Building up'], ['Maine', 'Under $2M revenue, or under 1 ton', 'On hold']], false)}
<p>Colorado adjusts its figure for inflation each July. We found $5,506,200 on one industry page and about $5.8 million on another, so if you’re anywhere near, ask the state.</p>
<h2>Revenue means all your revenue</h2>
<p>Most of these limits look at your whole company, not your sales in that state. A $6 million brand selling $30,000 of snacks in Oregon can still be a producer there. What saves smaller sellers is the second test: under a ton of packaging into the state.</p>
<h2>How to work out your tons</h2>
<p>Weigh one empty pack in grams, with its share of the carton and any mailer. Multiply by units shipped to the state and divide by 907,185 for US tons. A 25 g pouch and carton share, times 50,000 units, is 1.25 tons.</p>
<h2>Fees reward lighter, recyclable packs</h2>
<p>Fee schedules charge by weight and by material, and hard-to-recycle formats cost more. Before you order 200,000 pouches, ask what they’d cost in Oregon and Colorado and compare them with a recyclable option.</p>`,
  faqs: [
    ['Does selling only through Amazon or my own site count?', 'It can. These laws look at packaging that reaches people in the state, so online orders count too, including the shipping box in many cases. Marketplaces don’t register your brand for you.'],
    ['Who reports for private label?', 'Normally the brand owner. If a retailer owns the brand on the pack, it’s usually their job. Definitions differ a little by state, so write it into your supply contract.'],
    ['Is one registration enough?', 'Circular Action Alliance is the producer organization in most of these states, so you deal with one body. You still report for each state separately.'],
    ['Oregon’s law was in court. Is it still in force?', 'According to an October 2026 industry update, a judge first blocked enforcement against one distributors’ group, then upheld the law in August. The group has appealed. Fees carry on in the meantime.'],
  ],
  sources: [
    { name: 'Oregon DEQ: exemptions FAQ', url: 'https://www.oregon.gov/deq/recycling/Documents/RMAExemptionsFAQ.pdf' },
    { name: 'CalRecycle: exemptions and exclusions', url: 'https://calrecycle.ca.gov/packaging/packaging-epr/exemptionsexclusions/' },
    { name: 'Minnesota Statutes 115A.1441', url: 'https://www.revisor.mn.gov/statutes/2024/cite/115A.1441/subd/115A.1441.38' },
    { name: 'Maryland Environment Code 9-2501', url: 'https://mgaleg.maryland.gov/2026RS/Statute_Web/gen/9-2501.pdf' },
    { name: 'Washington RCW 70A.208.020', url: 'https://lawfilesext.leg.wa.gov/Law/RCW/RCW%20%2070A%20TITLE/RCW%20%2070A.208%20%20CHAPTER/RCW%20%2070A.208%20.020.htm' },
    { name: 'Maine DEP: EPR for packaging', url: 'https://www.maine.gov/dep/waste/recycle/epr.html' },
    { name: 'Wine Institute: Colorado EPR', url: 'https://wineinstitute.org/our-work/compliance/epr/epr-colorado/' },
    { name: 'PPAI and Taft: state packaging EPR white paper, October 2026', url: 'https://www.ppai.org/wp-content/uploads/2026/11/PPAI-x-Taft-Law-State-Packaging-EPR-Whitepaper.pdf' },
    { name: 'Wildkind Packaging: EPR status by state, October 2026', url: 'https://wildkindpackaging.com/blog/epr-laws-by-state-2026-cpg-guide.html' },
  ], checked: DAY,
  disclaimer: 'A first check, not legal advice. States also exempt some materials and businesses, and Maine raises its revenue limit for a few years once its program begins.',
  related: ['us-food-label-checklist', 'uk-packaging-epr-calculator', 'cpg-trade-spend-calculator', 'dieline-generator'],
  cta: ['Lighter pack, smaller bill', 'We can redesign your pack to use less material and fewer mixed layers, without making it look cheap.'],
};
