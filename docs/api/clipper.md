# Clipper Routes

Before the public API, the [browser clipper](/guide/imports#use-the-browser-clipper) had three routes of its own. They still work, so clippers already installed keep working, but they are **deprecated, and may be removed from 30 June 2027**.

| Old route                          | Use instead                                 |
| ---------------------------------- | ------------------------------------------- |
| `GET /api/v1/clipper/libraries`    | `GET /api/v1/libraries?acceptsUploads=true` |
| `POST /api/v1/clipper/imports`     | `POST /api/v1/imports`                      |
| `GET /api/v1/clipper/imports/{id}` | `GET /api/v1/imports/{id}`                  |

Every answer from the old routes says so in its headers:

| Header        | Value                                                                                                                  |
| ------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `Deprecation` | When the routes were deprecated ([RFC 9745](https://www.rfc-editor.org/rfc/rfc9745)).                                  |
| `Sunset`      | `Wed, 30 Jun 2027 00:00:00 GMT`, after which they may be removed ([RFC 8594](https://www.rfc-editor.org/rfc/rfc8594)). |
| `Link`        | This page, as `rel="deprecation"`.                                                                                     |

## If you use the clipper

**Update the extension** from the [latest release](https://github.com/PrintBench/printbench/releases) before then. The updated clipper uses the public API, and still works with older PrintBench servers by falling back to the old routes.

**Your token keeps working.** Clipper connection tokens (`pb_clip_…`) became ordinary API tokens with the `library:read` and `model:upload` scopes. They are listed under **Account settings → Browser clipper** as before. The updated clipper also accepts an API token (`pb_pat_…`) made with the **Browser clipper** preset.

## If you wrote something against the old routes

Move to the public API. The differences:

- **Libraries** come back as a page, `{ "data": [...], "nextCursor": ... }`, rather than `{ "libraries": [...] }`. Each library has more fields; `id`, `name` and `backend` are unchanged.
- **An import's status** names the model `modelPublicId` rather than `publicId`, and includes the import's `id`.
- **Errors** are [problem documents](/api/conventions#errors). Show `detail` where you used to show `error`.
- **A suspended account's token** gets `401` from the public API, where the old routes answered `403`.
