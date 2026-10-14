import { readdir, readFile, mkdtemp, rm, stat } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const sources = {};
for (let i = 0; i < args.length; i += 2) {
  if (!['--core', '--cli', '--ui', '--agent'].includes(args[i]) || !args[i + 1] || sources[args[i]]) throw new Error('Pass each explicit source path once');
  sources[args[i]] = path.resolve(args[i + 1]);
}
for (const key of ['--core', '--cli', '--ui', '--agent']) if (!sources[key]) throw new Error(`Missing ${key}`);
const docs = [];
async function walk(dir, suffixes, output) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isSymbolicLink()) throw new Error('Source input contains symbolic links');
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(file, suffixes, output);
    else if (suffixes.some((suffix) => entry.name.endsWith(suffix))) output.push(file);
  }
}
await walk(path.join(root, 'src/content/docs'), ['.md', '.mdx'], docs);
const text = (await Promise.all(docs.map((file) => readFile(file, 'utf8')))).join('\n');
const spec = await readFile(path.join(sources['--core'], 'docs/openapi.yaml'), 'utf8');
const operations = new Set();
let endpoint;
const normalize = (value) => value.replaceAll(/\{[^}]+\}/g, '{}');
for (const line of spec.split(/\r?\n/)) {
  const route = line.match(/^  (\/api\/[^:]*):\s*$/);
  if (route) endpoint = route[1];
  const method = line.match(/^    (get|post|put|patch|delete):/);
  if (method && endpoint) operations.add(`${method[1].toUpperCase()} ${normalize('/v1' + endpoint)}`);
}
let routeCount = 0;
const documented = [
  ...text.matchAll(/\b(GET|POST|PUT|PATCH|DELETE)\s+(\/v1\/api\/[^\s`|]+)(?:\s|`|$)/g),
  ...text.matchAll(/\|\s*(GET|POST|PUT|PATCH|DELETE)\s*\|\s*`(\/v1\/api\/[^`]+)`/g),
];
for (const match of documented) {
  const route = `${match[1]} ${normalize(match[2])}`;
  if (!operations.has(route)) throw new Error(`Documented operation is absent from OpenAPI: ${route}`);
  routeCount++;
}
if (routeCount < 20) throw new Error('Insufficient documented route coverage');
const goSources = [];
await walk(path.join(sources['--core'], 'utils/config'), ['.go'], goSources);
await walk(path.join(sources['--core'], 'services'), ['.go'], goSources);
await walk(path.join(sources['--core'], 'handlers'), ['.go'], goSources);
await walk(path.join(sources['--core'], 'routes'), ['.go'], goSources);
const coreText = (await Promise.all(goSources.filter((file) => !file.endsWith('_test.go')).map((file) => readFile(file, 'utf8')))).join('\n');
if (!coreText.includes('SetEnvPrefix("KUBEORCH")')) throw new Error('Core environment prefix changed');
const cliFiles = [];
await walk(path.join(sources['--cli'], 'cmd'), ['.go', '.yml'], cliFiles);
await walk(path.join(sources['--cli'], 'internal'), ['.go'], cliFiles);
const cliText = (await Promise.all(cliFiles.filter((file) => !file.endsWith('_test.go')).map((file) => readFile(file, 'utf8')))).join('\n');
for (const tool of new Set(text.match(/\bkubeorch_[a-z_]+\b/g))) if (!cliText.includes(`"${tool}"`)) throw new Error(`Documented MCP tool missing: ${tool}`);
const cliVariables = new Set(['KUBEORCH_CORE_IMAGE', 'KUBEORCH_UI_IMAGE', 'KUBEORCH_CORE_PORT', 'KUBEORCH_UI_PORT', 'KUBEORCH_MONGO_PORT', 'KUBEORCH_CORE_URL', 'KUBEORCH_API_TOKEN_FILE', 'KUBEORCH_API_TOKEN']);
for (const variable of new Set(text.match(/\bKUBEORCH_[A-Z_]+\b/g))) {
  if (cliVariables.has(variable)) {
    if (!cliText.includes(variable)) throw new Error(`CLI runtime/MCP variable missing: ${variable}`);
    continue;
  }
  const key = variable.slice('KUBEORCH_'.length);
  if (!coreText.includes(`"${key}"`)) throw new Error(`Core configuration key missing: ${key}`);
}
const main = await readFile(path.join(sources['--core'], 'main.go'), 'utf8');
for (const variable of new Set(text.match(/\bAGENT_TLS_[A-Z_]+\b/g))) if (!main.includes(`"${variable}"`)) throw new Error(`Agent listener variable missing: ${variable}`);
if (!coreText.includes('os.Getenv("NOTIFICATION_ALLOWED_ORIGINS")')) throw new Error('Notification operator policy changed');
if (!coreText.includes('os.Getenv("DIRECT_CLUSTER_ALLOWED_ORIGINS")')) throw new Error('Direct inventory operator policy changed');
const sourceMap = { core: sources['--core'], cli: sources['--cli'], ui: sources['--ui'], agent: sources['--agent'] };
for (const match of text.matchAll(/https:\/\/github\.com\/KubeOrch\/(core|cli|ui|agent)\/blob\/main\/([^\s)]+)\)/g)) {
  const source = sourceMap[match[1]];
  const target = path.resolve(source, match[2]);
  if (!target.startsWith(source + path.sep) || !(await stat(target)).isFile()) throw new Error('Documented publisher source path missing from selected checkout');
}
const ui = JSON.parse(await readFile(path.join(sources['--ui'], 'package.json'), 'utf8'));
for (const script of ['dev', 'type-check', 'test:run', 'build', 'start']) if (!ui.scripts[script]) throw new Error(`UI script missing: ${script}`);
await readFile(path.join(sources['--ui'], 'app/runtime-config.js/route.ts'), 'utf8');
await readFile(path.join(sources['--agent'], 'charts/kubeorch-agent/values.schema.json'), 'utf8');
for (const [key, sourceFile] of [['--core', 'docs/CONFINED_BUILDS.md'], ['--cli', 'docs/READONLY-MCP.md'], ['--agent', 'docs/helm-installation.md']]) await readFile(path.join(sources[key], sourceFile), 'utf8');
const cliMod = await readFile(path.join(sources['--cli'], 'go.mod'), 'utf8');
if (!/^go 1\.25(?:\.\d+)?$/m.test(cliMod)) throw new Error('CLI toolchain contract changed; review docs');
const temporary = await mkdtemp(path.join(os.tmpdir(), 'kubeorch-doc-contract-'));
try {
  const binary = path.join(temporary, process.platform === 'win32' ? 'orchcli.exe' : 'orchcli');
  const build = spawnSync('go', ['build', '-o', binary, '.'], { cwd: sources['--cli'], encoding: 'utf8', timeout: 180000, maxBuffer: 1024 * 1024 });
  if (build.error || build.status !== 0) throw new Error('Actual CLI source build failed');
  for (const command of ['init', 'start', 'stop', 'status', 'logs', 'restart', 'debug', 'exec', 'mcp']) {
    const result = spawnSync(binary, [command, '--help'], { encoding: 'utf8', timeout: 10000 });
    if (result.error || result.status !== 0 || !result.stdout.includes('Usage:')) throw new Error(`CLI help contract missing: ${command}`);
    const flags = { init: ['--ui-path', '--core-path', '--skip-deps', '--auto-install'], start: ['--detach'], stop: ['--volumes'], logs: ['--tail'] }[command] ?? [];
    for (const flag of flags) if (!result.stdout.includes(flag)) throw new Error(`CLI flag missing: ${command} ${flag}`);
  }
} finally {
  if (!temporary.startsWith(path.join(os.tmpdir(), 'kubeorch-doc-contract-'))) throw new Error('Unexpected temporary path');
  await rm(temporary, { recursive: true, force: true });
}
console.log(`Verified ${routeCount} documented routes across ${docs.length} pages, Core config, UI/Agent inputs and actual CLI help. No release was published.`);
