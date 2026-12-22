// Checks the built site in dist/ for mistakes a person would not spot by eye.
// Run with: npm run check:build (after npm run build). Exits with an error if anything fails.
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const site = 'https://www.astrascale.ai';
const problems = [];
const fail = (file, message) => problems.push(`${file}: ${message}`);

const pages = fs.readdirSync(dist).filter((name) => name.endsWith('.html'));
const html = Object.fromEntries(pages.map((name) => [name, fs.readFileSync(path.join(dist, name), 'utf8')]));
const idsOf = (source) => new Set([...source.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const fileFor = (pathname) => (pathname === '/' ? 'index.html' : `${pathname.replace(/^\//, '')}.html`);

for (const [file, source] of Object.entries(html)) {
  // Leftovers from the design mock-ups, the old prototype, or unfilled legal text.
  for (const banned of ['{{', '.dc.html', 'sc-if', 'dc-import', '[registered', 'vercel.app', 'Lorem ipsum']) {
    if (source.includes(banned)) fail(file, `contains "${banned}"`);
  }

  const count = (pattern) => (source.match(pattern) ?? []).length;
  if (count(/<h1[\s>]/g) !== 1) fail(file, `has ${count(/<h1[\s>]/g)} h1 headings, expected 1`);
  if (count(/<title>[^<]+<\/title>/g) !== 1) fail(file, 'needs exactly one title');

  const description = source.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  if (description.length < 50 || description.length > 160) {
    fail(file, `description is ${description.length} characters, expected 50 to 160`);
  }

  const noindex = /<meta name="robots" content="noindex"/.test(source);
  const canonical = source.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (!noindex && !canonical?.startsWith(site)) fail(file, `canonical link should start with ${site}`);
  if (canonical && /\.html$|[^/]\/$/.test(canonical.replace(site, '') || '/x')) fail(file, `canonical "${canonical}" should be a clean address`);

  const image = source.match(/<meta property="og:image" content="([^"]*)"/)?.[1] ?? '';
  if (!image.startsWith(site) || !fs.existsSync(path.join(dist, image.replace(site, '')))) {
    fail(file, `share image "${image}" is missing`);
  }

  // Every internal link and anchor must lead somewhere.
  const ids = idsOf(source);
  for (const [, href] of source.matchAll(/<a\s[^>]*href="([^"]+)"/g)) {
    if (/^(mailto:|tel:|https?:)/.test(href)) continue;
    const [pathname, hash] = href.split('#');
    const target = pathname ? fileFor(pathname) : file;
    if (!html[target]) fail(file, `link "${href}" leads to a page that does not exist`);
    else if (hash && !(pathname ? idsOf(html[target]) : ids).has(hash)) fail(file, `link "${href}" has no matching id`);
  }

  // Ids must be unique, or anchors and screen readers break.
  const seen = new Set();
  for (const [, id] of source.matchAll(/\sid="([^"]+)"/g)) {
    if (seen.has(id)) fail(file, `id "${id}" is used more than once`);
    seen.add(id);
  }
}

// Components must take colours from tokens.css. Drawings (SVG fills) are the one exception.
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
for (const file of walk('src').filter((name) => name.endsWith('.astro'))) {
  const styles = [...fs.readFileSync(file, 'utf8').matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n');
  const loose = styles.match(/#[0-9a-fA-F]{3,8}\b/g);
  if (loose) fail(file, `loose colour codes in styles (${[...new Set(loose)].join(', ')}); use the tokens`);
}

for (const required of ['robots.txt', 'sitemap-index.xml', 'favicon.svg', '404.html']) {
  if (!fs.existsSync(path.join(dist, required))) fail(required, 'missing from the build');
}

if (problems.length) {
  console.error(`Build check failed:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`Build check passed: ${pages.length} pages.`);
