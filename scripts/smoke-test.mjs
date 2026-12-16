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

// Both locales: core routes and locale-identifying content.
const routes = [
  // language chooser at the root
  ['index.html', 'Português (Brasil)'],
  // EN
  ['en/index.html', 'Your stack should just work'],
  ['en/services/index.html', 'Entra ID'],
  ['en/services/index.html', 'Five9'],
  ['en/services/index.html', 'chatbot'],
  ['en/projects/index.html', 'FII Watchlist'],
  ['en/projects/fii-watchlist/index.html', 'fii.shelltech.cloud'],
  ['en/about/index.html', 'What Shelltech covers'],
  ['en/contact/index.html', 'jobs@shelltech.cloud'],
  ['404.html', 'infrastructure'],
  // PT-BR
  ['pt-br/index.html', 'Sua operação simplesmente funciona'],
  ['pt-br/services/index.html', 'Five9'],
  ['pt-br/services/index.html', 'Chatbots'],
  ['pt-br/projects/index.html', 'Watchlist de FIIs'],
  ['pt-br/projects/fii-watchlist/index.html', 'fii.shelltech.cloud'],
  ['pt-br/about/index.html', 'O que a Shelltech cobre'],
  ['pt-br/contact/index.html', 'jobs@shelltech.cloud'],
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
  'og-image-pt-br.png',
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

check('robots.txt references the sitemap', () => {
  const robots = readFileSync(join(dist, 'robots.txt'), 'utf8');
  if (!robots.includes('sitemap-index.xml')) throw new Error('robots.txt lacks sitemap reference');
});

check('homepage carries social meta', () => {
  const html = readFileSync(join(dist, 'en/index.html'), 'utf8');
  for (const needle of ['og:image', 'twitter:card', 'canonical']) {
    if (!html.includes(needle)) throw new Error(`missing ${needle}`);
  }
});

check('EN page declares lang and hreflang alternates to PT-BR', () => {
  const html = readFileSync(join(dist, 'en/index.html'), 'utf8');
  if (!html.includes('<html lang="en">')) throw new Error('lang attribute wrong');
  if (!html.includes('hreflang="pt-br"')) throw new Error('pt-br alternate missing');
});

check('PT-BR page declares lang and hreflang alternates to EN', () => {
  const html = readFileSync(join(dist, 'pt-br/index.html'), 'utf8');
  if (!html.includes('<html lang="pt-br">')) throw new Error('lang attribute wrong');
  if (!html.includes('hreflang="en"')) throw new Error('en alternate missing');
});

check('sitemap lists both locales', () => {
  const xml = readFileSync(join(dist, 'sitemap-0.xml'), 'utf8');
  if (!xml.includes('/en/') || !xml.includes('/pt-br/')) throw new Error('sitemap missing a locale');
});

if (failures.length) {
  console.error(`SMOKE TEST FAILED (${failures.length}/${checks}):`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(`Smoke test passed (${checks} checks).`);