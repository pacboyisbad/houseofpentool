import fs from 'node:fs';
import { inject, r2, drawCss, dock } from './_print-helpers.mjs';

function compute(v, h) {
  const need = { ean13: 13, upca: 12, ean8: 8, itf14: 14 }[v.type], label = { ean13: 'EAN-13', upca: 'UPC-A', ean8: 'EAN-8', itf14: 'ITF-14' }[v.type];
  let s = String(v.num || '').replace(/[\s-]/g, '');
  const chk = d => { let t = 0; for (let i = d.length - 1, w = 3; i >= 0; i--, w = 4 - w) t += d[i] * w; return String((10 - t % 10) % 10); };
  const stop = (text) => ({ headline: [{ label: 'Barcode', value: 'Not ready', bad: true }], verdict: { tone: 'bad', text }, after() { window.DL = null; } });
  if (!/^\d+$/.test(s)) return stop(s ? 'Use digits only. Letters can’t go into these barcodes.' : 'Type your barcode number to see it drawn.');
  let note = '';
  if (s.length === need - 1) { note = `We added the check digit, ${chk(s)}.`; s += chk(s); }
  else if (s.length !== need) return stop(`${label} needs ${need - 1} digits, or ${need} with the check digit. You typed ${s.length}.`);
  else if (chk(s.slice(0, -1)) !== s.slice(-1)) return stop(`The last digit should be ${chk(s.slice(0, -1))}, not ${s.slice(-1)}. Check the number against your GS1 certificate before you print anything.`);
  // digit outlines, 100 units tall, from DejaVu Sans Mono
  const DG = /*DIGITS*/[];
  const itf = v.type === 'itf14', mag = v.mag / 100, X = itf ? 1.016 * v.imag / 100 : 0.33 * mag, bars = [], text = [];
  const A = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'];
  const Rr = A.map(c => c.replace(/./g, b => 1 - b)), Gg = Rr.map(c => c.split('').reverse().join(''));
  let ql, qr, w, hgt, total, dh, n = 0;
  const bits = (str, tall) => { for (let i = 0; i < str.length; i++, n++) if (str[i] === '1') { const l = bars[bars.length - 1]; if (l && Math.abs(l.x + l.w - n) < 1e-9 && l.tall === tall) l.w++; else bars.push({ x: n, w: 1, tall }); } };
  if (!itf) {
    dh = 2.75 * mag; hgt = (v.type === 'ean8' ? 18.23 : 22.85) * mag;
    if (v.type === 'ean8') { [ql, qr] = [7, 7]; bits('101', 1); for (const c of s.slice(0, 4)) bits(A[c], 0); bits('01010', 1); for (const c of s.slice(4)) bits(Rr[c], 0); bits('101', 1); }
    else {
      const e = v.type === 'upca' ? '0' + s : s, P = ['AAAAAA', 'AABABB', 'AABBAB', 'AABBBA', 'ABAABB', 'ABBAAB', 'ABBBAA', 'ABABAB', 'ABABBA', 'ABBABA'][e[0]], u = v.type === 'upca';
      [ql, qr] = u ? [9, 9] : [11, 7]; bits('101', 1);
      for (let i = 1; i < 7; i++) bits((P[i - 1] === 'A' ? A : Gg)[e[i]], u && i === 1 ? 1 : 0);
      bits('01010', 1); for (let i = 7; i < 13; i++) bits(Rr[e[i]], u && i === 12 ? 1 : 0); bits('101', 1);
    }
    w = (ql + n + qr) * X; total = hgt + 0.33 * mag + dh;
    const put = (d, cx, k = 1) => text.push([d, (ql + cx) * X, k]);
    if (v.type === 'ean8') [...s].forEach((d, i) => put(d, i < 4 ? 3 + 7 * i + 3.5 : 36 + 7 * (i - 4) + 3.5));
    else if (v.type === 'upca') [...s].forEach((d, i) => i === 0 ? put(d, -5.5, 0.8) : i === 11 ? put(d, 95 + 5.5, 0.8) : put(d, i < 6 ? 3 + 7 * i + 3.5 : 50 + 7 * (i - 6) + 3.5));
    else [...s].forEach((d, i) => put(d, i === 0 ? -6.5 : i < 7 ? 3 + 7 * (i - 1) + 3.5 : 50 + 7 * (i - 7) + 3.5));
  } else {
    const N = ['00110', '10001', '01001', '11000', '00101', '10100', '01100', '00011', '10010', '01010'], W = 2.5; ql = qr = 10; hgt = 31.75;
    const seq = [1, 1, 1, 1]; for (let i = 0; i < 14; i += 2) for (let k = 0; k < 5; k++) seq.push(N[s[i]][k] === '1' ? W : 1, N[s[i + 1]][k] === '1' ? W : 1);
    seq.push(W, 1, 1); seq.forEach((m, i) => { if (!(i % 2)) bars.push({ x: n, w: m, tall: 0 }); n += m; });
  }
  const bear = itf ? (v.bear === 'box' ? 4.83 : Math.max(1, 2 * X)) : 0, side = itf && v.bear === 'box' ? bear : 0;
  const rects = []; let y0 = 0;
  if (itf) {
    w = (ql + n + qr) * X + 2 * side; dh = 4.5; y0 = bear; total = hgt + 2 * bear + 1.5 + dh;
    rects.push([0, 0, w, bear], [0, bear + hgt, w, bear]); if (side) rects.push([0, bear, side, hgt], [w - side, bear, side, hgt]);
    const f = [s[0], s.slice(1, 3), s.slice(3, 8), s.slice(8, 13), s[13]].join(' '), st = dh * 0.86; [...f].forEach((d, i) => { if (d !== ' ') text.push([d, w / 2 + (i - (f.length - 1) / 2) * st, 1]); });
  }
  bars.forEach(b => rects.push([side + (ql + b.x) * X, y0, b.w * X, hgt + (b.tall ? 5 * X : 0)]));
  const base = total, f3 = x => String(Math.round(x * 1e4) / 1e4), inner = (ql + n + qr) * X;
  const glyph = ([d, cx, k]) => { const g = dh * k / 100; return { d: DG[d], t: [g, cx - 41.3 * g, base] }; };
  const pad = itf ? 0 : 0, ink = v.ink, bg = v.bg;
  const svg = scr => `<svg xmlns="http://www.w3.org/2000/svg" ${scr ? `role="img" aria-label="${label} barcode ${s}"` : `width="${f3(w)}mm" height="${f3(total)}mm"`} viewBox="0 0 ${f3(w)} ${f3(total)}"><rect width="${f3(w)}" height="${f3(total)}" fill="${bg}"/><g fill="${ink}" shape-rendering="crispEdges">${rects.map(r => `<rect x="${f3(r[0])}" y="${f3(r[1])}" width="${f3(r[2])}" height="${f3(r[3])}"/>`).join('')}</g><g fill="${ink}">${text.map(glyph).map(g => `<path transform="translate(${f3(g.t[1])} ${f3(g.t[2])}) scale(${f3(g.t[0])})" d="${g.d}"/>`).join('')}</g></svg>`;
  const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255), lin = c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  const eps = () => {
    const k = 72 / 25.4, col = c => rgb(c).map(f3).join(' ') + ' setrgbcolor', cm = c => { const [r, g, b] = rgb(c), K = 1 - Math.max(r, g, b); return K === 1 ? '0 0 0 1 setcmykcolor' : [(1 - r - K) / (1 - K), (1 - g - K) / (1 - K), (1 - b - K) / (1 - K), K].map(f3).join(' ') + ' setcmykcolor'; };
    const gl = g => { const T = g.t[0], tx = x => f3((x * T + g.t[1]) * k), ty = y => f3((total - (y * T + g.t[2])) * k); let x = 0, y = 0, o = ''; (g.d.match(/[MLHVCZ][^MLHVCZ]*/g) || []).forEach(q => { const c = q[0], a = (q.slice(1).match(/-?\d+/g) || []).map(Number); if (c === 'Z') o += 'closepath\n'; else if (c === 'H') { for (const p of a) x = p; o += `${tx(x)} ${ty(y)} lineto\n`; } else if (c === 'V') { for (const p of a) y = p; o += `${tx(x)} ${ty(y)} lineto\n`; } else if (c === 'C') for (let i = 0; i < a.length; i += 6) { o += `${tx(a[i])} ${ty(a[i + 1])} ${tx(a[i + 2])} ${ty(a[i + 3])} ${tx(a[i + 4])} ${ty(a[i + 5])} curveto\n`; x = a[i + 4]; y = a[i + 5]; } else for (let i = 0; i < a.length; i += 2) { x = a[i]; y = a[i + 1]; o += `${tx(x)} ${ty(y)} ${c === 'M' && !i ? 'moveto' : 'lineto'}\n`; } }); return o + 'fill\n'; };
    return `%!PS-Adobe-3.0 EPSF-3.0\n%%BoundingBox: 0 0 ${Math.ceil(w * k)} ${Math.ceil(total * k)}\n%%HiResBoundingBox: 0 0 ${f3(w * k)} ${f3(total * k)}\n%%Title: ${label} ${s}\n%%EndComments\n${cm(bg)} 0 0 ${f3(w * k)} ${f3(total * k)} rectfill\n${cm(ink)}\n${rects.map(r => `${f3(r[0] * k)} ${f3((total - r[1] - r[3]) * k)} ${f3(r[2] * k)} ${f3(r[3] * k)} rectfill`).join('\n')}\n${text.map(glyph).map(gl).join('')}showpage\n%%EOF\n`;
  };
  // shop scanners shine red light, so only the red part of each colour counts
  const ri = lin(rgb(ink)[0]), rb = lin(rgb(bg)[0]), con = (rb - ri) * 100;
  const file = `${label}-${s}`;
  const small = !itf && v.mag < 100, thin = itf && v.imag < 62.5;
  const verdict = con < 0 ? { tone: 'bad', text: 'This is light bars on a dark background. Scanners can’t read that. Swap the colours or put the barcode in a white box.' }
    : con < 55 ? { tone: 'bad', text: 'These colours will probably fail. Scanners use red light, so red, orange, pink and brown bars nearly vanish. Use black, navy or dark green bars on white or a pale warm colour.' }
    : con < 70 ? { tone: 'mid', text: 'These colours might scan, but there’s little to spare once real ink and board get involved. Go darker on the bars or lighter behind them.' }
    : itf && v.imag < 50 ? { tone: 'mid', text: 'Fine for a hand scanner. For conveyor scanning use 50% or more on labels.' }
    : thin && v.bear === 'box' ? { tone: 'mid', text: 'Too fine to print straight on brown corrugated board. Use 62.5% or more, or print it on a label.' }
    : small ? { tone: 'mid', text: 'Allowed, but the bars are thinner than normal. Ask your printer to confirm they can hold it on this material.' }
    : { text: 'Good size and good colours. Test a printed proof with a real scanner before the full run.' };
  return {
    headline: [{ label: `${label} number`, value: s }, { label: 'Size to leave on the pack', value: `${r2(w)} × ${r2(total)} mm` }],
    stats: [{ label: 'Thinnest bar', value: `${Math.round(X * 1000) / 1000} mm` }, { label: 'Bar height', value: `${r2(hgt)} mm` }, { label: 'Clear space, left and right', value: `${r2(ql * X)} and ${r2(qr * X)} mm` }],
    verdict,
    html: `<div class="card dg"><h2>Your barcode</h2><div style="max-width:${Math.round(Math.max(260, Math.min(560, w * 7)))}px">${svg(true)}</div><p class="note" style="margin-top:14px">${note ? note + ' ' : ''}Shown bigger than life. The downloads are the exact size above, with the clear space built in.</p></div>`,
    after(out, h) {
      window.DL = f => {
        if (f === 'svg') return h.save(file + '.svg', '<?xml version="1.0" encoding="UTF-8"?>\n' + svg(false), 'image/svg+xml');
        if (f === 'eps') return h.save(file + '.eps', eps(), 'application/postscript');
        const u = itf ? 6 : 10, pxmm = u / X, c = document.createElement('canvas'); c.width = Math.round(w * pxmm); c.height = Math.round(total * pxmm);
        const g = c.getContext('2d'), R = Math.round; g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); g.fillStyle = ink;
        rects.forEach(r => { const x = R(r[0] * pxmm); g.fillRect(x, R(r[1] * pxmm), R((r[0] + r[2]) * pxmm) - x, R(r[3] * pxmm)); });
        text.map(glyph).forEach(q => { g.setTransform(q.t[0] * pxmm, 0, 0, q.t[0] * pxmm, q.t[1] * pxmm, q.t[2] * pxmm); g.fill(new Path2D(q.d)); });
        c.toBlob(b => h.save(file + '.png', b));
      };
    },
  };
}

const digits = JSON.parse(fs.readFileSync(new URL('./_digits.json', import.meta.url)));
export default {
  slug: 'barcode-generator', short: 'Barcode generator', card: 'EAN-13, UPC-A, EAN-8 and ITF-14 barcodes at true print size, with a colour check.',
  group: 'pack', region: ['any'], currency: 'USD', locale: 'en-GB',
  title: 'Free Barcode Generator: EAN-13, UPC, ITF-14 in SVG, EPS',
  desc: 'Make EAN-13, UPC-A, EAN-8 and ITF-14 barcodes at true print size. Get the check digit, clear space, a colour warning, and SVG, EPS or PNG files.',
  h1: ['Free barcode', 'generator.'],
  intro: 'Type the number GS1 gave you. You’ll get a barcode at its real printed size, with the check digit worked out and the empty space on both sides already included.',
  style: drawCss,
  inputs: [
    { legend: 'Your number', fields: [
      { id: 'type', label: 'Barcode type', type: 'select', value: 'ean13', options: [['ean13', 'EAN-13 (shop packs, most countries)'], ['upca', 'UPC-A (shop packs, US and Canada)'], ['ean8', 'EAN-8 (very small packs)'], ['itf14', 'ITF-14 (shipping cartons)']] },
      { id: 'num', label: 'Number', help: 'With or without the last check digit. The example starts with 952, which GS1 keeps for demos', type: 'text', value: '952123456788' },
    ] },
    { legend: 'Size', fields: [
      { id: 'mag', label: 'Magnification (%)', help: '80 to 200. 100 is the normal size', type: 'number', value: 100, min: 80, max: 200, show: v => v.type !== 'itf14' },
      { id: 'imag', label: 'Magnification (%)', help: '62.5 or more when printing on corrugated board', type: 'number', value: 62.5, min: 48.8, max: 100, show: v => v.type === 'itf14' },
      { id: 'bear', label: 'Thick frame around the bars', type: 'select', value: 'box', options: [['box', 'Full box (printed on the carton)'], ['bars', 'Top and bottom only (label printer)']], show: v => v.type === 'itf14' },
    ] },
    { legend: 'Colours', fields: [
      { id: 'ink', label: 'Bars and digits', type: 'color', value: '#000000' },
      { id: 'bg', label: 'Background', type: 'color', value: '#ffffff' },
    ] },
  ],
  compute: (0, eval)('(' + inject(compute, r2).toString().replace('/*DIGITS*/[]', () => JSON.stringify(digits)) + ')'),
  mount: dock([['svg', 'Download SVG'], ['eps', 'EPS'], ['png', 'PNG']]),
  tests: [
    { in: {}, has: ['9521234567882', '37.29 × 25.93 mm', '3.63 and 2.31 mm'] }, // 24+8+21+6+15+4+9+2+3+2+15+9 = 118, so 2
    { in: { type: 'upca', num: '036000291452' }, has: ['036000291452', '2.97 and 2.97 mm'] }, // published sample UPC
    { in: { type: 'ean8', num: '9638507' }, has: ['96385074', '26.73'] },
    { in: { type: 'itf14', num: '1540014128876', imag: 100 }, has: ['15400141288763', '152.4'] }, // GS1’s sample carton number and size
    { in: { num: '9521234567880' }, has: ['should be 2'] },
    { in: { ink: '#e11d48' }, has: ['probably fail'] },
    { in: { num: '12AB' }, has: ['digits only'] },
  ],
  learn: `<h2>How big should the barcode be on your pack?</h2>
<p>At 100% an EAN-13 takes up 37.29 mm across and 22.85 mm of bar height. Add the digits and you need a spot about 26 mm tall. You can go down to 80%, which is 29.83 mm wide, or up to 200%. That width includes the empty strips on either side, and those strips aren’t decoration. A scanner uses them to work out where the code starts, so no text, pattern or pack edge can sit inside them.</p>
<p>The best trick for a tight layout is to plan the barcode first. Leave 25 mm for a code that needs 30 and the whole back panel has to be redrawn.</p>
<h2>The check digit, worked out by hand</h2>
<p>Take 952123456788, the example above. Starting from the right, multiply the digits by 3, 1, 3, 1 and so on, then add them up. That’s 24 + 8 + 21 + 6 + 15 + 4 + 9 + 2 + 3 + 2 + 15 + 9 = 118. The check digit is whatever gets you to the next multiple of ten. Here that’s 120, so the last digit is 2.</p>
<h2>You still need a real number</h2>
<p>This page draws the picture. It can’t give you a number that belongs to your company. Shops and marketplaces look up numbers in GS1’s records, so buy yours from the GS1 office in your country. Our <a href="{{root}}tools/gs1-barcode-cost-calculator">GS1 cost calculator</a> shows what that comes to in India, the US and the UK.</p>
<h2>Colours that scan</h2>
<p>Scanners read with red light. Anything reddish looks white to them, so a red or brown bar disappears, while a red background works fine behind dark bars. Black, navy and dark green bars are safe. White bars on a dark pack don’t read at all, so put a white box behind the code.</p>`,
  faqs: [
    ['Does 890 at the start mean a product is made in India?', 'No. It means the number came from GS1 India. The product itself could have been made anywhere, and a brand with a number from another country can still manufacture in India.'],
    ['Do I need a new barcode for each flavour and size?', 'Yes. Anything a shopper would see as a different product needs its own number, so four flavours in two sizes is eight numbers. A change of artwork alone doesn’t need a new one.'],
    ['Can I cut the bars shorter to save space?', 'It’s a last resort. Short bars force the cashier to line the pack up carefully, which means slower checkouts and more hand typing. Reduce the size to 80% first, and only then talk to your printer about trimming height.'],
    ['Which way should the bars run on a bottle or can?', 'Like the rungs of a ladder on a narrow, curved pack, so each bar wraps round the curve. Standing upright like a fence, the outer bars bend away and the scanner misses them.'],
    ['SVG, EPS or PNG?', 'SVG or EPS for artwork, because they stay sharp and keep their true size. PNG is for listings and proofs. Never stretch a barcode in one direction to fit a gap.'],
  ],
  sources: [
    { name: 'GS1 UK: point of sale barcode sizes', url: 'https://gs1uk.org/knowledge-hub/barcodes/how-big-should-a-point-of-sale-barcode-be' },
    { name: 'GS1 Sweden: size guide with clear space', url: 'https://gs1.se/en/guides/how-to-guides/size-guide/' },
    { name: 'GS1 UK: ITF-14 sizes', url: 'https://gs1uk.org/knowledge-hub/barcodes/how-big-should-an-itf-14-barcode-be' },
    { name: 'GS1 New Zealand: ITF-14 specification', url: 'https://support.gs1nz.org/hc/en-us/articles/360039815091-ITF-14-Barcode-Specifications' },
    { name: 'GS1 UK: barcode colours', url: 'https://gs1uk.org/knowledge-hub/barcodes/what-colour-should-a-barcode-be' },
    { name: 'GS1: what the prefix means', url: 'https://support.gs1.org/support/solutions/articles/43000734188-does-the-gs1-prefix-first-3-digits-of-the-ean-13-barcode-number-show-the-country-of-origin-' },
  ],
  checked: '29 December 2026',
  disclaimer: 'The colour check is an estimate from screen colours. A barcode verifier at your printer is the real test.',
  related: ['gs1-barcode-cost-calculator', 'qr-code-for-packaging', 'packaging-type-size-calculator', 'dieline-generator'],
  cta: ['Want the back panel sorted too', 'We fit the barcode, legal text and nutrition table into artwork that still looks like your brand.'],
};
