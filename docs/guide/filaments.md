# Filament library

**Browse → Filaments** is the shared inventory for your household or workshop. Viewers can browse it; members and admins can add and manage spools. It has two tabs: **My spools**, your inventory, and **Catalogue**, a built-in reference of commercial filament you can add spools from.

A **filament** describes a product: brand, name, material, colour, diameter and optional recommended nozzle/bed temperatures. A **spool** is an individual roll of that filament, with its own remaining grams, purchase cost, storage location and notes.

## Filament catalogue

The **Catalogue** tab lists filament from hundreds of brands, with their colours, spool sizes and where to buy them. The data comes from the community-maintained [Open Filament Database](https://github.com/OpenFilamentCollective/open-filament-database) and is **built into PrintBench**: it works with no internet connection, and nothing is looked up online while you browse.

Search by brand, product, material or colour. Searches tolerate small typos, and every word you type must match, so `polymaker petg` finds Polymaker's PETG range rather than everything Polymaker makes. Narrow the list by brand, material and diameter. Discontinued filament is hidden unless you tick **Include discontinued**. When a search matches only some colours of a product, its card shows just those colours.

Open a product to see, where the database records them:

- print, bed and chamber temperatures, enclosure advice, and drying temperature and time;
- density, diameter tolerance, minimum nozzle size, speeds and hardness;
- links to the technical and safety data sheets, and slicer profile names;
- every colour, with traits such as silk, matte or abrasive, and each colour's spool sizes, empty-spool weight, article number and barcode;
- **Where to buy**: stores selling each spool size, where they ship from, with affiliate links labelled **Affiliate**.

Fields the database doesn't have are left out rather than shown blank. Catalogue values are community-sourced, so check the manufacturer's data sheet before relying on one for an unusual material. Links to stores and data sheets open in a new tab and are the only part of the catalogue that needs the internet.

The catalogue is refreshed with each PrintBench release. Upgrading brings newer data; it never changes in between.

## Add and find spools

Choose **Add spool**. To start from the catalogue, type in **Find in catalogue** and pick a colour. PrintBench fills in the brand, name, material, colour, diameter and recommended temperatures, using the middle of the catalogue's range rounded to 5 °C. Choose a **spool size** too, and it also fills in the nominal and empty-spool weights. Everything stays editable before you save. If you already have a filament in that colour, the form offers to add another spool of it instead of a duplicate. From a catalogue product, **Add spool** next to a colour or size opens the same prefilled form.

### Add a roll by its barcode

Scan or type the number on the box into **Barcode**, then choose **Look up**. A USB barcode scanner that types like a keyboard and presses Enter works here too.

![The Add spool form filled in from a barcode](/images/guide/spool-barcode.png)

- **You have added this product before.** PrintBench selects the filament and copies the weights, purchase cost, location and low-stock threshold from the last roll with that barcode.
- **The catalogue knows it.** PrintBench fills in the product, colour and spool size. Some brands use one barcode for several colours, in which case you choose yours from a list.
- **Neither knows it.** Fill in the details once. PrintBench saves the barcode with the roll and recognises it next time. Many products have no barcode in the catalogue, so this is common.

Check the details before saving. If a barcode was saved with the wrong filament, open that spool, choose **Edit spool** and correct or clear **Barcode**.

A barcode is the same on every roll of a product. To tell rolls apart, each new spool also has its own **Spool code**, shown on its page and on [its label](#print-labels-for-your-rolls).

### Print labels for your rolls

A spool label has a QR code for one roll. Scan it with any phone camera to open that spool, where you can check its weight or correct it. If you are signed out, sign in and the spool opens straight away.

Choose **Print labels** on the **Filaments** page, or **Print label** on a spool.

![A spool label with a QR code, the roll’s name, its filament and its spool code](/images/guide/spool-label.png)

1. Choose **Labels for spools I have** and tick them, or **Blank labels for new rolls** and enter how many you want.
2. Choose your **Paper**.
   - Sheets: A4 with 21 labels (63.5 × 38.1 mm) or US Letter with 30 (2⅝ × 1 in). For plain paper, tick **Print cut lines**. For a sheet you have used part of, set **Start at label**.
   - Label printers: 50 × 30 mm, 57 × 32 mm, 62 × 29 mm, or a size you enter.
3. Check the address shown above the button. It is part of every QR code.
4. Choose **Print**. In the print window, pick the same paper size and 100% scale. Print on plain paper first and hold it against your labels to check they line up.

Spools added before labels existed get a spool code the first time you print their label. Printing again uses the same code.

**To use a blank label**, stick it on the roll and scan it. Choose **Add a new roll**, or **Use this label** to put it on a spool you already have. A spool has one code at a time, so a label it had before stops working. Blank labels have new codes each time you print them.

::: warning Set your address before you print
Labels use `BETTER_AUTH_URL`, or `APP_URL` if that is not set. If neither is set, they use the address you opened the page on. A phone cannot open `localhost`, and if the address changes later, phone cameras will no longer find the spool. You can still type the code printed on the label into the search box on the **Filaments** page.
:::

### Enter the details yourself

You can still select an existing filament, or enter its details by hand in the same form. By default, nominal and starting weights are 1,000 g unless the catalogue supplies a different size. Enter the grams of filament left on a partially used roll.

If you weighed the roll with the spool attached, tick **Weight includes the spool** and enter the scale reading. Check the **Empty spool weight** from the catalogue or fill it in if missing. PrintBench subtracts it before saving. For example, a 986 g reading with a 193 g empty spool gives 793 g of filament. The nominal filament weight stays the same.

![Adding a spool from a scale reading of 986 g with a 193 g empty spool](/images/guide/spool-weight.png)

A filament with no active spool still has a card in the list, marked **No spools yet** or **No active spools**. This happens when you save a filament without a spool in Pocket or through the API, or archive its last spool. Choose **Add spool** on the card to add a roll of it, **Edit** to change its details, or **Archive** to hide it. To bring it back, set the stock filter to **Archived** and choose **Restore**.

Search by product, brand, material, colour, spool label, spool code or barcode. Filter by material, location, low stock, empty or archived. Empty spools stay visible in the active inventory. The location, low stock and empty filters show spools only. Use **Review empty spools** on the dashboard to open the filtered list. Each spool defaults to a low-stock threshold of 100 g, which you can change.

Open a spool to edit its details, duplicate it for a new roll, or archive it. Duplication asks for the new roll's starting weight and keeps the barcode, but gives the new roll its own spool code. Editing filament specifications updates all its spools, while historical print details remain as recorded. Archiving a filament also hides its spools from active inventory; restoring it respects each spool's own archive state.

### Spools added from the catalogue

A spool page shows **From the catalogue** with a link back to the product it came from. The values were copied when you added the spool and are yours to edit; later catalogue updates never change them. To pick up corrected values, choose **Refresh from catalogue**. It copies the brand, material, colour and temperatures again, and keeps your filament's name, notes and diameter.

Products and colours are occasionally removed from the database upstream. A spool made from one keeps working and shows **No longer in catalogue**; the product page lists removed colours separately.

## Update remaining weight

On a spool page, choose **Update remaining weight**:

- Enter the grams of filament remaining directly.
- Or weigh the whole spool and enter its empty weight. PrintBench subtracts the empty weight to calculate filament remaining.

Enter a reason for the correction. Stock history records the correction rather than replacing past usage. Negative results from the weighing helper are rejected.

## Log prints with spools

On a model's print form, add one or more **Spools used** rows. Enter the grams used for each spool. Repeated selections of the same spool are combined. Selecting one spool fills its brand, material and colour; recommended temperatures fill unanswered fields.

PrintBench totals the grams and estimates cost using each roll's purchase cost divided by its nominal filament weight. If any roll has an unknown price, the full automatic cost is unknown. Choose **Override total cost** to enter your own total. Slicer metadata never chooses a spool or splits aggregate grams among spools for you.

Stock is deducted for finished **successful, partial and failed** prints. In-progress amounts are estimates and do not deduct stock. Editing usage applies only the difference; deleting a print reverses its usage. Manual corrections remain in the history when later print edits adjust consumption.

If recorded usage exceeds tracked stock, PrintBench rejects the save. Adjust the usage or weigh the spool and correct its remaining weight before saving again.

Manual logging without inventory still works. Marking a queue request done creates its usual basic print log; edit that log to add spools afterward. Archived spools can remain on existing logs but cannot be added to new usage.

## Backups

Filament specifications, spools, stock history and print usage are included in the [metadata backup](/deploy/backups), as well as database dumps, along with which catalogue entry each filament and spool came from. They are not stored in model sidecars.

The catalogue itself isn't part of your data and isn't backed up: it ships with PrintBench, and after a restore the worker reloads the catalogue of the version you're running.

Printer slot tracking, consumption synchronisation, Spoolman, CSV import/export and shopping lists are not part of this release.
