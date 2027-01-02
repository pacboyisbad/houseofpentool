# How the generated pages work

`node src/build.mjs` turns the files here into static pages. `node src/test.mjs [slug]` checks every calculator.
Never edit a generated page by hand: change its source file and build again.

- `order.mjs` decides which articles lead. `build.mjs` runs `sync.mjs` at the end of a full build.
- `lib.mjs` page shell (head, top bar, footer). `site.mjs` groups, regions, footer picks, sitemap of hand-written pages.
- `tools/<slug>.mjs` → `/tools/<slug>`. Copy `margin-chain-calculator.mjs`; it shows every field.
- `pages/<name>.mjs` → `/<path>`: `{path, short, title, desc, h1.., body (HTML or fn(ctx)), faqs, footer:true (show in footer), updated, schema, trail, nav}`.
- `locations/<slug>.mjs` → `/locations/<slug>`: `{slug, city, title, desc, h1:[a,b], area:{'@type':'City',name}, body, faqs, sources:[{name,url}], checked, cta:[h,p], tools:[slugs], toolsTitle}`. Body is HTML sections.
- In body HTML write links and images as `{{root}}tools/x`. Components in `css/site.css`: `hero` (`lime|sun|rose|white|two`), `sec` (`tint|lime|sky|sun|ink`), `wrap`, `prose`, `split`, `cards`/`card`, `shot`, `steps`, `lt` table inside `scroll`, `tag`, `btn` (`w|k`), `warn`, `note`, `faq`.

Tool options beyond the sample: `compute(v,h)` returns `{headline,stats,verdict,bars,rows,html,after(out,h)}`; `mount(out,h,run)` and `update(v,h)` for tools that draw or handle files (set `wide:true` for full width); `style` for page CSS; field `show(v)` hides a box; field types number, select (`numeric:true` for number values), check, text, textarea, color, file, date. `compute`, `mount`, `update` and `show` are copied into the page as text, so they can't use anything defined outside them. `h` has `money(x,code,decimals) num pct esc save(name,data,type)`.

Games: set `game: ['kit', 'my-game']` and the page gets a slim title bar plus one box, `<div class="gs" id="game">`, that fills the first screen. The files load in order from `js/games/`, styles come from `css/games.css` (pasted into the page). `kit.js` has sound, saving, the drawing loop, result screen and share card; `pack-art.js` draws made-up packs. Rebuild the page after editing a game file so its version number changes.

## Articles
`articles/<slug>.mjs` → `/articles/<slug>`: `{slug, type:'review'|'guide', title (≤62), short, card, desc (120-158), h1, deck, date, updated, color, brand, where (country), verdict, facts:[[k,v]], xray, body, faqs, sources, checked, tools, related, cta, disclosure}`.
`xray` is old and no longer shown. Don't write new ones.
Pictures: every review needs a real before and after. Put `<slug>-before.jpg` and `<slug>-after.jpg` in a folder OUTSIDE this public repo, run `python3 src/realpics.py <folder> <slug>`, then add the slug and a plain alt text to `REAL` in `src/pictures.mjs`, then `node src/share.mjs <slug>`. It saves pixels only, so no camera or app data is left. Pictures come from Udbhav or from a free licence. Never take a brand's or agency's photo off a website, never draw an illustration or use AI pictures instead. No picture yet means the article stays a draft and is not published.
Drafts: `articles/_draft-<slug>.mjs` is skipped by the build. Rename it without `_draft-` once the real pictures are in.
Side box link: if the article is about a label, pouch or box, add its slug to `PACK` in `article.mjs`, so it links to that service page.
Daily changes are logged in `src/LOG.md`.
No captions or credits under pictures. Free-licence credits live on `/picture-credits`.
Article order: big picture, title, facts, verdict, then the body. In the body: what he noticed first, what changed, what was kept, what he would miss or change, one thing a small brand can copy, a question at the end.
Voice: Udbhav's LinkedIn posts. Short lines, simple words, an honest first reaction. No em dashes, no hype, no press text. Every fact needs a source that was opened. Never write about ADNOC.
Body can be a function: `({slider}) => ...`; `slider([img,alt],[img,alt],caption,w,h)` is for our own projects' real pictures only.

## Hand-written pages, hub and author page
- After `build.mjs` run `node src/sync.mjs`. It gives the hand-written pages the shared top bar and stylesheet numbers from `lib.mjs`, fills `<!--latest-->` (three newest articles) and `<!--read-->` (articles that link to that project), and adds phone-size pictures.
- `pages/articles.mjs` builds `/articles` from every article. Lead story: `lead: true` on an article, otherwise the first review with a real before and after. Filters read `where`, `facts` (Category, Country, Design) and House of Pentool as the designer means "Our work".
- Pictures: put `name-360.webp`, `name-700.webp`, `name-1000.webp` or `name.webp` next to a picture and `pics()` in `lib.mjs` adds the `srcset` by itself.
- Share pictures: `PW_FROM=<folder with playwright-core>/package.json CHROME=<chrome> node src/share.mjs [slug or @articles]`, then build again.
- When a file in `css/` or `js/` changes, raise its number in `V` (lib.mjs).

Snack game: `js/games/three.js` is a cut-down three.js built from `src/games/three-entry.js` (`npx esbuild src/games/three-entry.js --bundle --minify --format=iife --global-name=THREE`). Rules are in `snack-rules.js` (the simple first version, on purpose); after changing them run `node src/games/snack-sim.mjs 200` and update the numbers in the page's FAQ.

## Process, food page, pen tool game
`pages/_process.mjs` holds the five steps; it feeds `/process` and the five pages under `/process/`. All pictures there are from The Oat Project.
`pages/food-branding-agency.mjs` is a service page (`footer: true`). Don't add more city or category pages that say the same thing in other words: Google treats those as doorway pages.
`js/games/pen-tool-game.js`: shapes are in `LV`, points are `[x, y, in-x, in-y, out-x, out-y]` with handles measured from the point.

Security: `client.html` and `contact.html` run only our own scripts (`src/csp.mjs`). After changing a script in them run `node src/sync.mjs`; `test.mjs` fails if you forget. Never put keys, passwords, client files or private client names in this repo: it is public. Anything typed by a visitor goes on the page with `textContent` or `h.esc()`, never straight into HTML.

Booking lines: every question and button lives in `src/ask.mjs` (project pages, calculators, city pages, and the phone bar). New page or tool group: add its question there. At most two booking buttons in a page, one early and one at the end.
