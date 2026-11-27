// Vercel cannot serve files with [brackets] in the name. Copy them to safe names.
import { cpSync, existsSync } from 'node:fs';

const pairs = [
  ['dist/methods/[id].html', 'dist/methods/_id.html'],
  ['dist/methods/[id]/myths.html', 'dist/methods/_id/myths.html'],
  ['dist/methods/[id]/timeline.html', 'dist/methods/_id/timeline.html'],
  ['dist/doctor/[thread].html', 'dist/doctor/_thread.html'],
];
for (const [from, to] of pairs) {
  if (existsSync(from)) cpSync(from, to);
}
