// Fails if a t() key is missing from the English strings, or a string is never used.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const defined = new Set();
for (const f of walk('src/i18n/en')) {
  for (const m of readFileSync(f, 'utf8').matchAll(/^\s*'([a-zA-Z0-9.]+)':/gm)) defined.add(m[1]);
}

const used = new Set();
const keyLike = /'([a-z][a-zA-Z0-9]*(?:\.[a-zA-Z0-9]+)+)'/g;
for (const f of walk('src').filter((p) => /\.tsx?$/.test(p) && !p.includes('src/i18n/en/'))) {
  for (const m of readFileSync(f, 'utf8').matchAll(keyLike)) used.add(m[1]);
}

const missing = [...used].filter(
  (k) =>
    !defined.has(k) &&
    /^(common|tabs|offline|error|empty|notBuilt|comingSoon|splash|promise|age|under18|intent|home|learn|tier|method|search|saved|compare|ec|decide|q|priorities|priority|results|why|save|summary|notfit|ask|oremi|source|doctor|care|checkin|symptoms|symptom|severity|outcome|redflag|reminders|auth|profile|privacy|discretion|delete|help|terms|goal|slide|signup|signin|contact|hub|methods|cal|faq|comm|editp)\./.test(
      k,
    ),
);
const unused = [...defined].filter((k) => !used.has(k));
if (missing.length || unused.length) {
  console.error('Missing keys:', missing, '\nUnused keys:', unused);
  process.exit(1);
}
console.log(`i18n ok: ${defined.size} keys, all used, none missing.`);
