import fs from 'node:fs';
import path from 'node:path';

const swPath = path.resolve('out/sw.js');
if (!fs.existsSync(swPath)) {
  console.log('stamp-sw: out/sw.js not found, skipping.');
  process.exit(0);
}

const sha = (process.env.GITHUB_SHA || '').slice(0, 7);
const stamp = new Date().toISOString().replace(/[-:TZ.]/g, '').slice(0, 14);
const version = sha ? `hansvi-pwa-${sha}-${stamp}` : `hansvi-pwa-${stamp}`;

const content = fs.readFileSync(swPath, 'utf8');
const updated = content.replace(
  /const CACHE_VERSION = ['"][^'"]+['"];/,
  `const CACHE_VERSION = '${version}';`
);

if (updated === content) {
  throw new Error('stamp-sw: CACHE_VERSION placeholder not found in out/sw.js');
}

fs.writeFileSync(swPath, updated, 'utf8');
console.log(`stamp-sw: set CACHE_VERSION = '${version}'`);
