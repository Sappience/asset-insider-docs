---
title: Quick moves
keys: [ai_quickmove, ai_quickmoveline]
area: transfer-orders
order: 20
---

A quick move hands assets and items from one person to another – and from one location to another – in one step, without
approval or shipping. Use it for simple handovers; use a [transfer order](ai_transferorder.md) when goods are shipped.

<!-- CHECK: where users open Quick Moves – the app's site map has no entry for them. -->

## What it is for {#purpose}

When equipment changes hands on the spot, nobody needs a shipment to follow. You still want to know who had it, who has it now
and where it is. A quick move records exactly that: the person and place the goods come from, the person and place they go to,
and the list of what was handed over. The assets and the stock follow by themselves.

## When to use it {#use-cases}

- **A new colleague** – the IT storekeeper hands over a laptop, a monitor and a docking station.
- **Leaving the company** – everything assigned to a person goes back to the storekeeper in one move.
- **A room or building change** – a team takes its printers along to another floor of the same site.
- **Spare parts for a technician** – filters and batteries go from the store to the technician's own location.

Use something else when:

- goods are shipped, take time to arrive or need approval – [transfer order](ai_transferorder.md);
- only the assignee changes and the asset stays where it is – [quick action](ai_quickaction.md#assignee);
- the asset goes to a repair company – [service order](ai_serviceorder.md);
- the asset leaves for good – [disposal](ai_disposal.md).

How to do it, step by step: [Quick actions guide](../guides/quick-actions/index.md#quick-move).

## How it works {#how-it-works}

A quick move is *In Progress* while you put it together, and *Completed* when the goods are handed over. Between the two, the
assets are held for it, so nobody else can plan with them.

### From whom, to whom {#create}

**Assignee From** and **Location From** say who has the assets now and where. **Assignee To** and **Location To** say who gets
them and where. After saving you add what is handed over:

- **Assets** – only free assets of Assignee From can be chosen. Each is reserved for the quick move.
- **Items** – stock to hand over. It leaves the available stock of Location From at once.

Step by step: [Create the quick move](../guides/quick-actions/index.md#qm-create).

### Complete or cancel {#status}

You close the quick move with **Quick Move Status**:

- **Completed** – each asset gets Assignee To as assignee, Location To as location and the assignee's company, and is
  free again with the availability it had before. The items are moved.
- **Canceled** – the assets are free again with the availability they had before. The item movements are canceled and their
  stock is available again.

A completed or canceled quick move becomes read-only.

Step by step: [Complete or cancel](../guides/quick-actions/index.md#qm-complete).

## What it changes {#effects}

| When | On the assets | On the stock |
|---|---|---|
| you add a line | *Reserved*, with the reservation *Quick Move* | the quantity is no longer available at Location From |
| *Completed* | new assignee, location and company; free, with the availability it had before | the quantity is received at Location To at once |
| *Canceled* | free, with the availability it had before; assignee and location stay | the quantity is available at Location From again |

- Each moved asset gets a *Quick Ownership Change* event, made by *Quick Move*, on its [timeline](asset-timeline.md#events).
- When the two locations belong to different business units, the receiving business unit can see the completed quick move.
- Nobody is asked for approval, and no cost is booked.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Asset Insider Manager** | creates, completes and cancels quick moves |
| **AI - Supply Chain Manager**, **AI - Warehouse Manager** | the same, for quick moves of their own business unit |
| **AI - Asset Manager**, **AI - Read-only** | read quick moves |
| Asset Insider | reserves the assets, moves them and the stock, and writes the events |

## In detail: people and places {#details}

### Assignee From and Location From {#from}

The person who has the goods now, and the place they are at. Only [locations](ai_location.md) linked to that person can be
chosen, so choose the person first. Changing the person clears the location.

Assignee From also decides which assets you can add: only assets assigned to this person. An asset that is really with someone
else has to be corrected first, for example with a [quick action](ai_quickaction.md#assignee).

### Assignee To and Location To {#to}

The person who gets the goods, and the place they go to, again only a location linked to that person. The asset takes over both,
and the company of the new assignee. If the right place isn't offered, link the person to it on the location.

## In detail: assets and items {#line-details}

### Assets {#assets}

One line per asset. The asset must be free: an asset reserved by another transaction isn't offered. Its serial number is shown
on the line, so you can compare it with the label when you hand it over.

An asset can't be swapped on a saved line. Cancel the line instead and add another one: the asset on the canceled line is free
again, and the rest of the quick move goes on.

### Items {#items}

Spare parts and consumables, with the quantity to hand over. Each is an [item movement](ai_itemmovement.md#send) out of Location
From. When the quick move is completed, a second movement brings the quantity into Location To; nobody has to receive it there.
The form warns you when you enter more than is available.

## In detail: status and result {#status-details}

### Quick Move Status {#move-status}

| Status | Means |
|---|---|
| *In Progress* | being prepared; the assets are reserved |
| *Completed* | handed over; read-only |
| *Canceled* | nothing was handed over; the assets are free; read-only |

A completed quick move can't be reversed. To give the goods back, create another one in the opposite direction.

### Availability after a quick move {#availability}

After the quick move, completed or canceled, an asset has the availability it had before it was added: an asset that was *In Use* is
*In Use* again, at the new assignee after a completed move. The same applies when you cancel a single line. If an asset was *Ready for
Use* and the new assignee starts working with it straight away, set it to *In Use* with a [quick
action](ai_quickaction.md#availability).

### Notes and Docs {#documents}

The place for what belongs to the handover, for example a signed handover form.

### Views {#views}

**Active Quick Moves** lists the ones still in progress. Look at it from time to time: an old quick move that was never completed
keeps its assets reserved. **Inactive Quick Moves** lists the completed and canceled ones.

## Guides {#guides}

- [Quick actions guide](../guides/quick-actions/index.md){#ai-quickmove-quick-actions-guide}
