import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const checkExternal = process.argv.includes('--external');
const files = [];

// Load ignored external links from config file
const ignoreConfigPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'external-links-ignore.json');
let IGNORED_EXTERNAL = new Map(); // url -> reason
let IGNORED_PREFIXES = []; // array of {prefix, reason}
try {
  const ignoreConfig = JSON.parse(await readFile(ignoreConfigPath, 'utf8'));
  IGNORED_EXTERNAL = new Map((ignoreConfig.ignored ?? []).map(i => [i.url, i.reason]));
  IGNORED_PREFIXES = ignoreConfig.ignoredPrefixes ?? [];
} catch {
  // Fallback defaults
  IGNORED_EXTERNAL = new Map([
    ['https://your-core.example', 'Placeholder URL for documentation examples'],
    ['https://YOUR_AGENT_ENDPOINT', 'Placeholder URL for documentation examples'],
  ]);
  IGNORED_PREFIXES = [
    { prefix: 'http://localhost', reason: 'Local development URLs' },
    { prefix: 'http://127.0.0.1', reason: 'Local development URLs' },
  ];
}

async function fetchWithRetry(url, options = {}) {
  const maxRetries = 2;
  const baseDelay = 1000;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(url, { ...options, signal: AbortSignal.timeout(10000) });
      if (res.ok && res.status !== 429) return res;
      // 429 = rate limited, retry
    } catch (e) {
      if (attempt === maxRetries) throw e;
    }
    const delay = baseDelay * Math.pow(2, attempt);
    await new Promise(r => setTimeout(r, delay));
  }
  return null;
}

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
const externalLinks = new Map(); // url -> Set of files

for (const file of files) {
  const html = await readFile(file, 'utf8');
  const current = '/' + path.relative(root, file).split(path.sep).join('/');
  if (!html.includes('<title>') || !html.includes('rel="canonical"')) errors.push(`${current}: missing metadata`);
  for (const match of html.matchAll(/\b(?:href|src)="([^"<>]+)"/g)) {
    const raw = match[1].replaceAll('&amp;', '&');
    if (!raw || raw.startsWith('#') || /^(?:mailto:|tel:|javascript:|data:)/i.test(raw)) continue;

    if (/^https?:\/\//i.test(raw)) {
      if (checkExternal) {
        if (IGNORED_EXTERNAL.has(raw) || IGNORED_PREFIXES.some(p => raw.startsWith(p))) continue;
        if (!externalLinks.has(raw)) externalLinks.set(raw, new Set());
        externalLinks.get(raw).add(current);
      }
      continue;
    }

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

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(`Verified ${files.length} built pages and ${localLinks} local links/assets.`);

if (checkExternal && externalLinks.size > 0) {
  console.log(`Checking ${externalLinks.size} unique external links...`);
  const externalErrors = [];
  for (const link of externalLinks.keys()) {
    let ok = false;
    try {
      const res = await fetchWithRetry(link, { method: 'HEAD' });
      ok = res?.ok ?? false;
      if (!ok && res && (res.status === 405 || res.status === 404)) {
        const res2 = await fetchWithRetry(link, { method: 'GET' });
        ok = res2?.ok ?? false;
      }
    } catch {
      try {
        const res3 = await fetchWithRetry(link, { method: 'GET' });
        ok = res3?.ok ?? false;
      } catch { ok = false; }
    }
    if (!ok) {
      const pages = Array.from(externalLinks.get(link)).join(', ');
      externalErrors.push(`${link} (on ${pages})`);
    }
  }

  if (externalErrors.length) {
    console.warn('\nBroken external links found:\n' + externalErrors.join('\n'));
  } else {
    console.log('All external links are valid.');
  }
} else if (!checkExternal) {
  console.log('External publication is not checked. Use --external to check.');
}
