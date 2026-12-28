import { DAY, ex } from './_kit-helpers.mjs';
// [id, heading in the brief, question, hint, example answer]
const Q = [
  ['what', 'Product', 'What is it, in one plain sentence?', 'As you’d tell a cousin', 'Roasted makhana in three flavours, made with less oil than fried chips.'],
  ['who', 'Who buys it', 'Who buys it, and what are they doing when they do?', 'Real people and moments beat age groups', 'Office people in Pune and Mumbai, 25 to 40, ordering a 5pm snack on a quick delivery app.'],
  ['why', 'Why this one', 'Why would they pick yours over the one beside it?', 'One reason. Something true', 'It stays crunchy for a week after opening because of the zip and the foil layer.'],
  ['rivals', 'Sits beside', 'Which three packs will it sit next to?', 'Names or links', 'Two big makhana brands in dark matte pouches, and one local brand in clear plastic.'],
  ['where', 'Where it sells', 'Where will people see it first?', 'Phone screen, kirana, supermarket, export', 'Delivery apps first, then 40 modern stores from June.'],
  ['pack', 'Pack and sizes', 'What’s the pack, and which sizes?', 'Format, material if known, fill weight', 'Stand-up pouch with zip. 30 g and 75 g. Supplier has suggested a three-layer foil laminate.'],
  ['range', 'Range', 'How many flavours or variants, now and next year?', 'So the design has room to grow', 'Three now: peri peri, pudina, cheese. Two more by Diwali.'],
  ['must', 'Must be on the pack', 'What has to be printed?', 'Legal text, logos, claims with proof, barcode', 'FSSAI licence number, veg mark, nutrition table, MRP and dates, barcode. “Roasted” claim is backed by the factory process sheet.'],
  ['feel', 'How it should feel', 'Three words for how it should feel, and one it must never feel', 'Skip “premium”. Everybody writes that', 'Loud, crunchy, a bit cheeky. Never medical.'],
  ['keep', 'Keep or drop', 'What do you already have that must stay, or go?', 'Logo, colours, a character, old packs', 'Keep the orange. The old logo can go.'],
  ['money', 'Money and run', 'What’s the budget, and how many packs in the first print?', 'A range is fine', '₹1.5 to 2 lakh for design. First print 10,000 pouches a flavour.'],
  ['when', 'Dates', 'When do printed packs have to be in the factory, and who says yes?', 'Work backwards from this', 'Pouches in the factory by 20 May. Final yes comes from Asha, the founder.'],
];
const doc = ans => Q.map(q => `<h3>${q[1]}</h3><p>${ex(ans(q))}</p>`).join('');
export default {
  slug: 'packaging-brief-template', short: 'Packaging design brief template', card: 'Answer 12 plain questions and get a clean brief to print, copy or open in Word.',
  group: 'kit', region: ['any', 'in', 'us', 'uk', 'eu', 'gulf'], color: 'lime', copy: false,
  title: 'Packaging Design Brief Template: Free, With Example',
  desc: 'Free packaging design brief template. Answer 12 plain questions, see a filled example, then print it, copy it or download it for Word. No sign-up needed.',
  h1: ['Packaging design', 'brief template.'],
  intro: 'Answer twelve questions and your brief writes itself alongside. The boxes start with a made-up snack brand so you can see what a useful answer looks like.',
  inputs: [
    { legend: 'Who it’s from', fields: [{ id: 'brand', label: 'Brand or project name', type: 'text', value: 'Example: Makhana Mandali' }, { id: 'by', label: 'Your name and contact', type: 'text', value: '', placeholder: 'So the designer can reply' }] },
    { legend: 'The twelve questions', fields: Q.map((q, i) => ({ id: q[0], label: `${i + 1}. ${q[2]}`, help: q[3], type: 'textarea', value: q[4] })) },
  ],
  compute(v, h) {
    const H = { what: 'Product', who: 'Who buys it', why: 'Why this one', rivals: 'Sits beside', where: 'Where it sells', pack: 'Pack and sizes', range: 'Range', must: 'Must be on the pack', feel: 'How it should feel', keep: 'Keep or drop', money: 'Money and run', when: 'Dates' };
    const ks = Object.keys(H), done = ks.filter(k => String(v[k] || '').trim()), miss = ks.filter(k => !done.includes(k)), name = String(v.brand || '').trim() || 'Untitled project';
    const br = s => h.esc(String(s).trim()).replace(/\n/g, '<br>');
    const body = '<h1>Packaging brief: ' + h.esc(name) + '</h1>' + (v.by ? '<p>From: ' + h.esc(v.by) + '</p>' : '') + done.map(k => '<h2>' + H[k] + '</h2><p>' + br(v[k]) + '</p>').join('') + (miss.length ? '<h2>Still to answer</h2><p>' + miss.map(k => H[k]).join(', ') + '</p>' : '');
    const text = 'PACKAGING BRIEF: ' + name + '\r\n' + (v.by ? 'From: ' + v.by + '\r\n' : '') + done.map(k => '\r\n' + H[k].toUpperCase() + '\r\n' + String(v[k]).trim().replace(/\r?\n/g, '\r\n') + '\r\n').join('') + (miss.length ? '\r\nSTILL TO ANSWER\r\n' + miss.map(k => H[k]).join(', ') + '\r\n' : '');
    return {
      html: '<div class="acts"><button type="button" class="btn" id="bp">Print or save as PDF</button><button type="button" class="btn w" id="bw">Download for Word</button><button type="button" class="btn w" id="bt">Download as text</button><button type="button" class="btn w" id="bc">Copy</button><button type="button" class="btn w" id="bb">Start blank</button><span class="note" id="bm" role="status"></span></div><p class="note np">' + done.length + ' of 12 answered. ' + (miss.length ? 'The gaps go at the end so your designer can ask.' : 'Nothing missing.') + '</p><div class="card sheet">' + body + '</div>',
      after(el, h) {
        const file = (name.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'packaging') + '-brief', on = (i, f) => { el.querySelector('#' + i).onclick = f; }, say = t => { const m = document.getElementById('bm'); if (m) m.textContent = t; };
        on('bp', () => window.print());
        on('bw', () => h.save(file + '.doc', '\ufeff<html xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>Packaging brief</title><style>body{font-family:Calibri,Arial,sans-serif;font-size:11pt}h1{font-size:20pt}h2{font-size:12pt;margin-bottom:2pt}p{margin-top:0}</style></head><body>' + body + '</body></html>', 'application/msword'));
        on('bt', () => h.save(file + '.txt', '\ufeff' + text, 'text/plain'));
        on('bc', () => (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => say('Copied'), () => say('Couldn’t copy. Use the text download.')));
        on('bb', () => { document.querySelectorAll('#form input,#form textarea').forEach(e => { e.value = ''; }); document.getElementById('form').dispatchEvent(new Event('input')); document.getElementById('brand').focus(); });
      },
    };
  },
  mount(out, h, run) {
    var ids = Array.from(document.querySelectorAll('#form input,#form textarea')), k = 'hop-brief', d = null;
    try { d = JSON.parse(localStorage.getItem(k)); } catch (e) {}
    if (d) ids.forEach(function (e) { if (typeof d[e.id] === 'string') e.value = d[e.id]; });
  },
  update(v) { try { localStorage.setItem('hop-brief', JSON.stringify(v)); } catch (e) {} },
  tests: [{ in: {}, has: ['12 of 12 answered', 'Makhana Mandali', 'Never medical'] }, { in: { feel: '', money: ' ' }, has: ['10 of 12', 'Still to answer', 'How it should feel, Money and run'] }],
  style: `@page{margin:14mm}.mbar{display:none!important}.tool .out{position:static}.tool .f textarea{min-height:76px}.sheet h1{font-size:26px;text-transform:none;letter-spacing:0;margin-bottom:10px}.sheet h2{font-size:14px!important;text-transform:none;letter-spacing:0;margin:16px 0 2px;border-top:2px solid #000;padding-top:8px}.sheet p{margin:0;overflow-wrap:anywhere}.exb{border:3px solid #000;background:#fff;padding:6px 22px 16px;margin:18px 0}.prose .exb h3{margin:14px 0 2px;font-size:17px}.exb p{margin:0}
@media print{.hero,.tool form,.sec,.np,.note{display:none!important}.tool{display:block;padding:0}.wrap{padding:0;max-width:none}.sheet{border:0;padding:0}.sheet h1{font-size:20pt}.sheet p{font-size:11pt}.sheet h2{font-size:11pt!important;break-after:avoid}body{background:#fff}}`,
  learn: `<h2>What a designer does with your brief</h2>
<p>A good brief isn’t long. One or two honest pages beat a thirty-slide deck, because the designer needs decisions, not adjectives. Every answer you leave vague turns into a round of changes later, and you pay for that in weeks.</p>
<p>Three answers matter most. <b>Who buys it and when</b> decides the size of the type and how loud the colour gets. <b>What it sits beside</b> tells the designer what to avoid, since looking like the shelf leader makes you invisible. <b>The date packs must reach the factory</b> decides everything else. Cylinders, plates, samples and approvals all eat days before that.</p>
<h2>The twelve questions</h2>
<ol>${Q.map(q => `<li><b>${q[2]}</b> ${q[3]}.</li>`).join('')}</ol>
<h2>A filled example</h2>
<p>Makhana Mandali is made up. The level of detail is what we’d hope for.</p>
<div class="exb">${doc(q => q[4])}</div>
<h2>Four things people leave out</h2>
<ul><li><b>The printer’s dieline.</b> Ask your supplier for it now. Designing first and finding out the zip sits across the logo is a classic. If you don’t have one yet, our <a href="{{root}}tools/dieline-generator">dieline generator</a> gives a starting shape.</li><li><b>Who has the final say.</b> One name. Five people approving a pack will average it into porridge.</li><li><b>Proof for claims.</b> If you want “high protein” on the front, attach the lab report.</li><li><b>What happened last time.</b> If the old pack failed, say why. Nobody’s judging.</li></ul>`,
  faqs: [['How long should a packaging brief be?', 'One to two pages. If it’s longer, you’re probably attaching research, which is welcome, but keep it separate so the decisions stay easy to find.'], ['Should I share my budget?', 'Yes, at least a range. It tells the designer whether to plan one pouch or a whole range, and whether foil and special finishes are on the table. Hiding the figure mostly wastes a week for both of you.'], ['Do I need the legal text ready before design starts?', 'You need to know how much there is. The ingredients list, nutrition table and addresses can fill a third of a small pouch, and leaving them until the end wrecks a finished layout.'], ['Is what I type private?', 'It stays in your browser. We save your answers on your own device so you can come back to them, and nothing is sent to us. Press “Start blank” on a shared computer when you’re done.']],
  sources: [], checked: DAY, related: ['brand-name-generator', 'print-ready-file-checklist', 'product-launch-checklist', 'packaging-design-cost-estimator'],
  cta: ['Send us the finished brief', 'Email it to udbhav@mrpentool.com or bring it to a free call. You’ll get straight answers about cost and time.'],
};
