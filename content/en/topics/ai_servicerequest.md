---
title: Service requests
keys: [ai_servicerequest, ai_bpf_servicerequest, ai_servicecategory, ai_problemtype]
area: service-requests
order: 10
---

A service request reports a problem or asks for a service – usually for an asset. The maintenance team assesses it and turns it
into a [work order](ai_workorder.md). Open service requests from **Actions → Service Requests**.

## Raise a service request {#create}

1. Open **Service Requests** and select **New**.
2. Fill in:
   - **Asset** – the asset concerned, if there is one;
   - **Priority** – *Low*, *Medium*, *Important* or *High*;
   - **Service Category** and **Service Sub-Category** – what kind of service is needed;
   - **Failure Type** – optional, for a failure;
   - **Description**, and a **Photo** if it helps.
3. Select **Save**, then **Submit**.

Changing the category clears the sub-category and failure type. After submitting, the details can't be changed.

## Statuses and stages {#stages}

| Service Request Status | Stage | Means |
|---|---|---|
| **Created** | Initiation, then Submition once the form has been opened (the stage name is spelled so in the app) | being written |
| **Submitted** | Assessment | waiting for the maintenance team |
| **In Progress** | In Progress | a work order has been created |
| **Completed** | Completed | the work order is completed |
| **Canceled** | Canceled | canceled, with a reason |

The stages move by themselves; they can't be moved by hand.

## Submit {#submit}

**Submit** is available to the person who raised the request. It sets **Submitted on**. When a failure type is filled in, a
failure report is created for the asset at the same time.

## Create a work order {#work-order}

Maintenance agents and managers assess submitted requests. For a request with an asset, select **Create Work Order**, fill in the
work order and save. The request is linked to the work order and goes *In Progress*. When the work order is completed, the
request is completed too.

## Cancel {#cancel}

Select **Cancel** on a created or submitted request, enter the **Reason for cancellation** and confirm. The person who raised it,
maintenance agents and maintenance managers can cancel.

## Service categories {#categories}

Service categories and their sub-categories are set up in the maintenance settings. Each **Service Category** has its
**Service Sub-Categories**, and each sub-category lists the failure types that fit it. Requesters can only choose a sub-category
of the chosen category, and a failure type of the chosen sub-category. See also
[Failure types, causes and actions](ai_workordertype.md#failures).

## Guides {#guides}

- [Service requests guide](../guides/service-requests/index.md){#ai-servicerequest-service-requests-guide}
