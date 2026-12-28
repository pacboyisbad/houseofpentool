# How the generated pages work

`node src/build.mjs` turns the files here into static pages. `node src/test.mjs [slug]` checks every calculator.
Never edit a generated page by hand: change its source file and build again.

- `lib.mjs` page shell (head, top bar, footer). `site.mjs` groups, regions, footer picks, sitemap of hand-written pages.
- `tools/<slug>.mjs` → `/tools/<slug>`. Copy `margin-chain-calculator.mjs`; it shows every field.
- `pages/<name>.mjs` → `/<path>`: `{path, short, title, desc, h1.., body (HTML or fn(ctx)), faqs, footer:true (show in footer), updated, schema, trail, nav}`.
- `locations/<slug>.mjs` → `/locations/<slug>`: `{slug, city, title, desc, h1:[a,b], area:{'@type':'City',name}, body, faqs, sources:[{name,url}], checked, cta:[h,p], tools:[slugs], toolsTitle}`. Body is HTML sections.
- In body HTML write links and images as `{{root}}tools/x`. Components in `css/site.css`: `hero` (`lime|sun|rose|white|two`), `sec` (`tint|lime|sky|sun|ink`), `wrap`, `prose`, `split`, `cards`/`card`, `shot`, `steps`, `lt` table inside `scroll`, `tag`, `btn` (`w|k`), `warn`, `note`, `faq`.

Tool options beyond the sample: `compute(v,h)` returns `{headline,stats,verdict,bars,rows,html,after(out,h)}`; `mount(out,h,run)` and `update(v,h)` for tools that draw or handle files (set `wide:true` for full width); `style` for page CSS; field `show(v)` hides a box; field types number, select (`numeric:true` for number values), check, text, textarea, color, file, date. `compute`, `mount`, `update` and `show` are copied into the page as text, so they can't use anything defined outside them. `h` has `money(x,code,decimals) num pct esc save(name,data,type)`.

## Articles
`articles/<slug>.mjs` → `/articles/<slug>`: `{slug, type:'review'|'guide', title (≤62), short, card, desc (120-158), h1, deck, date, updated, color, brand, where (country), verdict, facts:[[k,v]], xray, body, faqs, sources, checked, tools, related, cta, disclosure}`.
`xray` is a layout sketch: `{before:{shape,note,blocks:[[kind,x,y,w,h,label]]}, after:{…}, see:['DIELINE', url]}`. Shapes: box wide pouch bag can bottle jar tub tube bar. Kinds: logo name food claim art info. Numbers are % of the front. It never copies artwork, logos or brand colours.
Body can be a function: `({slider}) => ...`; `slider([img,alt],[img,alt],caption,w,h)` is for our own projects' real pictures only.
