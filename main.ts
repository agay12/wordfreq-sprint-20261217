import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const IN = process.env.MAKEFUN_INPUT_DIR || '/input';
const OUT = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(OUT, { recursive: true });

for (const name of readdirSync(IN)) {
  if (!name.endsWith('.in')) continue;
  const id = name.slice(0, -3);
  const buf = readFileSync(IN + '/' + name);
  const counts = new Map();
  let start = -1;
  for (let i = 0, n = buf.length; i < n; i++) {
    const c = buf[i];
    if (c >= 97 && c <= 122) {
      if (start < 0) start = i;
    } else if (start >= 0) {
      const w = buf.latin1Slice(start, i);
      counts.set(w, (counts.get(w) || 0) + 1);
      start = -1;
    }
  }
  if (start >= 0) {
    const w = buf.latin1Slice(start, buf.length);
    counts.set(w, (counts.get(w) || 0) + 1);
  }
  const sorted = [...counts.entries()].sort((a, b) => (b[1] - a[1]) || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  const top = sorted.slice(0, 10);
  let out = '';
  for (const [w, c] of top) out += w + ' ' + c + '\n';
  writeFileSync(OUT + '/' + id + '.out', out);
}
