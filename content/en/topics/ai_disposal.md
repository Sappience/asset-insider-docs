---
title: Disposals
keys: [ai_disposal]
area: disposals
order: 10
---

A disposal takes an asset out of use – sold, scrapped, returned, lost or replaced. Open disposals from
**Actions → Disposals**.

## Where disposals come from {#origin}

**Disposal Origin** shows how a disposal was created:

- **Manually** – created by hand or from a budget line;
- **Proposal** – proposed every day for free assets that reached their planned life (**Planned disposal** is ticked);
- **Automatically** – from an [asset request](ai_assetrequest.md) that replaces an asset, or when an asset's condition becomes
  *Non-repairable*, or its availability becomes *Lost*, *Sold* or *Replace* (for example after a replacement in a
  [service order](ai_serviceorder.md)).

The asset is reserved for the disposal as soon as it is created.

## Create a disposal {#create}

1. Open **Disposals** and select **New**.
2. Choose the **Disposed asset**. It can't be changed after saving.
3. Choose the **Disposal scenario**: *Sell*, *Disassemble*, *Return*, *Scrap* or *Other* (describe it in
   **Other disposal scenario**).
4. For *Sell*, fill in the **Customer** and **Sales Amount**, and optionally the P&L center and transaction type.
5. If a new asset takes over, tick **Successor Asset Available** and choose the **Successor asset**.
6. Select **Save**.

## Approval {#approval}

When an [approval policy](ai_approvalpolicy.md) applies to the asset's location and category, the disposal shows
**Subject of Approval**. Tick **Send for Approval** and confirm. An approved disposal is *In Progress*; a rejected or timed-out
one is canceled.

## Complete or cancel {#complete}

Tick **Complete** and confirm. The asset is then:

- marked as disposed, with the disposal scenario, and made inactive;
- removed from its maintenance plans; its open work orders are canceled;
- for a sale, the sales amount is booked as revenue.

Tick **Cancel** instead to stop the disposal: the asset is free again. Costs of the disposal go on the **Costs** tab.

## Guides {#guides}

- [Disposals guide](../guides/disposals/index.md){#ai-disposal-disposals-guide}
- [Approvals guide](../guides/approvals/index.md){#ai-disposal-approvals-guide}
