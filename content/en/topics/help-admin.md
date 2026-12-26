---
title: Help administration
keys: [help-admin]
area: administration
order: 20
---

On the **Help administration** page, administrators adapt Asset Insider's help to their organisation: they add their own links and texts, change or hide Asset Insider topics, and check that the help still fits after an upgrade. Everyone in the organisation sees the result in the Help pane and the Help Center.

Open it in **Help and Support → Help administration**. The page is for Asset Insider managers.

## Links {#links}

The **Links** tab lists the help rows of your organisation next to the Asset Insider links (**Source**: *Your organisation* or *Asset Insider*).

Each row has a **Kind**:

- **Link** – an extra link in Help, for example your own procedure or a training video. **Link type** (Guide, Video, Document, Procedure, Link) sets its icon.
- **Topic note** – your text above the Asset Insider topic.
- **Topic replacement** – your text instead of the Asset Insider topic.
- **Hide topic** – the Asset Insider topic is not shown.

**Help keys** say where a row shows: table logical names or page keys, comma separated (for example `ai_workorder, maintenance-plan`). **Audience**, **Language** and **Order** narrow it down further. Notes are written in Markdown.

Buttons:

- **New** – a new help link.
- **Edit** – change the selected row.
- **Override** – replace the selected Asset Insider link with your own row. With **Also show standard**, users see both.
- **Deactivate** / **Activate** – hide a row from users or show it again. Rows are never deleted from this page.

### Move help to another environment {#export-import}

- **Export** downloads all rows of your organisation, or the ticked ones, as a `.zip` file.
- **Import** reads such a file from another environment and shows a preview first: each row is **New**, **Changed**, **Same** or **Only in this environment**. Choose **Import all** or **Import ticked**.

Import adds and updates rows. It never deletes, so rows that are only in this environment stay. Your topics and copies travel with their pictures.

Write and change help in one environment, normally development, and import it into the others: an import overwrites changes made there to the same rows.

## Topics {#topics}

The **Topics** tab lists every help key with its Asset Insider topic and what your organisation added to it: your own topics, notes, replacements, hidden topics, links.

### Write your own topic {#new-topic}

For a table or page that has no Asset Insider topic, for example one built for your organisation:

1. Choose **New topic**.
2. Enter the **Title** and the **Help keys**: the table's logical name or the page's key.
3. Choose the **Language**. **All** shows the topic to everyone; for a translation, write one topic per language.
4. If you want, choose an **Area**: the topic then shows in that area of the Help Center. Without one it shows under **Your organisation**.
5. Write the text in **Note**, in Markdown. **Insert picture** adds a picture and **Preview** shows the result.
6. Choose **Save**.

Users see the topic when they choose **Help** on that table or page, in the Help Center and in its search. To change it later, select it and choose **Edit topic**; **Deactivate** stops showing it in every language.

### Change an Asset Insider topic {#edit-copy}

To change the text of an Asset Insider topic for your organisation, select it and choose **Edit a copy**. The editor opens with the topic's current text; **Preview** shows how users will see it, and **Insert picture** uploads a picture (PNG, JPG, GIF or SVG, up to 10 MB). Your copy is shown instead of the Asset Insider page.

**Reset** shows the standard page again: your copy is deactivated.

## Docs {#docs}

The **Docs** tab shows where the help comes from:

- **Docs site** – the site the topics are read from, and whether it can be reached in each language.
- **Release in use** – the help release users see, normally the **Installed release** of Asset Insider.
- **Settings (ai_setting)** – settings that change these defaults, if any.

## Warnings {#warnings}

The **Warnings** tab lists what needs a look, most often after an upgrade:

- **Copy out of date** – the Asset Insider page changed after your copy was made. Open it to compare, then **Edit the copy**, **Mark as reviewed** or **Reset** it.
- **Core link removed** / **Core link changed** – an Asset Insider link you overrode is gone or changed. Check that your row still fits.
- **Topic not in this release** – a row points to a topic this release doesn't have.
- **Table without a topic** – a table in the site map, or a table of your organisation in the app, has no help. Open the row to write a topic.
- **Missing translation** – a topic or link exists only in English.
- **Field without help** – a column on a form has no description, so its field shows no help.

## Guides {#guides}

- [Administration guide](../guides/administration/index.md){#help-admin-administration-guide}
