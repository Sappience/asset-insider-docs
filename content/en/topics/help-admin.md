---
title: Help administration
keys: [help-admin]
area: administration
order: 20
---

On the **Help administration** page, administrators adapt Asset Insider's help to their organisation: they add their own links and texts, change or hide Asset Insider topics, tell users what a new version of the organisation's own solution brings, and check that the help still fits after an upgrade. Everyone in the organisation sees the result in the Help pane and the Help Center.

Open it in **Help and Support → Help administration**.

## What it is for {#purpose}

The Asset Insider help explains how the app works. It can't know how your organisation works: who to call, which form to attach, what you call things. On this page you add that to the same help people already open, so they find both in one place. After an upgrade the page also tells you which of your own texts need another look.

## When to use it {#use-cases}

- **Your own procedure next to the screen** – a [link](#links) to the company's rules for buying laptops, shown where people request assets.
- **One remark on a topic** – a topic note says that vehicles are requested through the fleet team. The Asset Insider text below it stays up to date.
- **A page of your own** – your organisation has added a table for keys and access cards. You [write its topic](#new-topic), and Help works there too.
- **Different words** – the text has to follow your own process. You [edit a copy](#edit-copy) of the topic.
- **A new version of your own solution** – you write a [release note](#releases), and users see in **What's new** what it brings and fixes.
- **After an upgrade** – you go through the [warnings](#warnings) and adapt what no longer fits.

Prefer a note to a copy where you can: a copy doesn't get the corrections Asset Insider makes later.

How to do it, step by step: [Administration guide](../guides/administration/index.md#help).

## How it works {#start}

### What you start with {#built-in}

A new installation has no help rows of its own, and there is nothing to set up. The Asset Insider topics and links you see on the **Links** and **Topics** tabs are not records in your environment: the page reads them from the docs site each time it opens, for the release you have installed.

- Corrections to the Asset Insider help reach you without an import.
- A row is created in your environment only when you add or change something: a link, a note, your own topic, a copy or a hidden topic. The page shows both lists together.
- If the docs site can't be reached, the Asset Insider topics and links are missing until it can. Your own rows stay in your environment.

### The five tabs {#tabs}

| Tab | For |
|---|---|
| [**Links**](#links) | extra links, notes, replacements and hidden topics, and moving them to another environment |
| [**Topics**](#topics) | your own topics and changed copies |
| [**Release notes**](#releases) | what the versions of your own solutions bring and fix |
| [**Docs**](#docs) | where the help comes from |
| [**Warnings**](#warnings) | what needs a look |

## What it changes {#effects}

- Everyone in the organisation sees the result in the Help pane and the Help Center, except where **Audience** or **Language** narrows it down.
- Only help changes. Records, forms and what people may do stay as they are.
- Your rows stay when Asset Insider is upgraded; the Asset Insider topics around them follow the new release.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Asset Insider Manager** | opens this page; adds and changes links, notes and topics |
| Everyone else | reads the help |

The page is for Asset Insider managers.

## In detail: links {#links}

The **Links** tab lists the help rows of your organisation next to the Asset Insider links (**Source**: *Your organisation* or *Asset Insider*).

### Kind {#kind}

Each row has a **Kind**:

- **Link** – an extra link in Help, for example your own procedure or a training video. **Link type** (Guide, Video, Document, Procedure, Link) sets its icon.
- **Topic note** – your text above the Asset Insider topic.
- **Topic replacement** – your text instead of the Asset Insider topic.
- **Hide topic** – the Asset Insider topic is not shown.

### Help keys and audience {#help-keys}

**Help keys** say where a row shows: table logical names or page keys, comma separated (for example `ai_workorder, maintenance-plan`). **Audience**, **Language** and **Order** narrow it down further. Notes are written in Markdown.

### Buttons {#link-buttons}

- **New** – a new help link.
- **Edit** – change the selected row.
- **Override** – replace the selected Asset Insider link with your own row. With **Also show standard**, users see both.
- **Deactivate** / **Activate** – hide a row from users or show it again. Rows are never deleted from this page.

### Move help to another environment {#export-import}

- **Export** downloads all rows of your organisation, or the ticked ones, as a `.zip` file.
- **Import** reads such a file from another environment and shows a preview first: each row is **New**, **Changed**, **Same** or **Only in this environment**. Choose **Import all** or **Import ticked**.

Import adds and updates rows. It never deletes, so rows that are only in this environment stay. Your topics, copies and release notes travel with their pictures. On the **Release notes** tab, **Export** downloads only the release notes, all or the ticked ones.

Write and change help in one environment, normally development, and import it into the others: an import overwrites changes made there to the same rows.

## In detail: topics {#topics}

The **Topics** tab lists every help key with its Asset Insider topic and what your organisation added to it: your own topics, notes, replacements, hidden topics, links.

### Write your own topic {#new-topic}

For a table or page that has no Asset Insider topic, for example one built for your organisation, you write one with **New topic**. It has:

- a **Title** and the **Help keys**: the table's logical name or the page's key;
- a **Language**. **All** shows the topic to everyone; for a translation, write one topic per language;
- an **Area**, if you want: the topic then shows in that area of the Help Center. Without one it shows under **Your organisation**;
- the text in **Note**, in Markdown. **Insert picture** adds a picture and **Preview** shows the result.

Users see the topic when they choose **Help** on that table or page, in the Help Center and in its search. To change it later, select it and choose **Edit topic**; **Deactivate** stops showing it in every language.

### Change an Asset Insider topic {#edit-copy}

To change the text of an Asset Insider topic for your organisation, select it and choose **Edit a copy**. The editor opens with the topic's current text; **Preview** shows how users will see it, and **Insert picture** uploads a picture (PNG, JPG, GIF or SVG, up to 10 MB). Your copy is shown instead of the Asset Insider page.

**Reset** shows the standard page again: your copy is deactivated.

Steps: [Change a help topic](../guides/administration/index.md#help-topic).

## In detail: release notes {#releases}

**What's new** in the Help Center lists the versions of Asset Insider, newest first, with what each one brought and fixed. If your organisation has its own solution next to Asset Insider, its versions can stand in the same list: you write a release note for each.

### Write a release note {#release-note}

Choose **New** on the **Release notes** tab. A note has:

- a **Title**, for example *Fleet 1.4*;
- the **Solution** and its **Version**. Choosing a solution fills in the version installed here;
- the **Release date**;
- a **Language** and an **Audience**. **All** shows the note in every language; for a translation, write one note per language – **Copy** starts it from the selected one;
- a **Summary** of one to three sentences;
- the **Changes**. Each has a **Type** (New, Improved, Fixed, Removed or replaced), an **Area** if you want, and a text in the users' words. The picture button uploads a picture and adds it to that change.

The preview on the right shows how users will see the note.

### When users see it {#release-shown}

Users see a note once its version, or a newer one, of the solution is installed in the environment. You can write the note before the release and move it with **Export** and **Import**: it stays hidden until the version arrives. The **Shown to users** column says where a note stands: **Yes**, **Not yet**, **Solution not installed** or **No (inactive)**.

When a new version arrives, a notice at the top of the app offers **What's new in** it once. Later the note stays in the list.

## In detail: docs {#docs}

The **Docs** tab shows where the help comes from:

- **Docs site** – the site the topics are read from, and whether it can be reached in each language.
- **Release in use** – the help release users see, normally the **Installed release** of Asset Insider.
- **Settings (ai_setting)** – settings that change these defaults, if any.

## In detail: warnings {#warnings}

The **Warnings** tab lists what needs a look, most often after an upgrade. Only this page shows warnings: users don't see them, and they don't block anything.

Warnings are not saved. The page works them out each time by comparing the Asset Insider help, the rows of your organisation, and the tables and forms of the app. Correct the cause and choose **Refresh**: the warning is gone. The forms are checked when you open the tab, so the number can take a few seconds to appear.

### Warnings about your help {#warnings-yours}

You get these only after you add your own rows or tables.

- **Copy out of date** – the Asset Insider page changed after your copy was made. Open it to compare, then **Edit the copy**, **Mark as reviewed** or **Reset** it.
- **Core link changed** – an Asset Insider link you overrode is different in this release. Check that your link still fits. If it does, open your row, clear **Replaces Core Link**, choose the same link again and save.
- **Core link removed** – an Asset Insider link you overrode is gone. Users see your row as a plain link. Clear **Replaces Core Link** to keep it as your own link, or deactivate the row.
- **Topic not in this release** – a row points to a topic this release doesn't have. Change its **Help keys** or deactivate it.
- **Table without a topic** – a table in the site map, or a table of your organisation in the app, has no help. Open the warning to write a topic. If the table needs no help, add a **Hide topic** row for it.

### Warnings about fields and translations {#warnings-fields}

- **Field without help** – a custom column on a main or quick create form has no description in one of the help languages installed in your environment, so its field shows no help. For a column of your organisation, write the column's **Description** in Power Apps and publish the table. Columns of Asset Insider are corrected in a later release; you don't need to do anything.
- **Missing translation** – an Asset Insider topic or link exists only in English, so users see the English text. This too is corrected by Asset Insider. The warning also appears when the help in that language can't be read at the moment.

## Guides {#guides}

- [Administration guide](../guides/administration/index.md){#help-admin-administration-guide}
