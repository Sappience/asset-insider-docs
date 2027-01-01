---
title: Approval policies
keys: [ai_approvalpolicy, ai_approvaluser, ai_approver, approvals]
area: approvals
order: 10
---

An approval policy says who must approve a transaction before it goes ahead. Set policies up in **Settings → General → Approval
Policies**. Approvals are used by asset requests, purchase orders, transfer orders, lease/rent and disposals.

## What it is for {#purpose}

Some transactions cost money or take equipment away from people. An approval policy makes sure that the right person agrees
first, without anyone having to remember whom to ask. You decide once who approves what and where. Each new transaction then
finds its policy by itself, asks the approvers, and waits for their answer. Who answered, when and why stays on the transaction.

## When to use it {#use-cases}

- **Purchases for a site** – the site manager approves everything that is bought for the site.
- **Expensive categories** – vehicles need the fleet manager and then the finance manager, one after the other; other purchases
  don't.
- **Moves between sites** – both the site that sends the assets and the site that gets them must agree.
- **Disposals** – nothing is sold or scrapped without a second pair of eyes.
- **A team that covers for each other** – all managers are asked, and the first answer counts.

Leave the policy out when no approval is needed: a transaction without a matching policy goes on without one.
[Quick moves](ai_quickmove.md) and [quick actions](ai_quickaction.md) never need approval.

How to do it, step by step: [Approvals guide](../guides/approvals/index.md).

## How it works {#how-it-works}

### The policy {#create}

A policy is made for one **Process** and, when needed, for one location and one category. A *Global* policy covers every
location, a *Local* one a single location. Add the approvers under **Approval Users** once the policy is saved.

Step by step: [Create an approval policy](../guides/approvals/index.md#policy).

### Which policy applies {#matching}

When you fill in a transaction's location, the most specific policy is picked: a local policy for the category, then a local
policy, then a global policy for the category, then a global policy. A transaction with a policy shows **Subject of Approval**.

The category is known only when the transaction has its lines, so the policy can still change while you add them. See
[how each process finds its policy](#matching-details).

### Approvers {#approvers}

In **Approval Users**, each approver has:

- an **Approver Type** – a *User*, or a *Role*: everyone with that security role in the business unit of the location;
- a **Chain Type** – *Parallel* (all at once) or *Sequential* (one after the other, in the order of their sequence number).

Parallel approvers are asked first, then sequential approvers one by one. A person who created the transaction and also sends it
isn't asked to approve it. A saved approver can't be changed, except the order of sequential approvers; deactivate it and add
another instead.

Step by step: [Add the approvers](../guides/approvals/index.md#approvers).

### Send for approval {#send}

On the transaction, set **Send for Approval**. **Approval Status** then shows:

| Approval Status | Means |
|---|---|
| **Not Submitted** | not sent yet |
| **Submitted** | the approvers have been asked |
| **Approved** | everyone needed approved; the transaction goes on |
| **Rejected** | an approver rejected; the transaction is canceled |
| **Timed Out** | no answer within 28 days; the transaction is usually canceled |
| **No Approvers Found** | the policy found nobody to ask; fix the policy and send again |

The **Approvers** tab of the transaction lists who was asked and their answer. After the transaction is sent again, it lists only
the approvers of the latest send.

### Answer an approval {#respond}

Approvers get the request in Power Automate Approvals – in Teams, Outlook or the Approvals app – where they approve or reject it
with a comment. To hand an open request to someone else, fill in **Reassign To** on the approver record.

Step by step: [Answer an approval](../guides/approvals/index.md#answer).

## What it changes {#effects}

A policy changes only what comes after it. A new policy is used by new transactions, and by open ones when their location or
lines change before they are sent. Transactions that were already sent keep their approvers.

What happens to the transaction after the answer:

| Process | Approved | Rejected | No answer in time |
|---|---|---|---|
| Asset request | can be processed | canceled | canceled |
| Purchase order | goes to the next stage | canceled | canceled |
| Transfer order | *Prepared*, ready to ship | canceled | canceled |
| Lease/rent | can be submitted | canceled | with parallel approvers you can send it again; with sequential ones it is canceled |
| Disposal | *In Progress* | canceled | canceled |

A canceled disposal frees its asset again.

## Who does what {#roles}

| Who | Does |
|---|---|
| **AI - Asset Insider Manager**, **AI - Master Data Manager** | create and change policies and their approval users |
| The person who works on the transaction | sends it for approval |
| Approvers | approve or reject, with a comment |
| **AI - Asset Insider Manager** | hands an open request to someone else with **Reassign To** |
| The other **AI** roles | read the policies |
| Asset Insider | finds the policy, asks the approvers in order and writes their answers on the transaction |

## In detail: the policy {#details}

### Process {#process}

The kind of transaction the policy is for. Each needs its own policy:

| Process | Used by |
|---|---|
| *Asset Requesting* | [asset requests](ai_assetrequest.md#approval) |
| *Purchasing* | [purchase orders](ai_purchaseorder.md#approval) |
| *Transferring* | [transfer orders](ai_transferorder.md#approval) |
| *Leasing/Renting* | [lease/rent](ai_leaserent.md#approval) |
| *Disposal* | [disposals](ai_disposal.md#approval) |

An order created from an approved asset request is already approved and isn't asked about again. So a policy for asset requests
can be enough.

### Policy Type {#policy-type}

Which of the transaction's locations decides. For most processes there is only one and it is filled in: the receiving location
for purchases, lease/rent and asset requests, the disposal location for disposals.

A transfer has two locations, and so two kinds of policy:

- *Shipping Location* – the site that gives the assets away has to agree;
- *Receiving Location* – the site that gets them has to agree.

A transfer order can have both. When you want only one of the sites to approve, create only that policy.

### Policy Apply and Location {#apply}

*Global* is for every location. *Local* is for the one in **Location**, and comes before a global one. A good start is one global
policy per process, with local ones only where a site has its own approvers.

A local policy is for exactly that location, not for the locations below it in the location tree.

### Category {#category}

Leave it empty to cover everything. With a category, the policy is only for transactions whose lines are all in that category.
See [category](#matching-category).

### Approval Type {#approval-type}

How the *parallel* approvers decide together:

- *Approve/Reject - Everyone must approve* – all of them have to agree. One reject is enough to reject the transaction.
- *Approve/Reject - First to respond* – the first answer counts, for or against.

Sequential approvers always decide one by one: each has to approve before the next one is asked.

### What can't be changed {#locked}

Process, type, apply, location and category are fixed after saving, so that a policy never silently starts to cover something
else. Create a new policy and deactivate the other one. The name, description and approval type can be changed. Only active
policies are used; the others are in the view **Inactive Approval Policies**.

## In detail: how each process finds its policy {#matching-details}

### The location that decides {#matching-location}

| Transaction | Location used |
|---|---|
| Asset request | the location of the request |
| Purchase order | the location the goods are delivered to |
| Lease/rent | the location of the lease/rent |
| Transfer order | **Location From** for the shipping policy, **Location To** for the receiving policy |
| Disposal | the location of the asset |

### On a form {#matching-form}

When you work on a transaction yourself, the policy is looked for twice:

- **When the location is filled in.** The lines aren't known yet, so only policies without a category are found: first a local
  one, then a global one.
- **When the lines are known.** The category now counts too, and a more specific policy replaces the first one.

This is repeated as lines are added, until the transaction is sent for approval. Check **Approval Policy** in the **Approval
Stage** once all lines are in: that is the policy that will be used.

### The category of the lines {#matching-category}

The category comes from the lines: the group of the requested, bought or leased assets, or the category of the assets that are
transferred or disposed of.

| The lines are | Order in which policies are tried |
|---|---|
| all in one category | local for the category, local, global for the category, global |
| in several categories | local without a category, global without a category |

So one printer among ten vehicles means the vehicle policy isn't used. Put them in separate orders when vehicles need their own
approvers, and keep a policy without a category for the mixed ones.

### Disposals created for you {#matching-automatic}

Disposals that Asset Insider [proposes or creates by itself](ai_disposal.md#automatic) get their policy from the asset's
location and category, in the usual order: a local policy for the category, then a local policy, then a global policy for the
category, then a global policy. A policy for another category is never used.

The policy is only filled in. Someone still has to check the disposal and send it for approval.

### When several policies match {#matching-several}

Only one is used – on a form, the first by name. Avoid two active policies with the same process, type, location and category.

## In detail: approvers {#approver-details}

### User or Role {#approver-type}

Choose a *User* when one person decides. Choose a *Role* when the approver depends on the place: one global policy with a
manager role then asks the managers of each site for their own site. It asks everyone with that security role in the business
unit of the transaction's location.

Which roles can be chosen is set by your administrator. A user or role can be in a policy only once. The people are looked up
when the transaction is sent, so a new colleague with the role is asked from then on.

### Chain Type and Approval Sequence {#chain}

*Parallel* is faster: everyone is asked at the same time. *Sequential* is for steps that build on each other, for example first
the team lead, then finance. A sequential approver sees who answered before and what they wrote.

**Approval Sequence** gives the order: 1, 2, 3 … without gaps. The next free number is filled in, and the others make room when
you change one. A policy can have both chains. Someone who would be asked in both is asked only once, as a sequential approver.

### The person who sends the transaction {#own-request}

Someone who created the transaction and also sent it is left out, so nobody approves their own request. When someone else
created it, the person who sends it can still be asked, if the policy names them. If the only approver is left out, the result
is *No Approvers Found*, so give each policy at least two people, or a role that several people have.

### Transfers with two policies {#two-policies}

Both groups of approvers are asked: first the parallel approvers of the shipping policy, then those of the receiving policy,
then the sequential ones. *No Approvers Found* is shown only when neither policy finds anyone.

### Deactivate an approver {#deactivate-approver}

A deactivated approver isn't asked anymore; the sequence numbers of the others close up. Activated again, a sequential approver
goes to the end. Requests that were already sent don't change.

## In detail: a running approval {#running}

### Approval Status and Approval Date {#approval-status}

**Approval Date** is filled in when the transaction is approved. A rejected transaction can't be sent again: read the comment on
the **Approvers** tab and create a new one. After *No Approvers Found*, **Send for Approval** goes back to *No*, so you can send
it again once the policy has approvers. When the transaction is canceled while it waits, the approval stops.

The approvers have 28 days to answer, counted from the moment the transaction was sent – for all of them together, also when they
are asked one after the other. Then **Approval Status** becomes *Timed Out*.

Each time you send a transaction, the approval starts from the beginning: the current approvers of the policy are asked, and the
**Approval Date** of an earlier approval is cleared.

### Reassign To {#reassign}

Hands an open request to someone else, for example during a holiday. The new person must not already be an approver of this
transaction. It isn't possible after the approver has answered. The change is only for this one transaction; for a longer
absence, change the approvers of the policy.

## Guides {#guides}

- [Approvals guide](../guides/approvals/index.md){#approvals-guide}
