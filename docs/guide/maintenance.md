# Printer Maintenance

**Maintenance** in the sidebar says what upkeep each of your printers is due, and how to do it. It needs the **member** role.

![The Maintenance page: a printer with six tasks due, one opened to show its instructions](/images/guide/maintenance.png)

The number beside **Maintenance** in the sidebar is how many tasks are due across all your printers. The Dashboard says so too.

## Which printers have a schedule

PrintBench comes with schedules for **Bambu Lab** printers so far, based on Bambu Lab's own maintenance guides. They are matched by manufacturer and model, so choose the right model on the [Printers](/admin/printers) page. Printers followed through Bambu Cloud have theirs filled in.

Your other printers are listed under **Without a schedule**. Schedules come from PrintBench's copy of the [Open 3D Printer Database](https://github.com/PrintBench/open-3d-printer-database), where anyone can contribute one, and are updated with PrintBench releases.

## Doing a task

Select a task to see its steps, warnings, tools and supplies, with a link to the maker's full guide where there is one. When you've done it:

- Press **Done**. It is recorded as done now, by you, and the count starts again.
- If you did it on another day, open the task, pick the date beside **Done earlier, on**, and press **Record**.
- After a full service, **All due done** records every task that is due on that printer.

Made a mistake? Open the task and choose **Undo last record**. Members can undo their own records, and admins anyone's.

If a task is about something your printer doesn't have, an admin can open it and choose **Not needed on this printer**. It moves to a list at the bottom, where it can be brought back.

## On your phone

[PrintBench Pocket](https://github.com/PrintBench/printbench-pocket), the iPhone and Android app, shows how many tasks are due on its **Printers** tab. Open **Maintenance** there to see each printer's tasks, record one as done or undo it.

The app's token needs `printer:read` to show maintenance, and `print:write` to record it. A token that already has them needs no change. Recording on an earlier date, **All due done** and **Not needed on this printer** are only in the web app.

## How due dates are worked out

| The maker says every…     | PrintBench counts                                                                       |
| ------------------------- | --------------------------------------------------------------------------------------- |
| **Days, weeks or months** | From the last time the task was recorded.                                               |
| **Spools**                | The filament in [prints logged](/guide/print-history) on that printer. A spool is 1 kg. |
| **Print hours**           | The durations of prints logged on that printer.                                         |

A task that has never been recorded is counted from when the printer was added, or from when you upgraded to a version with this page if that was later. Each printer shows the date it uses.

Where the maker gives a range, such as every 3–5 spools, the task is due at the lower end. If a task has several intervals, the first to run out makes it due.

Some intervals only apply to certain use:

- **Filament**: carbon or glass fibre and wood count as abrasive. ABS and ASA, and high-temperature materials such as nylon and polycarbonate, are recognised too. This goes by the material recorded on each print.
- **Hours a day**: an average over the last 30 days of logged prints.

::: tip Log your prints
Spools and hours can only be counted from prints you log against the printer. Bambu Cloud status doesn't log prints by itself. If nothing has been logged on a printer for 30 days, the page says so.
:::

**When needed** holds tasks with no countable interval: things to do when you notice a problem, or after every print.
