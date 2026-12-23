# The PrintBench API

PrintBench has a REST API at `/api/v1` on your own instance. Scripts, home automation, print-farm dashboards and other apps can use it to:

- browse and search your library
- upload files and import models from links
- work through the print queue
- log prints and keep filament stock up to date
- send jobs to printers
- with an admin's token, manage libraries, settings and webhooks

It is the same PrintBench you use in the browser: every call acts as the person who made the token, and can never do more than their role allows.

## A first request

1. In PrintBench, open **Manage → API**, choose **New token**, name it and choose what it may do. Copy it: it is shown once.
2. Send it as a bearer token:

```bash
curl -H "Authorization: Bearer pb_pat_…" https://printbench.example.com/api/v1/me
```

The answer says who you are, what the token may do and when it expires. From there, `GET /api/v1/models` lists models and `GET /api/v1/search?q=benchy` searches them.

`GET /api/v1` needs no token and answers with the PrintBench and API versions plus links to the OpenAPI document and `/me`; use it to discover a server before authentication.

Tokens, scopes and expiry are covered in [Tokens & Scopes](/api/tokens).

## What it promises

- **Version 1 only ever adds.** New endpoints, new optional inputs, new response fields and new enum values can arrive in any release. Nothing is removed or renamed, no input becomes required, and no field changes type. Clients should ignore fields and values they do not recognise.
- **Every endpoint is described.** Your instance serves an OpenAPI 3.1 document at `/api/v1/openapi.json`, with no token needed. The same document is in the repository at [`docs/api/openapi.json`](https://github.com/PrintBench/printbench/blob/main/docs/api/openapi.json). Load it into any OpenAPI tool (Scalar, Redoc, Swagger UI, Postman) to browse it or generate a client, or use the ready-made [Bruno collection](/api/bruno).
- **CI holds it to that.** A pull request that would break a v1 client fails its checks.

## Pages in this section

| Page                                     | Contents                                                                           |
| ---------------------------------------- | ---------------------------------------------------------------------------------- |
| [Tokens & Scopes](/api/tokens)           | Making a token, what each scope allows, expiry and revoking.                       |
| [Connecting an App](/api/apps)           | How an app asks for an instance and a token, checks them and keeps them.           |
| [Requests & Responses](/api/conventions) | Paging, errors, retries with `Idempotency-Key`, rate limits.                       |
| [Endpoints](/api/endpoints)              | Every endpoint, grouped, with the scope it needs.                                  |
| [Bruno Collection](/api/bruno)           | Trying the API in a desktop app, without writing code.                             |
| [Uploads & Imports](/api/uploads)        | Sending files with tus, and importing from MakerWorld, Printables and Thingiverse. |
| [Webhooks](/api/webhooks)                | Being told when something changes, and checking the signature.                     |
| [Errors](/api/errors/)                   | Every error code, and what to do about it.                                         |
| [Clipper Routes](/api/clipper)           | The browser clipper's old routes, and when they stop working.                      |
| [API Changelog](/api/changelog)          | What changed in the API, release by release.                                       |

## Things to know

- **Use HTTPS** for anything beyond your own machine. A token is as good as a password to whoever reads it.
- **The demo instance refuses the API.** Tokens cannot be made there.
- **Large files never pass through the API itself.** Downloads are handed to nginx, or redirected to a signed S3 link, so let your client follow redirects. Uploads go to the worker over tus: see [Uploads & Imports](/api/uploads).
- **There is no CORS support yet**, so a web page on another site cannot call the API from the browser. Call it from a server or script.
