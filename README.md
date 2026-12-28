# House of Pentool

A vibrant, high-energy packaging design and brand identity agency website.

## Local Development

The site is static HTML. Tailwind CSS is compiled into `css/`, one file per page.
1. Clone the repository.
2. Install the preview server once with `npm install -g serve`, then run `serve` in this folder and open the address it prints.
   (Links have no `.html`, so double-clicking a file will open that page but its links won't work.)
3. All design linkages and creative hover effects are embedded.

## Changing styles

After adding or changing Tailwind classes in a page, rebuild the CSS (needs Node.js):

```
cd tailwind
npm install
npm run build
```

Only the homepage uses Tailwind. Every other page uses `css/shell.css` (top bar, font), `css/foot.css`, `css/site.css` and `css/main.css`.
Tools, service pages, locations and the /tools page are made from `src/`: see `src/README.md`.

## Adding outside services

Each page has a Content-Security-Policy tag near the top listing the sites it may load from.
A new embed, script, font or image host must be added there or the browser will block it.

## Page links

Link to pages without `.html` (`href="portfolio"`, `href="./"` for home). GitHub Pages finds the file.

## Homepage motion

`motion.css` and `js/home.js` run the homepage animations (no libraries). They switch off for visitors
who ask their device for reduced motion. The packs drawn in the hero are in `images/home/`, and their
outlines are in `PACKS` at the top of the hero section in `js/home.js`.

## Publishing style or script changes

Local CSS and JS links end in `?v=2`. When you change one of those files, raise the number in every page
that uses it, so returning visitors get the new version instead of a saved old one.
