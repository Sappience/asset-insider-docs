# Format of topics and guides

This repository holds the public help of Asset Insider: **help topics** (one per screen, opened by the Help button in the app) and
**user guides** (business processes across screens). English is the master; Bulgarian and Spanish are translations.

## Layout

```
docs.json                          current release (the one `content/` is written for), languages, site URL
content/                           work in progress for the current release (docs.json "current")
  <lang>/index.md                  start page of the language
  <lang>/topics/<help key>.md      help topic – help key = table logical name (ai_workorder) or gen page key (maintenance-plan)
  <lang>/topics/img/…              screenshots of the topics (in that language's UI)
  <lang>/guides/<guide>/index.md   user guide; more chapters as extra .md files in the same folder
  <lang>/guides/<guide>/img/…      the guide's screenshots
  <lang>/whats-new.md              what's new in the release
  media/                           language-neutral images, diagrams and short videos (mp4)
releases/<version>/                frozen copy of content/ at the release freeze (tools/cut-docs-release.mjs); never edited after
tools/                             build, check, translation and release scripts
```

A missing translation or screenshot falls back to English, in the site and in the app. Never an empty page.

## Site addresses

The build publishes every frozen release and the current one:

| Address | What |
|---|---|
| `/<version>/<lang>/topics/<key>.md` | the topic as Markdown – what the app's Help pane reads |
| `/<version>/<lang>/topics/<key>.html` | the same topic as a web page |
| `/<version>/<lang>/search-index.json` | search index: one entry per section (key, title, anchor, text) |
| `/<version>/<lang>/keys.json` | help key → page (`{"ai_workorder": "topics/ai_workorder.md"}`), every key of every topic – how the Help pane finds a key that is not the file name |
| `/<version>/<lang>/catalog.json` | the topics, guides and other pages with title, `area` and `order` – the app's Help Center builds its area tiles from it |
| `/<version>/<lang>/links.json` | core link ids (`{#id}`) of that release and language, for customer overrides in the app |
| `/latest/…` | the newest frozen release (the current one until the first freeze) – for links outside the app |

## Topic file

```markdown
---
title: Work orders
keys: [ai_workorder]
order: 10
---

One or two sentences: what this screen is for.

## Approvals {#approvals}

Text, lists, links, images: ![Approval bar](img/ai_workorder-approval.png)

## Guides

- [Work orders guide](../guides/work-orders/index.md){#workorder-guide}
```

- **Front matter** (between `---` lines, `name: value`, lists as `[a, b]`):
  - `title` – required.
  - `keys` – required in topics: the help keys that open this topic. The first one is the file name. Every key must exist in
    `tools/help-keys.json` (generated from the solution by `tools/help/inventory.mjs --docs` in the Asset Insider repo).
  - `area` – the Help Center area, one of the ids in `docs.json` `areas` (`maintenance`, `maintenance-plans`, `criticality`, …). Not
    translated: a translation without it takes the English page's. Without an area the Help Center lists the page under "More help".
  - `order` – optional, sort order in lists.
  - `status: sample` – a placeholder; the site shows a banner.
  - `source-hash` – **translations only**: the hash of the English text it was translated from (set by `tools/translations.mjs`).
- **Sections:** each `##` heading is a section the Help pane can open directly (`ai_workorder#approvals`). Give it a fixed id with
  `{#id}` (lowercase, `a-z 0-9 -`), so links survive a changed heading and a translation keeps the same anchor.
- **Core links:** a link that a customer may replace in the app carries an id after it: `[text](url){#id}`. Ids are unique within a
  release and language and stay the same in all languages.
- **Links:** relative links between pages (`../guides/work-orders/index.md`); the site turns `.md` into `.html`. External links
  start with `https://`.
- **Images:** next to the page, in `img/`; alt text always. Videos: short clips as mp4 in `media/`, longer ones as a YouTube / Stream
  link.
- **Not here:** nothing customer-specific or confidential – this repository and its site are public. Customer help lives in the
  customer's own storage and reaches the app as links (`ai_helplink`).

## Guide file

As a topic, without `keys`; `title` required, `area` (the Help Center area id, e.g. `maintenance`) recommended. Chapters as `##`
headings or as extra `.md` files in the guide folder. A Word or PDF guide can sit in the folder; it opens as a link.

## Translations

1. `node tools/translations.mjs export bg out/bg` – copies the English files that are missing or outdated in Bulgarian to `out/bg`,
   with `source-hash` already in the front matter.
2. The translator changes the text only (front matter, ids `{#…}`, link targets and image paths stay).
3. `node tools/translations.mjs import bg out/bg` – copies them back into `content/bg`.

`tools/check-docs.mjs` lists missing and outdated translations (warnings; errors with `--strict`, used at the release freeze).

## Release freeze

`node tools/cut-docs-release.mjs 27.3` – runs the strict check, copies `content/` to `releases/<current>/` and sets `docs.json`
"current" to `27.3`. Old release folders stay published while a customer still runs that release.
