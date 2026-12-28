import { r2, inject, colCss } from './_print-helpers.mjs';

function compute(v, h) {
  const U = v.unit === 'in' ? 25.4 : 1, w = v.w * U, t = v.h * U, need = Math.round(v.goal), ppm = Math.min(v.px / w, v.py / t), dpi = ppm * 25.4, k = 25.4 / need;
  const s = x => v.unit === 'in' ? r2(x / 25.4) : Math.round(x), u = v.unit, mw = v.px * k, mt = v.py * k, wx = Math.ceil(w / k - 1e-9), wy = Math.ceil(t / k - 1e-9);
  // what gets cut off when the picture fills the space
  const crop = 1 - (w * ppm) * (t * ppm) / Math.max(1, v.px * v.py), ok = dpi >= need * 0.995;
  const verdict = !v.px || !v.py ? { tone: 'mid', text: 'Type the picture’s pixel size, or choose the file above.' } : ok ? { text: `Sharp enough. You could print it up to ${s(mw)} × ${s(mt)} ${u} at ${need} dpi.` } : dpi >= need * 0.75 ? { tone: 'mid', text: 'Borderline. A soft background photo will get away with it. Text, logos and hair won’t.' } : { tone: 'bad', text: `It will look soft or blocky. Print it at ${s(mw)} × ${s(mt)} ${u} or smaller, or get a file that’s at least ${h.num(wx)} × ${h.num(wy)} px.` };
  const bar = (l, x, m) => `<tr><th>${l}</th><td>${s(v.px / m * 25.4)} × ${s(v.py / m * 25.4)} ${u}</td><td>${x}</td></tr>`;
  return {
    headline: [{ label: 'Resolution at your size', value: `${h.num(dpi)} dpi`, bad: !ok && dpi < need * 0.75 }, { label: `Biggest size at ${need} dpi`, value: `${s(mw)} × ${s(mt)} ${u}` }],
    stats: [{ label: 'Pixels needed for your size', value: `${h.num(wx)} × ${h.num(wy)}` }, { label: 'Picture has', value: `${h.num(v.px * v.py / 1e6, 1)} megapixels` }, { label: 'Cropped off to fill the space', value: h.pct(crop * 100, 0) }],
    verdict,
    html: `<div class="card"><h2>How far this picture goes</h2><div class="scroll"><table class="lt" style="margin-bottom:0"><thead><tr><th>Used for</th><th>Print up to</th><th>At</th></tr></thead><tbody>${bar('Pack or label, seen up close', '300 dpi', 300)}${bar('Poster or shelf strip', '150 dpi', 150)}${bar('Banner seen from far away', '100 dpi', 100)}</tbody></table></div></div>`,
  };
}
function mount(out, h, run) {
  document.getElementById('file').addEventListener('change', e => {
    const f = e.target.files[0], help = document.querySelector('#w-file small'); if (!f) return;
    const i = new Image(), url = URL.createObjectURL(f);
    i.onload = () => { document.getElementById('px').value = i.naturalWidth; document.getElementById('py').value = i.naturalHeight; if (help) help.textContent = `${f.name.slice(0, 40)}: ${i.naturalWidth} × ${i.naturalHeight} px`; URL.revokeObjectURL(url); run(); };
    i.onerror = () => { if (help) help.textContent = 'That file didn’t open here. Save it as JPG or PNG, or type the pixel size below.'; URL.revokeObjectURL(url); };
    i.src = url;
  });
}

export default {
  slug: 'image-print-size-checker', short: 'Image print size checker', card: 'Check if a photo is sharp enough to print on your pack, and how big it can go.',
  group: 'pack', region: ['any'], color: 'lime', currency: 'USD', locale: 'en-GB',
  title: 'Image Print Size Checker: Pixels to mm at 300 dpi',
  desc: 'Drop in a photo or type its pixels to see the dpi at your print size, the largest size at 300 dpi in mm or inches, and the pixels you need. Nothing is uploaded.',
  h1: ['Image print', 'size checker.'],
  intro: 'Before you put that WhatsApp photo on 10,000 pouches, find out how big it can go. Choose the file and it’s measured in your browser.',
  style: colCss,
  inputs: [
    { legend: 'Your picture', fields: [
      { id: 'file', label: 'Choose a picture', help: 'It’s read on your device and never uploaded', type: 'file', accept: 'image/*' },
      { id: 'px', label: 'Width in pixels', type: 'number', value: 1600, min: 1, max: 100000 },
      { id: 'py', label: 'Height in pixels', type: 'number', value: 1200, min: 1, max: 100000 },
    ] },
    { legend: 'Printed size', fields: [
      { id: 'unit', label: 'Units', type: 'select', value: 'mm', options: [['mm', 'Millimetres'], ['in', 'Inches']] },
      { id: 'w', label: 'Width', type: 'number', value: 160, min: 0.1, max: 20000 },
      { id: 'h', label: 'Height', type: 'number', value: 120, min: 0.1, max: 20000 },
      { id: 'goal', label: 'Quality you need (dpi)', help: '300 for packs and labels', type: 'number', value: 300, min: 30, max: 2400 },
    ] },
  ],
  compute: inject(compute, r2), mount,
  tests: [
    { in: {}, has: ['254 dpi', '135 × 102 mm', '1,890 × 1,418', '1.9 megapixels'] }, // 1600/160×25.4; 1600/300×25.4 = 135.47
    { in: { px: 3000, py: 2000, unit: 'in', w: 10, h: 5 }, has: ['300 dpi', '10 × 6.67 in', '25%'] }, // 5/6.667 = 75% kept
    { in: { px: 600, py: 600 }, has: ['95 dpi', 'soft or blocky'] }, // 600/160×25.4 = 95.25
  ],
  learn: `<h2>How many pixels do you need for packaging?</h2>
<p>For anything held in the hand, plan on 300 dots per inch at the final printed size. Divide the millimetres by 25.4 and multiply by 300. A photo that’s 160 mm wide on the pack needs 1,890 pixels across.</p>
<p>The default above is a common phone-forwarded size, 1600 × 1200 pixels. At 160 × 120 mm it works out to 254 dpi. That’s borderline. It would be fully sharp only up to about 135 × 102 mm.</p>
<h2>The number in Photoshop can fool you</h2>
<p>A file can say “300 dpi” and still be useless. That label is only a note inside the file. What counts is the number of pixels spread over the real size on the pack. Place a small logo photo, pull the corner until it fills the front, and the true figure drops with every tug. Design programs call it “effective” resolution. Check that one.</p>
<h2>If your picture is too small</h2>
<ol><li>Ask for the original. WhatsApp and social apps shrink photos, so get it by email or a drive link.</li><li>Use it smaller. A sharp 80 mm photo beats a soft 200 mm one.</li><li>Shoot it again. A recent phone in good light gives you plenty of pixels for a pouch front.</li><li>AI upscaling can help with food texture and backgrounds. It invents detail, though, so check faces, labels and hands closely.</li></ol>`,
  faqs: [
    ['Does this apply to my logo?', 'It shouldn’t have to. Logos and text belong in vector form, such as SVG, AI or a proper PDF, which prints sharp at any size. If all you have is a PNG logo, get it redrawn before you print.'],
    ['Is 300 dpi needed for a banner?', 'No. People stand further back, so 150 is a good target and very large prints go down to about 100. Text on the banner should still be vector.'],
    ['Can I just change 72 dpi to 300 dpi in the image settings?', 'If the pixel count stays the same, the picture simply prints smaller. If your software adds pixels to keep the size, it’s guessing what goes between them. Neither one adds real detail.'],
    ['What colour mode should the photo be in?', 'Keep the original in RGB and let the printer or designer convert it for their press and material. Bright oranges, greens and pinks shift the most, so ask to see a proof.'],
  ],
  sources: [{ name: 'instantprint: understanding dpi and image resolution', url: 'https://www.instantprint.co.uk/printspiration/print-design-tips/understanding-dpi-and-image-resolution' }, { name: 'instantprint: resolution for large format', url: 'https://www.instantprint.co.uk/printspiration/print-design-tips/resolution-guide-for-large-format-products' }],
  checked: '29 December 2026',
  related: ['thumbnail-test', 'dieline-generator', 'packaging-type-size-calculator', 'label-size-calculator'],
  cta: ['No good photo? No problem', 'We plan, shoot or illustrate the main picture for your pack at the size the printer needs.'],
};
