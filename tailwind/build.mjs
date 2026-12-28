// Builds one small stylesheet per page into ../css. Run: npm install && npm run build
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';
import pages from './pages.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
fs.mkdirSync(path.join(root, 'css'), { recursive: true });

for (const [name, { page, config }] of Object.entries(pages)) {
  const raw = fs.readFileSync(path.join(root, page), 'utf8');
  const result = await postcss([
    tailwindcss({ ...config, content: [{ raw, extension: 'html' }], plugins: [forms, containerQueries] }),
  ]).process('@tailwind base;@tailwind components;@tailwind utilities;', { from: undefined });
  // small and safe: drop comments and line breaks (Tailwind's empty variables need their space)
  const min = result.css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/;}/g, '}').replace(/ {/g, '{');
  fs.writeFileSync(path.join(root, 'css', `${name}.css`), min);
  console.log(`css/${name}.css  <-  ${page}`);
}
