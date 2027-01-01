# Endpoints

Every endpoint in `/api/v1`, grouped as in the OpenAPI document. The [OpenAPI document](/api/#what-it-promises) is the full reference: every field, every parameter and every error each endpoint can answer with. This page is the map.

A scope only lets a token try: the owner's role still decides (see [Tokens & Scopes](/api/tokens)). ¹ marks endpoints that accept an [`Idempotency-Key`](/api/conventions#retrying-safely).

## Identity

| Method   | Path              | Scope     | What it does                           |
| -------- | ----------------- | --------- | -------------------------------------- |
| `GET`    | `/me`             | any token | The user and token making this request |
| `GET`    | `/me/tokens`      | any token | The caller's own tokens                |
| `DELETE` | `/me/tokens/{id}` | any token | Revoke one of your own tokens          |

## Likes

| Method   | Path                      | Scope        | What it does                               |
| -------- | ------------------------- | ------------ | ------------------------------------------ |
| `GET`    | `/me/likes`               | `model:read` | Models the user behind the token has liked |
| `PUT`    | `/models/{publicId}/like` | `like:write` | Like a model                               |
| `DELETE` | `/models/{publicId}/like` | `like:write` | Stop liking a model                        |

## System

| Method | Path            | Scope     | What it does                       |
| ------ | --------------- | --------- | ---------------------------------- |
| `GET`  | `/system/info`  | any token | What this instance is and supports |
| `GET`  | `/openapi.json` | none      | This document                      |
| `GET`  | `/`             | none      | Where to start                     |

## Libraries

| Method   | Path                              | Scope           | What it does                          |
| -------- | --------------------------------- | --------------- | ------------------------------------- |
| `GET`    | `/libraries`                      | `library:read`  | List libraries                        |
| `POST`   | `/libraries`                      | `library:write` | Add a library                         |
| `GET`    | `/libraries/{id}`                 | `library:read`  | Get a library                         |
| `PATCH`  | `/libraries/{id}`                 | `library:write` | Change a library                      |
| `DELETE` | `/libraries/{id}`                 | `library:write` | Remove a library                      |
| `GET`    | `/libraries/{id}/removal-preview` | `library:write` | What removing a library would do      |
| `POST`   | `/libraries/{id}/scans`           | `library:scan`  | Scan a library                        |
| `GET`    | `/libraries/{id}/scans`           | `library:read`  | A library's recent scans              |
| `GET`    | `/scans/{id}`                     | `library:read`  | Get a scan                            |
| `GET`    | `/system/folders`                 | `library:write` | Browse folders a library can point at |

## Models

| Method   | Path                         | Scope          | What it does                               |
| -------- | ---------------------------- | -------------- | ------------------------------------------ |
| `GET`    | `/models`                    | `model:read`   | List models                                |
| `GET`    | `/models/{publicId}`         | `model:read`   | Get a model with its files, tags and links |
| `PATCH`  | `/models/{publicId}`         | `model:write`  | Change a model's details                   |
| `POST`   | `/models/{publicId}/move` ¹  | `model:write`  | Queue a move to another writable library   |
| `DELETE` | `/models/{publicId}`         | `model:delete` | Remove a model                             |
| `GET`    | `/models/{publicId}/files`   | `model:read`   | List a model's files                       |
| `GET`    | `/models/{publicId}/archive` | `model:read`   | Download a whole model as a ZIP            |
| `GET`    | `/files/{id}/content`        | `model:read`   | Download a file's bytes                    |
| `GET`    | `/files/{id}/thumbnail`      | `model:read`   | A file's rendered thumbnail                |

## Collections

| Method   | Path                                  | Scope         | What it does                     |
| -------- | ------------------------------------- | ------------- | -------------------------------- |
| `PUT`    | `/models/{publicId}/collections/{id}` | `model:write` | Put a model in a collection      |
| `DELETE` | `/models/{publicId}/collections/{id}` | `model:write` | Take a model out of a collection |

## Uploads

| Method | Path            | Scope          | What it does                    |
| ------ | --------------- | -------------- | ------------------------------- |
| `POST` | `/uploads`      | `model:upload` | Get a ticket to upload a file ¹ |
| `GET`  | `/uploads/{id}` | `model:upload` | How an upload is going          |
| `POST` | `/imports`      | `model:upload` | Import a model from a link ¹    |
| `GET`  | `/imports/{id}` | `model:upload` | How an import is going          |

## Search

| Method | Path            | Scope        | What it does                                             |
| ------ | --------------- | ------------ | -------------------------------------------------------- |
| `GET`  | `/search`       | `model:read` | Search models                                            |
| `GET`  | `/search/quick` | `model:read` | Type-ahead across models, creators, tags and collections |

## Browse

| Method | Path                | Scope        | What it does     |
| ------ | ------------------- | ------------ | ---------------- |
| `GET`  | `/creators`         | `model:read` | List creators    |
| `GET`  | `/creators/{id}`    | `model:read` | Get a creator    |
| `GET`  | `/collections`      | `model:read` | List collections |
| `GET`  | `/collections/{id}` | `model:read` | Get a collection |
| `GET`  | `/tags`             | `model:read` | List tags        |

## Queue

| Method   | Path                | Scope         | What it does                                                 |
| -------- | ------------------- | ------------- | ------------------------------------------------------------ |
| `GET`    | `/queue`            | `queue:read`  | List the print queue                                         |
| `POST`   | `/queue`            | `queue:write` | Ask for something to be printed ¹                            |
| `GET`    | `/queue/stats`      | `queue:read`  | How many requests are in each state                          |
| `GET`    | `/queue/requesters` | `queue:read`  | List the people who have asked for prints                    |
| `GET`    | `/queue/printers`   | `queue:read`  | List the printers a request can be assigned to               |
| `GET`    | `/queue/{id}`       | `queue:read`  | Get a queue request                                          |
| `PATCH`  | `/queue/{id}`       | `queue:write` | Change a queue request, move it along, or link it to a model |
| `DELETE` | `/queue/{id}`       | `queue:write` | Remove a request from the queue                              |

## Prints

| Method   | Path                            | Scope         | What it does                           |
| -------- | ------------------------------- | ------------- | -------------------------------------- |
| `GET`    | `/prints`                       | `print:read`  | List print history                     |
| `POST`   | `/prints`                       | `print:write` | Log a print ¹                          |
| `GET`    | `/prints/stats`                 | `print:read`  | Print totals, overall or for one model |
| `GET`    | `/prints/{id}`                  | `print:read`  | Get a logged print                     |
| `PATCH`  | `/prints/{id}`                  | `print:write` | Change a logged print                  |
| `DELETE` | `/prints/{id}`                  | `print:write` | Delete a logged print                  |
| `GET`    | `/prints/{id}/photos`           | `print:read`  | List this print’s photos               |
| `POST`   | `/prints/{id}/photos`           | `print:write` | Add a photo to this print ¹            |
| `GET`    | `/prints/{id}/photos/{photoId}` | `print:read`  | Download a photo as WebP               |

### Print photos

Send one JPEG, PNG or WebP file per request, up to 25 MiB. Use the print’s UUID. PrintBench determines the model from the saved print, removes image metadata and creates a display image and a thumbnail.

```bash
curl -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: image/jpeg" \
  -H "Idempotency-Key: $UPLOAD_ID" \
  --data-binary @print.jpg \
  "https://printbench.example.com/api/v1/prints/$PRINT_ID/photos"
```

Choose a fresh `UPLOAD_ID` for each photo and reuse it when retrying the same upload. A successful upload returns `201`, the photo’s `id` and a `Location` header. Send the same bearer token with `print:read` to that location to view the image. Add `?variant=thumb` for the thumbnail. The list returns all photos attached to the print, newest first.

## Filaments

| Method   | Path                        | Scope            | What it does                                        |
| -------- | --------------------------- | ---------------- | --------------------------------------------------- |
| `GET`    | `/filaments`                | `filament:read`  | List filaments                                      |
| `POST`   | `/filaments`                | `filament:write` | Add a filament                                      |
| `GET`    | `/filaments/{id}`           | `filament:read`  | Get a filament                                      |
| `PATCH`  | `/filaments/{id}`           | `filament:write` | Change a filament                                   |
| `DELETE` | `/filaments/{id}`           | `filament:write` | Archive a filament                                  |
| `GET`    | `/filaments/{id}/spools`    | `filament:read`  | List a filament's spools                            |
| `POST`   | `/filaments/{id}/spools`    | `filament:write` | Add a spool of a filament                           |
| `GET`    | `/spools/{id}/history`      | `filament:read`  | A spool's stock changes and the prints that used it |
| `GET`    | `/filament-catalog`         | `filament:read`  | Search the bundled filament catalogue               |
| `GET`    | `/filament-lookup`          | `filament:read`  | Look up a scanned label or barcode                  |
| `PATCH`  | `/spools/{id}`              | `filament:write` | Change a spool                                      |
| `DELETE` | `/spools/{id}`              | `filament:write` | Archive a spool                                     |
| `POST`   | `/spools/{id}/measurements` | `filament:write` | Record how much is left on a spool                  |

## Printers

| Method | Path                    | Scope          | What it does                       |
| ------ | ----------------------- | -------------- | ---------------------------------- |
| `GET`  | `/printers`             | `printer:read` | List printers                      |
| `GET`  | `/printers/{id}`        | `printer:read` | Get a printer                      |
| `GET`  | `/printers/{id}/status` | `printer:send` | Ask a printer whether it is online |
| `POST` | `/printers/{id}/jobs`   | `printer:send` | Send a sliced file to a printer ¹  |

## Maintenance

| Method   | Path                        | Scope          | What it does                                |
| -------- | --------------------------- | -------------- | ------------------------------------------- |
| `GET`    | `/maintenance`              | `printer:read` | List the maintenance each printer is due    |
| `POST`   | `/maintenance/records`      | `print:write`  | Record maintenance as done ¹                |
| `DELETE` | `/maintenance/records/{id}` | `print:write`  | Remove a maintenance record made by mistake |

All three need the **member** role, like the [Maintenance](/guide/maintenance) page. With `printer:read`, a viewer can list printers but gets `403` here. Members can remove their own records, and admins anyone's: `lastDone.canUndo` says whether the caller may.

## Users

| Method | Path          | Scope       | What it does   |
| ------ | ------------- | ----------- | -------------- |
| `GET`  | `/users`      | `user:read` | List accounts  |
| `GET`  | `/users/{id}` | `user:read` | Get an account |

## Settings

| Method   | Path              | Scope            | What it does                      |
| -------- | ----------------- | ---------------- | --------------------------------- |
| `GET`    | `/settings`       | `settings:read`  | Read system settings              |
| `PATCH`  | `/settings`       | `settings:write` | Change system settings            |
| `DELETE` | `/settings/{key}` | `settings:write` | Put a setting back to its default |

## Health

| Method | Path                 | Scope          | What it does                            |
| ------ | -------------------- | -------------- | --------------------------------------- |
| `GET`  | `/problems`          | `health:read`  | List open library health problems       |
| `GET`  | `/problems/summary`  | `health:read`  | How many problems of each kind are open |
| `POST` | `/problems/ignore`   | `health:write` | Ignore problems                         |
| `POST` | `/problems/unignore` | `health:write` | Stop ignoring problems                  |
| `POST` | `/problems/resolve`  | `health:write` | Mark problems resolved                  |

## Diagnostics

| Method | Path            | Scope              | What it does             |
| ------ | --------------- | ------------------ | ------------------------ |
| `GET`  | `/audit-events` | `diagnostics:read` | Read the audit trail     |
| `GET`  | `/logs`         | `diagnostics:read` | Read the application log |
| `GET`  | `/debug-report` | `diagnostics:read` | The debug report         |

## Webhooks

| Method   | Path                                           | Scope            | What it does                          |
| -------- | ---------------------------------------------- | ---------------- | ------------------------------------- |
| `GET`    | `/webhooks`                                    | `webhook:manage` | List webhooks                         |
| `POST`   | `/webhooks`                                    | `webhook:manage` | Add a webhook ¹                       |
| `GET`    | `/webhooks/{id}`                               | `webhook:manage` | Get a webhook                         |
| `PATCH`  | `/webhooks/{id}`                               | `webhook:manage` | Change a webhook                      |
| `DELETE` | `/webhooks/{id}`                               | `webhook:manage` | Remove a webhook and its delivery log |
| `POST`   | `/webhooks/{id}/ping`                          | `webhook:manage` | Send a test event                     |
| `GET`    | `/webhooks/{id}/deliveries`                    | `webhook:manage` | Recent deliveries                     |
| `POST`   | `/webhooks/{id}/deliveries/{deliveryId}/retry` | `webhook:manage` | Send a delivery again now             |
| `GET`    | `/webhook-events`                              | `webhook:manage` | The events a webhook can receive      |
