// Vercel cannot serve files with [brackets] in the name. Write one real page per known method id,
// so /methods/pill, /methods/pill/myths and /methods/pill/timeline need no rewrite rules.
import { cpSync, existsSync, readFileSync } from 'node:fs';

const methods = JSON.parse(readFileSync('../../content/methods.json', 'utf8'));
const ids = (methods.methods ?? methods).map((m) => m.id);

const copy = (from, to) => existsSync(from) && cpSync(from, to);
for (const id of ids) {
  copy('dist/methods/[id].html', `dist/methods/${id}.html`);
  copy('dist/methods/[id]/myths.html', `dist/methods/${id}/myths.html`);
  copy('dist/methods/[id]/timeline.html', `dist/methods/${id}/timeline.html`);
}
copy('dist/doctor/[thread].html', 'dist/doctor/_thread.html');
