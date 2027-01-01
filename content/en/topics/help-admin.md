---
title: Manage help
keys: [help-admin]
area: administration
order: 20
---

Administrators adapt Asset Insider's help to their organisation: they add notes, links and pages of their own, change or hide standard pages, and tell people what a new version of the organisation's own solution brings. They do it in the Help Center and the Help panel, on the page itself. The **Manage help** page lists all these changes and shows which of them need attention after an upgrade.

Open it from the Help Center: **Help and Support → Help Center**, then **Manage help**. A number beside the name says how many changes need attention.

## What it is for {#purpose}

The Asset Insider help explains how the app works. It can't know how your organisation works: who to call, which form to attach, what you call things. You add that to the same help people already open, so they find both in one place. After an upgrade, **Manage help** tells you which of your own texts need another look.

## When to use it {#use-cases}

- **Your own procedure next to the screen** – a [link](#add-link) to the company's rules for buying laptops, shown where people request assets.
- **One remark on a page** – a [note](#notes) says that vehicles are requested through the fleet team. The Asset Insider text below it stays up to date.
- **A page of your own** – your organisation has added a table for keys and access cards. You [write its page](#new-topic), and Help works there too.
- **Different words** – the text has to follow your own process. You [change the text](#edit-copy) of the page.
- **A new version of your own solution** – you write a [release note](#releases), and people see in **What's new** what it brings and fixes.
- **After an upgrade** – you go through [what needs attention](#warnings) and adapt what no longer fits.

Prefer a note to a changed text where you can: a changed text doesn't get the corrections Asset Insider makes later.

How to do it, step by step: [Administration guide](../guides/administration/index.md#help).

## How it works {#start}

You open a page in the Help Center, switch from **Read** to **Edit**, and choose what to do with it. The change shows on the page as soon as you save. People without the right to change help don't see the switch.

### What you start with {#built-in}

A new installation has no help of its own, and there is nothing to set up. The Asset Insider pages are not records in your environment: the app reads them from the docs site, for the release you have installed.

- Corrections to the Asset Insider help reach you without an import.
- A record is created in your environment only when you add or change something.
- If the docs site can't be reached, the Asset Insider pages are missing until it can. Your own help stays in your environment.

### Where you work {#tabs}

| Place | For |
|---|---|
| **Help Center**, with **Edit** on | everything on one page: [notes, texts, links, pages of your own, hiding](#topics) |
| **Help** panel, pencil **Edit help** | the same for the page you are reading, without leaving the screen |
| **Manage help → Needs attention** | [what no longer fits](#warnings) after an upgrade |
| **Manage help → Your changes** | [all your changes in one list](#changes) |
| **Manage help → Release notes** | [the versions of your own solutions](#releases) |
| **Manage help → Technical details** | [where the help comes from](#docs), findings and [all records](#links) |

### How people tell your help from the standard help {#own-marks}

What your organisation wrote carries a building icon and the organisation's name:

- A note has a coloured background and says **Added by your organisation**. The line **Standard Asset Insider help** shows where the standard text starts.
- A changed text says **Written by your organisation in place of the standard help**. **Show the standard Asset Insider help** opens the standard text below it.
- Your own pages, links and search results have the building icon. In the contents, a standard page with your note has a small building beside its name.

The app shows the name of your organisation in place of "your organisation".

## What it changes {#effects}

- Everyone in the organisation sees the result in the Help panel and the Help Center, except where **Who sees it** or **Language** narrows it down.
- Only help changes. Records, forms and what people may do stay as they are.
- Your changes stay when Asset Insider is upgraded; the standard pages around them follow the new release.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Asset Insider Manager** | changes help in the Help Center and the Help panel; opens **Manage help** |
| Everyone else | reads the help |

## In detail: changing a page {#topics}

With **Edit** on, the card **Edit this page** offers what is possible on the open page. The guides and the glossary can be changed the same way.

### Add a note {#notes}

**Add a note** puts your text above the page. The standard page below it keeps getting updates. On the glossary the choice is **Add your own words**.

### Change the text {#edit-copy}

**Change the text** opens the editor with the standard text of the page. After you save, people see your text instead. Corrections that Asset Insider makes later no longer appear in it; **Needs attention** tells you when the standard page has changed. With **Also show the standard text**, under **More options**, people see both.

### Add a link {#add-link}

**Add a link** adds a button for your own guide, video, form or site. **Shown as** sets what kind of link it is. To put your own link in place of a standard guide, choose the pencil beside it under **Links**; with **Also show the standard link**, people see both.

### Write a page of your own {#new-topic}

**New page**, above the contents of the Help Center, starts a page of your own. It has:

- a **Title** and the **Text**;
- a **Language**. **All** shows the page to everyone, unless there is a version in their language. **Add another language** starts a translation;
- an **Area**: where the page is listed;
- **Help of the table**, when your organisation has tables of its own: the table's **Help** button then opens this page.

People find the page in the contents of the Help Center and with the search.

Microsoft's standard tables are not in the **Help of the table** list. For one of these, add a record under [All records](#links) with the table's name as its help key.

### Areas {#areas}

The areas, such as *Assets* or *Service requests*, come with Asset Insider; you choose one of them and can't add your own.

- **With an area**, the page is listed in that area of the Help Center. In the Help panel it is a button on every page of the area: a page in *Service requests* is offered on service requests and on service orders.
- **Without an area**, the page is listed under the name of your organisation. In the Help panel, people find it with the search.

### Hide a page and go back to standard {#hide}

- **Hide this page** – people no longer see the standard text, in any language. Your notes, text and links stay. **Show this page again** brings it back.
- **Back to standard** – you choose which of your changes on this page to remove.
- **Remove this page** – takes a page of your own out of the help.

Nothing is deleted: what you remove can be brought back from **Your changes**.

### Write and format {#editor}

You write on the page as people will see it. The toolbar has **Text style**, bold, italic, lists, **Link**, **Picture** and **Table**.

- **Link** leads to another help page, which you find by its title, or to a web address.
- **Picture** uploads a PNG, JPG, GIF or SVG file of up to 10 MB. Give it a description for people who can't see it. Drag its corner or choose a **Size**: **Small**, **Medium**, **Large** or **Original**.
- Headings, lists, bold text and tables pasted from Word or a web page are kept.

### Language, readers and order {#readers}

Each note, text or link is for one **Language** or for **All**. Under **More options**, **Who sees it** limits it to administrators, and **Order** sets which comes first.

## In detail: release notes {#releases}

**What's new** in the Help Center lists the versions of Asset Insider, newest first, with what each one brought and fixed. If your organisation has its own solution next to Asset Insider, its versions can stand in the same list: you write a release note for each.

### Write a release note {#release-note}

Choose **New release note** in **What's new** with **Edit** on, or **New** on the **Release notes** tab of **Manage help**. A note has:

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

## In detail: what needs attention {#warnings}

The **Needs attention** tab lists what no longer fits, most often after an upgrade. Only this page shows it: users don't see it, and it doesn't block anything. The list is not saved. The page works it out each time it opens, by comparing the Asset Insider help with your changes and your tables.

### Your changes and the standard help {#warnings-yours}

- **The standard page changed after you wrote your text** – **Compare** shows your text beside the page now, and what Asset Insider changed. Then **Edit the copy**, choose **Mark as reviewed** if your text still fits, or **Reset** to show the standard page again.
- **The standard link that yours replaces has changed** – **Compare** shows both. Choose **Edit your link**, or **Mark as reviewed** if it still fits.
- **The standard page or link is no longer in this release** – **Decide** whether to **Keep** yours on its own or to **Remove** it.
- **A table of yours has no help** – **Write help** starts its page. **Not needed** takes the table off the list; you can write help for it at any time.

### Findings in the standard help {#warnings-fields}

**Technical details → Findings** lists gaps in the help itself. **Corrected by** says who closes a gap. The forms are checked when you open the list, so it can take a few seconds.

- **Field without help** – a custom column on a main or quick create form has no description in one of the help languages installed in your environment, so its field shows no help. For a column of your organisation, write the column's **Description** in Power Apps and publish the table. Columns of Asset Insider are corrected in a later release; you don't need to do anything.
- **Missing translation** – an Asset Insider page or link exists only in English, so users see the English text. This too is corrected by Asset Insider. The finding also appears when the help in that language can't be read at the moment.
- **Table without a topic** – a table of the app has no help page in this release.

## In detail: your changes {#changes}

The **Your changes** tab lists every note, text, link, page of your own and hidden page, with who changed it and when. Tick a change to:

- **Edit** it, or **Open page** to see it in the Help Center;
- **Remove** it: it is no longer shown;
- **Bring back** what was removed.

Changes are never deleted from this page.

### Move help to another environment {#export-import}

- **Export** downloads all changes of your organisation, or the ticked ones, as a `.zip` file.
- **Import** reads such a file from another environment and shows a preview first: each row is **New**, **Changed**, **Same** or **Only in this environment**. Choose **Import all** or **Import ticked**.

Import adds and updates. It never deletes, so what is only in this environment stays. Your pages, texts and release notes travel with their pictures. On the **Release notes** tab, **Export** downloads only the release notes, all or the ticked ones.

Write and change help in one environment, normally development, and import it into the others: an import overwrites changes made there to the same rows.

## In detail: documentation {#docs}

**Technical details → Documentation** shows where the help comes from:

- **Docs site** – the site the pages are read from, and whether it can be reached in each language.
- **Release in use** – the help release users see, normally the **Installed release** of Asset Insider.
- **Settings (ai_setting)** – settings that change these defaults, if any.

## In detail: all records {#links}

**Technical details → All records** lists the records behind your changes with all their fields. You need it only for what the editor on the page doesn't offer, for example one link on several screens.

### Kind {#kind}

Each record has a **Kind**:

- **Link** – an extra link in Help. **Link type** (Guide, Video, Document, Procedure, Link) sets its icon.
- **Topic note** – your text above the Asset Insider page.
- **Topic replacement** – your text instead of the Asset Insider page, or a page of your own.
- **Hide topic** – the Asset Insider page is not shown.

### Help keys and audience {#help-keys}

**Help keys** say where a record shows: table logical names or page keys, comma separated (for example `ai_workorder, maintenance-plan`). **Audience**, **Language** and **Order** narrow it down further.

### Buttons {#link-buttons}

- **New** – a new record.
- **Edit** – change the selected record.
- **Deactivate** / **Activate** – hide a record from users or show it again. Records are never deleted from this page.

## Guides {#guides}

- [Administration guide](../guides/administration/index.md){#help-admin-administration-guide}
