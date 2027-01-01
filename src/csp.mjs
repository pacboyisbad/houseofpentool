// The pages where people type private things run only the scripts we wrote: each inline script's fingerprint goes in the page's security rule.
// sync.mjs refreshes the fingerprints; test.mjs fails if one is stale. After changing a script in these pages, run sync.mjs.
import { createHash } from 'node:crypto';
export const LOCKED = ['client.html', 'contact.html'];
export function lockScripts(file, html) {
  if (!LOCKED.includes(file)) return html;
  const marks = [...html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*ld\+json)[^>]*>([\s\S]*?)<\/script>/g)].map(m => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
  const rule = `script-src 'self' 'inline-speculation-rules' ${[...new Set(marks)].join(' ')};`;
  if (!/script-src [^;]*;/.test(html)) throw Error(file + ' has no script rule');
  return html.replace(/script-src [^;]*;/, () => rule);
}
