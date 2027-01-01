# Shopify Orders

::: warning Beta
Importing Shopify orders is opt-in, and new. It has been tried on a Shopify development store, but **not yet on a busy shop**. Keep an eye on it for the first few orders, and say how it goes in a [GitHub issue](https://github.com/PrintBench/printbench/issues) or on Discord.
:::

If you sell prints on Shopify, PrintBench can put what people order into the [print queue](/guide/print-queue). You say once which products you print, and later orders for them join the queue on their own.

![The Shopify orders page: a connected shop, products waiting for review, and choices already made](/images/admin/shopify.png)

PrintBench only **reads** from Shopify. It never changes an order, marks anything fulfilled or contacts a customer. You still fulfil orders in Shopify.

## Before you start

- A Shopify shop, and a Shopify account that is allowed to develop apps for it.
- `BETTER_AUTH_SECRET` set on the server, as the saved secret is encrypted with it.
- A running **worker**, and the [outbound connections](#outbound-connections) below.

## Making the Shopify app

Shopify gives access through an app, so you make a small private one for your own shop. It isn't listed anywhere and nobody reviews it.

1. Open the [Shopify Dev Dashboard](https://dev.shopify.com/dashboard) and sign in with the account that owns the shop. The app and the shop must belong to the **same Shopify organisation**.
2. Under **Apps**, choose **Create app**, then **Start from Dev Dashboard**. Call it something like _PrintBench_.
3. Set the **App URL** to `https://shopify.dev/apps/default-app-home`, untick **Embed app in Shopify admin**, and leave the redirection URLs empty. PrintBench uses none of these.
4. Under **Scopes**, enter `read_orders,read_products`. Add `read_customers` too if you want [customers' names](#customers-names).
5. Choose **Create app**, then **Release** if it is offered.
6. In the app's **Settings**, find **Access requests → Protected customer data access**, choose **Manage** and request access. Shopify needs this before it shares **any** order, even if you don't want names. If you do want them, request the name field too.
7. **Install** the app on your shop.
8. Open the app's **Settings** and copy the **Client ID** and **Client secret**.

| Permission       | Why PrintBench asks for it                                          |
| ---------------- | ------------------------------------------------------------------- |
| `read_orders`    | To see what was ordered.                                            |
| `read_products`  | To tell which product and variant each item is. Shopify needs it.   |
| `read_customers` | Only to read customers' names. Leave it out if you don't want them. |

## Connecting

1. Open **Manage → Shopify orders**.
2. Enter your **Shop address**, such as `your-shop.myshopify.com`, and the **Client ID** and **Client secret**.
3. Choose **Connect shop**. PrintBench signs in straight away, so a mistake shows at once.

The first check starts within a few seconds and reads the last **60 days** of orders, which is as far back as Shopify allows. After that PrintBench checks every five minutes. **Check now** doesn't wait.

One shop can be connected to each PrintBench.

## Reviewing products

Your shop may sell things you don't print, so a product ordered for the first time waits under **To review**, with the orders that want it. For each one choose:

- **Print this**: its orders go in the queue, now and in future. Use **Link to a model** first to say which model it is. Without a link, a model with exactly the same name as the product is used if there is just one.
- **Not printed**: its orders are skipped, now and in future.

If you combine two library models, a Shopify product linked to the removed model loses that link. Review the product rule and link it to the model you kept if needed.

A choice is for one variant. Tick **Same for every variant of this product** when they are all the same print, such as one model in several colours. Leave it unticked when they are different models, such as sizes.

The print queue shows a notice while anything is waiting, and members can review products as well as admins.

Choices already made are listed under **Products**. **Forget** one to be asked again. Orders that were skipped because of it come back for review.

An item typed into an order by hand isn't one of your shop's products, so there is nothing to remember. It is asked about each time.

## What goes in the queue

Each item on an order becomes one request, so an order for a dragon and four clips makes two: the clips stay together as one request for four, so that it can follow the order. A request has:

- the product and variant as its **title**
- the **quantity** still to be sent
- the **order number**, SKU and anything the customer typed or chose, such as an engraving, in its **notes**

Search the queue for an order number to find everything on that order.

Orders are imported once they are **paid**, or once payment is authorised for shops that take the money later. Orders waiting for payment, cancelled orders and items already fulfilled are left out.

## When an order changes

PrintBench follows an order for as long as nobody has started printing it:

| In Shopify                       | Request is still **Pending** | Printing has started                                       |
| -------------------------------- | ---------------------------- | ---------------------------------------------------------- |
| Cancelled or refunded            | Cancelled                    | Left alone, marked **Cancelled or refunded in Shopify**    |
| Fulfilled                        | Cancelled                    | Left alone, marked **Already fulfilled in Shopify**        |
| A different quantity is now owed | Quantity changed             | Left alone, marked **Shopify order now needs** that number |

Fulfilling an order you have finished printing changes nothing. A quantity you edited in PrintBench is never overwritten, only marked if the order changes later.

Changes to orders more than 60 days old aren't seen.

## Customers' names

Names are **off** to begin with, and requests show only the order number. Everyone who can sign in to PrintBench can see names on the queue, so turn them on only if you are happy with that.

Tick **Add customers' names to People** to use them. Each customer is added to [People](/guide/print-queue#who-asked) when their first item joins the queue. Requests already in the queue aren't given names.

- The Shopify app needs `read_customers`. If you add it later, release a new version of the app and **approve the new permission in your shop**, then tick the box again.
- Shopify only shares names with private apps on some plans, which it describes as Grow or higher. In the app's **Settings**, look at **Access requests → Protected customer data access**. If names are withheld, orders are still imported and the page says so.
- Two customers with the same name share one entry in People.

To remove someone, see [Managing people](/guide/print-queue#managing-people). Turning names off stops new ones, and leaves people already added.

## What's stored

The shop's name and address, the client ID, and the client secret, **encrypted**. For each imported item: the order number and date, the product, variant and SKU, the quantity, and what the customer typed or chose for it.

PrintBench never asks Shopify for email addresses, phone numbers, postal addresses or prices. Something a customer types into a product option is copied to the request's notes, whatever it says.

## Who can do what

Only admins can connect or disconnect a shop, or turn names on. Members can review products and choose **Check now**.

## Connection status

| Badge                     | Meaning                                                        | What to do                                                             |
| ------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------- |
| **Connected**             | The last check worked.                                         | Nothing.                                                               |
| **Last check failed**     | Shopify couldn't be reached, was busy, or sent a surprise.     | It retries on its own. Check [outbound access](#outbound-connections). |
| **Reconnect needed**      | Shopify no longer accepts the app, or a permission is missing. | Put it right in Shopify, then **Check now** or **Reconnect**.          |
| **Worker not responding** | The background worker isn't running.                           | Start the worker, and read its log.                                    |

Worker messages about orders start `[worker] Shopify orders:`.

## Disconnecting

**Disconnect** removes the saved sign-in and anything still waiting for review. Requests already in the queue stay, and so do your product choices. PrintBench remembers which items it has imported, so connecting the same shop again doesn't add them twice.

To cut off access completely, uninstall the app from your shop as well.

## Outbound connections

| From               | To                                     | Used for                    |
| ------------------ | -------------------------------------- | --------------------------- |
| **Web** and worker | `your-shop.myshopify.com`, HTTPS (443) | Signing in, reading orders. |

Nothing needs to be opened inbound, so this works on a PrintBench that is only reachable at home. These connections are only made once an admin connects a shop.

## Troubleshooting

- **"No Shopify shop answers at that address"**: use the `myshopify.com` address, not your shop's own domain. It is in Shopify under **Settings → Domains**.
- **"Shopify will not let this app read this shop"**: install the app on the shop, and check that both are in the same organisation in the Dev Dashboard.
- **"The Shopify app needs the … permissions"**: add them in a new version, release it, then approve the change in your shop. Releasing a version doesn't approve it for you.
- **"Shopify counts orders as protected customer data"**: the app has its permissions but not this separate approval. Request it as in step 6 of [Making the Shopify app](#making-the-shopify-app), then choose **Check now**.
- **An order is missing**: check that it is paid, not yet fulfilled and less than 60 days old. Then look under **To review**, and under **Products** for a choice of **Not printed**.
