# Print Queue

The **print queue** (`/queue`) is the list of things people have asked you to print. Every request has its own reference number, says who it is for, and shows which printer it is on.

![The print queue: counts at the top, then each open request with its reference, printer and status](/images/guide/queue.png)

Anyone signed in can **raise** a request, including a viewer. Starting prints, finishing them and assigning printers needs the **member** role.

## At a glance

Four counts sit at the top. Select one to see only those requests.

| Count             | What it includes                                                                                   |
| ----------------- | -------------------------------------------------------------------------------------------------- |
| **Open requests** | Everything still to come off a printer: _Pending_, _Printing_, _Failed_ and _Re-print_.            |
| **Overdue**       | Open requests past the day they were needed. Something needed today is not overdue until tomorrow. |
| **Due soon**      | Open requests needed in the next three days, not counting the overdue ones.                        |
| **Printing now**  | Requests marked _Printing_.                                                                        |

Below them you can search by reference, model, person or Shopify order number, and narrow the list to one person, printer or status.

**Print queue** in the sidebar carries a pill with the number of open requests. An empty queue shows no pill.

## Reference numbers

Each request is given a reference such as `PB-001` when it is made. Use it on a label, in a message or in the search box. References never change and are never reused, even after a request is removed.

An admin can change the `PB` part in [System settings](/admin/settings#print-queue). Only new requests use the new prefix.

## Adding a request

Choose **New request**, then say what needs printing:

- **In the library.** Pick the model. Its name becomes the title.
- **Not in the library yet.** Describe what was asked for, so it can be found or designed. Edit the request and link the model once you have it.

![Requesting something that is not in the library yet](/images/guide/queue-add.png)

Either way you can add **notes**, a **quantity**, who it was **requested by**, the day it is **needed by**, a **priority**, a **material** and a **colour**. Members can also choose the **printer** now, if any have been added, and the [**project**](/guide/projects) it is for.

**Material** suggests the [filament](/guide/filaments) you have left as you type, by brand, name, material or colour. Choosing one fills in the colour too. You can also type anything else, such as `any PETG`. Choosing a filament does not reserve it or use up any stock.

### Asking for more than one

Each copy becomes its own request. Ask for four cable clips and four requests join the queue, each with its own reference, status, printer and print history, so one can be printing while another has failed.

The other details you entered are copied to every one of them. To add more later, add another request.

Requests with a count beside the title, such as **×4**, came from [Shopify](/admin/shopify) or were added before PrintBench worked this way. They keep one status for the whole count.

You can also start from a model's own page with **Add to print queue**.

![Adding a request from a model page](/images/guide/queue-model.png)

### Pasting a list

When a whole message arrives at once, choose **Paste a list**. Each line becomes a request, or several if it asks for more than one.

![Pasting a list: each line becomes a request for every copy it asks for](/images/guide/queue-paste.png)

```text
cable clip x4
2x phone stand
something to hold the kitchen roll
```

This list adds seven requests.

- A quantity can go at either end of a line: `cable clip x4` or `4x cable clip`. Either adds four requests.
- Bullets and list markers are removed.
- A line that names a model **exactly** is linked to it. Anything less certain is left for you to link.

## Orders from Shopify

If you sell prints on Shopify, paid orders can join the queue on their own. An admin connects the shop once. See [Shopify Orders](/admin/shopify).

## Who asked

A name is remembered the first time it is typed in **Requested by**, and offered from then on. Select the field to see everyone, or start typing to narrow the list. Close spellings are offered too, so typing `Haley` finds `Hayley`, and the list tells you when a name will be added as a new person.

Capital letters do not matter, so `Sam` and `sam` are one person. People in this list do not need a PrintBench account.

Select a name on a request, or use the person filter, to see everything they have asked for.

### Managing people

Members and admins can look after the list under **Manage → People**. It is in name order, 25 to a page, with a search box.

![The People page: a search box, a field to add someone, and each person with their requests](/images/admin/people.png)

- **Add** someone before they have asked for anything.
- **Rename** corrects a name on the list and on that person's requests.
- **Merge** combines two entries for the same person. See [below](#merging-two-people).
- **Remove** takes them off the list, so they are no longer suggested. Their requests stay in the queue with their name on.
- **Also take their name off those requests** goes further and clears it from every request. This cannot be undone. Notes on prints already logged, and the audit trail, are not changed.

#### Merging two people

If someone is on the list twice, for example under two spellings, select the merge button beside the entry you do not want and choose the person to keep.

![Merging one person into another: the person to keep, and how many requests will move](/images/admin/people-merge.png)

Their requests move to the person you chose, and the other entry leaves the list. This cannot be undone. Notes on prints already logged are not changed.

## Printers

Requests can be assigned to any printer in [your list](/admin/printers), whether or not it is connected to PrintBench. Choose one from the list on the request. If none is chosen, **Start** asks which printer it is going on. You can also start without assigning one.

![Start asks which printer the request is going on](/images/guide/queue-start.png)

::: info
Assigning a printer records where a request is being printed. It does not send a file or start the machine. See [Slicers & Printers](/guide/slicers-and-printers) for sending files.
:::

If a printer is renamed, its requests show the new name. If it is removed, they keep the old one.

## Status

A request can move to any status from any other, so a mistake is easy to put right.

| Status        | Meaning                                    | Counts as open |
| ------------- | ------------------------------------------ | :------------: |
| **Pending**   | Waiting to be printed.                     |       ✅       |
| **Printing**  | On a printer now.                          |       ✅       |
| **Failed**    | The print went wrong and needs a decision. |       ✅       |
| **Re-print**  | It needs printing again.                   |       ✅       |
| **Printed**   | Finished.                                  |                |
| **Cancelled** | No longer wanted, but kept as a record.    |                |

**Start** and **Printed** are one-click buttons for the usual path. Use the status list for everything else.

Viewers can edit or cancel requests they raised themselves. **Remove** deletes a request for good.

## Print history

When a request is linked to a model, its status is reflected in the [print history](/guide/print-history):

- **Printed** logs a successful print.
- **Failed** logs a failed print.
- Moving back to **Pending** withdraws that entry, unless somebody has since rated or weighed it.
- Moving to **Re-print** keeps it, because that print did happen.

A request with no model linked logs nothing, because print history is kept per model.
