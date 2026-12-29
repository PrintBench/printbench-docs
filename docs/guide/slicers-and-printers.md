# Slicers & Printers

PrintBench doesn't slice and doesn't drive printers directly. It does the two things that are worth automating: it hands a file to your **slicer**, and it can **send** an already-sliced file to a network printer.

## Open in… your slicer

![Open in slicer at the top of a model page, listing the supported slicers](/images/guide/open-in-slicer.png)

**Open in…** launches a file in a slicer with the model loaded. It works for printers with no network API at all, because the slicer takes it from there.

It is offered in two places:

- **Open in slicer**, at the top of a [model page](/guide/models#header-actions) beside _Download all_. With one printable file it goes straight to the list of slicers; with several it asks which file first, largest listed first. Files missing from disk are left out, since their link would resolve to nothing and fail silently inside the slicer.
- **Open in…**, on each row of the file tree, for when you already know which part you want.

Supported slicers: **Bambu Studio**, **Creality Print**, **OrcaSlicer**, **Snapmaker Orca**, **PrusaSlicer**, **Cura** and **Lychee**. Each registers a URL scheme with your operating system, so the link opens the desktop app.

### Choose which slicers you see

The menu lists every supported slicer until you say which ones you use. Open **Account settings → Slicers**, or select **Choose which slicers to show** at the foot of the menu. Tick your slicers and select **Save slicers**. The menu then offers only those.

![The Slicers section of Account settings, with two slicers ticked](/images/guide/choose-slicers.png)

- The choice is **yours alone**. It doesn't change what anyone else sees.
- Every supported slicer stays listed in Account settings, so you can change your mind at any time.
- To go back to seeing them all, untick everything and save.
- Slicers added in a later release appear in Account settings. If you've made a choice, tick the new one there to add it to your menu.

### Everything is delivered as 3MF

Bambu Studio's URL handler refuses any extension but `.3mf`, and checks _before_ downloading. A link to an STL fails without a request ever reaching the server. So meshes are **repackaged as 3MF** on the way out, which every other slicer reads too.

- An existing **3MF is passed through untouched**, so a project keeps its plates and painted supports.
- **Geometry is preserved.** Colour on an **OBJ** or **PLY** is not, and the UI tells you so.
- **STEP files get no link.** Slicers open them happily, but PrintBench can't produce a 3MF from STEP without a CAD kernel. The offer and the converter share one list of formats precisely so they can't drift.

### Why links are signed

A desktop slicer fetches the link as a separate application, with none of your browser's cookies. So each link carries a **short-lived HMAC naming that one file**, rather than the endpoint being opened up. It can't be widened to other files or extended.

## Send to a printer

**Send** appears on **sliced** files, `gcode`, `bgcode`, `sl1`, `ctb` and `3mf`, once an admin has added a printer with an address. Choose the printer; PrintBench uploads the file, with an optional **start on arrival**.

Supported printer software:

| Software      | Printers                         |
| ------------- | -------------------------------- |
| **OctoPrint** | Anything OctoPrint drives.       |
| **Moonraker** | Klipper with Fluidd or Mainsail. |
| **PrusaLink** | Prusa MK4, XL, Mini.             |

Printers that are listed without an address aren't offered here. Admins add and test printers under **Manage → Printers**. See [Printers](/admin/printers). Sending needs the **member** role.

### Bambu printers

For Bambu printers, use **Open in…** and let Bambu Studio send the job. Pushing to a Bambu printer directly means FTPS plus MQTT with LAN mode enabled, which Bambu Studio already knows how to do. PrintBench deliberately doesn't reimplement it.

## Following a Bambu print

Once an admin has [connected Bambu Cloud](/admin/printers#bambu-cloud-status) (beta), the Dashboard shows a **Printer status** card for each selected printer, to **members** and admins. It updates about every ten seconds while the page is open, and shows the job name, progress and time remaining when the printer reports them.

| Status                                                                      | Meaning                                                                                                                      |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Idle**, **Preparing**, **Printing**, **Paused**, **Finished**, **Failed** | What the printer last reported.                                                                                              |
| **Offline**                                                                 | Bambu says the printer is switched off or can't be reached.                                                                  |
| **Waiting for a report**                                                    | Nothing usable has arrived yet.                                                                                              |
| **Status is stale**                                                         | Reports have stopped arriving, so the old progress is hidden. The time of the last report is shown in UTC, if there was one. |
| **Sign-in required**                                                        | An admin needs to reconnect the Bambu account.                                                                               |
| **Status unavailable**                                                      | PrintBench couldn't get the status just now, or the printer reported a state it doesn't recognise.                           |

A Bambu printer keeps reporting **Finished** until its next print starts or it's switched off. About half an hour after a print finishes, PrintBench checks the printer again and shows **Idle** if nothing new has started. **Failed** stays until the printer reports something else.

### Temperatures

While a printer is online, two more cards sit beside its status: **Nozzle** and **Bed**. Each shows the current temperature and the target the printer is heating to, or **Heater off** when there is no target. They update with the status.

The temperature cards are hidden while the printer is offline, its status is stale, or PrintBench can't get the status, so an old reading is never shown as a current one.

This is a view only: you can't pause, stop or start a print from PrintBench.

### Camera pictures

If an admin has linked a [Blink camera](/admin/cameras) (beta) to the printer, its card also shows the camera's latest picture while a job is running, and after it finishes until the card goes back to **Idle**. Select the picture to open it full size.

![A printer status card with a camera picture of the print in progress, beside its nozzle and bed temperatures](/images/guide/dashboard-camera.png)

The camera takes pictures on its own while the printer prints. **Take one now** asks for a fresh one, which appears within a few seconds. It's unavailable for a minute after the last picture, so a camera on batteries isn't woken over and over.

## Printer credentials

API keys have to be replayed to the printer, so they can't be hashed. Instead they are encrypted at rest with **AES-256-GCM**, keyed from `BETTER_AUTH_SECRET`. A database dump alone doesn't hand over your printers, but rotating that secret makes stored keys unreadable, and you'll need to re-enter them.
