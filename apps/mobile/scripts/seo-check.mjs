// Fails if the built landing page is missing the required head tags. Run after `npm run build:web`.
import { readFileSync, existsSync } from 'node:fs';

const html = readFileSync('dist/index.html', 'utf8');
const need = [
  ['title', /<title[^>]*>[^<]+<\/title>/],
  ['description', /<meta[^>]+name="description"/],
  ['canonical', /<link[^>]+rel="canonical"/],
  ['og:title', /property="og:title"/],
  ['og:description', /property="og:description"/],
  ['og:image absolute', /property="og:image"[^>]+content="https?:\/\//],
  ['twitter:card', /name="twitter:card"/],
  ['favicon', /rel="icon"/],
  ['apple-touch-icon', /rel="apple-touch-icon"/],
  ['lang', /<html[^>]+lang="en"/],
  ['robots index on landing', /name="robots"[^>]+content="index, follow"/],
];
const missing = need.filter(([, re]) => !re.test(html)).map(([n]) => n);
for (const f of ['llms.txt', 'robots.txt', 'sitemap.xml', 'og-image.png', 'favicon.ico'])
  if (!existsSync(`dist/${f}`)) missing.push(f);
if (missing.length) {
  console.error('Missing:', missing);
  process.exit(1);
}
console.log('seo ok: all head tags and files present.');
