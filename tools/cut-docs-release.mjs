// Release freeze: node tools/cut-docs-release.mjs <next version>
// Runs the strict check, copies content/ to releases/<current>/ and sets docs.json "current" to <next>.
// Then commit and tag (git tag docs/<current>). Frozen folders are never edited afterwards.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, CONFIG, cmpVersion } from './lib.mjs';

const next = process.argv[2];
const force = process.argv.includes('--force');
if (!/^\d+\.\d+$/.test(next || '')) { console.error('usage: node tools/cut-docs-release.mjs <next version, e.g. 27.3> [--force]'); process.exit(1); }
if (cmpVersion(next, CONFIG.current) <= 0) { console.error(`${next} is not after the current ${CONFIG.current}`); process.exit(1); }
const target = path.join(ROOT, 'releases', CONFIG.current);
if (fs.existsSync(target)) { console.error(`releases/${CONFIG.current} exists already`); process.exit(1); }

try {
  execFileSync(process.execPath, [path.join(ROOT, 'tools/check-docs.mjs'), '--strict'], { stdio: 'inherit' });
} catch {
  if (!force) { console.error('strict check failed – fix it, or --force to freeze with open translations'); process.exit(1); }
  console.log('--force: freezing with open warnings');
}
fs.cpSync(path.join(ROOT, 'content'), target, { recursive: true });
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs.json'), 'utf8'));
cfg.current = next;
fs.writeFileSync(path.join(ROOT, 'docs.json'), JSON.stringify(cfg, null, 2) + '\n', 'utf8');
console.log(`frozen releases/${CONFIG.current}; content/ is now ${next}. Commit, then: git tag docs/${CONFIG.current}`);
