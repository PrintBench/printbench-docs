# Uploading

Members and admins can add files to a library from **Upload**. Uploads need a library PrintBench is allowed to write into: a **Somewhere to upload to** library (see [Libraries](/admin/libraries#the-two-kinds-of-library)).

::: warning No upload target?
If no library accepts uploads, the page says so. Libraries pointed at "files I already have" stay read-only so nothing is ever written into them. Ask an admin to add an upload library.
:::

## Upload local files

![Upload page with optional Creator, Collections, Tags and Remix of fields above the file drop zone and link import form](/images/guide/upload.png)

1. Choose a library under **Save to library**.
2. Optionally fill in [Model details](#model-details) for the whole batch.
3. Drop files or folders onto the page, or select **Choose files** or **Choose a folder**.
4. Review the file list, remove anything you don't want to include, then select **Upload**. Models appear once the worker has indexed them.

### Model details

The same details apply to every model in the batch, including models unpacked from a ZIP. They also apply when you [import a model link](/guide/imports#import-by-link). If you need different creators for different models, upload them in separate batches.

- **Creator** — Choose an existing name or type a new one. Leave it blank to keep the creator supplied by the 3MF file or model site. A name you enter takes precedence.
- **Collections** — Choose an existing collection or type a new name to create one when the models are indexed.
- **Tags** — Add your own tags alongside any that PrintBench imports from the model site.
- **Remix of** — If the models were made from another model, say which. See [Remixes](/guide/models#remixes).

Select a field to see the names you already have, or start typing to narrow the list. Close spellings are offered too, and the list tells you when a name will be added as a new one.

Choosing a collection or tag from the list adds it straight away. If you type a new one, select **Add** or press **Enter** before typing the next name. PrintBench includes the last name you type even if you go straight to **Upload**. Select the **×** beside a name to remove it.

For example, if a ZIP contains six pieces of terrain, add the collection _Winter village_ and the tag _snow_. Every model indexed from the ZIP will appear in that collection with that tag.

### What makes uploads robust

- **Resumable.** Uploads use the [tus](https://tus.io) protocol, in small chunks, so a dropped connection loses very little and picks up where it left off. There is an 8 GB cap per file.
- **Handled by the worker.** A multi-gigabyte transfer never occupies the web tier.
- **Folder structure is kept.** That structure is what groups files into models, so a model with its own `stl` and `images` folders stays together.
- **ZIPs are extracted.** A `.zip` is unpacked server-side into its own folder rather than stored whole, so a downloaded pack can be dropped in as one file. Every entry is checked against zip-slip: an entry that tries to escape the destination is refused.

### Uploads to S3 libraries

Uploads are staged on the local data volume first, then streamed into the bucket as a multipart upload (8 MB parts, four in flight). That keeps peak memory around the in-flight window rather than the file's size, but it means the data volume needs room for your largest in-progress upload. See [S3 & Compatible Storage](/deploy/s3).

## Embedded metadata

Details embedded in a new 3MF, title, designer, description, licence, cover, can fill in the model's metadata automatically. See [Importing from Model Sites](/guide/imports#what-3mf-files-can-supply).

## Import from a link

The same page also imports a model straight from MakerWorld or Thingiverse. See [Importing from Model Sites](/guide/imports).

## Add to a model you already have

Uploading here always creates new models. To put another part or print profile into an existing one, open that model and choose **Add files**. See [Several files, one model](/guide/models#several-files-one-model).

## After uploading

- Edit the creator or tags for an individual model, or add a licence. See [Models](/guide/models#editing-details).
- If parts of one print arrived as separate models, [merge them](/guide/models#merge-models-that-are-already-here).
- If a pack split into more models than you expected, add a `.printbench.json` to its top folder. See [How Models Are Grouped](/concepts/grouping#taking-control-with-a-sidecar).
