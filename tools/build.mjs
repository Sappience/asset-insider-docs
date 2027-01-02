// Builds the static site into _site/ (FORMAT.md § Site addresses). Usage: node tools/build.mjs
// Per release and language: the Markdown as is (what the app reads), an HTML page per Markdown page, images and media,
// search-index.json and links.json. A page missing in a language is filled with the English one (front matter fallback: en).
import crypto from 'node:crypto';
import fs from 'node:fs';
import { execSync } from 'node:child_process';
import path from 'node:path';
import { Marked } from 'marked';
import { ROOT, CONFIG, walk, readText, parse, stringify, sections, links, slug, isExternal, kindOf, trees, redirects, expandIncludes, HISTORY_DIR, HISTORY_TYPES, historyVersions, parseHistory } from './lib.mjs';

const OUT = path.join(ROOT, '_site');
const UI = {
  en: { topics: 'Help topics', guides: 'Guides', release: 'Release', sample: 'Sample page – the real help comes with the release.', fallback: 'This page is not translated yet – shown in English.', home: 'Home', search: 'Search', noResults: 'No results', name: 'English', language: 'Language', more: 'More', updated: 'Last updated:', report: 'Report a problem', menu: 'Menu', onPage: 'On this page', skip: 'Skip to content', searchHelp: 'Search the help', startHere: 'Start here', startText: 'New to Asset Insider? The Getting started guide shows you around the app.', areas: 'Help by area', videos: 'Watch it in two minutes', guide: 'Guide', topicsN: (n) => (n === 1 ? '1 topic' : `${n} topics`), demo: 'Request a demo', contact: 'Contact us', privacy: 'Privacy policy', cookies: 'Cookies policy', sectionsNav: 'Sections', close: 'Close', video: 'Video', captions: 'English' },
  bg: { topics: 'Помощни теми', guides: 'Ръководства', release: 'Версия', sample: 'Примерна страница – истинската помощ идва с версията.', fallback: 'Страницата още не е преведена – показана на английски.', home: 'Начало', search: 'Търсене', noResults: 'Няма резултати', name: 'Български', language: 'Език', more: 'Още', updated: 'Последна промяна:', report: 'Съобщете за проблем', menu: 'Меню', onPage: 'На тази страница', skip: 'Към съдържанието', searchHelp: 'Търсене в помощта', startHere: 'Започнете оттук', startText: 'Нови сте в Asset Insider? Ръководството „Първи стъпки“ ви показва приложението.', areas: 'Помощ по области', videos: 'Вижте го за две минути', guide: 'Ръководство', topicsN: (n) => (n === 1 ? '1 тема' : `${n} теми`), demo: 'Заявете демонстрация', contact: 'Свържете се с нас', privacy: 'Политика за поверителност', cookies: 'Политика за бисквитките', sectionsNav: 'Раздели', close: 'Затвори', video: 'Видео', captions: 'Български' },
  es: { topics: 'Temas de ayuda', guides: 'Guías', release: 'Versión', sample: 'Página de ejemplo: la ayuda real llega con la versión.', fallback: 'Esta página aún no está traducida; se muestra en inglés.', home: 'Inicio', search: 'Buscar', noResults: 'Sin resultados', name: 'Español', language: 'Idioma', more: 'Más', updated: 'Última actualización:', report: 'Informar de un problema', menu: 'Menú', onPage: 'En esta página', skip: 'Ir al contenido', searchHelp: 'Buscar en la ayuda', startHere: 'Empiece aquí', startText: '¿Es nuevo en Asset Insider? La guía Primeros pasos le muestra la aplicación.', areas: 'Ayuda por área', videos: 'Véalo en dos minutos', guide: 'Guía', topicsN: (n) => (n === 1 ? '1 tema' : `${n} temas`), demo: 'Solicitar una demostración', contact: 'Contacto', privacy: 'Política de privacidad', cookies: 'Política de cookies', sectionsNav: 'Secciones', close: 'Cerrar', video: 'Vídeo', captions: 'Español' },
};
const ui = (lang) => UI[lang] || UI.en;
const HISTORY_UI = {
  en: { title: 'What’s new', intro: 'What every version of Asset Insider brought and fixed, the newest first. In the app, **Help Center → What’s new** shows the versions installed in your environment.', new: 'New', improved: 'Improved', fixed: 'Fixed', removed: 'Removed or replaced', version: 'version',
    search: 'Search the changes', area: 'Area', allAreas: 'All areas', types: 'Type of change', expand: 'Expand all', collapse: 'Collapse all', clear: 'Clear filters', none: 'No changes match. Change the filters or the search.' },
  bg: { title: 'Какво ново', intro: 'Какво донесе и поправи всяка версия на Asset Insider, най-новата първа. В приложението **Помощен център → Какво ново** показва версиите, инсталирани във вашата среда.', new: 'Ново', improved: 'Подобрено', fixed: 'Поправено', removed: 'Премахнато или заменено', version: 'версия',
    search: 'Търсене в промените', area: 'Област', allAreas: 'Всички области', types: 'Вид промяна', expand: 'Разгъване на всички', collapse: 'Свиване на всички', clear: 'Изчистване на филтрите', none: 'Няма съвпадащи промени. Променете филтрите или търсенето.' },
  es: { title: 'Novedades', intro: 'Lo que cada versión de Asset Insider aportó y corrigió, la más reciente primero. En la aplicación, **Centro de ayuda → Novedades** muestra las versiones instaladas en su entorno.', new: 'Nuevo', improved: 'Mejorado', fixed: 'Corregido', removed: 'Eliminado o sustituido', version: 'versión',
    search: 'Buscar en los cambios', area: 'Área', allAreas: 'Todas las áreas', types: 'Tipo de cambio', expand: 'Expandir todo', collapse: 'Contraer todo', clear: 'Borrar filtros', none: 'Ningún cambio coincide. Cambie los filtros o la búsqueda.' },
};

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

/** A paragraph with only a video "image" → a player with controls and the captions next to it (<name>.vtt), when there. */
function videos(html, { lang, hasFile }) {
  return html.replace(/<p><img src="([^"]+\.(?:webm|mp4))" alt="([^"]*)"[^>]*><\/p>/g, (_, src, alt) => {
    const vtt = src.replace(/\.(webm|mp4)$/, '.vtt');
    // off until the reader turns it on: the captions are already in the picture, both at once show them twice
    const track = hasFile(vtt) ? `<track kind="captions" src="${vtt}" srclang="${lang}" label="${esc(ui(lang).captions)}">` : '';
    return `<figure class="video"><video controls preload="metadata" playsinline src="${src}" aria-label="${alt}">${track}</video><figcaption><span class="badge">${esc(ui(lang).video)}</span> ${alt}<span class="dur"></span></figcaption></figure>`;
  });
}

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

const areaName = (id, lang) => (CONFIG.areaNames?.[lang] || {})[id] || (CONFIG.areaNames?.en || {})[id] || id;
const LINKS = CONFIG.siteLinks || {};
const ext = (href, text) => `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(text)}</a>`;

/** "On this page": the h2 sections of the page, when there are two or more. */
function toc(html, u) {
  const items = [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?) <a class="anchor"/g)].map((m) => ({ id: m[1], text: m[2].replace(/<[^>]+>/g, '') }));
  return items.length < 2 ? '' : `<nav class="toc" aria-label="${esc(u.onPage)}"><h2>${esc(u.onPage)}</h2><ul>${items.map((i) => `<li><a href="#${esc(i.id)}">${i.text}</a></li>`).join('')}</ul></nav>`;
}

// a line icon per section (24 × 24, stroke = currentColor)
const ICONS = {
  start: '<path d="M5 21V4h11l-2 4 2 4H5"/>',
  assets: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
  supply: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  maintenance: '<path d="M4 20l8-8"/><path d="M13.5 4.5a4.5 4.5 0 0 0 6 6l-2.5 2.5-6-6z"/>',
  actions: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
  finance: '<path d="M4 20V11M10 20V5M16 20v-7M3 20h18"/>',
  settings: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
};
const icon = (id) => `<svg class="ico" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[id] || ICONS.start}</svg>`;
const mainOf = (a) => a.guide || a.topics[0];

/** The home page: search, Start here, What's new, the areas with their guide and topics, the videos. */
function home({ title, intro, nav, lang, up }) {
  const u = ui(lang);
  const href = (rel) => up + rel.replace(/\.md$/, '.html');
  const start = nav.areas.find((a) => a.id === 'getting-started')?.guide;
  const whatsNew = nav.whatsNew;
  const tile = (a) => {
    const main = a.guide || a.topics[0];
    return `<li class="tile"><a href="${href(main.rel)}"><strong>${esc(a.name)}</strong><span>${[a.guide ? esc(u.guide) : '', a.topics.length ? esc(u.topicsN(a.topics.length)) : ''].filter(Boolean).join(' · ')}</span></a></li>`;
  };
  const groups = nav.sections.length ? nav.sections.map((s) => ({ name: s.name, areas: s.areas.filter((a) => a.id !== 'getting-started') })).filter((s) => s.areas.length)
    : [{ name: '', areas: nav.areas.filter((a) => a.id !== 'getting-started') }];
  const tiles = groups.map((s) => `${s.name ? `<h3 class="sec-title">${esc(s.name)}</h3>` : ''}<ul class="tiles">${s.areas.map(tile).join('')}</ul>`).join('');
  const vids = nav.videos.map((v) => `<li><a class="vcard" href="${href(v.rel)}#video"><span class="play" aria-hidden="true"></span><strong>${esc(v.name)}</strong></a></li>`).join('');
  return `<section class="hero">
  <h1>${esc(title)}</h1>
  ${intro}
  <div class="hero-search"><input class="q" type="search" placeholder="${esc(u.searchHelp)}" aria-label="${esc(u.searchHelp)}" data-results="hero-results" data-none="${esc(u.noResults)}"><ul id="hero-results" class="results" hidden></ul></div>
  <div class="cards">
    ${start ? `<a class="card start" href="${href(start.rel)}"><small>${esc(u.startHere)}</small><strong>${esc(start.title)}</strong><span>${esc(u.startText)}</span></a>` : ''}
    ${whatsNew ? `<a class="card" href="${href(whatsNew.rel)}"><small>${esc(whatsNew.small || `${u.release} ${CONFIG.current}`)}</small><strong>${esc(whatsNew.title)}</strong></a>` : ''}
  </div>
</section>
<h2 id="areas">${esc(u.areas)}</h2>
${tiles}
${vids ? `<h2 id="videos">${esc(u.videos)}</h2><ul class="vcards">${vids}</ul>` : ''}`;
}

/** The section menus under the header: a button per section opening its areas (guide link + topics) in a panel. */
function sectionMenus({ nav, rel, up, u }) {
  if (!nav.sections.length) return '';
  const href = (r) => up + r.replace(/\.md$/, '.html');
  const cur = (r) => (r === rel ? ' aria-current="page"' : '');
  return `<nav class="secnav" aria-label="${esc(u.sectionsNav)}"><ul>${nav.sections.map((s) => {
    const here = s.areas.some((a) => [a.guide, ...a.topics].some((i) => i && i.rel === rel)) || s.pages.some((p) => p.rel === rel);
    const cols = s.areas.map((a) => `<div class="mcol"><a class="mh" href="${href(mainOf(a).rel)}"${cur(mainOf(a).rel)}>${esc(a.name)}</a>${a.topics.length && a.guide ? `<ul>${a.topics.map((p) => `<li><a href="${href(p.rel)}"${cur(p.rel)}>${esc(p.title)}</a></li>`).join('')}</ul>` : ''}</div>`).join('')
      + (s.pages.length ? `<div class="mcol">${s.pages.map((p) => `<a class="mh" href="${href(p.rel)}"${cur(p.rel)}>${esc(p.title)}</a>`).join('')}</div>` : '');
    return `<li class="sm${here ? ' here' : ''}"><button type="button" aria-expanded="false" aria-controls="sm-${s.id}">${esc(s.name)}<svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button><div class="mega" id="sm-${s.id}" hidden><p class="mega-h">${icon(s.id)}${esc(s.name)}</p><div class="mcols" style="--cols:${Math.min(s.areas.length + (s.pages.length ? 1 : 0), 3)}">${cols}</div></div></li>`;
  }).join('')}</ul></nav>`;
}

// a stamp on the stylesheet and script links, so a browser loads the new ones after a change (GitHub Pages lets browsers keep files 10 min)
const ASSET_V = crypto.createHash("sha1").update(["site.css", "search.js", "site.js", "fonts/fonts.css"].map(f => fs.readFileSync(path.join(ROOT, "tools/site", f))).join("")).digest("hex").slice(0, 8);

const svg = (size, d) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const GLOBE = svg(18, '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>');
const CHEVRON = svg(12, '<path d="m6 9 6 6 6-6"/>');
const CHECK = svg(16, '<path d="m5 12 5 5 9-10"/>');

function page({ title, html, lang, version, rel, nav, meta, depth, updated }) {
  const up = '../'.repeat(depth);
  const u = ui(lang);
  const isHome = rel === 'index.md';
  const link = (i) => `<li><a href="${up}${i.rel.replace(/\.md$/, '.html')}"${i.rel === rel ? ' aria-current="page"' : ''}>${esc(i.title)}</a></li>`;
  const areaDetails = (a) => {
    const items = [a.guide, ...a.topics].filter(Boolean);
    const open = items.some((i) => i.rel === rel);
    return `<details${open ? ' open' : ''}><summary>${esc(a.name)}</summary><ul>${items.map(link).join('')}</ul></details>`;
  };
  const areaNav = nav.sections.length
    ? nav.sections.map((s) => `<div class="sec${s.areas.some((a) => [a.guide, ...a.topics].some((i) => i && i.rel === rel)) || s.pages.some((p) => p.rel === rel) ? ' here' : ''}"><p class="sec-title">${esc(s.name)}</p>${s.areas.map(areaDetails).join('')}${s.pages.length ? `<ul class="plain">${s.pages.map(link).join('')}</ul>` : ''}</div>`).join('')
    : nav.areas.map(areaDetails).join('');
  const langs = CONFIG.languages.map((l) => `<li><a href="${up}../${l}/${rel.replace(/\.md$/, '.html')}" lang="${l}" hreflang="${l}"${l === lang ? ' aria-current="true"' : ''}>${esc(ui(l).name)}${l === lang ? CHECK : ''}</a></li>`).join('');
  const banners = [meta.status === 'sample' ? `<p class="note">${esc(u.sample)}</p>` : '', meta.fallback ? `<p class="note">${esc(u.fallback)}</p>` : ''].join('');
  const onPage = isHome ? '' : toc(html, u);
  const foot = [LINKS.website && ext(LINKS.website, 'assetinsider.ai'), LINKS.demo && ext(LINKS.demo, u.demo), LINKS.contact && ext(LINKS.contact, u.contact),
    CONFIG.feedbackUrl && ext(CONFIG.feedbackUrl, u.report), LINKS.privacy && ext(LINKS.privacy, u.privacy), LINKS.cookies && ext(LINKS.cookies, u.cookies)].filter(Boolean).map((a) => `<li>${a}</li>`).join('');
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} – Asset Insider ${esc(version)}</title>
<link rel="icon" type="image/png" href="${up}../../assets/icon.png">
<link rel="apple-touch-icon" href="${up}../../assets/icon.png">
<meta name="theme-color" content="#0f2f4f">
<link rel="stylesheet" href="${up}../../assets/fonts/fonts.css?v=${ASSET_V}">
<link rel="stylesheet" href="${up}../../assets/site.css?v=${ASSET_V}">
<link rel="alternate" type="text/markdown" href="${esc(path.posix.basename(rel))}">
</head>
<body class="${isHome ? 'home' : 'doc'}${nav.sections.length ? ' sectioned' : ''}">
<a class="skip" href="#content">${esc(u.skip)}</a>
<header class="top">
  <button class="menu" type="button" aria-expanded="false" aria-controls="nav">${esc(u.menu)}</button>
  <a class="brand" href="${up}index.html" aria-label="Asset Insider – ${esc(u.home)}" title="${esc(u.home)}"><img src="${up}../../assets/logo.png" alt="Asset Insider" width="215" height="24"></a>
  <div class="tools">
    <div class="top-search"><input class="q" type="search" placeholder="${esc(u.searchHelp)}" aria-label="${esc(u.searchHelp)}" data-results="top-results" data-none="${esc(u.noResults)}"><ul id="top-results" class="results" hidden></ul></div>
    <nav class="lang" aria-label="${esc(u.language)}"><button type="button" aria-expanded="false" aria-controls="lang-list" aria-label="${esc(u.language)}: ${esc(u.name)}">${GLOBE}<span class="lname">${esc(u.name)}</span><span class="lcode">${lang.toUpperCase()}</span>${CHEVRON}</button><ul id="lang-list" class="lang-list" hidden>${langs}</ul></nav>
  </div>
</header>
${sectionMenus({ nav, rel, up, u })}
<div class="wrap">
<aside id="nav">
  <input class="q" type="search" placeholder="${esc(u.search)}" aria-label="${esc(u.search)}" data-results="results" title="/" data-none="${esc(u.noResults)}">
  <ul id="results" class="results" hidden></ul>
  <nav aria-label="${esc(u.areas)}">${areaNav}
  ${nav.pages.length ? `<details${nav.pages.some((p) => p.rel === rel) ? ' open' : ''}><summary>${esc(u.more)}</summary><ul>${nav.pages.map(link).join('')}</ul></details>` : ''}</nav>
</aside>
<main id="content" tabindex="-1">
${banners}${isHome ? '' : `<h1>${esc(title)}</h1>\n`}${isHome ? home({ title, intro: (html.match(/<p>[\s\S]*?<\/p>/) || [""])[0], nav, lang, up }) : html}
<div class="page-foot">${[updated ? `${esc(u.updated)} <time datetime="${updated}">${esc(longDate(updated, lang))}</time>` : '',
    CONFIG.feedbackUrl ? ext(CONFIG.feedbackUrl, u.report) : ''].filter(Boolean).join(' · ')}</div>
</main>
${onPage}
</div>
<footer class="site-foot">
  <div class="inner"><a class="foot-brand" href="${up}index.html"><img src="${up}../../assets/icon.png" alt="" width="28" height="28"> Asset Insider</a><ul>${foot}</ul><p>© ${new Date().getUTCFullYear()} Asset Insider</p></div>
</footer>
<div class="zoom" hidden role="dialog" aria-label="${esc(u.close)}"><button type="button" aria-label="${esc(u.close)}">✕</button><img alt=""></div>
<script src="${up}../../assets/search.js?v=${ASSET_V}"></script>
<script src="${up}../../assets/site.js?v=${ASSET_V}"></script>
</body>
</html>
`;
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
for (const f of ['site.css', 'search.js', 'site.js', 'logo.png', 'icon.png']) fs.copyFileSync(path.join(ROOT, 'tools/site', f), path.join(OUT, 'assets', f));
fs.cpSync(path.join(ROOT, 'tools/site/fonts'), path.join(OUT, 'assets/fonts'), { recursive: true }); // Source Sans Pro, the assetinsider.ai font (make-fonts.mjs)

const list = trees();
const versions = list.map((t) => t.version).reverse();
const latest = (list.filter((t) => t.frozen).pop() || list[list.length - 1]).version;
let count = 0;

// change history (history/, outside the releases): <lang>.json for the app, and one page for the site in every release folder
const history = {}; // per language, newest first
for (const lang of CONFIG.languages) {
  history[lang] = historyVersions().map((v) => {
    const own = path.join(HISTORY_DIR, v, lang + '.md');
    const e = parseHistory(readText(fs.existsSync(own) ? own : path.join(HISTORY_DIR, v, CONFIG.master + '.md')));
    return fs.existsSync(own) ? e : { ...e, fallback: CONFIG.master };
  });
}
fs.mkdirSync(path.join(OUT, 'history'), { recursive: true });
for (const lang of CONFIG.languages) fs.writeFileSync(path.join(OUT, 'history', lang + '.json'), JSON.stringify({ lang, entries: history[lang] }), 'utf8');
if (fs.existsSync(path.join(HISTORY_DIR, 'media'))) fs.cpSync(path.join(HISTORY_DIR, 'media'), path.join(OUT, 'history/media'), { recursive: true });
function historyPage(lang) {
  const h = HISTORY_UI[lang] || HISTORY_UI.en;
  const list = (e, k) => '**' + h[k] + '**\n\n' + e.changes.filter((c) => c.type === k).map((c) => '- *' + areaName(c.area, lang) + '* – ' + c.text).join('\n') + '\n';
  return h.intro + '\n\n' + history[lang].map((e) => [
    '## ' + e.title + ' {#v' + e.version.replace(/\./g, '-') + '}\n', '*' + longDate(e.date, lang) + (e.title.includes(e.version) ? '' : ' · ' + h.version + ' ' + e.version) + '*\n', e.summary + '\n',
    ...HISTORY_TYPES.filter((k) => e.changes.some((c) => c.type === k)).map((k) => list(e, k)),
  ].join('\n')).join('\n');
}

/** The same page for the site, as What's new in the app: search, area, types, a card per version (site.js filters; without scripts the cards still open and close). */
function historyHtml(lang) {
  const h = HISTORY_UI[lang] || HISTORY_UI.en;
  const inline = (x) => marked.parseInline(x).replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener"');
  const all = history[lang].flatMap((e) => e.changes);
  const areas = (CONFIG.areas || []).filter((id) => all.some((c) => c.area === id));
  const count = (list, k) => list.filter((c) => c.type === k).length;
  const types = HISTORY_TYPES.filter((k) => count(all, k));
  const tools = `<div class="wn-tools" data-expand="${esc(h.expand)}" data-collapse="${esc(h.collapse)}" hidden>
<div class="wn-row"><input class="wn-q" type="search" placeholder="${esc(h.search)}" aria-label="${esc(h.search)}"><select class="wn-area" aria-label="${esc(h.area)}"><option value="">${esc(h.allAreas)}</option>${areas.map((id) => `<option value="${id}">${esc(areaName(id, lang))}</option>`).join('')}</select></div>
<div class="wn-row"><div class="wn-types" role="group" aria-label="${esc(h.types)}">${types.map((k) => `<button type="button" class="wn-chip" data-type="${k}" aria-pressed="false">${esc(h[k])} · <span>${count(all, k)}</span></button>`).join('')}</div><button type="button" class="wn-link wn-clear" hidden>${esc(h.clear)}</button><button type="button" class="wn-link wn-all">${esc(h.expand)}</button></div>
</div>`;
  const card = (e, i) => {
    const kinds = HISTORY_TYPES.filter((k) => count(e.changes, k));
    return `<details class="wn"${i ? '' : ' open'}>
<summary><h2 id="v${e.version.replace(/\./g, '-')}">${esc(e.title)} <a class="anchor" href="#v${e.version.replace(/\./g, '-')}" aria-hidden="true" tabindex="-1">#</a></h2><p class="wn-sub"><time datetime="${e.date}">${esc(longDate(e.date, lang))}</time> · <span class="wn-counts">${kinds.map((k, n) => `<span data-type="${k}"${n === kinds.length - 1 ? ' class="last"' : ''}>${esc(h[k])}: <b>${count(e.changes, k)}</b></span>`).join('')}</span> · ${esc(h.version)} ${esc(e.version)}</p></summary>
<div class="wn-body">${e.fallback ? `<p class="note">${esc(ui(lang).fallback)}</p>` : ''}<p class="wn-about">${inline(e.summary)}</p>
${kinds.map((k) => `<section class="wn-kind ${k}" data-type="${k}"><h3>${esc(h[k])}</h3><ul>${e.changes.filter((c) => c.type === k).map((c) => `<li data-area="${c.area}"><span class="wn-in">${esc(areaName(c.area, lang))}</span><span>${inline(c.text)}</span></li>`).join('')}</ul></section>`).join('\n')}</div>
</details>`;
  };
  return `<p>${inline(h.intro)}</p>\n${tools}\n<p class="wn-none" role="status"></p>\n<div class="wn-list" data-none="${esc(h.none)}">${history[lang].map(card).join('\n')}</div>`;
}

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
      topics: docs.filter((d) => d.kind === 'topic').sort(sort).map((d) => ({ rel: d.rel, title: d.meta.title, area: d.meta.area })),
      guides: docs.filter((d) => d.kind === 'guide' && d.rel.endsWith('/index.md')).sort(sort).map((d) => ({ rel: d.rel, title: d.meta.title, area: d.meta.area })),
      pages: docs.filter((d) => d.kind === 'page' && d.rel !== 'index.md').sort(sort).map((d) => ({ rel: d.rel, title: d.meta.title })),
    };
    // the sidebar and the home page: per area (docs.json order) its guide and its topics A to Z in this language; topics without an area under More
    const byTitle = (a, b) => a.title.localeCompare(b.title, lang);
    nav.areas = (CONFIG.areas || []).map((id) => ({ id, name: areaName(id, lang), guide: nav.guides.find((g) => g.area === id), topics: nav.topics.filter((p) => p.area === id).sort(byTitle) }))
      .filter((a) => a.guide || a.topics.length);
    nav.pages = [...nav.pages, ...nav.topics.filter((p) => !(CONFIG.areas || []).includes(p.area)).sort(byTitle)];
    const hist = history[lang].length && !docs.some((d) => d.rel === 'history.md') ? { rel: 'history.md', title: (HISTORY_UI[lang] || HISTORY_UI.en).title } : null;
    if (hist) nav.pages = [hist, ...nav.pages.filter((p) => p.rel !== 'whats-new.md' || docs.find((d) => d.rel === p.rel).meta.status !== 'sample')]; // a sample page never stands next to the real one
    // sections (docs.json, as the app's menu): a heading over their areas, plus pages such as What's new; pages in no section stay under More
    nav.sections = (CONFIG.sections || []).map((s) => ({ id: s.id, name: s.names?.[lang] || s.names?.en || s.id,
      areas: s.areas.map((id) => nav.areas.find((a) => a.id === id)).filter(Boolean),
      pages: (s.pages || []).map((r) => nav.pages.find((p) => p.rel === r)).filter(Boolean) })).filter((s) => s.areas.length || s.pages.length);
    const inSection = new Set(nav.sections.flatMap((s) => s.pages.map((p) => p.rel)));
    nav.pages = nav.pages.filter((p) => !inSection.has(p.rel));
    nav.whatsNew = hist ? { rel: hist.rel, title: hist.title, small: history[lang][0].title } : docs.find((d) => d.rel === 'whats-new.md') && { rel: 'whats-new.md', title: docs.find((d) => d.rel === 'whats-new.md').meta.title };
    nav.videos = docs.filter((d) => d.kind === 'guide' && /\]\(video\/[^)]+\.(webm|mp4)\)/.test(d.body))
      .map((d) => ({ rel: d.rel, name: d.meta.area ? areaName(d.meta.area, lang) : d.meta.title })).sort((a, b) => a.name.localeCompare(b.name, lang));
    if (hist) { // built into each release folder, so it opens inside that release's menu; not in catalog.json or the search index
      const body = historyPage(lang);
      fs.writeFileSync(path.join(out, hist.rel), stringify({ title: hist.title }, body), 'utf8');
      fs.writeFileSync(path.join(out, 'history.html'), page({ title: hist.title, html: historyHtml(lang), lang, version: t.version, rel: hist.rel, nav, meta: {}, depth: 0, updated: history[lang][0].date }), 'utf8');
      count++;
    }
    const index = [], linkIds = {}, keyPages = {};
    for (const d of docs) {
      const depth = d.rel.split('/').length - 1;
      fs.writeFileSync(path.join(out, d.rel.replace(/\.md$/, '.html')),
        page({ title: d.meta.title, html: videos(render(d.body), { lang, hasFile: (src) => fs.existsSync(path.join(out, path.posix.dirname(d.rel), src)) }), lang, version: t.version, rel: d.rel, nav, meta: d.meta, depth, updated: d.updated }), 'utf8');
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
        if (text || b.id) index.push({ page: d.rel.replace(/\.md$/, ''), key, kind: d.kind, title: d.meta.title, section: b.id ? stripMd(b.text) : '', anchor: b.id, text });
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
