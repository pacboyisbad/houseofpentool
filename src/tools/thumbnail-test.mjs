import { drawCss } from './_print-helpers.mjs';

function compute(v, h) {
  const P = (typeof window === 'object' && window.PK) || {}, E = h.esc;
  const tile = (v.px - 32 - 12 * (v.cols - 1)) / v.cols, im = Math.max(20, tile - 16), mm = im * v.mm / v.px, bl = 34 / 3000 * im;
  const pack = (d, w = 100) => `<svg viewBox="0 0 ${w} 100" aria-hidden="true">${d}</svg>`;
  const near = [
    pack('<path d="M22 8h56l4 84q-32 6-64 0Z" fill="#fb7185"/><path d="M22 8h56v7H22Z" fill="#e2e8f0"/><circle cx="50" cy="48" r="17" fill="#fff"/><path d="M34 76h32v5H34Z" fill="#fff"/>'),
    pack('<path d="M42 4h16v16q14 6 14 22v50H28V42q0-16 14-22Z" fill="#38bdf8"/><path d="M28 50h44v26H28Z" fill="#fff"/><path d="M36 58h28v4H36ZM40 66h20v4H40Z" fill="#0f172a"/>'),
    pack('<path d="M26 14h48v12H26Z" fill="#0f172a"/><rect x="20" y="26" width="60" height="66" rx="8" fill="#fde047"/><path d="M20 42h60v32H20Z" fill="#fff"/><path d="M32 52h36v6H32Z" fill="#0f172a"/>'),
    pack('<path d="M24 6h52v88H24Z" fill="#bef264"/><path d="M24 6h52v24H24Z" fill="#166534"/><circle cx="50" cy="62" r="16" fill="#fff"/>'),
    pack('<rect x="30" y="6" width="40" height="88" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/><path d="M30 34h40v30H30Z" fill="#f97316"/><path d="M37 44h26v4H37ZM41 52h18v4H41Z" fill="#fff"/>'),
    pack('<path d="M22 8h56l4 84q-32 6-64 0Z" fill="#a78bfa"/><path d="M22 8h56v7H22Z" fill="#e2e8f0"/><path d="M34 34h32v28H34Z" fill="#fff"/>'),
    pack('<path d="M28 6h44v88H28Z" fill="#fff" stroke="#94a3b8"/><path d="M34 20h32v8H34Z" fill="#334155"/><circle cx="50" cy="58" r="15" fill="#fda4af"/>'),
    pack('<path d="M18 28h64v52H18Z" fill="#0f766e"/><path d="M18 28h64v10H18Z" fill="#fde047"/><path d="M30 50h40v7H30ZM38 62h24v4H38Z" fill="#fff"/>'),
  ];
  const sample = pack('<path d="M20 6h60l5 86q-35 7-70 0Z" fill="#f33fab"/><path d="M20 6h60v8H20Z" fill="#0f172a"/><text x="50" y="44" font-size="22" font-weight="800" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif">OATS</text><text x="50" y="54" font-size="4.6" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif">slow roasted, no sugar</text><circle cx="50" cy="72" r="11" fill="#fde047"/>');
  const mine = P.a ? `<img src="${P.a.url}" alt="Your pack">` : sample, other = P.b ? `<img src="${P.b.url}" alt="Your second pack">` : '';
  const fx = `filter:${/blur|both/.test(v.look) ? `blur(${bl.toFixed(2)}px) ` : ''}${/grey|both/.test(v.look) ? 'grayscale(1)' : ''}${v.look === 'plain' ? 'none' : ''}`;
  const order = near.slice(), at = v.cols === 2 ? 1 : 4; order.splice(at, 0, mine); if (other) order.splice(at + 2, 0, other);
  const cells = order.slice(0, v.cols === 2 ? 6 : 9);
  const strip = (pic, name) => `<div class="tt-s"><b>${name}</b><div>${[160, 96, 64, 40].map(s => `<figure><span style="width:${s}px;height:${s}px;filter:${/blur|both/.test(v.look) ? `blur(${(34 / 3000 * s).toFixed(2)}px) ` : ''}${/grey|both/.test(v.look) ? 'grayscale(1)' : v.look === 'plain' ? 'none' : ''}">${pic}</span><figcaption>${s} px</figcaption></figure>`).join('')}</div></div>`;
  const A = P.a, low = A && Math.max(A.fw, A.fh) < 80, pale = A && A.con < 1.6;
  const verdict = !A ? { tone: 'mid', text: 'That’s our sample in the grid. Add your own photo above and it takes the same spot. Your picture never leaves this device.' }
    : low ? { tone: 'mid', text: `Your pack only fills ${Math.max(A.fw, A.fh)}% of the picture. Crop closer. It costs nothing and makes every word on it bigger.` }
    : pale ? { tone: 'mid', text: 'Your pack is close in tone to its background, so its outline fades at this size. Try a stronger colour block or a soft shadow.' }
    : { text: 'Your pack fills the frame and stands clear of the background. Now switch to the squint view and see if you can still read the name.' };
  return {
    headline: [{ label: 'Picture size on that screen', value: `${Math.round(im)} × ${Math.round(im)} px` }, { label: 'In your hand', value: `${mm.toFixed(1)} mm wide` }],
    stats: A ? [{ label: 'Pack fills, height', value: A.fh + '%' }, { label: 'Pack fills, width', value: A.fw + '%' }, { label: 'Contrast with its background', value: A.con.toFixed(1) + ' to 1' }] : null,
    verdict,
    html: `<div class="tt"><div class="card"><h2>On a shopping app</h2><div class="tt-p" style="max-width:${v.px}px;${fx}"><div class="tt-q">Search for anything</div><div class="tt-g" style="grid-template-columns:repeat(${v.cols},minmax(0,1fr))">${cells.map(c => `<div class="tt-c"><span>${c}</span><i></i><i></i></div>`).join('')}</div></div></div><div class="card"><h2>Same pack, shrinking</h2>${strip(mine, A ? E(A.name) : 'Sample pack')}${other ? strip(other, E(P.b.name)) : ''}<p class="note">If the 40 px one still looks like your brand and nobody else’s, the design is doing its job.</p></div></div>`,
  };
}
function mount(out, h, run) {
  window.PK = {};
  const load = (id, key) => document.getElementById(id).addEventListener('change', e => {
    const f = e.target.files[0]; if (window.PK[key]) { URL.revokeObjectURL(window.PK[key].url); delete window.PK[key]; } if (!f) return run();
    const url = URL.createObjectURL(f), i = new Image();
    i.onerror = () => { delete window.PK[key]; run(); const p = document.createElement('p'); p.className = 'verdict bad'; p.textContent = 'That file didn’t open as a picture. Save it as JPG or PNG and try again.'; out.prepend(p); };
    i.onload = () => {
      const s = 120, k = s / Math.max(i.naturalWidth || s, i.naturalHeight || s), W = Math.max(1, Math.round((i.naturalWidth || s) * k)), H = Math.max(1, Math.round((i.naturalHeight || s) * k)), c = document.createElement('canvas'); c.width = W; c.height = H;
      const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0, W, H); const d = g.getImageData(0, 0, W, H).data, px = (x, y) => { const o = (y * W + x) * 4, a = d[o + 3] / 255; return [0, 1, 2].map(j => d[o + j] * a + 255 * (1 - a)); };
      const cs = [px(0, 0), px(W - 1, 0), px(0, H - 1), px(W - 1, H - 1)], bg = [0, 1, 2].map(j => cs.map(q => q[j]).sort((a, b) => a - b)[2]);
      let x0 = W, x1 = -1, y0 = H, y1 = -1, n = 0, L = 0; const lum = q => { const l = q.map(z => { z /= 255; return z <= 0.04045 ? z / 12.92 : ((z + 0.055) / 1.055) ** 2.4; }); return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; };
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = px(x, y); if (Math.abs(q[0] - bg[0]) + Math.abs(q[1] - bg[1]) + Math.abs(q[2] - bg[2]) > 45) { n++; L += lum(q); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
      const big = Math.max(W, H), a = n ? L / n : lum(bg), b = lum(bg);
      window.PK[key] = { url, name: f.name.slice(0, 40), fw: n ? Math.round((x1 - x0 + 1) / big * 100) : 0, fh: n ? Math.round((y1 - y0 + 1) / big * 100) : 0, con: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) }; run();
    };
    i.src = url;
  });
  load('pic', 'a'); load('pic2', 'b');
  document.getElementById('form').addEventListener('reset', () => { window.PK = {}; });
}

export default {
  slug: 'thumbnail-test', short: 'Pack thumbnail test', card: 'See your pack at the tiny size shoppers see it, with a squint test and a grey test.',
  group: 'pack', region: ['any'], color: 'rose', currency: 'USD', locale: 'en-GB', wide: true, copy: false,
  title: 'Packaging Thumbnail Test: See Your Pack at App Size',
  desc: 'Upload a pack photo and see it at real shopping app size beside other packs. Includes a squint blur test and a grey test. Your image stays in your browser.',
  h1: ['Pack thumbnail', 'test.'],
  intro: 'Your designer shows you the pack filling a laptop screen. A shopper meets it about as wide as a thumbnail. Upload the photo and see that version.',
  style: drawCss + `.tt{display:grid;gap:22px}@media(min-width:900px){.tt{grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);align-items:start}.tool form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 40px}.tool form .acts{grid-column:1/-1}}
.tt-p{border:3px solid #000;background:#f1f5f9;padding:12px 13px;margin-top:14px}.tt-q{background:#fff;border:1px solid #cbd5e1;padding:8px 12px;font-size:14px;color:#64748b;margin-bottom:12px}.tt-g{display:grid;gap:12px}.tt-c{background:#fff;padding:8px;border:1px solid #e2e8f0}.tt-c span,.tt-s span{display:grid;place-items:center;aspect-ratio:1}.tt img,.tt span svg{width:100%;height:100%;object-fit:contain;max-height:none;background:none}.tt-c i{display:block;height:5px;background:#cbd5e1;margin-top:7px}.tt-c i+i{width:55%}
.tt-s{margin:14px 0 18px}.tt-s>div{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;margin-top:10px}.tt-s b{overflow-wrap:anywhere}.tt figure{margin:0}.tt figcaption{font-size:13px;font-weight:700;margin-top:6px}`,
  inputs: [
    { legend: 'Your pack', fields: [
      { id: 'pic', label: 'Pack photo', help: 'A front-on shot on a plain background works best', type: 'file', accept: 'image/*' },
      { id: 'pic2', label: 'Second photo to compare (optional)', help: 'Old design against new, or you against a rival', type: 'file', accept: 'image/*' },
    ] },
    { legend: 'How to look at it', fields: [
      { id: 'look', label: 'View', type: 'select', value: 'plain', options: [['plain', 'Normal'], ['blur', 'Squint (blurred)'], ['grey', 'No colour'], ['both', 'Squint, no colour']] },
      { id: 'cols', label: 'Products across the screen', type: 'select', numeric: true, value: 3, options: [[2, '2'], [3, '3']] },
      { id: 'px', label: 'Phone width in pixels', help: 'What a web page sees. Many phones are 360 to 430', type: 'number', value: 390, min: 320, max: 480 },
      { id: 'mm', label: 'Phone screen width (mm)', type: 'number', value: 65, min: 50, max: 90 },
    ] },
  ],
  compute, mount,
  tests: [
    { in: {}, has: ['95 × 95 px', '15.9 mm wide'] }, // (390−32−24)/3 = 111.3, less 16 = 95.3; ×65/390
    { in: { cols: 2 }, has: ['157 × 157 px', '26.2 mm wide'] }, // (390−32−12)/2 = 173 − 16
  ],
  learn: `<h2>What size do shoppers really see your pack?</h2>
<p>Take a phone that’s 390 pixels wide showing three products across. Remove the margins and the gaps and each picture gets about 95 pixels. On a 65 mm wide screen that’s 15.9 mm, roughly the width of your thumbnail. GS1’s guide to phone-ready product pictures lands on the same number: it tells brands to plan for about 16 mm in Europe and Asia, and 20 mm on bigger North American phones.</p>
<p>At that size a tagline is a grey smudge. What survives is one colour block, one shape and maybe two words.</p>
<h2>How to use the three tests</h2>
<ul><li><strong>Normal.</strong> Look at the whole grid for two seconds, then look away. Which pack do you remember? If it isn’t yours, that’s your answer.</li><li><strong>Squint.</strong> The blur follows GS1’s own method, a 34 pixel blur on a 3000 pixel picture, scaled down to this size. It copies what an average eye catches at arm’s length. You should still make out the name.</li><li><strong>No colour.</strong> If the pack falls apart in grey, the design leans on colour alone. Dark text on mid-red looks fine to you and vanishes for some colour-blind shoppers.</li></ul>
<h2>Four fixes that usually work</h2>
<ol><li>Crop the photo so the pack fills at least 80% of the height. The tool measures this for you.</li><li>Make the product name bigger and drop a line of text to pay for it.</li><li>Put flavour in a colour band instead of in words.</li><li>If a listing allows it, show the pack larger than life with only the key facts, instead of a plain photo.</li></ol>`,
  faqs: [
    ['Do you store my photo?', 'No. The picture opens inside your own browser and isn’t sent anywhere, so you can safely test a design that hasn’t launched. Close the tab and it’s gone.'],
    ['Is it honest to compare against drawn packs?', 'It’s a fair first check, because you can’t blame a favourite rival for the result. For a tougher test, load a screenshot of a competitor’s pack as the second photo.'],
    ['My pack is white. Is that a problem?', 'Most shopping apps use white tiles, so a white pack loses its edges. A thin shadow helps. A coloured lid, band or big graphic helps more, and it works on a real shelf too.'],
    ['Should I design for the app or the shelf?', 'Start with the small one. A pack that reads at 16 mm nearly always reads from two metres away in a shop. It rarely works the other way round.'],
  ],
  sources: [{ name: 'GS1: Mobile Ready Hero Images guideline', url: 'https://ref.gs1.org/guidelines/mrhi/2.2.0/' }],
  checked: '29 December 2026',
  related: ['pack-colour-contrast-checker', 'image-print-size-checker', 'packaging-type-size-calculator', 'packaging-design-cost-estimator'],
  cta: ['Lost in the grid?', 'We redesign packs so they get picked out at 16 mm, on Blinkit, Amazon or a crowded shelf.'],
};
