import { inject, r2, drawCss, dock } from './_print-helpers.mjs';

function compute(v, h) {
  const CAP = { L: [17, 32, 53, 78, 106, 134, 154, 192, 230, 271, 321, 367, 425, 458, 520, 586, 644, 718, 792, 858], M: [14, 26, 42, 62, 84, 106, 122, 152, 180, 213, 251, 287, 331, 362, 412, 450, 504, 560, 624, 666], Q: [11, 20, 32, 46, 60, 74, 86, 108, 130, 151, 177, 203, 241, 258, 292, 322, 364, 394, 442, 482], H: [7, 14, 24, 34, 44, 58, 64, 84, 98, 119, 137, 155, 177, 194, 220, 250, 280, 310, 338, 382] }[v.ecc];
  const stop = t => ({ headline: [{ label: 'QR code', value: 'Not ready', bad: true }], verdict: { tone: 'bad', text: t }, after() { window.DL = null; } });
  let s = String(v.text || '').trim();
  if (v.kind === 'gs1') {
    const g = String(v.gtin || '').replace(/\D/g, ''), dom = String(v.dom || '').trim().replace(/^https?:\/\//, '').replace(/\/+$/, '');
    if (![8, 12, 13, 14].includes(g.length)) return stop('Type the full barcode number with its check digit: 8, 12, 13 or 14 digits.');
    let t = 0; for (let i = g.length - 2, w = 3; i >= 0; i--, w = 4 - w) t += g[i] * w; const c = (10 - t % 10) % 10; if (c !== +g.slice(-1)) return stop(`That barcode number has a mistake in it. Its last digit should be ${c}.`);
    if (!/^[\w.-]+\.[a-z]{2,}(\/[\w./-]*)?$/i.test(dom)) return stop('Type your web address, like id.yourbrand.com.'); s = `https://${dom}/01/${g.padStart(14, '0')}`;
  }
  if (!s) return stop('Type the link you want people to open.');
  const len = unescape(encodeURIComponent(s)).length, ver = CAP.findIndex(c => len <= c) + 1; if (!ver) return stop('That’s too much text for a pack. Shorten the link.');
  const n = 17 + 4 * ver, all = n + 8, dot = +v.surf, byDot = all * dot, byDist = v.dist * all / n, min = Math.max(byDot, byDist), mine = v.size / all, ok = v.size >= min - 0.05, up = x => Math.ceil(x * 10 - 1e-6) / 10;
  const L = c => { const l = [1, 3, 5].map(i => { const x = parseInt(c.slice(i, i + 2), 16) / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; }, a = L(v.ink), b = L(v.bg), con = (b + 0.05) / (a + 0.05);
  const verdict = con < 1 ? { tone: 'bad', text: 'Light dots on a dark background. Some phones cope, many don’t. Put dark dots on a light patch.' } : con < 4 ? { tone: 'bad', text: 'Not enough difference between the dots and the background. Go darker on the dots.' }
    : !ok ? { tone: 'mid', text: `Too small for ${byDist > byDot ? `scanning from ${v.dist} cm` : 'that surface'}. Make it at least ${up(min)} mm, or shorten the link so there are fewer dots.` } : { text: `Good. Each dot prints at ${r2(mine)} mm. Test a printed sample with an old phone in poor light.` };
  const f = x => String(Math.round(x * 1e4) / 1e4);
  return {
    headline: [{ label: 'Smallest safe size', value: `${up(min)} mm` }, { label: `One dot at ${r2(v.size)} mm`, value: `${r2(mine)} mm`, bad: !ok }],
    stats: [{ label: 'Dots across', value: `${n} × ${n}` }, { label: 'Clear space inside that size', value: `${r2(4 * mine)} mm each side` }, { label: 'Characters stored', value: h.num(len) }],
    verdict,
    html: `<div class="card dg"><h2>Your QR code</h2><div id="qr" style="max-width:260px;border:1px dashed #94a3b8;min-height:120px"></div><p class="note" style="margin-top:12px;overflow-wrap:anywhere">Opens: ${h.esc(s)}</p></div>`,
    after(out, h) {
      const box = out.querySelector('#qr');
      if (!window.qrcode) { window.DL = null; if (window.QRFAIL) box.textContent = 'The code couldn’t load. Refresh the page.'; return; }
      const q = window.qrcode(ver, v.ecc); q.addData(s); q.make(); let d = '';
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) { let w = 1; while (x + w < n && q.isDark(y, x + w)) w++; d += `M${x + 4} ${y + 4}h${w}v1h${-w}z`; x += w; }
      const svg = scr => `<svg xmlns="http://www.w3.org/2000/svg" ${scr ? 'role="img" aria-label="QR code"' : `width="${f(v.size)}mm" height="${f(v.size)}mm"`} viewBox="0 0 ${all} ${all}" shape-rendering="crispEdges"><rect width="${all}" height="${all}" fill="${v.bg}"/><path d="${d}" fill="${v.ink}"/></svg>`;
      box.innerHTML = svg(true);
      window.DL = t => { if (t === 'svg') return h.save('qr-code.svg', '<?xml version="1.0" encoding="UTF-8"?>\n' + svg(false), 'image/svg+xml'); const k = Math.max(4, Math.round(1200 / all)), c = document.createElement('canvas'); c.width = c.height = all * k; const g = c.getContext('2d'); g.fillStyle = v.bg; g.fillRect(0, 0, c.width, c.width); g.fillStyle = v.ink; g.scale(k, k); g.fill(new Path2D(d)); c.toBlob(b => h.save('qr-code.png', b)); };
    },
  };
}

export default {
  slug: 'qr-code-for-packaging', short: 'QR code for packaging', card: 'Make a print-size QR code and see the smallest it can go on your pack.',
  group: 'pack', region: ['any'], color: 'lime', currency: 'USD', locale: 'en-GB',
  title: 'QR Code Generator for Packaging with Minimum Print Size',
  desc: 'Make a QR code for your pack as SVG or PNG and see the smallest size that still scans, by link length, surface and distance. Includes GS1 product links.',
  h1: ['QR code', 'for packaging.'],
  intro: 'Most QR codes on packs fail for one reason: too many dots in too little space. This makes yours and tells you how small it’s safe to go.',
  style: drawCss,
  inputs: [
    { legend: 'What it opens', fields: [
      { id: 'kind', label: 'Type', type: 'select', value: 'link', options: [['link', 'A normal link or text'], ['gs1', 'GS1 product link (carries your barcode number)']] },
      { id: 'text', label: 'Link or text', type: 'text', value: 'https://www.example.com/oats', show: v => v.kind === 'link' },
      { id: 'dom', label: 'Your web address', help: 'You’ll need to set up a page there', type: 'text', value: 'id.example.com', show: v => v.kind === 'gs1' },
      { id: 'gtin', label: 'Barcode number', type: 'text', value: '9521234567882', show: v => v.kind === 'gs1' },
    ] },
    { legend: 'How it’s printed', fields: [
      { id: 'size', label: 'Size on the pack, clear space included (mm)', type: 'number', value: 22, min: 5, max: 1000 },
      { id: 'dist', label: 'People scan it from (cm)', type: 'number', value: 20, min: 1, max: 1000 },
      { id: 'surf', label: 'Surface', help: 'Sets the smallest dot', type: 'select', numeric: true, value: 0.396, options: [[0.396, 'Label, carton or smooth film (0.396 mm dots)'], [0.6, 'Rough board, kraft or jute (0.6 mm dots)'], [1, 'Printed straight on corrugated (1 mm dots)']] },
      { id: 'ecc', label: 'Damage it can survive', help: 'More safety means more dots', type: 'select', value: 'M', options: [['L', 'Low, about 7%'], ['M', 'Medium, about 15%'], ['Q', 'High, about 25%'], ['H', 'Highest, about 30%']] },
    ] },
    { legend: 'Colours', fields: [
      { id: 'ink', label: 'Dots', type: 'color', value: '#000000' },
      { id: 'bg', label: 'Background', type: 'color', value: '#ffffff' },
    ] },
  ],
  compute: inject(compute, r2),
  mount: dock([['svg', 'Download SVG'], ['png', 'PNG']], "var s=document.createElement('script');s.src='../js/lib-qr.js?v=2';s.onload=run;s.onerror=function(){window.QRFAIL=1;run()};document.head.appendChild(s)"),
  tests: [
    { in: {}, has: ['29 × 29', '25.6 mm', 'Too small'] }, // 28 characters: version 3; 20 mm × 37/29 = 25.52
    { in: { dist: 5 }, has: ['14.7 mm', '0.59 mm'] }, // 37 × 0.396 = 14.652, GS1 UK’s published minimum
    { in: { kind: 'gs1' }, has: ['https://id.example.com/01/09521234567882'] },
    { in: { kind: 'gs1', gtin: '9521234567880' }, has: ['should be 2'] },
  ],
  learn: `<h2>What’s the smallest QR code you can print?</h2>
<p>GS1’s limit for codes read at a checkout is a dot of 0.396 mm. A code that’s 29 dots wide plus its clear space comes to 14.65 mm. That’s the floor for a scanner held right up to the pack. For phones, a common rule is one tenth of the scanning distance. Someone holding a pouch 20 cm away needs the dots to span 20 mm, which is about 25.5 mm once you add the clear border.</p>
<p>So if you need it small, tell people to come closer, or give the code fewer dots.</p>
<h2>Shorten the link before you shrink the code</h2>
<p>Every extra bit of text adds dots. A 28-character link fits in a 29 × 29 code. Stretch it to 120 characters with tracking tags and you’ll need 45 × 45, so each dot gets about a third smaller on the same pack. Use a short address on your own site and let it forward to wherever you like.</p>
<p>That has a second benefit. The code on 20,000 pouches can’t be edited, but the page behind it can. Never print a link you don’t control.</p>
<h2>Will the QR code replace the barcode?</h2>
<p>Shops worldwide are working towards reading both at the till by the end of 2027. Until nearly all of them can, GS1 says to keep the normal barcode on the pack as well. If you’d like one QR code that does both jobs later, choose the GS1 product link above. It holds your barcode number inside a normal web address, padded to 14 digits.</p>`,
  faqs: [
    ['Can I put my logo in the middle?', 'You can, if you set the damage level to highest and keep the logo small. It works because the code treats your logo as damage. We leave it out here since the same space on a pack is better spent on a bigger code and a line saying what it opens.'],
    ['Do these codes expire?', 'No. There’s no account or redirect of ours behind them. The code holds your link directly, so it works for as long as your page does.'],
    ['Where should it go on the pack?', 'On a flat area, away from seals, seams and the curve of a bottle. Keep it a little apart from the shop barcode so the till doesn’t pick up the wrong one.'],
    ['What should I write next to it?', 'Say what people get: “See the farm” or “3 recipes, 10 minutes”. A bare code gives nobody a reason to take their phone out.'],
  ],
  sources: [
    { name: 'GS1 UK: QR code size', url: 'https://www.gs1uk.org/knowledge-hub/qr-codes-powered-by-gs1/how-big-should-a-qr-code-powered-by-gs1-be' },
    { name: 'GS1: Digital Link quick start guide', url: 'https://ref.gs1.org/docs/2024/digital-link-quick-start-guide' },
    { name: 'GS1: 2D barcodes in retail', url: 'https://ref.gs1.org/guidelines/2d-in-retail/' },
    { name: 'Bitly: scanning distance rule', url: 'https://bitly.com/blog/minimum-size-for-qr-code/' },
  ],
  checked: '29 December 2026',
  disclaimer: 'The 0.6 and 1 mm dot sizes are our own cautious suggestions, not a standard. QR Code is a registered trademark of Denso Wave.',
  related: ['barcode-generator', 'gs1-barcode-cost-calculator', 'packaging-type-size-calculator', 'label-size-calculator'],
  cta: ['Give people a reason to scan', 'We design the pack, the code and the page it opens, so the story carries on after the shelf.'],
};
