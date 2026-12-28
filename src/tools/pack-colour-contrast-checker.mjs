import { drawCss } from './_print-helpers.mjs';

function compute(v, h) {
  const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), hex = a => '#' + a.map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('');
  const lin = x => { x /= 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }, un = l => 255 * (l <= 0.0031308 ? l * 12.92 : 1.055 * l ** (1 / 2.4) - 0.055);
  const kraft = [193, 154, 107].map(lin), on = a => v.base === 'kraft' ? a.map((x, i) => un(lin(x) * kraft[i])) : a;
  const lum = a => { const l = a.map(lin); return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; }, ratio = (a, b) => { const x = lum(on(a)), y = lum(on(b)); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const T = rgb(v.text), B = rgb(v.bg), r = ratio(T, B), R = x => (Math.floor(x * 100 + 1e-9) / 100).toFixed(2), black = ratio([0, 0, 0], B), white = ratio([255, 255, 255], B);
  // step the text colour towards black or white until it passes
  const goal = v.pt < 6 ? 7 : 4.5, fix = end => { for (let i = 0; i <= 100; i++) { const c = T.map(x => x + (end - x) * i / 100), q = rgb(hex(c)); if (ratio(q, B) >= goal) return { c: hex(c), r: ratio(q, B), i }; } return null; };
  const fixB = end => { for (let i = 0; i <= 100; i++) { const c = rgb(hex(B.map(x => x + (end - x) * i / 100))); if (ratio(T, c) >= goal) return { c: hex(c), r: ratio(T, c), i }; } return null; };
  const packs = [fixB(0), fixB(255)].filter(Boolean).sort((a, b) => a.i - b.i)[0];
  const cand = [fix(0), fix(255)].filter(Boolean).sort((a, b) => a.i - b.i), sw = (c, t, l) => `<div class="cc-s" style="background:${hex(on(B))};color:${hex(on(rgb(c)))}"><b>${l}</b><span>${h.esc(c.toUpperCase())}, ${R(t)} to 1</span></div>`;
  const verdict = r < 3 ? { tone: 'bad', text: 'Too close. Don’t use this pair for any words a shopper needs, not even big ones.' } : r < 4.5 ? { tone: 'mid', text: 'Fine for a large brand name or headline. Too weak for ingredients, dates or directions.' } : r < 7 && v.pt < 6 ? { tone: 'mid', text: 'It passes the usual line, but at this tiny size ink spread will eat into it. Aim for 7 to 1 under 6 pt.' } : { text: 'Clear enough for small print on this pack.' };
  const pack2 = packs ? `<div class="cc-s" style="background:${hex(on(rgb(packs.c)))};color:${hex(on(T))}"><b>Change the pack</b><span>${packs.c.toUpperCase()}, ${R(packs.r)} to 1</span></div>` : '';
  const eg = 'Ingredients: rolled oats (62%), almonds, jaggery, cocoa. Contains nuts. Best before: see base.';
  return {
    headline: [{ label: 'Contrast', value: `${R(r)} to 1`, bad: r < 3 }, { label: 'Small print', value: r >= goal ? 'Pass' : 'Too weak' }],
    stats: [{ label: 'Black text on this colour', value: `${R(black)} to 1` }, { label: 'White text on this colour', value: v.base === 'kraft' ? 'Needs white ink' : `${R(white)} to 1` }, { label: 'What small print needs here', value: `${goal} to 1` }],
    verdict,
    html: `<div class="card"><h2>How it looks</h2><div class="cc-p" style="background:${hex(on(B))};color:${hex(on(T))}"><strong>Almond Granola</strong><p style="font-size:10pt">${eg}</p><p style="font-size:7pt">${eg}</p><p style="font-size:5pt">${eg}</p></div><p class="note" style="margin-top:12px">Small text here is 10, 7 and 5 pt. Screens differ, so print it at 100% for the real thing.</p></div>${r < goal ? cand.length || packs ? `<div class="card"><h2>Closest colours that pass</h2><div class="cc-g">${cand.map(c => sw(c.c, c.r, c === cand[0] ? 'Change the text' : 'Or this text')).join('')}${pack2}</div></div>` : `<div class="card"><p class="verdict bad" style="margin:0">No shade reaches ${goal} to 1 on this background. Lighten or darken the background, or put small print in a white panel.</p></div>` : ''}`,
  };
}

export default {
  slug: 'pack-colour-contrast-checker', short: 'Pack colour contrast checker', card: 'Check if text will be readable on your pack colour, including plain brown kraft board.',
  group: 'pack', region: ['any'], currency: 'USD', locale: 'en-GB',
  title: 'Packaging Colour Contrast Checker for Label Text',
  desc: 'Check text against your pack colour before you print. See the contrast ratio, a small-print preview, the kraft board effect and the nearest shade that passes.',
  h1: ['Pack colour', 'contrast checker.'],
  intro: 'Pick your pack colour and your text colour. You’ll see if the ingredients list will be readable, and the closest shade that fixes it if not.',
  style: drawCss + `.cc-p{border:3px solid #000;padding:20px;margin-top:14px}.cc-p strong{font-size:30px;font-weight:800;line-height:1.1;display:block;margin-bottom:10px}.cc-p p{margin:0 0 8px;line-height:1.35;font-weight:500}.cc-g{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));margin-top:14px}.cc-s{border:3px solid #000;padding:16px}.cc-s b{display:block;font-size:20px}.cc-s span{font-size:14px;font-weight:700}`,
  inputs: [
    { legend: 'Colours', fields: [
      { id: 'bg', label: 'Pack colour', type: 'color', value: '#f33fab' },
      { id: 'text', label: 'Text colour', type: 'color', value: '#ffffff' },
    ] },
    { legend: 'Printing', fields: [
      { id: 'base', label: 'Printed on', type: 'select', value: 'white', options: [['white', 'White board, white film or a white ink base'], ['kraft', 'Brown kraft with no white ink underneath']] },
      { id: 'pt', label: 'Your smallest text (pt)', type: 'number', value: 7, min: 3, max: 72 },
    ] },
  ],
  compute,
  tests: [
    { in: { bg: '#ffffff', text: '#000000' }, has: ['21.00 to 1', 'Pass'] },
    { in: { bg: '#ffffff', text: '#777777' }, has: ['4.47 to 1', 'Too weak'] }, // the well-known near miss: 4.478
    { in: {}, has: ['3.43 to 1', 'Too weak'] }, // pink luminance 0.2555: 1.05 / 0.3055
    { in: { base: 'kraft', bg: '#ffffff', text: '#166534' }, has: ['4.97 to 1'] },
  ],
  learn: `<h2>What contrast does small print need?</h2>
<p>There’s no print law with a number in it. EU food rules, for example, say mandatory text must be clearly legible and leave it there. So we borrow the web’s standard, which does have numbers: 4.5 to 1 for normal text and 3 to 1 for large text. Below 6 pt we ask for 7 to 1. That stricter line is our own, because ink spreads and thin strokes fill in.</p>
<p>The default above is our own brand pink with white text. It scores 3.43 to 1. Lovely for a big brand name, not good enough for an ingredients list. On a pack in that colour, we’d set the small print in near-black, or move it to a white panel.</p>
<h2>Kraft board changes everything</h2>
<p>Ink is see-through. On white board a dark green like #166534 scores 7.13 to 1 against the board. Print the same green straight on brown kraft and it drops to 4.97, because the board itself is darker and the green picks up the brown. Bright colours suffer more. Our pink goes from 3.43 to 2.41.</p>
<p>White text on kraft needs an actual white ink. Leave it out of the print file and your white words turn into bare brown board. The kraft setting here uses one mid-brown sample, so check your own board too.</p>
<h2>How the ratio is worked out</h2>
<p>Each colour gets a brightness from 0 (black) to 1 (white). Green counts most, then red, then blue, the way eyes work. Add 0.05 to both and divide the lighter by the darker. Black on white gives 1.05 ÷ 0.05, which is 21, the highest score there is.</p>`,
  faqs: [
    ['My colour is a Pantone. How do I check it?', 'Use the screen value your design program shows for that Pantone. It’s close enough to catch a bad pair. Metallic and fluorescent inks can’t be judged on screen at all, so ask for a printed drawdown.'],
    ['Why does red on black fail when both colours are so strong?', 'Strong isn’t the same as bright. Red is dark to the eye, so red on black has little difference in brightness. Your eye reads text by light and dark first and by colour second.'],
    ['Does gloss or matte finish matter?', 'Yes. Gloss film throws reflections over small text under shop lights. If the back panel must be dark, a matte finish there makes a bigger difference than another point of contrast.'],
  ],
  sources: [{ name: 'W3C: contrast minimum and how it’s calculated', url: 'https://w3.org/WAI/WCAG22/Understanding/contrast-minimum.html' }, { name: 'EU food information law, Article 13 on legibility', url: 'https://www.legislation.gov.uk/eur/2011/1169/article/13/data.html' }],
  checked: '29 December 2026',
  related: ['packaging-type-size-calculator', 'thumbnail-test', 'barcode-generator', 'label-size-calculator'],
  cta: ['Colour that works in ink, not only on screen', 'We pick pack colours with the print process in mind, then check them on real proofs.'],
};
