// Shared bits for the games (group "play"). Files starting with "_" are never built.
// Tool functions are copied into pages as text, so inject() pastes these inside mount().
export const inject = (fn, ...hs) => {
  const s = fn.toString(), i = s.indexOf('{', s.indexOf(')')) + 1;
  return (0, eval)('(' + s.slice(0, i) + '\n' + hs.map(h => typeof h === 'function' ? h.toString() : h).join('\n') + s.slice(i) + ')');
};
export const data = (name, v) => `const ${name} = ${JSON.stringify(v)};`;

// screens, saved scores, seeded random numbers, challenge links and the result card
export function gameKit(out, h, slug, name) {
  const E = h.esc, K = { E }, url = 'https://mrpentool.com/tools/' + slug;
  out.innerHTML = '<div class="card gm"><div class="gm-in"></div><div class="sr" role="status" aria-live="polite"></div></div>';
  const box = out.querySelector('.gm-in'), live = out.querySelector('[role=status]');
  K.box = box; K.$ = q => box.querySelector(q); K.$$ = q => [...box.querySelectorAll(q)];
  K.still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  K.get = (k, d) => { try { const x = localStorage.getItem('hop-' + slug + '-' + k); return x == null ? d : JSON.parse(x); } catch (e) { return d; } };
  K.set = (k, v) => { try { localStorage.setItem('hop-' + slug + '-' + k, JSON.stringify(v)); } catch (e) { /* private window: play on without saving */ } };
  K.say = t => { live.textContent = ''; setTimeout(() => { live.textContent = t; }, 60); };
  K.rng = s => { let a = s >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  K.shuffle = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // links look like #c=48213-71-x : same set of questions, score to beat, chosen option
  K.link = () => { const m = /^#c=(\d{1,9})-(\d{1,7})(?:-([a-z0-9]{1,12}))?$/.exec(location.hash); return m ? { seed: +m[1], score: +m[2], opt: m[3] || '' } : null; };
  K.seed = () => Math.floor(Math.random() * 1e6);
  // keep the better score; low = true when a smaller number wins
  K.best = (key, v, low) => { const b = K.get('best-' + key, null), win = b == null || (low ? v < b : v > b); if (win) K.set('best-' + key, v); return { old: b, best: win ? v : b, win: win && b != null }; };
  K.show = (html, quiet) => {
    box.innerHTML = html; const f = box.querySelector('[data-f]');
    if (quiet) return; const y = out.getBoundingClientRect().top;
    if (y < 60 || y > innerHeight * 0.35) scrollTo({ top: Math.max(0, scrollY + y - (innerWidth < 768 ? 84 : 108)), behavior: K.still ? 'auto' : 'smooth' });
    if (f) f.focus({ preventScroll: true });
  };
  K.copy = (t, note) => (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { note.textContent = 'Copied'; }, () => { note.innerHTML = '<textarea class="gm-ta" readonly aria-label="Your result, ready to copy">' + E(t) + '</textarea>'; note.querySelector('textarea').select(); });
  // o: {big, line, bars:[{label,text,v}], rows:[[a,b]], bg, share, seed, score, opt, html, again, more}
  K.result = o => {
    const link = url + '#c=' + o.seed + '-' + o.score + (o.opt ? '-' + o.opt : ''), text = o.share + '\n' + (o.dare || 'Try to beat me') + ': ' + link;
    K.show(`<div class="gm-res"><div class="gm-l"><p class="gm-k">${E(o.kicker || 'Your result')}</p><h2 tabindex="-1" data-f class="gm-big">${E(o.big)}</h2><p class="gm-line">${E(o.line)}</p>${o.html || ''}
<div class="gm-btns"><button type="button" class="btn" data-again>${E(o.again || 'Play again')}</button><button type="button" class="btn w" data-save>Save as image</button><button type="button" class="btn w" data-copy>Copy result</button></div><div class="note gm-note" role="status"></div></div>
<div class="gm-r"><canvas width="1080" height="1350" role="img" aria-label="${E('Result card: ' + o.big + '. ' + o.line)}"></canvas></div>${o.more ? `<div class="gm-more">${o.more}</div>` : ''}</div>`);
    const c = K.$('canvas'), x = c.getContext('2d'), F = (w, s) => { x.font = `${w} ${s}px "Plus Jakarta Sans", Arial, sans-serif`; };
    const wrap = (t, X, Y, W, L, max) => { const ls = []; let l = ''; for (const w of String(t).split(' ')) { if (l && x.measureText(l + ' ' + w).width > W) { ls.push(l); l = w; } else l = l ? l + ' ' + w : w; } ls.push(l); ls.slice(0, max || 9).forEach((s, i) => x.fillText(s, X, Y + i * L)); return Y + Math.min(ls.length, max || 9) * L; };
    const draw = () => {
      x.fillStyle = o.bg || '#bef264'; x.fillRect(0, 0, 1080, 1350); x.fillStyle = '#000'; x.fillRect(84, 84, 936, 1106); x.fillStyle = '#fff'; x.fillRect(68, 68, 920, 1090); x.fillStyle = '#000';
      x.lineWidth = 10; x.strokeStyle = '#000'; x.strokeRect(68, 68, 920, 1090); F(800, 40);
      const nw = x.measureText(name.toUpperCase()).width; x.fillStyle = '#f33fab'; x.fillRect(116, 116, nw + 48, 74); x.lineWidth = 6; x.strokeRect(116, 116, nw + 48, 74); x.fillStyle = '#000'; x.fillText(name.toUpperCase(), 140, 167);
      let s = 150; F(800, s); while (x.measureText(o.big).width > 820 && s > 54) { s -= 4; F(800, s); } x.fillText(o.big, 112, 240 + s * 0.8); let y = 240 + s * 0.8 + 76;
      F(700, 40); y = wrap(o.line, 116, y, 820, 54, 4) + 26;
      if (o.bars) for (const b of o.bars.slice(0, 7)) { if (y > 1090) break; F(700, 32); x.fillStyle = '#000'; x.fillText(b.label, 116, y + 28); x.textAlign = 'right'; F(800, 32); x.fillText(b.text, 940, y + 28); x.textAlign = 'left'; x.fillStyle = '#e2e8f0'; x.fillRect(116, y + 42, 824, 26); x.fillStyle = b.c || '#38bdf8'; x.fillRect(116, y + 42, 824 * Math.max(0.015, Math.min(1, b.v)), 26); x.lineWidth = 4; x.strokeRect(116, y + 42, 824, 26); y += 96; }
      if (o.rows) for (const r of o.rows.slice(0, 7)) { if (y > 1110) break; F(600, 34); x.fillStyle = '#334155'; x.fillText(r[0], 116, y + 30); x.textAlign = 'right'; F(800, 34); x.fillStyle = '#000'; x.fillText(r[1], 940, y + 30); x.textAlign = 'left'; x.fillStyle = '#cbd5e1'; x.fillRect(116, y + 48, 824, 3); y += 70; }
      x.fillStyle = '#000'; F(800, 46); x.fillText('mrpentool.com', 68, 1272); F(600, 32); x.fillText('Free packaging games by House of Pentool', 68, 1316);
      x.fillStyle = '#f33fab'; x.fillRect(934, 1226, 78, 78); x.lineWidth = 6; x.strokeRect(934, 1226, 78, 78);
    };
    draw(); if (document.fonts && document.fonts.load) Promise.all([600, 700, 800].map(w => document.fonts.load(w + ' 40px "Plus Jakarta Sans"'))).then(draw, () => {});
    const note = K.$('.gm-note');
    K.$('[data-save]').onclick = () => c.toBlob(b => { h.save(slug + '-result.png', b, 'image/png'); note.textContent = 'Image saved to your downloads'; }, 'image/png');
    K.$('[data-copy]').onclick = () => K.copy(text, note);
    K.$('[data-again]').onclick = () => { if (location.hash) history.replaceState(null, '', location.pathname + location.search); o.onAgain(); };
  };
  return K;
}

// One made-up pack on a 100 x 130 grid. o: {shape, c, ink, name, big, m (picture 0-5), label}
export function packArt(o) {
  const sh = { pouch: ['M14 10h72l6 112q-42 8-84 0Z', 'M14 10h72l.7 12H13.3Z'], box: ['M14 8h72v116H14Z', 'M14 8h72v14H14Z'], jar: ['M16 34q0-8 8-8h52q8 0 8 8v82q0 8-8 8H24q-8 0-8-8Z', 'M20 8h60v18H20Z'], can: ['M18 18q32-10 64 0v96q-32 12-64 0Z', 'M18 18q32-10 64 0v8q-32-10-64 0Z'], bottle: ['M40 24h20v14q22 10 22 28v50q0 8-8 8H26q-8 0-8-8V66q0-18 22-28Z', 'M38 6h24v18H38Z'], tube: ['M22 8h56l-8 98H30Z', 'M32 106h36v18H32Z'] }[o.shape || 'pouch'];
  const c = o.c || '#f33fab', ink = o.ink || '#000', tall = o.shape === 'bottle', top = tall ? 72 : 40, W = o.shape === 'tube' ? 42 : tall ? 58 : 60;
  const pic = [
    '<circle r="13"/><circle r="5" cx="13" cy="9"/>', '<path d="M0-15 15 11H-15Z"/>', '<path d="M-14 0Q0-20 14 0 0 20-14 0Z"/>',
    '<rect x="-12" y="-12" width="24" height="24" rx="3"/>', '<path d="M0-15 4-4 15 0 4 4 0 15-4 4-15 0-4-4Z"/>', '<path d="M-14-5h28v10h-28zM-5-14h10v28h-10z"/>',
  ][o.m || 0];
  const n = o.name || '', half = Math.ceil(n.length / 2), t = (s, y, f) => `<text x="50" y="${y}" font-size="${f}" text-anchor="middle" font-weight="800" font-family="Plus Jakarta Sans,Arial,sans-serif" fill="${ink}">${s}</text>`;
  const fit = (s, mx) => Math.min(mx, W / (s.length * 0.78)).toFixed(1), py = tall ? 104 : 88;
  const words = o.big ? (() => { const a = n.slice(0, half), b = n.slice(half), f = +fit(a.length >= b.length ? a : b, 34); return t(a, top + f * 0.55, f) + t(b, top + f * 1.5, f); })() : t(n, top + 8, fit(n, 13.5));
  return `<svg viewBox="0 0 100 130" aria-hidden="true" focusable="false"><path d="${sh[0]}" fill="${c}" stroke="#000" stroke-width="3.5" stroke-linejoin="round"/><path d="${sh[1]}" fill="${o.cap || '#fff'}" stroke="#000" stroke-width="3" stroke-linejoin="round"/>${n ? words : ''}${o.big && n.length ? '' : `<g transform="translate(50 ${py})" fill="${o.pc || '#fff'}" stroke="#000" stroke-width="2.5">${pic}</g>`}</svg>`;
}
export const NAMES = ['ZUBBO', 'PLIMBO', 'WOTTLE', 'MUNJO', 'GRIBLY', 'NOMPA', 'ODDLO', 'YUBBLE', 'KROTI', 'DAPPU', 'VIMBLE', 'SNURF', 'TOZZO', 'HAPNU', 'LUMBI', 'RUKKO', 'CHIMLI', 'BEZZO', 'FRIBBO', 'GONDU', 'WIBBIT', 'DOONKI', 'PAKARU', 'ZIMPA', 'QUINDO', 'BLORPO', 'MIZZU', 'TUPLO', 'KEFTU', 'JARBO', 'SPONDO', 'OZZLE', 'FLUNZO', 'HUMBRI', 'VOOPA', 'TRINKU', 'BOOMLI', 'GLUMPO', 'RAZZU', 'EPPLO'];

export const gameCss = `.tool.wide{padding-top:26px}.gm{padding:clamp(14px,2vw,26px)}.gm h2{font-size:clamp(23px,2.5vw,32px);outline-offset:4px}.gm h2:focus{outline:none}.gm h2+p{margin-top:10px}.gm p{max-width:64ch}
.gm-start{display:grid;gap:24px;align-items:center}@media(min-width:900px){.gm-start{grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:44px}}
.gm-start ol{padding-left:22px;margin:14px 0 18px;font-weight:600}.gm-start li{margin-bottom:6px}
.gm-opts{border:0;padding:0;margin:0 0 16px;display:flex;flex-wrap:wrap;gap:8px}.gm-opts legend{background:none;border:0;padding:0;font-size:15px;margin-bottom:8px;float:left;width:100%}.gm-opts legend+*{clear:both}
.gm-opts label{position:relative;cursor:pointer}.gm-opts input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}.gm-opts span{display:block;border:3px solid #000;padding:9px 14px;min-height:44px;font-weight:800;font-size:14.5px;line-height:1.35;background:#fff;color:#000}.gm-opts input:checked+span{background:#000;color:#fff}.gm-opts input:focus-visible+span{outline:3px solid var(--pink);outline-offset:2px}
.gm-hud{display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center;justify-content:space-between;border-bottom:3px solid #000;padding-bottom:12px;margin-bottom:16px;font-weight:700;font-size:15px;color:#000}.gm-hud b{font-weight:800;font-variant-numeric:tabular-nums}.gm-hud span{white-space:nowrap}
.gm-btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:18px;align-items:center}.gm-btns .btn{min-height:46px;padding:9px 18px;font-size:13.5px;box-shadow:4px 4px 0 #000}.btn:disabled{opacity:.45;cursor:not-allowed}
.gm-res{display:grid;gap:26px}@media(min-width:900px){.gm-res{grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:48px;align-items:start}.gm-more{grid-column:1/-1}}
.gm-r canvas{display:block;width:100%;max-width:340px;height:auto;border:3px solid #000}.gm-k{font-weight:800;margin:0 0 6px;color:var(--pinkink)}.gm .gm-big{font-size:clamp(38px,5.5vw,68px);line-height:1;text-transform:none;overflow-wrap:anywhere}.gm-line{font-size:19px;font-weight:700;color:#000;margin:14px 0 18px}
.gm-note{margin-top:12px;min-height:24px;font-weight:700}.gm-ta{width:100%;min-height:110px;border:3px solid #000;padding:10px;font:500 15px/1.5 "Plus Jakarta Sans",sans-serif}
.gm-bars{display:grid;gap:12px;margin:18px 0}.gm-bars>div>span{display:flex;justify-content:space-between;gap:12px;font-weight:700;font-size:15px;color:#000}.gm-bars i{display:block;height:18px;border:3px solid #000;background:#fff;margin-top:4px}.gm-bars i u{display:block;height:100%;background:var(--sky)}
.gm-why{border:3px solid #000;background:var(--sun);padding:12px 16px;font-weight:600;color:#000;margin:16px 0 0}.gm-why.ok{background:var(--lime)}.gm-why.no{background:var(--rose)}.gm-why b{font-weight:800}.gm-why p{margin:0;max-width:none}.gm-why p+p{margin-top:6px}
.gm-dare{display:inline-block;background:var(--pink);border:3px solid #000;font-weight:800;padding:6px 12px;color:#000;margin:0 0 14px}
.gm input[type=range]{width:100%;height:44px;margin:0;accent-color:#f33fab;cursor:pointer;background:transparent}`;
