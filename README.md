# AstraScale.ai website

The public website at https://www.astrascale.ai. Three pages today (Home, Industries, About us), built so that more pages and features can be added without touching the ones that exist.

It is a static site made with [Astro](https://astro.build): every page is plain HTML when it is built, and small scripts add the tabs, the menu and the card row. With scripts off, all the content is still on the page.

## Work on it locally

You need Node 22 or later.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:4321. The page reloads as you edit.

## Before proposing a change

```bash
npm run build
```

```bash
npm run check:build
```

```bash
npm test
```

- `build` type-checks the code and writes the site to `dist/`.
- `check:build` reads `dist/` and fails on broken links and anchors, a missing title, description or share image, more than one main headline, leftover placeholder text, and colour codes used outside the design tokens.
- `test` opens the built site in a browser at laptop and phone widths and checks the menu, tabs, panels, card row, behaviour with scripts off, and the automatic accessibility rules. The first time, run `npx playwright install chromium`, or use the Chrome you already have with `PW_CHANNEL=chrome npm test`.

Nothing runs these for you: run all three on your machine before opening a pull request.

## How the code is organised

```
src/
  pages/            one file per page: index, industries, about, 404
  layouts/          BaseLayout: head tags, top bar, closing card, footer
  components/
    site/           shared by every page: Header, Footer, ClosingCard, Logo, Seo
    ui/             building blocks: Button, Icon (icon set in icons.ts)
    home/           sections of the home page
    industries/     sections of the Industries page
    about/          sections of the About us page
  content/          repeated content kept as data (one file per industry)
  content.config.ts the shape each content file must have; the build fails if one is incomplete
  data/site.ts      site name, contact address, menus
  scripts/          shared behaviour: tabs.ts, carousel.ts
  styles/           tokens.css (colours, fonts, measures) and global.css
public/             files served as they are: favicon, logo, share images (og/), robots.txt
tests/              browser and accessibility tests
scripts/            build checks
vercel.json         hosting settings: build command, redirects, headers
```

## Common changes

- **Change wording on a page:** edit the section's component in `src/components/<page>/`. Lists such as the value cards or the offers are plain data at the top of the component.
- **Add or change an industry:** add or edit a file in `src/content/industries/`. The page picks it up; no layout work is needed.
- **Add a page:** create `src/pages/<name>.astro`, wrap the content in `BaseLayout` with a `title`, `description` and `path`, and add it to the menu in `src/data/site.ts` if it belongs there. The top bar, closing card, footer, search tags and sitemap entry come with it.
- **Change a colour or font:** only in `src/styles/tokens.css`.
- **Change the contact address or menu:** `src/data/site.ts`.
- **Change the logo:** replace the files in `public/` and the markup in `src/components/site/Logo.astro` with the new agreed files. Never redraw it by hand.
- **Share images** (the preview shown by LinkedIn, WhatsApp, Slack) are 1200 by 630 PNG files in `public/og/`, one per page.

`CLAUDE.md` holds the rules the code follows (content always in the HTML, one markup for every screen size, tokens only, accessibility, copy style). Read it before a larger change.

## Hosting

The site is deployed by Vercel from this repository. `vercel.json` carries the build settings, so they travel with the code:

- every pull request gets its own preview address;
- merging to `main` puts the change live;
- `/platform` and `/services` (addresses of the earlier prototype) forward to the matching sections of the home page.

The site's public address is set once, in `astro.config.mjs`. Canonical links, share tags and the sitemap are built from it.

## Going back to the earlier prototype

The plain-HTML prototype that this site replaced is kept under the git tag `prototype-2026-12-22`.
