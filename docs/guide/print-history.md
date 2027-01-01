# Print History

Print history is the record of what you've printed: which model, on which printer, in what material, and how it went. It is per-model, and there is also a library-wide log.

Logging prints needs the **member** role. Everyone can read the history.

## Adding photos in Pocket

In **Prints**, open the saved print and select **Print photos**. Choose a photo, review it and tap **Upload to this print**. Pocket uses the existing connection, so there is no separate web sign-in. You need `print:read` to view photos and `print:write` to add one. Photos also appear on the model’s page.

## Logging a print

On any model page, open **Print history** and add an entry. Every field is optional except what you want to remember.

![The Log a print form](/images/guide/print-log-form.png)

| Field                                   | Notes                                                                                                 |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| **Outcome**                             | Success, failed, partial, or _Still printing_.                                                        |
| **File printed**                        | Pick which file. For a `.gcode` file, this **fills the settings in** for you by reading its metadata. |
| **Printer**                             | Choose one of [your printers](/admin/printers) or a name used before, or type any other name.         |
| **Material**                            | Choose one you have printed with or have in [Filaments](/guide/filaments), or type any other.         |
| **Filament colour**                     | Optional colour swatch (hex).                                                                         |
| **Layer height / Nozzle / Nozzle type** | Millimetres, and the nozzle kind.                                                                     |
| **Started / Finished**                  | Leave _Finished_ blank while it runs.                                                                 |
| **Duration**                            | Worked out from the timestamps unless you type one.                                                   |
| **Filament used**                       | Grams.                                                                                                |
| **Rating**                              | 1–5 stars.                                                                                            |
| **Notes**                               | Anything worth knowing next time, _Brim helped with warping_.                                         |

**Printer** and **Material** start with the ones you’ve used most. If you haven’t used any yet and there’s only one suggestion, the form fills it in. Select either field to see the available choices.

Two collapsible groups hold the detail:

- **Filament details**: brand, colour name and cost (what _this print_ used, not the whole spool).
- **Slicer settings**: infill, walls, supports, bed adhesion, nozzle and bed temperatures, slicer and version, and the named profile.

Entries can be edited or deleted from the history list.

## Estimating the cost of a print {#estimating-cost}

Before you start a print, open the model's page and select **Estimate cost**, beside **Log a print**. It works out the filament and electricity for one print. Estimating needs the **member** role, and nothing you enter is saved.

![The cost estimate, with filament, electricity and the total](/images/guide/cost-estimate.png)

1. If the model has a `.gcode` file, choose it under **Sliced file** to fill in the weight and print time. Otherwise, copy both from your slicer.
2. Choose the spool you'll use. Its price per kg comes from its purchase cost and nominal weight. If the spool has no cost, or the filament isn't in [Filaments](/guide/filaments), type a price per kg.
3. For a print that uses several filaments, select **Add filament** and give each one its own weight.
4. Check **Printer power (W)** and **Price per kWh**. They start with the values an admin has set in [System settings](/admin/settings#print-costs), and you can change them for this estimate.

Electricity is the average power multiplied by the print time and the price per kWh. Use the printer's average over a whole print, not the maximum on its label: a plug-in energy meter gives the best figure.

If a figure is missing, that cost and the total stay unknown instead of counting as zero. Wear, failed prints and your time aren't included.

## Camera pictures

When a [Blink camera](/admin/cameras) (beta) watches a Bambu printer, it takes pictures during each print job. Attach a job's pictures to the print when you log it, and they stay with that print.

![The Log a print form with a camera job chosen and its pictures shown](/images/guide/log-print-camera.png)

**Camera pictures**, at the top of the form, lists the jobs whose pictures haven't been attached to a print yet, newest first, with a few of each job's pictures. If exactly one job's name matches one of the model's files, it's chosen for you. Check it's the right print before you save, or choose **Don't attach any**. A print you've already logged can have pictures attached when you edit it, if it has none yet.

![A print in the history with its camera pictures](/images/guide/print-history-camera.png)

The pictures appear under the print in the history. A print with more than six pictures shows a selection, and **Show all** lists the rest. Select a picture to open it full size, or use its **Save to photos** button to add it to the model's [photos](/guide/models#photos). The library-wide log shows each print's last picture.

Pictures that nobody attaches to a print are deleted after 14 days, unless an admin [changes that](/admin/cameras#keeping-pictures).

## The library-wide log

![The library-wide print history](/images/guide/prints.png)

![The Failures filter](/images/guide/prints-failures.png)

**Print history** in the sidebar (`/prints`) lists every print across the library as a timeline, with a summary line (count, success rate and so on). Filter it:

| Filter             | Shows                      |
| ------------------ | -------------------------- |
| **Everything**     | All entries.               |
| **Successes**      | Successful prints.         |
| **Failures**       | Failed and partial prints. |
| **Still printing** | Prints in progress.        |

To see one printer's prints, select its count of logged prints on the [Printers](/admin/printers) page (admin only).

Search also has a **Never printed** facet, to find models you own but haven't tried. See [Search & Filters](/guide/search).

## Success rates

A model's **success rate** is _unknown_, not 0%, until at least one print has settled. A model whose only print is still running has no verdict yet, and 0% would read as a failure.

## Notes about a print

A print entry has its own **notes** field, for the settings and observations that belong to that run. Longer accounts — what went wrong and what you did about it — are better as a [model note](/guide/models#notes), which can name the print it is about and survives that print being deleted.

## From the print queue

Marking a **linked** [print queue](/guide/print-queue) request as _printed_ records an entry in the history automatically, so a model printed off the back of a request doesn't go on reporting "never printed". Marking it _failed_ records a failed print. Moving the request back to _pending_ withdraws the entry again, unless somebody has since rated or weighed it, in which case it has been adopted as a real record and is left alone. Moving it to _re-print_ keeps the entry. A request with no model linked logs nothing.

## Using inventory spools

Add **Spools used** rows to link a print to your [filament library](/guide/filaments). PrintBench totals grams, estimates cost and deducts stock for finished prints, including failed ones. In-progress amounts do not deduct stock. Edits and deletion reconcile the deduction automatically. Logging without spools still works.
