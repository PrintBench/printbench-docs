# Models

A **model** is the unit PrintBench works in: usually one folder of files for one printable thing, with its own name, preview, tags, creator, licence, notes and print history. How folders become models is explained in [How Models Are Grouped](/concepts/grouping).

![The Models page: a grid of cards with thumbnails, file counts, sizes and dimensions](/images/guide/models-grid.png)

## Select several models

On the Models page, use the selection controls to pick individual models or choose **Select page**. Depending on your role, you can move the selection to another writable library, [merge](#merge-models-that-are-already-here) it into one model, add it to or remove it from a collection, mark it as liked, or remove it from the index while keeping its files. A move is queued. Follow its progress in **Background activity**.

Packages cannot be moved, merged or removed by these bulk actions; deselect them to use **Move**, **Merge** or **Remove** on the rest of the selection.

## The model page

Open any model from the grid, search results or the command menu.

![The model page](/images/guide/model-page.png)

### Preview

Use the thumbnail gallery to choose what to inspect. Select a printable file to open it in the interactive 3D viewer. Select project artwork or a print photo to see it as an image. When you return to a part, the viewer restores its camera position. Share links show printable parts and project artwork and keep private print photos private.

![A model with several files, and a thumbnail gallery to choose between them](/images/guide/model-gallery.png)

When there are more thumbnails than fit, use the arrow buttons under the strip to move through them. The numbers between the arrows show which ones are in view.

The 3D viewer loads meshes up to a size limit (an admin setting; see [Instance Settings](/admin/settings)). Bigger models show their thumbnail instead, with the option to load anyway.

::: tip Where thumbnails come from
If a 3MF exported from a slicer contains an embedded plate render, PrintBench uses that in preference to rasterising. Otherwise it renders one itself. Model cards show the _printable_ format (STL, 3MF…) even when the chosen artwork is an image such as a WEBP. See [Previews & Thumbnails](/concepts/previews).
:::

### Header actions

![The Collections menu on a model page](/images/guide/model-collections.png)

| Action                 | Who      | What it does                                                                                                                                       |
| ---------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| ❤️ **Like**            | Everyone | Adds the model to your private [Liked](/guide/organising#liked) list.                                                                              |
| **Add to print queue** | Everyone | Raises a [print request](/guide/print-queue) linked to this model.                                                                                 |
| **Collections**        | Members  | Add or remove the model from [collections](/guide/organising#collections).                                                                         |
| **Projects**           | Members  | Add or remove the model from [projects](/guide/projects).                                                                                          |
| **Share**              | Members  | Create or revoke a [share link](/guide/sharing). Only shown if sharing is enabled.                                                                 |
| **Add files**          | Members  | Upload more files into this model. See [Several files, one model](#several-files-one-model).                                                       |
| **Merge**              | Members  | Fold other models into this one. See [Merge models](#merge-models-that-are-already-here).                                                          |
| **Move**               | Members  | Move the model to another library.                                                                                                                 |
| **Remove / Delete**    | Members  | See [Removing Models](/guide/removing).                                                                                                            |
| **Open in slicer**     | Everyone | Hand a file to a desktop slicer. One printable file goes straight there; several ask which. See [Slicers & Printers](/guide/slicers-and-printers). |
| **Download all**       | Everyone | The whole model as a ZIP. See [Downloads](/guide/downloads).                                                                                       |

Packages and models that are missing from disk offer fewer actions. A model that can't be found shows a **Missing from disk** badge. See [Safety Guards](/concepts/safety).

### Several files, one model

A 3MF uploaded on its own becomes a model of its own. When a print comes as several files, such as a medication tub with one 3MF for the outer case and another for the inner, you can bring them together as one model. Different print profiles of the same thing work the same way: each is another 3MF.

#### Add files to a model

1. Open the model and choose **Add files**.
2. Drop the files, or press **Choose files**, then press **Upload**.
3. Go back to the model. The new files are in its file list once they have been indexed.

![The Add files page for a model](/images/guide/add-files.png)

The model keeps its name and cover. The one exception is a picture: add one to a model that only has a rendered cover, and the picture becomes the cover. If a file with the same name is already there, the new one is numbered and nothing is overwritten. Unpack ZIP files before adding them.

#### Merge models that are already here

Open the model you want to keep, choose **Merge**, then find and tick the others. You can also tick two or more models on the Models page, choose **Merge** there and pick the main one.

![Choosing a model to merge into this one](/images/guide/merge-models.png)

- **The main model keeps** its name, creator, licence, cover, address and share link.
- **The others bring** their files, tags, collections, [project memberships](/guide/projects), likes, links, [remix originals](#remixes), notes, photos, print history and queue entries. Their descriptions are added below the main one.
- **The others then go.** Their names, creators and licences are not kept, and their share links stop working.

::: warning A merge can't be undone
To separate the files again you would have to download them and upload them as new models.
:::

The merge runs in the background and waits for any scan of the library to finish. Follow it in **Background activity**.

#### What happens on disk

PrintBench decides what a model is from its folders, so both actions change files. A loose file such as `outer.3mf` moves into a folder of its own, `outer/outer.3mf`, and the other files join it there. Subfolders like `stl` and `images` are kept. Files from any other subfolder go directly in the model's folder, because a scan would otherwise split them off again.

This is why **Add files** and **Merge** are only offered in a library PrintBench can write to. In a read-only library, put the files in one folder yourself and scan again. Packages can't be combined either: they exist to keep their models apart.

### Model information

The panel beside the preview carries the facts about the model: its **library**, the **folder** it was indexed from, its **size** in millimetres, how many of its files are pre-supported, its **creator** and its **licence**.

The library name is a link. It opens [search](/guide/search) filtered to that library, which is the same view the **Library** facet gives you — a library has no page of its own because filtered search already is one, with the facets, sorting and paging built. The creator name works the same way.

### The file tree

Files are shown as a collapsible directory tree, with 3MF files listed first. Each file offers whatever applies to it:

- **Download**: see [Downloads](/guide/downloads).
- **Open in…**: launch that one file in a slicer, the same action the header button offers for the model as a whole. See [Slicers & Printers](/guide/slicers-and-printers).
- **Send**: push a sliced file to a printer.

### Editing details

Members can edit a model's details:

![The edit dialog with name, description, creator and licence](/images/guide/model-edit.png)

| Field           | Notes                                                                                         |
| --------------- | --------------------------------------------------------------------------------------------- |
| **Name**        | Defaults to a name worked out from the folder. An explicitly edited name is kept.             |
| **Description** | Free text about what the thing is. Distinct from [Notes](#notes) below, which is a dated log. |
| **Creator**     | Created if it doesn't exist yet.                                                              |
| **Licence**     | Pick a standard identifier so licences group together.                                        |
| **Tags**        | Add and remove; new tags are created as you type.                                             |
| **Remix of**    | The model or models this one was made from. See [Remixes](#remixes).                          |

In a library PrintBench can write to, these are also saved as a [`.printbench.json` sidecar](/concepts/sidecars) beside the model, so they survive losing the database.

### Remixes

If a model was made from another one, you can record what it is a remix of. The model's page then says **Remix of** under its name, with a link to the original. When the original is in your library, its own page lists the models made from it under **Remixes**.

![A model page with "Remix of Spiral Vase" under the model's name](/images/guide/model-remix.png)

Fill in **Remix of** when you [upload](/guide/uploading#model-details) the model, or later from **Edit**:

- **The original is in your library**: type part of its name and choose it from the list.
- **It is published somewhere else**: paste the link to its page. You can give it a name too; otherwise the page shows a shortened link.
- **You only know what it is called**: type the name and choose **Use "…", which is not in my library**.

![Choosing the original model in the edit dialog](/images/guide/model-edit-remix.png)

A model can have up to 20 originals. If an original is later removed from your library, the remix keeps its name but no longer links to it. [Share links](/guide/sharing) don't show what a model is a remix of.

### Source links

Models imported from a model site (or whose 3MF carries a recognised MakerWorld project) show a **Source links** section pointing back to the original page.

### Photos

**Photos** is what the thing actually looks like when it comes off the plate. A print log tells you a print succeeded; a photograph is the only reliable way to tell two versions of the same model apart six months later.

Add one with **Add photos** — several at once if you like. Each is stored with an optional **caption** and, like a note, may name a **print** from this model's history or no print at all. Click a tile to open the full-size image; from there you can edit the caption and the print it belongs to, or delete it.

A model holds up to **60** photos, and a single upload is capped at **25 MB**.

::: tip Your photographs are re-encoded, on purpose
Nothing is stored as you sent it. Every upload is decoded and written out as WebP at two sizes — one for the grid, one for the viewer. That is three things at once: it is the format check (a file that won't decode never reaches disk, whatever its name or content type claims), it bounds what a 48-megapixel phone photograph costs to serve, and it **strips the metadata your camera wrote**, including GPS coordinates. A shared workshop instance should not publish the owner's home address alongside a picture of a benchy.
:::

Uploading needs the **member** role. You can edit and delete your own photos; only an admin can change somebody else's. See [Roles & Permissions](/reference/roles).

#### Use a photo as the thumbnail

A model's thumbnail is picked for you, usually a render of its 3D file. To show a photo instead, open it and choose **Use as thumbnail**. It then appears on the model's card, on its queue entries, and first on the model page. The photo is marked **Thumbnail** in the grid.

To go back, open the same photo and choose **Use default thumbnail**. Deleting the photo does the same.

Any **member** can choose the thumbnail, whoever uploaded the photo. The choice isn't written to the [sidecar](/concepts/sidecars), and share links and the API keep using the model's own files.

### Notes

**Notes** is the model's working log: what went wrong, what fixed it, what to do differently next time. Each note keeps its author and the date it was written, newest first, and nothing overwrites what came before.

![Two notes on a model, one of them naming the print it is about](/images/guide/model-notes.png)

> First one warped off the bed at 40mm. Raised the bed to 65 and added a brim; second came out clean.

A note can name a **print** from this model's history, or no print at all. Both are ordinary. A problem is usually found on one particular run, while the lesson drawn from it — _print the hinge face down_ — outlives that run and belongs to the model. "No particular print" is the default, and the choice only appears once the model has prints to choose from.

Deleting a print from the history does **not** delete the notes written about it. They stay, and simply stop naming a print: that note is often the only record of why the next print worked.

Writing a note needs the **member** role. You can edit and delete your own; only an admin can change somebody else's, because a note is their account of what they did. See [Roles & Permissions](/reference/roles).

::: tip Notes or description?
The **Description** in the edit dialog says what the model _is_, is overwritten whenever anyone edits it, and is written out to the [sidecar](/concepts/sidecars). **Notes** are dated entries that accumulate. If you would want to read it back in order, it's a note.
:::

### Print history

Each model has its own [print history](/guide/print-history): who printed it, on what, and how it went, plus a success rate. A model whose only print is still running has no verdict yet, so its success rate is shown as unknown rather than 0%.

![A model's print history with a logged successful print](/images/guide/model-print-history.png)

## Metadata that fills itself in

New 3MF files can supply a title, designer, description, licence, source-file dates and cover image automatically. Edits you make always win over embedded metadata. The details are in [Importing from Model Sites](/guide/imports#what-3mf-files-can-supply).
