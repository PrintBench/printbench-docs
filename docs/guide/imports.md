# Importing from Model Sites

PrintBench can pull a model, files plus details, straight from **MakerWorld** or **Thingiverse**. It can also read details embedded in 3MF files you already have.

## Import by link

![The Upload page, with the drop zone above the form for importing a model link](/images/guide/upload.png)

1. Go to **Upload**.
2. Choose a **writable library** (an upload library).
3. Optionally fill in [Model details](/guide/uploading#model-details). A **Creator** you enter overrides the site's creator. Your **Tags** are added alongside the site's tags. Use **Collections** to file the model as it arrives.
4. Paste the model-page URL under **Import a model link** and select **Import model**.

PrintBench detects the provider from the URL and follows the background import. The form shows progress and links to the indexed model when it completes.

| Provider        | URL looks like                        | Needs                                               |
| --------------- | ------------------------------------- | --------------------------------------------------- |
| **MakerWorld**  | `https://makerworld.com/…/models/…`   | Your own account cookie, saved in Account settings. |
| **Thingiverse** | `https://www.thingiverse.com/thing:…` | Your own App Token, saved in Account settings.      |

An import brings in the title, creator, description, tags, licence, cover image, a source link and the supported STL / 3MF / OBJ / PLY files. Downloaded files go into a dedicated model folder and are indexed through the normal scanner. Where the library allows sidecar writes, details and source links are also written to a [sidecar](/concepts/sidecars).

### Repeating or retrying an import

If the link is already queued, importing or complete in the same library, leave **Model details** blank to follow the existing import. To change its details, open the model once the import finishes. **Files in an existing model are never overwritten** by an import.

If the import failed, submit the link again. You can add tags and collections on retry. If PrintBench already saved the model's details and reports a creator conflict, clear **Creator**, retry, then [edit the creator on the model page](/guide/models#editing-details).

## Use the browser clipper

Install PrintBench v0.8.0 or later and download the matching clipper from
[GitHub Releases](https://github.com/PrintBench/printbench/releases).

- **Chrome or Edge.** Extract `printbench-clipper-chrome-edge.zip`. Open
  `chrome://extensions` or `edge://extensions`, enable **Developer mode**,
  choose **Load unpacked**, and select the folder containing `manifest.json`.
- **Firefox 140 or later.** Download `printbench-clipper-firefox.xpi`. In
  `about:addons`, open the gear menu and choose **Install Add-on From File**.

In PrintBench, open **Account settings → Browser clipper** and generate a token
for your browser profile. An [API token](/api/tokens) made with the **Browser
clipper** preset works too. In the extension settings, enter your PrintBench address
and paste the token. Approve browser access to that address. Use HTTPS for remote
installations.

On a supported model page, open the clipper, choose a writable library and select
**Send to PrintBench**. MakerWorld and Thingiverse imports use the connections
saved in PrintBench.

You can send several models one after another without waiting. Open the clipper on
any page to see **Recent imports**, the last ten models sent from this browser:

- **Queued** and **Importing…** update while the clipper is open.
- **Imported** models have an **Open model** button that takes you to the model in
  PrintBench.
- Failed imports say what went wrong. Fix the cause, then select **Send again**.

The list belongs to this browser, so it leaves out links imported from **Upload**.
Sending a model to the same library again moves it to the top. **Disconnect** in the
extension settings clears the list.

Connection tokens expire after 90 days. Generate a new token to reconnect when
one expires or after restoring a portable backup. To invalidate a token, select
**Revoke** in PrintBench account settings. The extension sends the model URL,
selected library and token to your PrintBench server. It stores the token, and the
links and page titles of your recent imports, in your browser profile. Page titles are
never sent.

## Connecting your accounts

Credentials are entered in **Account settings**, never on the Upload form. Once you enter a MakerWorld or Thingiverse link, Upload shows whether that account is connected, with a link to set it up. Credentials are per user, encrypted at rest, and never returned to the browser after saving.

### MakerWorld

1. Open **Account settings → MakerWorld**.
2. Save your own MakerWorld `token` cookie (or a `Cookie` header containing `token=…`).
3. On **Upload**, paste a model URL. A `#profileId-…` fragment selects that published print profile; without one, the first published profile is imported.

Public metadata is available without a session; **resolving download links requires one**. PrintBench does not bypass browser challenges or extract cookies automatically.

### Thingiverse

1. Create an app via [Thingiverse's developer pages](https://www.thingiverse.com/developers) and obtain an **App Token**.
2. Open **Account settings → Thingiverse** and save the token. The field is masked, and after saving only its saved status is shown.
3. Paste a `thing:` URL on **Upload**.

PrintBench uses only the App Token, not the Client ID or Secret, and performs no OAuth login. **Remove API token** disconnects your own account.

If PrintBench reports that Thingiverse blocked the import with a browser check, try again later. You can also open the model on Thingiverse, download its files in your browser, and [upload them to PrintBench](/guide/uploading).

### Printables

PrintBench can't import from Printables. Printables only lets a web browser download files, after a check that PrintBench can't complete, and this applies to public, free models too.

Open the model on Printables, download its files in your browser, and [upload them to PrintBench](/guide/uploading). You can add the Printables page as a link on the model afterwards.

Versions up to v0.17.0 accept a Printables link, but the import fails with a message about checking access. Models you imported from Printables earlier keep their files, details and source link.

## Limits and caveats

- **Unofficial APIs.** MakerWorld imports use Bambu Cloud endpoints. They are not a documented stable contract and may need maintenance if the provider changes. Thingiverse uses its documented authenticated API.
- **File limits.** Model downloads are capped at 512 MiB per file, with at most 20 supported files per import. Optional remote artwork is capped at 16 MiB and 16 megapixels; embedded artwork at 4 MiB. Raster previews keep source resolution up to 2048 px without enlarging smaller images.
- **Network safety.** Requests go only to each provider's API and known download/image hosts, over HTTPS to public addresses, with redirects rejected. Credentials are never forwarded to CDN hosts.
- **Controlled errors.** Session expiry, refused access, rate limits, unsupported responses and storage or scan failures are reported as clear errors. Removing a credential, or changing permissions, takes effect before a queued import starts.
- **No guessing.** A local file can't be matched to a website from its filename alone. PrintBench doesn't search by filename; website metadata needs a model-page link.

## What 3MF files can supply

Newly indexed 3MF files can supply a **title, designer, description, licence, source-file dates and cover image**. The worker reads standard 3MF metadata and Bambu Studio's designer fields from the main model part, using OPC thumbnail relationships with common slicer paths as a fallback.

- **Edits win.** Metadata fills empty fields once. Existing database records, your edits (including deliberately cleared fields) and sidecar metadata take precedence. A scanner-generated name may be replaced by the embedded title; an explicitly edited name is kept.
- **Folders with several 3MFs.** The first live 3MF by relative path supplies the metadata; later files don't replace it.
- **Dates are the source file's**, not the date of upload to PrintBench or proof of publication anywhere.
- **Not backfilled.** Existing records aren't automatically updated. Re-upload into a new model to apply embedded metadata.
- **Source files are never modified.** Missing, malformed, oversized, ZIP64 or unsupported metadata falls back to normal geometry analysis and rendering.

### MakerWorld enrichment

If a newly indexed 3MF carries a MakerWorld `DesignModelId`, the worker makes bounded **public** requests to resolve the project, confirm the public design matches the internal identifier, and add its tags, description, creator, licence and source link. No cookie and no remote model download is needed. The sharpest embedded cover is still preferred. If the source is unavailable, private, changed or rate limited, the local metadata is still imported. Projects without a recognised identifier stay entirely local.
