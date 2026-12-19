---
title: Service orders
keys: [ai_serviceorder, ai_serviceorderline]
area: service-requests
order: 20
---

A service order sends assets to a service provider for repair – under warranty or not – and records what came back.

## Create a service order {#create}

1. Select **New** in the service orders list.
2. Fill in:
   - **Service Order Type** – *Warranty repair* or *Out Of Warranty Repair*;
   - **Location From** – where the assets are now;
   - **Service Provider** – the company that repairs them;
   - **Repair Location** – where they are repaired; the same as Location From for a repair on site;
   - optionally **Transport Company** and **Expected Return Date**.
3. Select **Save**. **Service Order Type**, **Location From**, **Service Provider** and **Repair Location** can't be changed
   afterwards.
4. Add the assets as lines. Each asset is reserved for the service order.

## Send {#send}

Tick **Send** on a line when the asset leaves. It goes *In Transit* to the repair location, with the service provider as its
company.

## Return {#return}

When the asset comes back:

1. Choose the **Service Resolution**: *Repaired*, *Not Repaired*, *Warranty Rejected* or *Replaced*. For *Replaced*, enter the
   **Serial Number (Replacement)**.
2. Tick **Returned**. The line is completed.

The asset is back at Location From, with that location's company, and free again:

| Service Resolution | The asset |
|---|---|
| **Repaired** | *Ready for Use*, condition *Operational* |
| **Not Repaired** | *Ready for Use*, condition unchanged |
| **Warranty Rejected** | *For Out Of Warranty Repair*; its warranty is removed |
| **Replaced** | a new asset is created with the new serial number and takes over the warranties; the old asset is set to *Replace* and a disposal is created for it |

When every line is returned, the service order is completed. Costs of the repair go on the **Costs** tab.

## Guides {#guides}

- [Warranties guide](../guides/warranties/index.md){#ai-serviceorder-warranties-guide}
- [Service requests guide](../guides/service-requests/index.md){#ai-serviceorder-service-requests-guide}
