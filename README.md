# Asset Insider help

Public help topics and user guides for **Asset Insider**, the asset management app on Microsoft Dataverse.
The **Help** button in the app opens the topic of the current screen from this site, in the user's language (English, Bulgarian, Spanish).

- Site: https://sappience.github.io/asset-insider-docs/ (docs.assetinsider.ai once the domain is set up)
- How to write a topic or guide: [FORMAT.md](FORMAT.md)

## Work on the docs

```
npm ci
node tools/check-docs.mjs        # format, help keys, links, images, translations
node tools/build.mjs             # site into _site/
node tools/serve.mjs             # preview on http://localhost:4000/
```

Every push and pull request runs the check and the build; a push to `main` publishes the site (GitHub Pages).

| Tool | What it does |
|---|---|
| `tools/check-docs.mjs [--strict] [--all]` | checks content (strict: open translations are errors) |
| `tools/build.mjs` | builds the site: HTML, Markdown for the app, search index, link ids per release and language |
| `tools/translations.mjs status \| export \| import \| stamp` | translation round trip, English is the master |
| `tools/cut-docs-release.mjs <next>` | release freeze: `content/` → `releases/<current>/` |
| `tools/help-keys.json` | valid help keys (tables and gen pages), generated in the Asset Insider repo |

This repository is public: nothing customer-specific or confidential goes here.
