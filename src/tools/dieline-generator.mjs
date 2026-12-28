import { inject, r2, drawCss, dock } from './_print-helpers.mjs';

function compute(v, h) {
  const { L, W, H, t, G, bleed, safe } = v, sl = v.style === 'sleeve';
  const Lc = L + t, Wc = W + t, Wl = Math.max(1, Wc - Math.max(t, 0.5)), xs = [0, Lc, Lc + Wc, 2 * Lc + Wc, 2 * Lc + Wc + Wl], end = xs[4];
  const B = sl ? H : H + 3 * t, dy = sl ? 0 : t, ins = Math.max(0.5, t / 2), Wd = W, K = Math.min(v.K, H);
  const front = ['open', 'dust', 'lid', 'dust'], bot = sl ? ['open', 'open', 'open', 'open'] : front;
  const top = sl ? bot : v.style === 'ste' ? front : ['lid', 'dust', 'open', 'dust'];
  const D = Math.max(1, Math.min(L / 2 - Math.max(t, 0.5), W * 0.75));
  const cut = [], crease = [], q = 0.5523, slit = v.slits && !sl ? Math.min(4, L / 8) : 0;
  // one panel end, drawn left to right with "up" as negative; nodes are [x, y] or [x, y, control1x, control1y, control2x, control2y]
  const edge = (role, i, lidAt, y) => {
    const a = xs[i], b = xs[i + 1];
    if (role === 'open') { const r = v.notch && !sl && (i === 0 || i === 2) ? Math.min(9, L / 6) : 0, m = (a + b) / 2; return r ? [[a, dy], [m - r, dy], [m, dy + r, m - r, dy + r * q, m - r * q, dy + r], [m + r, dy, m + r * q, dy + r, m + r, dy + r * q], [b, dy]] : [[a, dy], [b, dy]]; }
    if (role === 'lid') {
      const l = a + ins, r = b - ins, c = Math.min(K * 0.8, 12, (r - l) / 4), T = -Wd - K;
      crease.push([[l, y(0)], [r, y(0)]], [[l + slit, y(-Wd)], [r - slit, y(-Wd)]]);
      if (slit) cut.push([[l, y(-Wd)], [l + slit, y(-Wd)]], [[r - slit, y(-Wd)], [r, y(-Wd)]]);
      return [[a, 0], [l, 0], [l, T + c], [l + c, T, l, T + c - c * q, l + c - c * q, T], [r - c, T], [r, T + c, r - c + c * q, T, r, T + c - c * q], [r, 0], [b, 0]];
    }
    // dust flap: slopes on the lid's hinge side, stays clear of the tuck on the other
    crease.push([[a, y(dy)], [b, y(dy)]]);
    const hingeLeft = i === 1 ? lidAt === 0 : lidAt === 2, s = Math.min(D * 0.27, W * 0.25), n = Math.min(t + 1, W * 0.2), c = Math.min(4, D / 3, W / 6), g = Math.min(0.5, W * 0.05), Y = dy - D;
    return hingeLeft
      ? [[a, dy], [a + g, dy], [a + g, dy - D * 0.2], [a + g + s, Y], [b - n - c, Y], [b - n, Y + c, b - n - c + c * q, Y, b - n, Y + c - c * q], [b - n, dy], [b, dy]]
      : [[a, dy], [a + n, dy], [a + n, Y + c], [a + n + c, Y, a + n, Y + c - c * q, a + n + c - c * q, Y], [b - g - s, Y], [b - g, dy - D * 0.2], [b - g, dy], [b, dy]];
  };
  const up = top.flatMap((r, i) => edge(r, i, top.indexOf('lid'), y => y));
  const dn = bot.flatMap((r, i) => edge(r, i, bot.indexOf('lid'), y => B - y)).map(p => p.map((c, i) => i % 2 ? B - c : c));
  const back = []; for (let i = dn.length - 1; i >= 0; i--) { const nx = dn[i + 1]; back.push(nx && nx.length > 2 ? [dn[i][0], dn[i][1], nx[4], nx[5], nx[2], nx[3]] : [dn[i][0], dn[i][1]]); }
  const go = sl ? Math.min(1, B / 10) : t + 1, ch = Math.min(G * 0.268, B / 4), glue = [[0, B - go], [-G, B - go - ch], [-G, go + ch], [0, go]];
  const outline = up.concat(back, glue);
  for (let i = 0; i < 4; i++) { const f = (r, j) => r[j] === 'lid' ? 0 : dy, m = r => i ? Math.max(f(r, i - 1), f(r, i)) : go; crease.push([[xs[i], m(top)], [xs[i], B - m(bot)]]); }
  const reachT = sl ? 0 : Wd + K, fw = end + G, fh = B + 2 * reachT;
  const n2 = x => String(Math.round(x * 1000) / 1000);
  const names = ['Back', 'Side', 'Front', 'Side'], barY = B + reachT + bleed + 10;
  // place everything on a page with a margin for the bleed and the scale bar
  const m = Math.max(bleed + 4, 6), PW = Math.max(fw + 2 * m, 50 + 2 * m), PH = fh + 2 * m + 12, ox = G + m, oy = reachT + m;
  const X = x => n2(x + ox), Y = y => n2(y + oy);
  const d = (p, z) => p.map((c, i) => i ? c.length > 2 ? `C${X(c[2])} ${Y(c[3])} ${X(c[4])} ${Y(c[5])} ${X(c[0])} ${Y(c[1])}` : `L${X(c[0])} ${Y(c[1])}` : `M${X(c[0])} ${Y(c[1])}`).join('') + (z ? 'Z' : '');
  const safes = [0, 1, 2, 3].map(i => { const w = xs[i + 1] - xs[i] - 2 * safe, k = B - 2 * dy - 2 * safe; return w > 0 && k > 0 ? [xs[i] + safe, dy + safe, w, k] : null; }).filter(Boolean);
  const fs = Math.max(2.2, Math.min(7, Math.min(L, W, H) / 6)), C = '#e11d8f', K1 = '#0284c7';
  const layer = (id, body) => `<g id="${id}" inkscape:groupmode="layer" inkscape:label="${id}">${body}</g>`;
  const svg = (screen) => {
    const sw = screen ? Math.max(PW, PH) / 420 : 0.25;
    return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" ${screen ? 'role="img" aria-label="Flat drawing of the carton with cut and crease lines"' : `width="${n2(PW)}mm" height="${n2(PH)}mm"`} viewBox="0 0 ${n2(PW)} ${n2(PH)}">`
      + (bleed ? layer('Bleed', `<path d="${d(outline, 1)}" fill="#fbcfe8" stroke="#fbcfe8" stroke-width="${n2(2 * bleed)}" stroke-linejoin="miter"/>`) : '')
      + (screen ? `<path d="${d(outline, 1)}" fill="#fff"/><path d="${d(glue, 1)}" fill="#fde047"/>` : '')
      + layer('Safe', safes.map(r => `<rect x="${X(r[0])}" y="${Y(r[1])}" width="${n2(r[2])}" height="${n2(r[3])}" fill="none" stroke="#65a30d" stroke-width="${n2(sw * 0.7)}" stroke-dasharray="${n2(sw * 2)} ${n2(sw * 3)}"/>`).join(''))
      + layer('Crease', `<path d="${crease.map(c => d(c)).join('')}" fill="none" stroke="${K1}" stroke-width="${n2(sw)}" stroke-dasharray="${n2(sw * 6)} ${n2(sw * 3)}"/>`)
      + layer('Cut', `<path d="${d(outline, 1)}${cut.map(c => d(c)).join('')}" fill="none" stroke="${C}" stroke-width="${n2(sw)}"/>`)
      + layer('Notes', names.map((s, i) => `<text x="${X((xs[i] + xs[i + 1]) / 2)}" y="${Y(B / 2)}" font-size="${n2(fs)}" font-weight="700" text-anchor="middle" font-family="Arial,sans-serif" fill="#0f172a">${s}</text>`).join('')
        + `<path d="M${n2(m)} ${n2(PH - 5)}h50M${n2(m)} ${n2(PH - 7)}v4M${n2(m + 50)} ${n2(PH - 7)}v4" fill="none" stroke="#000" stroke-width="${n2(Math.max(0.25, sw * 0.7))}"/><text x="${n2(m)}" y="${n2(PH - 8.5)}" font-size="3" font-family="Arial,sans-serif" fill="#000">This line is 50 mm. Inside size ${n2(L)} x ${n2(W)} x ${n2(H)} mm, board ${n2(t)} mm</text>`)
      + '</svg>';
  };
  const pdf = () => {
    const k = 72 / 25.4, x = a => n2((a + ox) * k), y = b => n2((PH - (b + oy)) * k);
    const p = (c, z) => c.map((a, i) => i ? a.length > 2 ? `${x(a[2])} ${y(a[3])} ${x(a[4])} ${y(a[5])} ${x(a[0])} ${y(a[1])} c` : `${x(a[0])} ${y(a[1])} l` : `${x(a[0])} ${y(a[1])} m`).join('\n') + (z ? '\nh' : '') + '\n';
    const lay = (i, s) => `/OC /L${i} BDC\nq\n${s}Q\nEMC\n`;
    const body = (bleed ? lay(0, `/Bleed cs 1 scn /Bleed CS 1 SCN 0 j ${n2(2 * bleed * k)} w\n${p(outline, 1)}B\n`) : '')
      + lay(1, `0.6 0 1 0 K 0.5 w [2 3] 0 d\n${safes.map(r => `${x(r[0])} ${y(r[1] + r[3])} ${n2(r[2] * k)} ${n2(r[3] * k)} re S\n`).join('')}`)
      + lay(2, `/Crease CS 1 SCN 0.7 w [5 3] 0 d\n${crease.map(c => p(c) + 'S\n').join('')}`)
      + lay(3, `/CutContour CS 1 SCN 0.7 w\n${p(outline, 1)}S\n${cut.map(c => p(c) + 'S\n').join('')}`)
      + lay(4, `0 0 0 1 k 0 0 0 1 K 0.7 w\n${n2(m * k)} ${n2(5 * k)} m ${n2((m + 50) * k)} ${n2(5 * k)} l S\nBT /F1 8 Tf ${n2(m * k)} ${n2(7 * k)} Td (This line is 50 mm. Inside size ${n2(L)} x ${n2(W)} x ${n2(H)} mm, board ${n2(t)} mm) Tj ET\n` + names.map((s, i) => `BT /F1 ${n2(fs * k)} Tf ${n2(((xs[i] + xs[i + 1]) / 2 + ox) * k - s.length * fs * k * 0.27)} ${y(B / 2)} Td (${s}) Tj ET\n`).join(''));
    const spot = (nm, c) => `/${nm} [/Separation /${nm} /DeviceCMYK << /FunctionType 2 /Domain [0 1] /C0 [0 0 0 0] /C1 [${c}] /N 1 >>]`;
    const o = ['<< /Type /Catalog /Pages 2 0 R /OCProperties << /OCGs [6 0 R 7 0 R 8 0 R 9 0 R 10 0 R] /D << /Order [6 0 R 7 0 R 8 0 R 9 0 R 10 0 R] /ON [6 0 R 7 0 R 8 0 R 9 0 R 10 0 R] >> >> >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${n2(PW * k)} ${n2(PH * k)}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> /ColorSpace << ${spot('CutContour', '0 1 0 0')} ${spot('Crease', '1 0 0 0')} ${spot('Bleed', '0 0.2 0 0')} >> /Properties << /L0 6 0 R /L1 7 0 R /L2 8 0 R /L3 9 0 R /L4 10 0 R >> >> >>`,
      `<< /Length ${body.length} >>\nstream\n${body}\nendstream`, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>', ...['Bleed', 'Safe', 'Crease', 'Cut', 'Notes'].map(s => `<< /Type /OCG /Name (${s}) >>`)];
    let f = '%PDF-1.5\n'; const at = o.map((s, i) => { const z = f.length; f += `${i + 1} 0 obj\n${s}\nendobj\n`; return z; }), xr = f.length;
    return f + `xref\n0 ${o.length + 1}\n0000000000 65535 f \n${at.map(a => String(a).padStart(10, '0') + ' 00000 n \n').join('')}trailer << /Size ${o.length + 1} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`;
  };
  const bw = fw + 2 * bleed, bh = fh + 2 * bleed, sw = v.sw - 20, sh = v.sh - 20, f = Math.floor, ups = Math.max(0, f(sw / bw) * f(sh / bh), f(sw / bh) * f(sh / bw));
  const warn = W > L ? 'Width is bigger than length. Swap them so the lid hinges on the long side, which is how most cartons are built.'
    : G > W ? 'The glue flap is wider than the side it sticks to. Make it smaller than the width.'
    : !sl && v.K > H ? 'The tuck flap is longer than the box is tall, so it was shortened to fit.'
    : !sl && v.K > 0 && v.K < 10 ? 'A tuck under 10 mm tends to pop open. Go for 12 mm or more if you can.' : '';
  const name = `${{ rte: 'reverse-tuck', ste: 'straight-tuck', sleeve: 'sleeve' }[v.style]}-${n2(L)}x${n2(W)}x${n2(H)}mm`;
  return {
    headline: [{ label: 'Flat size of one carton', value: `${r2(fw)} × ${r2(fh)} mm` }, { label: 'Cartons on your sheet', value: h.num(ups) }],
    stats: [{ label: 'Flat size with bleed', value: `${r2(bw)} × ${r2(bh)} mm` }, { label: 'Outside size when closed', value: `${r2(L + 2 * t)} × ${r2(W + 2 * t)} × ${r2(sl ? H : H + 4 * t)} mm` }, { label: 'Space inside', value: `${h.num(L * W * H / 1000)} ml` }],
    verdict: warn ? { tone: 'mid', text: warn } : { text: 'Good to go for a white sample. Get one cut and folded before you send artwork.' },
    html: `<div class="card dg"><h2>Your dieline</h2><div>${svg(true)}</div><div class="key"><span><i style="border-color:${C}"></i>Cut</span><span><i style="border-color:${K1};border-top-style:dashed"></i>Crease</span><span><i style="border-top:10px solid #fbcfe8"></i>Bleed</span><span><i style="border-color:#65a30d;border-top-style:dotted"></i>Safe area</span><span><i style="border-top:10px solid #fde047"></i>Glue, no ink</span></div></div>`,
    after(out, h) { window.DL = f => f === 'svg' ? h.save(name + '.svg', '<?xml version="1.0" encoding="UTF-8"?>\n' + svg(false), 'image/svg+xml') : h.save(name + '.pdf', pdf(), 'application/pdf'); },
  };
}

export default {
  slug: 'dieline-generator', short: 'Dieline generator', card: 'Type your box size and download a real-size carton dieline with cut, crease and bleed layers.',
  group: 'pack', region: ['any'], color: 'lime', currency: 'USD', locale: 'en-GB',
  title: 'Free Dieline Generator: Tuck Boxes and Sleeves in SVG',
  desc: 'Make a tuck end box or sleeve dieline from length, width, height and board thickness. Download true-size SVG or PDF with cut, crease and bleed layers.',
  h1: ['Free dieline', 'generator.'],
  intro: 'Give it the size of the thing going inside. You’ll get a flat carton drawing at real size, with cut, crease, bleed and safe areas on separate layers.',
  style: drawCss,
  inputs: [
    { legend: 'Box', fields: [
      { id: 'style', label: 'Box style', type: 'select', value: 'rte', options: [['rte', 'Reverse tuck end carton'], ['ste', 'Straight tuck end carton'], ['sleeve', 'Open sleeve']] },
      { id: 'L', label: 'Length inside (mm)', help: 'Left to right across the front', type: 'number', value: 60, min: 10, max: 600 },
      { id: 'W', label: 'Width inside (mm)', help: 'Front to back', type: 'number', value: 40, min: 5, max: 400 },
      { id: 'H', label: 'Height inside (mm)', type: 'number', value: 120, min: 10, max: 800 },
    ] },
    { legend: 'Board and flaps', fields: [
      { id: 't', label: 'Board thickness (mm)', help: 'Ask your printer. Often 0.3 to 0.6 for cartons', type: 'number', value: 0.4, min: 0.1, max: 3, step: 0.05 },
      { id: 'G', label: 'Glue flap (mm)', type: 'number', value: 15, min: 6, max: 40 },
      { id: 'K', label: 'Tuck flap (mm)', type: 'number', value: 15, min: 5, max: 40, show: v => v.style !== 'sleeve' },
      { id: 'slits', label: 'Slit locks on the tuck', help: 'Small cuts that stop the lid popping open', type: 'check', value: true, show: v => v.style !== 'sleeve' },
      { id: 'notch', label: 'Thumb notch', help: 'A half-moon that makes the lid easier to open', type: 'check', value: false, show: v => v.style !== 'sleeve' },
    ] },
    { legend: 'Print', fields: [
      { id: 'bleed', label: 'Bleed (mm)', type: 'number', value: 3, min: 0, max: 10 },
      { id: 'safe', label: 'Keep text this far from folds (mm)', type: 'number', value: 3, min: 0, max: 20 },
      { id: 'sw', label: 'Press sheet width (mm)', type: 'number', value: 1020, min: 100, max: 2000 },
      { id: 'sh', label: 'Press sheet height (mm)', type: 'number', value: 720, min: 100, max: 2000 },
    ] },
  ],
  compute: inject(compute, r2), mount: dock([['svg', 'Download SVG'], ['pdf', 'Download PDF']]),
  tests: [
    { in: {}, has: ['216.1 × 231.2 mm', '60.8 × 40.8 × 121.6 mm', '288 ml'] }, // 15+60.4+40.4+60.4+39.9 ; 121.2+2×(40+15)
    { in: { style: 'sleeve', L: 100, W: 50, H: 80, t: 0.5 }, has: ['316.5 × 80 mm', '400 ml'] }, // 15+100.5+50.5+100.5+50
    { in: { W: 90 }, has: ['Swap them'] },
  ],
  learn: `<h2>What this dieline gets right that a plain net doesn’t</h2>
<p>Board has thickness, and a flat net drawn as if it didn’t will fight you at the gluing stage. So each wrap-around panel here is your inside size plus one board thickness. The last side panel is trimmed by at least 0.5 mm so its raw edge doesn’t peek out past the corner. The dust flaps hinge one board thickness lower than the lid, because the lid has to lie on top of them.</p>
<p>Take the default 60 × 40 × 120 mm carton in 0.4 mm board. The four panels are 60.4, 40.4, 60.4 and 39.9 mm wide. Add a 15 mm glue flap and the flat is 216.1 mm across. Going up, it’s 121.2 mm of body plus a 40 mm lid and a 15 mm tuck at each end, so 231.2 mm.</p>
<h2>Reverse tuck or straight tuck</h2>
<p>On a reverse tuck carton the top lid hinges on the back and the bottom one hinges on the front. Flaps from neighbouring cartons can slot past each other on the press sheet, which can save board. On a straight tuck carton both lids hinge on the front and tuck in behind the back panel, so the front face shows no raw edge at either end. That’s the one to pick for perfume, skincare or anything photographed from the front.</p>
<p>The sheet count here is a plain grid and doesn’t slot flaps together, so your printer will often beat it.</p>
<h2>From download to a box in your hand</h2>
<ol><li>Open the SVG in Illustrator, Affinity or Inkscape and measure the 50 mm line at the bottom. If it isn’t 50 mm, your program scaled the file.</li><li>Print it at 100%, cut, fold and put the real product in. Paper will do for the first try.</li><li>Ask the printer for a white sample in the actual board.</li><li>Put artwork under the lines, carry colour out to the pink bleed, and leave the glue flap free of ink and varnish.</li></ol>
<p>The bleed is one shape with a thick outline. If your printer wants a hard edge, use Outline Stroke on it. In the PDF, cut and crease are spot colours called CutContour and Crease.</p>`,
  faqs: [
    ['Do I enter the inside or outside size of the box?', 'Inside. Measure your product at its widest points, then add a little room, about 1 to 2 mm each way for a bottle or jar. The result shows the outside size too, which you’ll need for shipping cases.'],
    ['Which way should the board grain run?', 'For a tall tuck carton the grain normally runs across the panels, around the box, so the walls stay stiff and don’t bow. Tell the printer which way you want it, because changing it changes how many cartons fit on a sheet.'],
    ['Can a printer cut straight from this file?', 'Treat it as a working template. Every die maker has their own allowances for board, crease width and gluing machine, and they’ll usually redraw it. What this saves you is the back and forth before that, since your artwork and quote both start from a sensible size.'],
    ['Does it do mailer boxes or auto-lock bottoms?', 'Not yet. Corrugated mailers and crash-lock bases need allowances that depend on the flute and the gluing line, so a rough version would do more harm than good.'],
  ],
  sources: [], checked: '29 December 2026',
  related: ['packaging-cost-per-unit-calculator', 'label-size-calculator', 'barcode-generator', 'image-print-size-checker'],
  cta: ['Got the box, need the design', 'We draw the structure and the artwork together, so the carton looks right flat, folded and on a shelf.'],
};
