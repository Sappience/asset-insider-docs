// Checks the external links of the docs (FORMAT.md § Links). Usage: node tools/check-links.mjs [--all]
//   --all  also the frozen release folders (default: content/ only)
// Runs weekly in GitHub Actions (.github/workflows/links.yml); a broken link fails the run, so GitHub notifies.
// One request per address (HEAD, GET when HEAD is refused), 15 s timeout, 4 at a time.
import path from 'node:path';
import { ROOT, CONFIG, walk, readText, parse, links, isExternal, kindOf, trees } from './lib.mjs';

const all = process.argv.includes('--all');
const used = new Map(); // url → [file:line]
for (const t of trees().filter((t) => all || !t.frozen)) {
  for (const lang of CONFIG.languages) {
    for (const rel of walk(path.join(t.dir, lang)).filter((r) => kindOf(r) !== 'asset')) {
      const { body } = parse(readText(path.join(t.dir, lang, rel)));
      for (const l of links(body)) {
        if (!isExternal(l.href) || !/^https?:/i.test(l.href)) continue;
        const where = `${path.relative(ROOT, path.join(t.dir, lang, rel)).split(path.sep).join('/')}:${l.line}`;
        (used.get(l.href) || used.set(l.href, []).get(l.href)).push(where);
      }
    }
  }
}
if (CONFIG.feedbackUrl) (used.get(CONFIG.feedbackUrl) || used.set(CONFIG.feedbackUrl, []).get(CONFIG.feedbackUrl)).push('docs.json feedbackUrl');

async function probe(url) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const r = await fetch(url, { method, redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'User-Agent': 'asset-insider-docs link check' } });
      if (r.ok) return null;
      if (method === 'HEAD' && [403, 404, 405, 429, 501].includes(r.status)) continue; // some sites refuse HEAD
      return `HTTP ${r.status}`;
    } catch (e) {
      if (method === 'HEAD') continue;
      return e.name === 'TimeoutError' ? 'timeout' : (e.cause?.code || e.message);
    }
  }
  return 'no answer';
}

const urls = [...used.keys()];
const broken = [];
for (let i = 0; i < urls.length; i += 4) {
  const res = await Promise.all(urls.slice(i, i + 4).map(async (u) => [u, await probe(u)]));
  for (const [u, why] of res) if (why) broken.push([u, why]);
}
for (const [u, why] of broken) console.log(`broken   ${u}  (${why})\n         ${used.get(u).join(', ')}`);
console.log(`check-links: ${urls.length} address(es), ${broken.length} broken`);
process.exit(broken.length ? 1 : 0);
