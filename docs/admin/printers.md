# Printers

List every printer you own under **Manage → Printers** (admin only). The [print queue](/guide/print-queue) can then say which one a request is on, and [print history](/guide/print-history) can say where each print was made. For Bambu Lab printers, PrintBench also says [what maintenance is due](/guide/maintenance).

A printer only needs a name. Connecting one is optional:

| Printer                                                 | What PrintBench can do with it                                              |
| ------------------------------------------------------- | --------------------------------------------------------------------------- |
| **Any printer**                                         | Assign queue requests to it and log prints on it.                           |
| **With an address**                                     | Also [send it sliced files](/guide/slicers-and-printers#send-to-a-printer). |
| **Followed through [Bambu Cloud](#bambu-cloud-status)** | Also show its current job on the Dashboard.                                 |

![The Printers page: a list of printers with their makes and models, some connected and some not](/images/admin/printers.png)

You don't need to add anything here to use **Open in…**. That works with any slicer and any printer.

## Adding a printer

![The Add a printer form, set to add six P1S printers](/images/admin/printers-add.png)

1. Press **Add a printer**.
2. Choose the **Manufacturer**, then the **Model**.
3. Check the **Name**. It is filled in from the model, and you can type your own, such as _Workshop MK4_.
4. Press **Add printer**.

If yours isn't there, choose **Not in this list…** and type the manufacturer or model. Both can also be left as **Not recorded**. The names come from the [Open 3D Printer Database](https://github.com/swordlab/open-3d-printer-database) and are updated with PrintBench releases.

Two printers can't share a name. Capital letters don't count as a difference.

### Adding several at once

Set the quantity to add up to 50 of the same model. They are numbered, for example _P1S 1_ to _P1S 6_, carrying on past any numbers already used. Rename them whenever you like. Printers added this way start without a connection; edit one to give it an address.

## Connecting a printer

![Editing a printer, with its network connection turned on](/images/admin/printers-connect.png)

An address lets members **Send** files to the printer. It needs one of these:

| Type                                        | Notes                                                 |
| ------------------------------------------- | ----------------------------------------------------- |
| **OctoPrint**                               | The API key is under _Settings → Application Keys_.   |
| **Moonraker** (Klipper / Fluidd / Mainsail) | Usually needs no key on a trusted LAN.                |
| **PrusaLink** (Prusa MK4, XL, Mini)         | The key is on the printer under _Settings → Network_. |

1. While adding or editing the printer, tick **Send files to it over the network**.
2. Choose the **Type**.
3. Enter the **Address**, including the scheme, e.g. `http://octopi.local` or `http://192.168.1.42`.
4. Enter the **API key**, if the printer needs one.
5. Save, then press **Test** on the printer's row.

Whether a print starts as soon as the file arrives is chosen each time you **Send** one.

To disconnect a printer, untick **Send files to it over the network** and save. It stays in the list, and its stored key is deleted.

For a Bambu printer, see [Bambu Cloud status](#bambu-cloud-status). A [Blink camera](/admin/cameras) can add a picture of it.

### The connection test tells you what's wrong

It reports the actual problem rather than a generic failure, for example:

- _Could not resolve …_: DNS. Inside Docker, remember the container can only reach what its network can; use an IP address if a `.local` name doesn't resolve.
- _The printer rejected the API key._

## Where Send appears

**Send** is offered on sliced files, `gcode`, `bgcode`, `sl1`, `ctb`, `3mf`, once at least one printer has an address, to members and admins. Only printers with an address are offered.

## Credentials

API keys are encrypted at rest with AES-256-GCM, keyed from `BETTER_AUTH_SECRET`. If you ever rotate that secret, stored keys become unreadable and you'll need to re-enter them. See [Security Model](/concepts/security).

## Editing and removing

Use the edit and remove controls on a printer's row. Each row also counts the printer's open requests and logged prints. Select the prints to see them in [print history](/guide/print-history).

- **Renaming** a printer changes its name everywhere, including on past prints and queue requests.
- **Removing** one leaves its name on them. No files or prints are deleted.
- A printer followed through Bambu Cloud can't be removed until you untick it under **Show on Dashboard**.

Prints logged before a printer was added are matched to it by name, so _Garage Ender_ picks up the prints already logged on _garage ender_.

## Network reachability

The **web** process talks to the printer, so the printer must be reachable _from the web container_. A printer on your LAN is normally reachable from a Docker host on that LAN; one behind a different VLAN or on a different network may need routing or firewall changes.

## Bambu Cloud status

::: warning Beta
Bambu Cloud status is opt-in and relies on Bambu endpoints that aren't a documented, stable contract, so a change at Bambu's end can stop it working. It has been verified on an **A1 mini**. Other models haven't been tested.
:::

PrintBench can follow your Bambu printers through your Bambu account and show the current job, progress, time remaining and nozzle and bed temperatures on the [Dashboard](/guide/slicers-and-printers#following-a-bambu-print). The printer stays connected to Bambu Cloud, so it can be on a different network from PrintBench.

It is **monitoring only**. PrintBench never sends a print or control command; the one thing it asks of a printer is to report its current status. Keep using Bambu Studio to send and control jobs.

### Before you start

- A **Global** Bambu account with the printer bound to it, signing in with an email and password. China-region accounts, and accounts that only sign in with Google or Apple, aren't supported.
- `BETTER_AUTH_SECRET` set on the server, as the saved sign-in is encrypted with it.
- A running **worker**, and the [outbound connections](#outbound-connections) below.

### Connecting

1. Open **Manage → Printers** and find the **Bambu Cloud** card.
2. Enter your **Bambu account email** and **password**, then **Connect Bambu account**.
3. If Bambu asks, enter the six-digit code from your email or authenticator app and **Verify code**.
4. Under **Show on Dashboard**, tick the printers to display. None are selected to begin with.

![The Bambu Cloud card, with one printer shown on the Dashboard](/images/admin/printers-bambu.png)

Status normally appears within a minute. It can take about five if PrintBench has to wait before asking the printer again.

To show a picture of the printer beside its job, link a [Blink camera](/admin/cameras) to it.

PrintBench keeps one Bambu account for the whole instance. This connection is separate from the [MakerWorld sign-in](/guide/imports#makerworld) under Account settings: connecting or disconnecting one doesn't change the other.

### In your printer list

Each printer you tick joins the list at the top of the page, so requests and prints can be recorded against it. If exactly one printer there already has the same name, PrintBench uses that one.

If you had added it yourself under a different name, you'll see it twice. Edit the one you want to keep, choose the other under **Same printer as**, and press **Combine**. Requests and prints move across.

Unticking a printer, or disconnecting the account, stops the status but leaves the printer in your list. Renaming it here changes the name on the Dashboard too. It doesn't change the name in Bambu's own apps.

### Who can see it

Members and admins see the selected printers' names and models, their current jobs, including job names, progress and time remaining, and their nozzle and bed temperatures. Viewers don't, and nor does anyone on a public demo instance. Only admins can connect the account or choose printers.

### What's stored

Your password is passed to Bambu to sign you in and isn't saved. PrintBench keeps the resulting sign-in token, encrypted, along with the account's connection identifier, each printer's serial number, name and model, and the latest status of the selected ones.

### Connection status

The badge on the card updates while the page is open:

| Badge                          | Meaning                                                                | What to do                                                                                                                   |
| ------------------------------ | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Account saved**              | Connected, with no printer selected.                                   | Tick a printer.                                                                                                              |
| **Waiting for printer status** | No selected printer has a current report.                              | Wait a few minutes, and check the printer is on and shows as online in Bambu's own app.                                      |
| **Broker connected**           | Printers are reporting, or Bambu says one is offline.                  | Nothing.                                                                                                                     |
| **Broker unreachable**         | The worker can't connect to Bambu. It keeps retrying.                  | Check [outbound access](#outbound-connections) from the worker.                                                              |
| **Connection lost**            | The worker connected, then lost the connection. It keeps retrying.     | Usually nothing. If it persists, read the worker log.                                                                        |
| **Worker not responding**      | The background worker isn't running or has stopped reporting.          | Start it, and read its log. A worker that shuts down normally is noticed at once; one that crashes, within about 90 seconds. |
| **Status not updating**        | The worker is running but has recorded nothing for a selected printer. | Read the worker log, and check the web and worker run the same version.                                                      |
| **Sign-in required**           | Bambu refused the saved sign-in, or it can no longer be read.          | **Reconnect**.                                                                                                               |
| **Status unavailable**         | The page couldn't check just now.                                      | Reload, and check PrintBench itself is healthy.                                                                              |

Worker messages about this connection start `[worker] Bambu Cloud:`.

### Reconnecting and disconnecting

**Reconnect** signs in again. Signing in to the same account keeps your printer selection; signing in to a different one replaces the printers and clears it.

The printer list is read when you sign in. A selected printer that Bambu no longer lists stays, marked as not in the list, so a fault at Bambu can't lose your selection. Untick it to remove it. Unselected printers that aren't listed are removed.

**Disconnect** removes the saved sign-in and your selection, after asking you to confirm.

After many attempts in a few minutes, or if Bambu blocks one, sign-in pauses for about five minutes. The MakerWorld sign-in shares this limit.

### Outbound connections

| From       | To                                                 | Used for                         |
| ---------- | -------------------------------------------------- | -------------------------------- |
| **Web**    | `api.bambulab.com` and `bambulab.com`, HTTPS (443) | Signing in and listing printers. |
| **Worker** | `us.mqtt.bambulab.com`, TLS on **8883**            | Receiving printer status.        |

Nothing needs to be opened inbound. These connections are only made once an admin signs in.
