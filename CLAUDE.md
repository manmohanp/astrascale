# AstraScale.ai website: notes for anyone (or any agent) changing this code

A static marketing site built with Astro. Every page is plain HTML at build time; small scripts add tabs, menus and a card row.

## Commands

- `npm install` once, then `npm run dev` to work locally (http://localhost:4321).
- `npm run build` type-checks and builds to `dist/`. It must finish with 0 errors before a change is proposed.
- `npm run preview` serves the built site.

## Where things live

- `src/pages/` one file per page. A new page is one file that wraps its sections in `BaseLayout`.
- `src/layouts/BaseLayout.astro` head tags, top bar, closing card, footer.
- `src/components/site/` parts every page shares (Header, Footer, ClosingCard, Logo, Seo).
- `src/components/ui/` small building blocks (Button, Icon and the icon set in `icons.ts`).
- `src/components/<page>/` sections that belong to one page.
- `src/content/` repeated content as data (one file per industry). `src/content.config.ts` checks its shape at build time.
- `src/data/site.ts` name, contact address, menus.
- `src/scripts/` shared behaviour (`tabs.ts`, `carousel.ts`), imported from a component's `<script>`.
- `src/styles/tokens.css` colours, fonts and measures. `global.css` base styles and shared classes (`.section`, `.wrap`, `.h2`, `.h3`, `.lead`, `.label`).

## Rules

1. **All words are in the HTML.** Tabs, accordions and folded panels are rendered in full at build time; scripts only choose what is shown. With scripts off, everything is visible and stacked. Never render content from a script.
2. **One markup for every screen size.** Use `@container page (min-width: …)` and `cqw` units (the `.page` wrapper is the container). Do not measure widths in JavaScript and do not write separate laptop and phone markup.
3. **Colours and fonts come from `tokens.css`.** No loose colour codes in components. Illustrations (inline SVG drawings) may carry their own fills.
4. **The logo is never redrawn.** `Logo.astro` and the files in `public/` are copies of the agreed logo files.
5. **Buttons:** only the `Button` component (`primary`, `cream` or `outline`), with the arrow. No blue buttons.
6. **Accessibility (WCAG 2.2 AA):** one `h1` per page, headings in order, real buttons and links, visible focus, 44px touch targets, text at least 14px, keyboard support for every interactive part, `prefers-reduced-motion` respected.
7. **Light on motion.** No scroll effects or entrance animations.
8. **Copy:** sentence case. Do not count features ("four services", "five parts"). No footnote-style caveats under sections. The copy on the pages was agreed line by line: change wording only when asked.
9. **Search and sharing:** every page passes `title`, `description` and `path` to `BaseLayout`; the site address is set once in `astro.config.mjs`.
10. Styles are scoped to their component. Reach for a new global class only when three or more components need it.
