import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const files = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isSymbolicLink()) throw new Error('Build output contains a symbolic link');
    const target = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(target);
    else if (entry.name.endsWith('.html')) files.push(target);
  }
}
await walk(root);
if (files.length < 28) throw new Error('Expected public documentation pages were not built');
let localLinks = 0;
const errors = [];
for (const file of files) {
  const html = await readFile(file, 'utf8');
  const current = '/' + path.relative(root, file).split(path.sep).join('/');
  if (!html.includes('<title>') || !html.includes('rel="canonical"')) errors.push(`${current}: missing metadata`);
  for (const match of html.matchAll(/\b(?:href|src)="([^"<>]+)"/g)) {
    const raw = match[1].replaceAll('&amp;', '&');
    if (!raw || raw.startsWith('#') || /^(?:https?:|mailto:|data:|tel:|javascript:)/i.test(raw)) continue;
    const url = new URL(raw, 'https://docs.invalid' + current);
    if (url.origin !== 'https://docs.invalid') continue;
    let decoded;
    try { decoded = decodeURIComponent(url.pathname); } catch { errors.push(`${current}: malformed link`); continue; }
    const target = path.resolve(root, '.' + decoded);
    if (target !== root && !target.startsWith(root + path.sep)) throw new Error('Link escapes output');
    let present = false;
    for (const candidate of [target, path.join(target, 'index.html')]) {
      try { if ((await stat(candidate)).isFile()) { present = true; break; } } catch { /* report below */ }
    }
    if (!present) errors.push(`${current}: missing ${url.pathname}`);
    localLinks++;
  }
}
if (errors.length) throw new Error(errors.join('\n'));
console.log(`Verified ${files.length} built pages and ${localLinks} local links/assets. External publication is not checked.`);
