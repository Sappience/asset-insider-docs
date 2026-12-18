// Builds the static site into _site/ (FORMAT.md § Site addresses). Usage: node tools/build.mjs
// Per release and language: the Markdown as is (what the app reads), an HTML page per Markdown page, images and media,
// search-index.json and links.json. A page missing in a language is filled with the English one (front matter fallback: en).
import fs from 'node:fs';
import { execSync } from 'node:child_process';
import path from 'node:path';
import { Marked } from 'marked';
import { ROOT, CONFIG, walk, readText, parse, stringify, sections, links, slug, isExternal, kindOf, trees, redirects, expandIncludes } from './lib.mjs';

const OUT = path.join(ROOT, '_site');
const UI = {
  en: { topics: 'Help topics', guides: 'Guides', release: 'Release', sample: 'Sample page – the real help comes with the release.', fallback: 'This page is not translated yet – shown in English.', version: 'Version', home: 'Home', search: 'Search', noResults: 'No results', name: 'English', more: 'More', updated: 'Last updated:', report: 'Report a problem' },
  bg: { topics: 'Помощни теми', guides: 'Ръководства', release: 'Версия', sample: 'Примерна страница – истинската помощ идва с версията.', fallback: 'Страницата още не е преведена – показана на английски.', version: 'Версия', home: 'Начало', search: 'Търсене', noResults: 'Няма резултати', name: 'Български', more: 'Още', updated: 'Последна промяна:', report: 'Съобщете за проблем' },
  es: { topics: 'Temas de ayuda', guides: 'Guías', release: 'Versión', sample: 'Página de ejemplo: la ayuda real llega con la versión.', fallback: 'Esta página aún no está traducida; se muestra en inglés.', version: 'Versión', home: 'Inicio', search: 'Buscar', noResults: 'Sin resultados', name: 'Español', more: 'Más', updated: 'Última actualización:', report: 'Informar de un problema' },
};
const ui = (lang) => UI[lang] || UI.en;

// last change of every content file, from git (repo path → YYYY-MM-DD); empty outside a git checkout (CI: fetch-depth 0)
function gitDates() {
  try {
    const out = execSync('git log --format=%x00%cs --name-only -- content releases', { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
    const map = {};
    let d;
    for (const line of out.split('\n')) {
      if (line.startsWith('\0')) d = line.slice(1);
      else if (line.trim() && !(line.trim() in map)) map[line.trim()] = d;
    }
    return map;
  } catch { return {}; }
}
const DATES = gitDates();
const longDate = (d, lang) => new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(d + 'T00:00:00Z'));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const stripMd = (s) => s.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)(\{#[^}]*\})?/g, '$1').replace(/[*_`>#]/g, '').replace(/\s+/g, ' ').trim();

const marked = new Marked({
  gfm: true,
  walkTokens(t) {
    if ((t.type === 'link') && t.href && !isExternal(t.href) && !t.href.startsWith('#')) t.href = t.href.replace(/\.md(#|$)/, '.html$1');
  },
});

/** Markdown body → HTML: fixed section ids, link ids as data-link-id. */
function render(body) {
  let inCode = false;
  const src = body.split('\n').map((l) => {
    if (/^```/.test(l)) inCode = !inCode;
    if (inCode) return l;
    const h = /^(#{2,6})\s+(.*?)\s*(?:\{#([^}]*)\})?\s*$/.exec(l);
    if (h) {
      const id = h[3] || slug(h[2]);
      return `<h${h[1].length} id="${esc(id)}">${marked.parseInline(h[2])} <a class="anchor" href="#${esc(id)}" aria-hidden="true">#</a></h${h[1].length}>`;
    }
    // [text](url){#id} → keep the link, remember the id
    return l.replace(/(?<!!)\[([^\]]+)\]\(([^)\s]+)\)\{#([a-z0-9-]+)\}/g, (_, text, href, id) => {
      const h2 = !isExternal(href) && !href.startsWith('#') ? href.replace(/\.md(#|$)/, '.html$1') : href;
      return `<a href="${esc(h2)}" data-link-id="${esc(id)}">${marked.parseInline(text)}</a>`;
    });
  }).join('\n');
  return marked.parse(src).replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener"');
}

function page({ title, html, lang, version, versions, rel, nav, meta, depth, updated }) {
  const up = '../'.repeat(depth);
  const u = ui(lang);
  const navList = (items) => items.map((i) => `<li><a href="${up}${i.rel.replace(/\.md$/, '.html')}"${i.rel === rel ? ' aria-current="page"' : ''}>${esc(i.title)}</a></li>`).join('');
  const langs = CONFIG.languages.map((l) => `<a href="${up}../${l}/${rel.replace(/\.md$/, '.html')}" lang="${l}"${l === lang ? ' aria-current="true"' : ''}>${esc(ui(l).name)}</a>`).join(' · ');
  const vers = versions.map((v) => `<option value="${up}../../${v}/${lang}/index.html"${v === version ? ' selected' : ''}>${v}</option>`).join('');
  const banners = [meta.status === 'sample' ? `<p class="note">${esc(u.sample)}</p>` : '', meta.fallback ? `<p class="note">${esc(u.fallback)}</p>` : ''].join('');
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} – Asset Insider ${esc(version)}</title>
<link rel="stylesheet" href="${up}../../assets/site.css">
<link rel="alternate" type="text/markdown" href="${esc(path.posix.basename(rel))}">
</head>
<body>
<header class="top">
  <a class="brand" href="${up}index.html">Asset Insider <span>${esc(u.home)}</span></a>
  <label class="ver">${esc(u.version)} <select onchange="location.href=this.value">${vers}</select></label>
  <nav class="langs">${langs}</nav>
</header>
<div class="wrap">
<aside>
  <input id="q" type="search" placeholder="${esc(u.search)}" aria-label="${esc(u.search)}" data-index="${up}search-index.json" data-up="${up}" data-none="${esc(u.noResults)}">
  <ul id="results" hidden></ul>
  <h2>${esc(u.topics)}</h2><ul>${navList(nav.topics)}</ul>
  <h2>${esc(u.guides)}</h2><ul>${navList(nav.guides)}</ul>
  ${nav.pages.length ? `<h2>${esc(u.more)}</h2><ul>${navList(nav.pages)}</ul>` : ''}
</aside>
<main>
${banners}<h1>${esc(title)}</h1>
${html}
<footer class="page-foot">${[updated ? `${esc(u.updated)} <time datetime="${updated}">${esc(longDate(updated, lang))}</time>` : '',
    CONFIG.feedbackUrl ? `<a href="${esc(CONFIG.feedbackUrl)}" target="_blank" rel="noopener">${esc(u.report)}</a>` : ''].filter(Boolean).join(' · ')}</footer>
</main>
</div>
<script src="${up}../../assets/search.js"></script>
</body>
</html>
`;
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
for (const f of ['site.css', 'search.js']) fs.copyFileSync(path.join(ROOT, 'tools/site', f), path.join(OUT, 'assets', f));

const list = trees();
const versions = list.map((t) => t.version).reverse();
const latest = (list.filter((t) => t.frozen).pop() || list[list.length - 1]).version;
let count = 0;

for (const t of list) {
  const en = walk(path.join(t.dir, CONFIG.master));
  for (const lang of CONFIG.languages) {
    const own = new Set(walk(path.join(t.dir, lang)));
    const all = [...new Set([...en, ...own])].sort();
    const out = path.join(OUT, t.version, lang);
    const docs = [];
    for (const rel of all) {
      const src = own.has(rel) ? path.join(t.dir, lang, rel) : path.join(t.dir, CONFIG.master, rel);
      fs.mkdirSync(path.dirname(path.join(out, rel)), { recursive: true });
      if (kindOf(rel) === 'asset') { fs.copyFileSync(src, path.join(out, rel)); continue; }
      if (kindOf(rel) === 'snippet') continue; // only inside the pages that include them
      const parsed = parse(readText(src));
      const meta = parsed.meta;
      const body = expandIncludes(parsed.body, { dir: t.dir, lang: own.has(rel) ? lang : CONFIG.master, rel });
      const updated = DATES[path.relative(ROOT, src).split(path.sep).join('/')];
      if (!own.has(rel)) meta.fallback = CONFIG.master;
      else if (!meta.area && en.includes(rel)) { const m = parse(readText(path.join(t.dir, CONFIG.master, rel))).meta; if (m.area) meta.area = m.area; }
      delete meta['source-hash'];
      fs.writeFileSync(path.join(out, rel), stringify(meta, body), 'utf8');
      docs.push({ rel, meta, body, kind: kindOf(rel), updated });
    }
    const sort = (a, b) => (+a.meta.order || 999) - (+b.meta.order || 999) || a.meta.title.localeCompare(b.meta.title);
    const nav = {
      topics: docs.filter((d) => d.kind === 'topic').sort(sort).map((d) => ({ rel: d.rel, title: d.meta.title })),
      guides: docs.filter((d) => d.kind === 'guide' && d.rel.endsWith('/index.md')).sort(sort).map((d) => ({ rel: d.rel, title: d.meta.title })),
      pages: docs.filter((d) => d.kind === 'page' && d.rel !== 'index.md').sort(sort).map((d) => ({ rel: d.rel, title: d.meta.title })),
    };
    const index = [], linkIds = {}, keyPages = {};
    for (const d of docs) {
      const depth = d.rel.split('/').length - 1;
      fs.writeFileSync(path.join(out, d.rel.replace(/\.md$/, '.html')),
        page({ title: d.meta.title, html: render(d.body), lang, version: t.version, versions, rel: d.rel, nav, meta: d.meta, depth, updated: d.updated }), 'utf8');
      count++;
      const keys = d.kind === 'topic' ? [].concat(d.meta.keys || []) : [];
      const key = keys[0] || null;
      for (const k of keys) keyPages[k] = d.rel; // every help key, not only the file name (the app's Help pane)
      // search: the intro and each section
      const lines = d.body.split('\n');
      const secs = sections(d.body);
      const bounds = [{ id: '', text: d.meta.title, line: 0 }, ...secs.map((s) => ({ id: s.id, text: s.text, line: s.line }))];
      bounds.forEach((b, i) => {
        const text = stripMd(lines.slice(b.line, i + 1 < bounds.length ? bounds[i + 1].line - 1 : lines.length).join(' '));
        if (text || b.id) index.push({ page: d.rel.replace(/\.md$/, ''), key, kind: d.kind, title: d.meta.title, section: b.id ? stripMd(b.text) : '', anchor: b.id, text: text.slice(0, 400) });
      });
      for (const l of links(d.body).filter((l) => l.id)) linkIds[l.id] = { text: l.text, href: l.href, page: d.rel };
    }
    // moved or renamed pages: the old address forwards to the new one (HTML), the old Markdown is the new page's, an old help key finds it
    for (const [from, to] of Object.entries(redirects())) {
      const target = docs.find((d) => d.rel === to);
      if (!target || docs.some((d) => d.rel === from)) continue;
      const toHtml = path.posix.relative(path.posix.dirname(from), to).replace(/\.md$/, '.html');
      fs.mkdirSync(path.dirname(path.join(out, from)), { recursive: true });
      fs.writeFileSync(path.join(out, from.replace(/\.md$/, '.html')), redirectPage(toHtml), 'utf8');
      fs.copyFileSync(path.join(out, to), path.join(out, from));
      const oldKey = kindOf(from) === 'topic' ? from.slice(7, -3) : null;
      if (oldKey && !(oldKey in keyPages)) keyPages[oldKey] = to;
    }
    fs.writeFileSync(path.join(out, 'search-index.json'), JSON.stringify(index), 'utf8');
    fs.writeFileSync(path.join(out, 'links.json'), JSON.stringify(linkIds, null, 1), 'utf8');
    fs.writeFileSync(path.join(out, 'keys.json'), JSON.stringify(keyPages, null, 1), 'utf8');
    // the app's Help Center: topics and guides with their area, the other pages (What's new)
    const entry = (d) => ({ page: d.rel, title: d.meta.title, ...(d.meta.area ? { area: d.meta.area } : {}), ...(d.meta.order ? { order: +d.meta.order } : {}) });
    const catalog = {
      version: t.version, lang,
      topics: docs.filter((d) => d.kind === 'topic').sort(sort).map(entry),
      guides: docs.filter((d) => d.kind === 'guide' && d.rel.endsWith('/index.md')).sort(sort).map(entry),
      pages: docs.filter((d) => d.kind === 'page' && d.rel !== 'index.md').sort(sort).map(entry),
    };
    fs.writeFileSync(path.join(out, 'catalog.json'), JSON.stringify(catalog, null, 1), 'utf8');
  }
  if (fs.existsSync(path.join(t.dir, 'media'))) fs.cpSync(path.join(t.dir, 'media'), path.join(OUT, t.version, 'media'), { recursive: true });
}

fs.cpSync(path.join(OUT, latest), path.join(OUT, 'latest'), { recursive: true });
const redirect = (to) => redirectPage(to);
function redirectPage(to) { return `<!DOCTYPE html><meta charset="utf-8"><title>Asset Insider help</title><meta http-equiv="refresh" content="0; url=${to}"><link rel="canonical" href="${to}"><a href="${to}">Asset Insider help</a>\n`; }
fs.writeFileSync(path.join(OUT, 'index.html'), redirect(`latest/${CONFIG.master}/index.html`), 'utf8');
for (const v of [...versions, 'latest']) fs.writeFileSync(path.join(OUT, v, 'index.html'), redirect(`${CONFIG.master}/index.html`), 'utf8');
fs.writeFileSync(path.join(OUT, 'versions.json'), JSON.stringify({ current: CONFIG.current, latest, versions, languages: CONFIG.languages }, null, 1), 'utf8');
fs.writeFileSync(path.join(OUT, '.nojekyll'), '', 'utf8');
if (CONFIG.customDomain) fs.writeFileSync(path.join(OUT, 'CNAME'), CONFIG.customDomain + '\n', 'utf8');
fs.writeFileSync(path.join(OUT, '404.html'), redirect('/' + (CONFIG.customDomain ? '' : 'asset-insider-docs/')), 'utf8');
console.log(`build: ${count} page(s), releases ${versions.join(', ')}, latest = ${latest} → _site/`);
