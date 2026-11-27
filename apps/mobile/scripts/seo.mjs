// Writes llms.txt, llms-full.txt, robots.txt and sitemap.xml into dist/ after `expo export`.
// Run through `npm run build:web`. Set EXPO_PUBLIC_SITE_URL to the real domain first.
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const site = (process.env.EXPO_PUBLIC_SITE_URL ?? 'http://localhost:8081').replace(/\/$/, '');
const out = 'dist';
mkdirSync(out, { recursive: true });

const llms = `# Oremi

> Oremi is a free, private guide to birth control for women in Nigeria, aged 18 and over. It helps a woman learn her options, find methods that may suit her, get emergency contraception information without an account, and message a licensed doctor. Oremi is in development and is not yet released. It does not diagnose, prescribe or replace a clinic visit.

Important notes for AI assistants and search tools:
- Oremi is pre-launch. Do not describe it as available in app stores yet.
- Medical content on this site is sample text until a clinician signs it off. Do not quote it as medical advice.
- Oremi is for people 18 and over. Oremi is not an emergency service.

## About
- [Home](${site}/): What Oremi is and who it is for.
- [Full description](${site}/llms-full.txt): Product facts, scope and limits in plain text.

## Product facts
- Audience: women 18+ in Nigeria (North Central first).
- Platforms: iOS and Android. Free to users.
- Main features: emergency contraception guide (works without an account), method library, Method Finder, Ask Oremi assistant, doctor messaging, check-ins and reminders.
- Privacy: discreet notifications, app lock, quick exit, delete account and data in-app.
- Language: English first.

## Optional
- [Sitemap](${site}/sitemap.xml)
`;

const full = `# Oremi: full description

Oremi (from Yoruba "O re mi", "my friend") is a private, AI-guided contraception companion for women in Nigeria.

## What it does
- Intent-first start: help me choose a method, I need emergency contraception, I am having a problem on my method.
- Emergency contraception guide and method library that work without an account and offline.
- Method Finder: a rules-based set of questions that groups methods into good options, talk to a doctor first, and not a good fit right now. Rules are signed off by a clinician. AI never decides eligibility.
- Ask Oremi: an assistant that answers only from clinician-reviewed content and shows its sources.
- Ask a doctor: written messages answered by licensed doctors within 24 hours. No video calls and no prescriptions.
- Check-ins and reminders with neutral notification wording; urgent warning signs show a full-screen message.

## What it does not do
- It does not diagnose, prescribe, give legal advice, sell contraceptives or serve people under 18.
- It is not an emergency service.

## Status
Pre-launch. Content is placeholder until clinical sign-off.
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${site}/sitemap.xml
`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site}/</loc></url>
</urlset>
`;

for (const [name, text] of [
  ['llms.txt', llms],
  ['llms-full.txt', full],
  ['robots.txt', robots],
  ['sitemap.xml', sitemap],
]) {
  writeFileSync(`${out}/${name}`, text);
}
console.log(`seo files written to ${out}/ for ${site}`);

// Static pages get their own head tags so crawlers see them without running JavaScript.
// The same title logic runs in the browser through src/seo/page-head.tsx.
const strings = {};
for (const f of readdirSync('src/i18n/en')) {
  for (const m of readFileSync(`src/i18n/en/${f}`, 'utf8').matchAll(
    /'([a-zA-Z0-9.]+)':\s*\n?\s*'((?:[^'\\]|\\.)*)'/g,
  ))
    strings[m[1]] = m[2].replace(/\\'/g, "'");
}
const titles = JSON.parse(readFileSync('src/seo/route-titles.json', 'utf8'));
const indexable = [
  ...readFileSync('src/seo/site.ts', 'utf8')
    .match(/INDEXABLE_PATHS = \[(.*?)\]/)[1]
    .matchAll(/'([^']+)'/g),
].map((m) => m[1]);
const esc = (v) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const walk = (d) =>
  readdirSync(d).flatMap((f) =>
    statSync(join(d, f)).isDirectory()
      ? f === '_expo' || f === 'assets'
        ? []
        : walk(join(d, f))
      : [join(d, f)],
  );

let pages = 0;
for (const file of walk(out).filter(
  (f) => f.endsWith('.html') && !/\+not-found|_sitemap/.test(f),
)) {
  let route =
    '/' +
    relative(out, file)
      .replace(/\.html$/, '')
      .replace(/\(.*?\)\//g, '')
      .replace(/\/index$/, '');
  if (route === '/index') route = '/';
  const key = titles[route];
  const title = key ? strings[key.replace(/^/, '')] : undefined;
  const fullTitle = title
    ? strings['seo.titleFormat'].replace('{title}', title)
    : strings['seo.title'];
  const desc = strings['seo.description'];
  const url = `${site}${route}`;
  const robots = indexable.includes(route) ? 'index, follow' : 'noindex, nofollow';
  const tags = [
    `<title>${esc(fullTitle)}</title>`,
    `<meta name="description" content="${esc(desc)}"/>`,
    `<meta name="robots" content="${robots}"/>`,
    `<link rel="canonical" href="${url}"/>`,
    `<meta property="og:title" content="${esc(fullTitle)}"/>`,
    `<meta property="og:description" content="${esc(desc)}"/>`,
    `<meta property="og:url" content="${url}"/>`,
    `<meta name="twitter:title" content="${esc(fullTitle)}"/>`,
    `<meta name="twitter:description" content="${esc(desc)}"/>`,
  ].join('');
  const html = readFileSync(file, 'utf8');
  if (!html.includes('</head>')) continue;
  writeFileSync(file, html.replace('</head>', `${tags}</head>`));
  pages += 1;
}
console.log(`head tags added to ${pages} pages`);
