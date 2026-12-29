# Previews & Thumbnails

PrintBench renders previews itself, in pure TypeScript, with no native toolchain. That is a deliberate choice with some interesting consequences.

## A software rasteriser

A **z-buffer software rasteriser** streams triangles, so even a **6 GB STL** renders in bounded memory, something neither headless Chromium nor headless-gl can do. It is also **deterministic**:

- Renders are **golden-image tested**.
- Output is byte-identical on Windows and Linux.
- There is nothing to install on the host: no GPU, no GL drivers, no browser.

If a golden test fails, the render genuinely changed; the fixture shouldn't be refreshed without understanding why.

## Parsers

Mesh parsing is pure TypeScript. STL (binary and ASCII), 3MF, OBJ and PLY, with no compiled dependencies. Parsing is bounded: see [Large Libraries & Memory](/deploy/large-libraries) for the 3MF budgets.

### The 3MF parser is isomorphic

The same code produces the server-side thumbnail **and** the in-browser 3D view. three.js's own `3MFLoader` can't run in a Web Worker because it depends on `DOMParser`, so PrintBench uses its own parser in both places.

## What gets shown

A model's preview is chosen in this order:

1. A creator-supplied or cover image (names like `preview`, `cover`, `thumb`, `render`, `main`, or matching the model name).
2. An image in an `images`/`img`/`pics`/`photos` folder.
3. Any image.
4. The largest previewable mesh.

For a **slicer-exported 3MF**, its embedded plate render is used in preference to rasterising. When several covers are available, higher-resolution artwork is preferred over small thumbnails and plate renders.

A sidecar's `previewFile` overrides the choice, and a [photo chosen as the thumbnail](/guide/models#use-a-photo-as-the-thumbnail) comes before all of it on cards, in the queue and on the model page. See [How Models Are Grouped](/concepts/grouping#choosing-the-preview-file).

## States

Each derived artefact (thumbnail, geometry analysis) is `pending`, `ok`, `failed` or `skipped`. The UI shows processing labels, and **updates previews automatically as renders finish**; no refresh needed. A maintenance sweep every 15 minutes re-queues anything left pending, so a missing thumbnail heals itself.

A mesh that can't be parsed (truncated, corrupt, over budget) shows up as a _Could not be read_ [health problem](/admin/health); the file stays indexed and downloadable.

## Thumbnails are not photographs

Everything on this page describes **derived** artwork: rendered from a mesh, regenerable, and thrown away and rebuilt whenever the renderer changes. [Photos](/guide/models#photos) a person uploads are the opposite — the only copy there is — so they live in a store of their own under `/data/photos` rather than beside the thumbnails, and they are included in [backups](/deploy/backups) where thumbnails deliberately are not. Clearing the previews can therefore never cost you a photograph.

## Model cards vs artwork

Cards describe the **printable file format** (STL, 3MF…) independently of the artwork shown, so a model whose cover is a WEBP still reads as, say, _3MF_.

## The interactive viewer

The model page gallery can open individual printable parts in 3D. The viewer fetches the selected mesh and parses it in a Web Worker. When you switch parts, PrintBench releases the previous viewer and saves its camera position for when you return. Meshes above the **viewer size limit** (default 150 MB, see [Instance Settings](/admin/settings)) offer a button to load them.

For S3 libraries the viewer needs a CORS rule on the bucket; downloads and thumbnails don't. See [S3 & Compatible Storage](/deploy/s3#step-3-cors-for-the-3d-viewer).

## Concurrency

The worker runs one job of each kind at a time: one thumbnail render, one geometry analysis, one scan and so on. Different kinds can overlap, so a scan and a render may run together, but two thumbnails never render at once. There is no setting to change this.
