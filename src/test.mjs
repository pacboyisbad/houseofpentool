// node src/test.mjs [slug]  : runs every tool's test cases and checks its text
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'tools');
let src = fs.readFileSync(path.join(dir, '../../js/tool.js'), 'utf8'), bad = 0, n = 0;
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.mjs') && !f.startsWith('_') && (!process.argv[2] || f.startsWith(process.argv[2])))) {
  const t = (await import(path.join(dir, f))).default, e = [], fields = t.inputs.flatMap(g => g.fields);
  if (f !== t.slug + '.mjs') e.push('file name and slug differ');
  if (t.title.length > 62) e.push(`title ${t.title.length} chars`);
  if (t.desc.length < 110 || t.desc.length > 160) e.push(`desc ${t.desc.length} chars`);
  const words = (t.learn + t.faqs.flat().join(' ')).replace(/<[^>]+>/g, ' ').split(/\s+/).length; if (words < 200) e.push(`only ${words} words of help`);
  if (!t.checked) e.push('no checked date');
  if (t.compute) {
    // borrow the real formatting helpers from js/tool.js
    const w = { TOOL: { currency: t.currency, locale: t.locale, fields: [], compute: null } };
    vm.runInNewContext(src, { window: w, document: { getElementById: () => null }, navigator: {}, isFinite, URL, Blob, console, setTimeout });
    if (!t.tests?.length) e.push('no tests');
    for (const c of t.tests || []) {
      const v = Object.fromEntries(fields.map(x => [x.id, x.type === 'check' ? !!x.value : x.numeric ? +x.value : x.value])); Object.assign(v, c.in);
      try { const r = JSON.stringify(t.compute(v, w.TOOLH)); n++; for (const h of c.has || []) if (!r.includes(h)) e.push(`${JSON.stringify(c.in)} should show ${h}; got ${r.slice(0, 400)}`); if (/NaN|undefined|Infinity/.test(r)) e.push('NaN/undefined in result for ' + JSON.stringify(c.in)); } catch (x) { e.push(x.stack.split('\n').slice(0, 2).join(' ')); }
    }
    // zero in every number box must not break the page
    try { const z = Object.fromEntries(fields.map(x => [x.id, x.type === 'number' ? Math.max(0, x.min || 0) : x.type === 'check' ? false : x.numeric ? +x.value : x.value])); if (/NaN|undefined|Infinity/.test(JSON.stringify(t.compute(z, w.TOOLH)))) e.push('NaN when boxes are 0'); } catch (x) { e.push('crash when boxes are 0: ' + x.message); }
  }
  if (e.length) { bad++; console.log('✗ ' + t.slug + '\n   ' + e.join('\n   ')); }
}
import { LOCKED, lockScripts } from './csp.mjs';
for (const f of LOCKED) { const h = fs.readFileSync(path.join(dir, '../..', f), 'utf8'); if (lockScripts(f, h) !== h || /\son[a-z]+="/.test(h)) { bad++; console.log(`✗ ${f}\n   its security rule is out of date: run node src/sync.mjs, and use no onclick="" in this page`); } }
console.log(`${n} cases run, ${bad} tools with problems`); process.exitCode = bad ? 1 : 0;
