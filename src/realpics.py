# Builds the before and after picture of an article from real photos: images/articles/covers/<slug>.webp (1600 x 1000) plus small sizes for phones.
# python3 src/realpics.py <folder with the photos> [slug]
# New pictures: put <slug>-before.(png|jpg|webp) and <slug>-after.* in the folder, no crop numbers needed. Saves pixels only, so no camera or app data stays in the file.
import glob, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = ROOT + '/images/articles/covers/'; Image.MAX_IMAGE_PIXELS = None
W, H, GAP = 1600, 1000, 10
FONT = os.environ.get('JFONT', '/home/claude/tw/jakarta.ttf')
# slug: (file, thumb width the numbers were measured at, before, after, stacked). side = (x0, x1, y0, y1, centre x, centre y, height)
C = {
 'chef-boyardee-new-packaging': ('Frame 11.png', 370, (0,184,0,250,97,137,226), (186,370,0,250,271,137,226)),
 'newtons-new-packaging': ('Frame 14.png', 329, (0,329,168,290,165,234,130), (0,329,0,135,164,75,130), 1),
 'labatt-blue-new-can': ('Frame 15.png', 370, (0,186,24,253,110,128,212), (190,370,24,253,277,128,212)),
 'truff-hot-sauce-rebrand': ('Frame 16.png', 370, (0,181,0,243,84,124,240), (184,370,0,243,275,124,240)),
 'morningstar-farms-packaging-redesign': ('Frame 17.png', 370, (0,184,0,199,97,114,190), (184,370,0,199,271,114,190)),
 'yorkshire-tea-new-packaging': ('Frame 19.png', 370, (0,189,0,186,100,102,232), (191,370,0,186,275,102,232)),
 'magic-spoon-new-packaging': ('Frame 20.png', 370, (0,183,0,250,95,135,205), (187,370,0,250,278,135,205)),
 'honeysticks-crayons-packaging': ('Frame 21.png', 370, (0,182,0,262,93,152,222), (188,370,0,262,279,152,222)),
 'carling-rebrand-2026': ('Frame 24.png', 370, (0,183,0,212,90,115,218), (187,370,21,207,277,114,228)),
 'body-shop-british-rose-body-butter': ('Frame 27.png', 370, (0,177,28,258,86,146,205), (181,370,28,258,276,146,205)),
 'bhuja-rebrand-packaging': ('bhuja_before_after_5x4_cobalt (3).png', 370, (0,183,0,245,92,126,215), (187,370,0,245,278,126,215)),
 'jus-rol-new-packaging': ('image 22.png', 370, (0,370,141,227,182,192,104), (0,370,0,121,182,86,104), 1),
 'queen-anne-new-packaging': ('1796505302498_image.png', 370, (0,183,0,150,98,97,212), (187,370,0,150,271,97,212)),
 'wild-turkey-cola-new-can': ('Screenshot-2026-10-07-at-10.35.48-AM-1536x1131.webp', 370, (0,178,0,272,89,140,256), (181,370,0,272,285,142,256)),
 'cumin-club-new-packaging': ('Cumin Club Before After 4x3.png', 296, (22,125,52,202,73,122,166), (170,273,52,202,222,122,166)),
 'biotiful-kefir-new-packaging': ('biotiful_before_after (1).png', 296, (0,147,0,254,76,150,216), (149,296,0,254,223,150,216)),
 '7up-new-can-design': ('Is this a level-UP@7up is undergoing its biggest brand evolution in more than 15 years, introduc.jpg', 296, (0,145,10,296,73,177,196), (151,296,10,296,225,177,196)),
 'archie-rose-straight-rye-bottle': ('70880-1.webp|6086372-1.webp', 1024, (0,1024,0,1280,512,640,1290), (0,1024,0,1280,512,640,1290)),
}
def flat(f):
    im = Image.open(f).convert('RGBA'); b = Image.new('RGBA', im.size, '#fff'); b.alpha_composite(im); return b.convert('RGB')
def side(im, k, s, w, h):  # crop around the pack; where the photo ends, its own edge colour carries on
    x0, x1, y0, y1, cx, cy, hh = [v * k for v in s]; ww = hh * w / h; a = np.asarray(im.crop((int(x0), int(y0), int(x1), int(y1))))
    l, t = cx - ww / 2 - x0, cy - hh / 2 - y0; r, b = l + ww - a.shape[1], t + hh - a.shape[0]; p = [max(0, int(round(v))) for v in (-t, b, -l, r)]
    a = np.pad(a, ((p[0], p[1]), (p[2], p[3]), (0, 0)), mode='edge'); l, t = max(0, int(l)), max(0, int(t))
    return Image.fromarray(a[t:t + int(hh), l:l + int(ww)]).resize((w, h), Image.LANCZOS)
def whole(im, w, h):  # any photo: fit it all, fill with its corner colour
    if abs(im.width / im.height - w / h) < 0.04: return im.resize((w, h), Image.LANCZOS)  # already the right shape: fill the half
    a = im.copy(); s = min(w * .94 / a.width, h * .94 / a.height); a = a.resize((int(a.width * s), int(a.height * s)), Image.LANCZOS); b = Image.new('RGB', (w, h), im.getpixel((3, 3))); b.paste(a, ((w - a.width) // 2, (h - a.height) // 2)); return b
def frame(b, a, stacked):
    o = Image.new('RGB', (W, H), '#000'); pos = (0, (H + GAP) // 2) if stacked else ((W + GAP) // 2, 0); o.paste(b, (0, 0)); o.paste(a, pos); d = ImageDraw.Draw(o); f = ImageFont.truetype(FONT, 40)
    for t, (x, y), c in (('BEFORE', (0, 0), '#fff'), ('AFTER', pos, '#bef264')):
        w = d.textlength(t, font=f); d.rectangle((x + 36, y + 36, x + 36 + w + 48, y + 36 + 68), fill='#000'); d.rectangle((x + 28, y + 28, x + 28 + w + 48, y + 28 + 68), fill=c, outline='#000', width=5); d.text((x + 52, y + 37), t, font=f, fill='#000')
    return o
def save(im, slug):
    im.save(OUT + slug + '.webp', quality=86, method=6)
    for w in (360, 700, 1000): im.resize((w, w * 10 // 16), Image.LANCZOS).save(OUT + f'{slug}-{w}.webp', quality=83, method=6)
if __name__ == '__main__':
    D = sys.argv[1].rstrip('/') + '/'; only = sys.argv[2] if len(sys.argv) > 2 else ''; n = 0
    for slug, (f, tw, b, a, *st) in C.items():
        fs = [D + x for x in f.split('|')]
        if only and only not in slug or not all(map(os.path.exists, fs)): continue
        st = bool(st); i, j = flat(fs[0]), flat(fs[-1]); w, h = (W, (H - GAP) // 2) if st else ((W - GAP) // 2, H)
        save(frame(side(i, i.width / tw, b, w, h), side(j, j.width / tw, a, w, h), st), slug); n += 1
    for f in glob.glob(D + '*-before.*'):
        slug = os.path.basename(f).rsplit('-before.', 1)[0]; g = glob.glob(D + slug + '-after.*')
        if only and only not in slug or not g: continue
        i, j = flat(f), flat(g[0]); st = i.width > i.height * 1.5 and j.width > j.height * 1.5; w, h = (W, (H - GAP) // 2) if st else ((W - GAP) // 2, H); save(frame(whole(i, w, h), whole(j, w, h), st), slug); n += 1
    print(n, 'pictures')
