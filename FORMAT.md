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
  <lang>/glossary.md               the words of the app, one section per term
  <lang>/snippets/<name>.md        reusable text, pulled into pages (§ Snippets); not a page of its own
  media/                           language-neutral images, diagrams and short videos (mp4)
redirects.json                     moved or renamed pages (§ Redirects)
history/<solution version>/<lang>.md  what a released version delivered and fixed (§ Change history); never frozen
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
| `/<version>/<lang>/search-index.json` | search index: one entry per section (key, title, anchor, the whole text without Markdown) |
| `/<version>/<lang>/keys.json` | help key → page (`{"ai_workorder": "topics/ai_workorder.md"}`), every key of every topic – how the Help pane finds a key that is not the file name |
| `/<version>/<lang>/catalog.json` | the topics, guides and other pages with title, `area` and `order` – the app's Help Center builds its area tiles from it |
| `/<version>/<lang>/links.json` | core link ids (`{#id}`) of that release and language, for customer overrides in the app |
| `/history/<lang>.json` | the change history, newest first – what the app's What's new page reads |
| `/<version>/<lang>/history.html` | the change history as a web page, titled *What's new*: the same list, search and filters as in the app |
| `/latest/…` | the newest frozen release (the current one until the first freeze) – for links outside the app |

## Topic file

```markdown
---
title: Work orders
keys: [ai_workorder]
order: 10
---

A work order records work to be done on an asset. Open them from **Maintenance → Work Orders**.

## What it is for {#purpose}

Text, lists, links, images: ![Approval bar](img/ai_workorder-approval.png). All sections: Topic structure below.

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
  - `shape: setup` – a setup topic with the short structure (see Topic structure).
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

## Snippets

Text that several pages share (a warning, a standard step) lives once in `snippets/<name>.md` and is pulled into a page with a
line of its own:

```markdown
<!-- include: deactivate-not-delete -->
```

- The snippet has front matter with a `title` (what it is for) and is translated like a page; a language without it takes the English one.
- Write its links relative to `snippets/` (`../topics/ai_asset.md`): the build rewrites them for each page.
- No link ids `{#…}` and no includes inside a snippet. The build expands the snippet in the HTML **and** in the published Markdown
  the app reads; the check tests its links inside every page that uses it.

## Redirects

When a page moves or a topic is renamed, add the old path to `redirects.json` (paths inside a language folder):

```json
{ "topics/ai_oldname.md": "topics/ai_newname.md" }
```

The old web address forwards to the new page, the old Markdown address serves the new page, and an old help key in `keys.json`
finds it. The check refuses a redirect whose old page still exists, whose target is missing, or that points to another redirect.

## Page footer and link check

- Every web page ends with **Last updated** (the date of the file's last commit, from git) and **Report a problem** (the Customer
  Portal, `feedbackUrl` in `docs.json`).
- `tools/check-links.mjs` tries every external link and the Customer Portal; it runs weekly in GitHub Actions (`links.yml`, also by
  hand) and fails on a broken link, so GitHub sends a notice.

## Topic structure

A **topic** explains the functionality: what it is for in the business and how it works. A **guide** shows how to do it, step by step.
Every topic has the same sections, in this order (`npm run check` fails otherwise):

| Section | Id | Answers |
|---|---|---|
| intro (no heading) | – | one sentence: what it is, and where to open it |
| **What it is for** | `purpose` | which business need it covers, and what goes wrong without it |
| **When to use it** | `use-cases` | 2–5 use cases from daily work (**bold name** – who, what happens, what they get); when to use something else instead; a link to the guide |
| **How it works** | `how-it-works` | where the records come from, the stages or parts, in order; `###` per part |
| **What it changes** | `effects` | what happens to assets, stock, costs, people and other records, and when – also what happens by itself |
| **Who does what** | `roles` | a table: roles (by the app's names) and what they do |
| **In detail: …** | any | one or more: every field, choice, status, rule, calculation, automatic action and view, one `###` each |
| **Guides** | `guides` | links to the guides |

- **In detail** has the depth of [Maintenance Plans](content/en/topics/maintenance-plan.md): for each field or rule what it means, when
  to use it, what it does elsewhere, when it is required, filled in or locked, and an example where it helps. Group the entries by the
  form's sections or the job ("In detail: assignment and dates"). Don't repeat a field's label as its explanation.
- **Setup topics** (lists that other screens pick from) carry `shape: setup` in the front matter and are shorter: intro, **What it is
  for** (`purpose`), **What it affects** (`effects`), **In detail: …**, **Guides**.
- **No numbered steps** in a topic: link to the guide's chapter instead. If the guide doesn't have the step, add it there.
- **Facts from the app, not from memory:** fields and choices from `tools/help/table-brief.mjs`, flows, rules and roles from
  `tools/help/logic-brief.mjs` (Asset Insider repo). What can't be confirmed stays out, or gets a `<!-- CHECK: … -->` comment.
- **Rewriting a topic loses nothing:** the existing rules and every `{#id}` stay (`tools/help/topic-diff.mjs` in the Asset Insider repo
  lists what is missing). An existing section keeps its id when it becomes one of the sections above or a `###`.
- **Use cases** are typical, not a customer's: UPS, laptops, vehicles, buildings; no real company or person.

## Writing style

- **Who reads it:** a user in the middle of a task. In a guide, start with what the step is for, in one or two
  sentences, then how. A topic is for someone who wants to understand the functionality (see Topic structure).
- **Short and plain:** short sentences, everyday words, active voice ("Select **Save**", not "Save should be selected"). One idea
  per paragraph; lists for steps and options.
- **Address the reader as "you".** Steps are imperative: "Open the asset. Select **Move**."
- **The app's words, exactly:** buttons, tabs, fields and menu paths in **bold**, as the app shows them (**Maintenance → Work
  Orders**). Use the terms of the [glossary](content/en/glossary.md); say **person / people**, never "contact".
- **Sentence case** for titles and headings ("Work order templates"), except names of screens the app writes otherwise.
- **No promises and no internals:** describe what the app does today; no table or column names, no code, nothing
  customer-specific (this repository is public).
- **Pictures** only where text is not enough, cropped to the part that matters, with alt text; the screenshot in the language of
  the page.
- **Links** to the topic of every other screen you mention, on first mention.
- **Translations** keep the meaning, not the word order; the app's own Bulgarian / Spanish labels win over a better word.

## Guide file

As a topic, without `keys`; `title` required, `area` (the Help Center area id, e.g. `maintenance`) recommended. Chapters as `##`
headings or as extra `.md` files in the guide folder. A Word or PDF guide can sit in the folder; it opens as a link.

## Translations

1. `node tools/translations.mjs export bg out/bg` – copies the English files that are missing or outdated in Bulgarian to `out/bg`,
   with `source-hash` already in the front matter.
2. The translator changes the text only (front matter, ids `{#…}`, link targets and image paths stay).
3. `node tools/translations.mjs import bg out/bg` – copies them back into `content/bg`.

`tools/check-docs.mjs` lists missing and outdated translations (warnings; errors with `--strict`, used at the release freeze).

## Change history

What every released version delivered and fixed, one file per version and language: `history/<solution version>/<lang>.md`, for
example `history/20271.0.2.0/en.md`. It lies outside the release folders, so a later correction or a hotfix reaches everyone. The
app shows a user the entries up to the version installed in their environment.

```markdown
---
title: Asset Insider 27.1.2
version: 20271.0.2.0
release: 27.1
hotfix: 2
date: 2026-12-13
---

Two or three sentences: what the version is about.

## New {#new}

- (maintenance) **Complete a task** from the task list: select one task and choose **Complete**.

## Fixed {#fixed}

- (approvals) Deactivated approvers no longer receive approval requests.
```

- **Sections** `new`, `improved`, `fixed`, `removed`, in that order; an empty one is left out. The heading is translated, the id is not.
- **A change is one line:** `- (area) text`, the area one of `docs.json` `areas`. A link to a topic is written from the language folder
  (`topics/ai_workorder.md`), a picture as `../../history/media/<name>.png` (the file in `history/media/`).
- **The title is *Asset Insider* and the short version**: 27.1, 27.1.1, 27.1.2 (release and the third number of the solution version; the check
  compares it). The full number stands in small text. Neither title nor summary names a hotfix; `hotfix:` in the head is for the tools only.
- **Only what a user can notice**, in their words. No client names, issue or record numbers, internal names or security details.
- **Add an entry when the version is released**, never before: administrators see the newest entry as an available version. The source is
  the approved release note in the Asset Insider repo (`tools/help/whats-new-to-docs.mjs … --history`).
- **Translations** have the same changes in the same order; then run `node tools/translations.mjs stamp-history`.

## Release freeze

`node tools/cut-docs-release.mjs 27.3` – runs the strict check, copies `content/` to `releases/<current>/` and sets `docs.json`
"current" to `27.3`. Old release folders stay published while a customer still runs that release.
