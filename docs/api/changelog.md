# API Changelog

What changed in `/api/v1`, release by release. Within v1 changes only add (see [What it promises](/api/#what-it-promises)), so nothing here should break a working client. Deprecations are listed with the date they end.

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
