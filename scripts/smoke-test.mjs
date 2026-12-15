// Build-output smoke test: verifies the production build produced the pages
// and assets the site depends on. Runs in CI after `pnpm build` and locally
// via `pnpm smoke`. Exits non-zero with a readable report on any failure.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const failures = [];
let checks = 0;

function check(name, fn) {
  checks++;
  try {
    fn();
  } catch (err) {
    failures.push(`${name}: ${err.message}`);
  }
}

function mustExist(rel) {
  if (!existsSync(join(dist, rel))) throw new Error(`missing dist/${rel}`);
}

function mustContain(rel, needle) {
  const html = readFileSync(join(dist, rel), 'utf8');
  if (!html.includes(needle)) throw new Error(`dist/${rel} does not contain "${needle}"`);
}

const routes = [
  ['index.html', 'Your stack should just work'],
  ['services/index.html', 'Services'],
  ['services/index.html', 'platform support'],
  ['services/index.html', 'Entra ID'],
  ['projects/index.html', 'Projects'],
  ['about/index.html', 'About'],
  ['contact/index.html', 'Contact'],
  ['404.html', '404'],
];

for (const [route, needle] of routes) {
  check(`route ${route}`, () => mustExist(route));
  if (needle) check(`route ${route} content`, () => mustContain(route, needle));
}

for (const asset of [
  'robots.txt',
  'sitemap-index.xml',
  'favicon.svg',
  'og-image.png',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png',
  'site.webmanifest',
]) {
  check(`asset ${asset}`, () => mustExist(asset));
}

check('web manifest is valid JSON', () => {
  JSON.parse(readFileSync(join(dist, 'site.webmanifest'), 'utf8'));
});

check('sitemap references sitemap-index in robots', () => {
  const robots = readFileSync(join(dist, 'robots.txt'), 'utf8');
  if (!robots.includes('sitemap-index.xml')) throw new Error('robots.txt lacks sitemap reference');
});

check('homepage carries social meta', () => {
  const html = readFileSync(join(dist, 'index.html'), 'utf8');
  for (const needle of ['og:image', 'twitter:card', 'canonical']) {
    if (!html.includes(needle)) throw new Error(`missing ${needle}`);
  }
});

if (failures.length) {
  console.error(`SMOKE TEST FAILED (${failures.length}/${checks}):`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(`Smoke test passed (${checks} checks).`);