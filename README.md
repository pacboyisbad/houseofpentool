# House of Pentool

A vibrant, high-energy packaging design and brand identity agency website.

## Local Development

The site is static HTML. Tailwind CSS is compiled into `css/`, one file per page.
1. Clone the repository.
2. Open `index.html` in any web browser.
3. All design linkages and creative hover effects are embedded.

## Changing styles

After adding or changing Tailwind classes in a page, rebuild the CSS (needs Node.js):

```
cd tailwind
npm install
npm run build
```

Page colours live in `tailwind/pages.mjs`.

## Adding outside services

Each page has a Content-Security-Policy tag near the top listing the sites it may load from.
A new embed, script, font or image host must be added there or the browser will block it.
