---
title: Companies
keys: [account]
area: master-data
order: 20
shape: setup
---

Companies are your own legal entities and the organisations you work with: vendors, service providers, customers, partners.
Open them from **Stakeholders → Companies**.

## What it is for {#purpose}

A company record is used on both sides of your work with assets. Your own companies say whose assets, locations and people they are.
The others say who sells you an asset, who repairs it, who transports it and who buys or rents it from you.

Typical uses:

- **A group of companies** – each legal entity is a company with its own locations, so you can tell whose assets are whose.
- **Vendors** – the company you buy laptops or vehicles from, on every purchase order and on the assets that came from it.
- **Service providers** – the company that repairs your UPS under warranty.
- **Customers** – the company that buys used equipment or rents an asset from you.

Create a company once and use it everywhere. **AI - Asset Insider Manager** and **AI - Master Data Manager** create and change
companies. Step by step: [Add your companies](../guides/master-data/index.md#companies).

## What it affects {#effects}

- **Assets** – every [asset](ai_asset.md#company) has a company. It follows the asset's location or assignee, so the companies you
  set on [locations](ai_location.md#company) and [people](contact.md#company) decide it.
- **Purchases** – the vendor of a [purchase order](ai_purchaseorder.md) is a company and is copied to the received assets.
- **Repairs** – while an asset is out on a [service order](ai_serviceorder.md), its company is the service provider.
- **Warranties** – a [warranty](ai_warranty.md#provider) names the company that gives the service.
- **People** – the company's type decides whether its people are internal or external.

## In detail: the company {#details}

### Company and Company Type {#create}

**Company** is the name. **Company Type** says what the company is to you:

| Company Type | Use it for |
|---|---|
| *Internal* | your own legal entities. Their people are listed as internal, all others as external |
| *Vendor* | who you buy from |
| *Service Provider* | who repairs and maintains. The company is also listed among the service providers |
| *Transport Company* | who transports. The company is also listed among the logistics providers |
| *OEM* | who makes the equipment |
| *Customer* | who buys or rents from you |
| *Partner*, *Other* | everyone else |

A company has one type. When a vendor also repairs, choose the role you need to find it by.

### Tax/VAT ID {#vat}

The **Tax/VAT ID** must be unique: two companies can't have the same one. When it is refused, the company already exists; use that
record instead of a second one.

### Account Rating {#rating}

Your own opinion of the company, from *1 - Poor* to *5 - Excellent*. Agree on what the values mean, for example delivery on time and
quality, so the rating helps the next buyer.

### Parent Company {#parent}

**Parent Company** builds a company tree, for example a holding with its subsidiaries; select **Hierarchy** to see it in the
[Hierarchy Explorer](hierarchy-explorer.md). There you see the assets of one company, and the total with the companies below it.

The tree is for overview. It doesn't give anyone access: who sees an asset depends on the business unit of its
[location](ai_location.md#business-unit).

### Primary Contact {#primary-person}

The person you call first at this company. Their details are shown on the form.

### Address and Website {#address}

Where the company is and where to find it online. Each of its [locations](ai_location.md#address) has an address of its own.

## In detail: the company form {#form}

### Locations and People {#locations-people}

The company's [locations](ai_location.md) and [people](contact.md). A person belongs to a company through the field **Company** on
the person.

### Associated Assets and Associated Items {#associated}

What the company holds. For a service provider, this includes the assets that are there for repair now.

### Parameters {#parameters}

The company's [custom parameter](ai_parameter.md) values, for example a contract number or a service level. A new company gets the
parameters that are set up to apply to new companies.

### Map {#map}

The company's locations and assets on the [map](asset-insider-map.md).

### Views {#views}

The list shows all companies. Other views show only vendors, service providers, logistics providers or internal companies, by their
**Company Type**. A company that is missing from one of them has another type.

## Guides {#guides}

- [Master data guide](../guides/master-data/index.md){#account-master-data-guide}
