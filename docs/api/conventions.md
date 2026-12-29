# Requests & Responses

Every endpoint follows the same rules, so a client written for one works for the rest.

## Requests

- Paths are relative to `/api/v1` on your instance.
- Send JSON bodies as `Content-Type: application/json`, up to 1 MiB. Model files go through [uploads](/api/uploads). Send [print photos](/api/endpoints#print-photos) as raw image bytes, up to 25 MiB each.
- Models are named by their `publicId`, the short id in their PrintBench URL. Everything else has a UUID `id`.
- Times are ISO 8601 in UTC, such as `2026-12-08T15:05:59.489Z`.
- `PATCH` changes only the fields you send. Send `null` to clear a field that can be empty.

## Responses

- A single resource is returned as itself. A list is `{ "data": [...], "nextCursor": ... }`.
- Responses may gain fields in any release. Ignore fields you do not recognise, and do not treat a `state` or `kind` value you have not seen as an error.
- Every answer is sent `Cache-Control: private, no-store`, so a proxy never keeps one person's data for another.
- Creating something answers `201` with a `Location` header. Work that continues in the background, such as an import or a scan, answers `202` with a `Location` to follow.

## Paging

Lists return up to `limit` items: 50 unless you ask, at most 100. When there are more, `nextCursor` is a string. Pass it back as `cursor` for the next page, with the same filters:

```bash
curl -H "Authorization: Bearer $TOKEN" \
  "https://printbench.example.com/api/v1/models?limit=100"
# … "nextCursor": "eyJ…" }
curl -H "Authorization: Bearer $TOKEN" \
  "https://printbench.example.com/api/v1/models?limit=100&cursor=eyJ…"
```

When `nextCursor` is `null` you have everything. A cursor is opaque: do not build or edit one.

Most lists page by position in their order, such as a model's name, so adding or removing items between pages never makes you skip or repeat one. Four lists are ordered by something that moves: search results by rank, the print queue as work is done, health problems and the filament catalogue. On those, a page can overlap the last one if things changed in between. Read them quickly, or de-duplicate by `id`.

## Errors

Every error is a [problem document](https://www.rfc-editor.org/rfc/rfc9457), sent as `application/problem+json`:

```json
{
  "type": "https://docs.printbench.app/api/errors/validation_failed",
  "title": "Request validation failed",
  "status": 422,
  "code": "validation_failed",
  "detail": "One or more fields are invalid.",
  "errors": [
    {
      "path": "body.modelPublicId",
      "message": "Invalid input: expected string, received undefined"
    }
  ],
  "requestId": "9b87dec7-35a0-4f60-be4c-3c4cd7d5265d"
}
```

- Act on `code`, which never changes meaning. `status` says what kind of failure it is, and `detail` explains this one in words you can show a person.
- `errors` lists each invalid field when validation fails.
- `requestId` is also sent as the `X-Request-Id` header. Quote it when reporting a problem: an admin can find the request in the logs with it.

Every code, and what to do about it, is in [Errors](/api/errors/).

## Retrying safely

A network failure can leave you not knowing whether a `POST` worked. Endpoints that create something accept an `Idempotency-Key` header: any unique string of up to 255 printable characters, such as a UUID.

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 6f1c0f0e-4b1f-4a43-9a51-2f3b2d1b4a77" \
  -d '{"modelPublicId": "ClLTHkjmVgAs", "outcome": "success"}' \
  https://printbench.example.com/api/v1/prints
```

- Send the same request again with the same key within 24 hours, and you get the first answer back, marked `Idempotent-Replayed: true`, instead of a second print logged.
- A request that failed does not keep its key, so retrying it does the work.
- Reusing a key for a different request is refused with `422` (`idempotency_key_reused`). A retry that arrives while the first is still running gets `409` (`idempotency_in_progress`): wait a moment and try again.

The [endpoint list](/api/endpoints) marks which endpoints accept a key.

## Rate limits

Each token may make a number of requests a minute, 600 unless an admin changes it, with short bursts allowed. Every answer says where you stand:

| Header                | Meaning                                    |
| --------------------- | ------------------------------------------ |
| `RateLimit-Limit`     | Requests allowed a minute.                 |
| `RateLimit-Remaining` | Requests left before you are slowed down.  |
| `RateLimit-Reset`     | Seconds until the allowance is full again. |

Over the limit, the answer is `429` (`rate_limited`) with a `Retry-After` header in seconds. Wait that long. Repeated failed sign-ins from one address are limited the same way, so a script with a wrong token backs off rather than hammering the server.

## Versioning

The API is versioned in its path. Within `/api/v1` changes only add (see [What it promises](/api/#what-it-promises)). A change that cannot be made that way would arrive as `/api/v2`, with v1 kept alongside it for a stated time. What changed in each release is in the [API Changelog](/api/changelog).
