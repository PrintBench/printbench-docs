# API Changelog

What changed in `/api/v1`, release by release. See [What it promises](/api/#what-it-promises) for the compatibility policy. This page also calls out changes to what an existing request does. Deprecations are listed with the date they end.

## v0.21.0

- **One queue request per copy.** `POST /queue` with a `quantity` above 1 now adds that many requests, each with a `quantity` of 1 and its own reference and status. The response is the first one, and its new `alsoAdded` field lists the `id` and `reference` of the rest. If your client follows a request after creating it, follow those too. `queue.created` is sent once for each.
- **Cost estimate settings.** `GET /settings` and `PATCH /settings` add `electricityPricePerKwh`, where 0 means not set, and `printerPowerWatts`, the average power a printer draws over a print.

- **Spool codes and barcodes.** Spools include `code`, the spool's own code, and `barcode`, the manufacturer's. Both can be set when a spool is created or changed. A new spool gets a `code` when you leave it out. Spools added before this release start with a null `code` and get one when a label is first printed.
- **Look up a code.** `GET /filament-lookup?code=` takes a barcode or a spool code and returns the spool, or the last roll with that barcode and the catalogue's matches. It uses `filament:read`. An unrecognised code returns `200` with `kind: unknown`; a `404` means the server is older than this endpoint.

## v0.20.0

- **Print photos.** `POST /prints/{id}/photos` uploads a photo with `print:write` and permission to add photos. `GET /prints/{id}/photos` lists photos and `GET /prints/{id}/photos/{photoId}` retrieves an image with `print:read`.
- **Remix attribution.** Model details return `remixOf`, and `PATCH /models/{publicId}` accepts it with `model:write` and permission to edit the model.
- **Printer temperatures.** `GET /printers/{id}/status` adds `temperatures`: the `nozzle`, `nozzleTarget`, `bed` and `bedTarget` a `bambu` printer last reported, in °C. It is null for other printers and while a `bambu` one is not online, and each reading is null until the printer reports it. A target of 0 means that heater is off.

## v0.17.0

- **Printer maintenance.** `GET /maintenance` lists what upkeep each printer is due, with the steps for each task. `POST /maintenance/records` records tasks as done, and `DELETE /maintenance/records/{id}` takes a record back. There is no new scope: reading uses `printer:read`, and recording and undoing use `print:write`, so tokens you already have can use them if you are a member or an admin.
- **Request examples.** The OpenAPI document includes example request bodies. Use the [Bruno collection](/api/bruno) to explore the REST API.

## v0.16.0

- **Queue references.** Every request has a `reference`, such as `PB-001`. The prefix is `queueReferencePrefix` in the admin settings. Queue webhooks include the reference too.
- **New queue statuses.** `failed` and `reprint` join `requested`, `printing`, `done` and `cancelled`. Both count as open. A client that asks for `status=requested,printing` will not see them until it adds them.
- **People.** `GET /queue/requesters` lists everyone who has asked for a print. Requests include `requesterId`, which is null once that person is removed.
- **Printers.** `GET /queue/printers` lists the printers a request can be assigned to: the same ones as `GET /printers`, for tokens with only `queue:read`. Requests include `printer`, and accept `printerId` when created or changed. This only records the assignment; no file is sent.
- **Every printer you own.** `GET /printers` now includes printers with no connection and those followed through Bambu Cloud. Each printer has a `manufacturer`, a `model` and a `kind`: `network`, `bambu` or `reference`. Only `network` printers take files; the others have an empty `acceptedExtensions` and a `protocol` of `none`.
- **Printer status.** `GET /printers/{id}/status` answers for a `bambu` printer with its latest report, and with 409 for a `reference` one.
- **Prints and printers.** Prints include `printerId`, and accept it when logged or changed. `GET /prints` can filter by it. A `printerName` that matches a printer is linked to it.
- **Queue filters.** `GET /queue` accepts `q`, `requesterId`, `printerId` and `due` (`overdue` or `soon`).
- **Queue counts.** `GET /queue/stats` adds `open`, `failed`, `reprint` and `dueSoon`.

## v0.14.0

- **Camera snapshot retention.** Admin settings include `cameraSnapshotRetentionDays`, the number of days to keep unattached camera jobs. It defaults to 14 days and accepts values from 1 to 365. Snapshots attached to print history are kept with the print.

## v0.13.0

- **Discover the API.** `GET /api/v1` answers without a token and returns the product, API and release versions, and links to the OpenAPI document, `/me` and these docs.
- **Read creator and collection summaries.** Model lists, search results and liked models include a nullable `creator` and a `collections` array. Both fields contain identifiers and display names.
- **Move models.** `POST /api/v1/models/{publicId}/move` queues a move to another writable library. Set `destinationPath` to choose a relative destination; otherwise the model's relative path is preserved. Packages cannot be moved this way. The token needs `model:write` and its owner needs model editing permission. Read the model again to confirm when its library changes.

## v0.12.0

The first version of the public API.

- **Tokens:** personal API tokens with scopes, made in **Account settings → API tokens**. Admins set the longest lifetime, whether tokens may never expire, and the rate limit, and can see and revoke every token in **Manage → API**.
- **Endpoints:** 89 of them, covering libraries, models, search, uploads and imports, the print queue, print history, filaments and spools, printers, health, settings, the audit trail and logs. See [Endpoints](/api/endpoints).
- **Webhooks:** signed events for changes to models, libraries, scans, the queue, prints, filament, printers, health and settings. See [Webhooks](/api/webhooks).
- **OpenAPI 3.1** document at `/api/v1/openapi.json`.
- **Deprecated:** the browser clipper's own routes under `/api/v1/clipper`. They may be removed from 30 June 2027. See [Clipper Routes](/api/clipper).
