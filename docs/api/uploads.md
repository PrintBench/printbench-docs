# Uploads & Imports

Both need a token with `model:upload`, held by a member or admin. Both go into a library that accepts uploads: list those with `GET /api/v1/libraries?acceptsUploads=true`.

## Uploading a file

A file never travels through the API itself, so a multi-gigabyte upload doesn't tie up the web server. It takes three steps:

1. **Ask for a ticket.** `POST /api/v1/uploads` with the library, where the file goes in it, and its exact size in bytes:

   ```bash
   curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
     -d '{"libraryId": "d0b1b7f3-0ada-4709-8a29-d8a296f6515f", "path": "dragons/red-dragon.stl", "size": 5242880}' \
     https://printbench.example.com/api/v1/uploads
   ```

   The answer is the upload's record with an `uploadUrl`. The ticket is good for one file and six hours, and the URL is signed: it needs no `Authorization` header, so keep it to yourself.

2. **Send the file with [tus](https://tus.io)**, the resumable upload protocol, declaring the same size. Any tus 1.0 client works, and a dropped connection resumes where it stopped.

3. **Follow it** at `GET /api/v1/uploads/{id}`. `state` moves through `pending`, `uploading` and `processing` (stored, waiting for a scan to index it) to `done`, when `modelPublicId` names the model it became. A `failed` upload says why in `error`.

`path` may include folders, which are created as needed. A `.zip` is unpacked into a folder named after it. Files up to 8 GiB are accepted. The file goes where the ticket says, whatever a client claims in its own tus metadata.

### With curl

tus is two plain HTTP requests when you don't need resuming: create the upload, then send the bytes to the address it returns.

```bash
location=$(curl -si -X POST "$UPLOAD_URL" \
  -H "Tus-Resumable: 1.0.0" -H "Upload-Length: 5242880" \
  | tr -d '\r' | awk 'tolower($1) == "location:" { print $2 }')

curl -X PATCH "$location" \
  -H "Tus-Resumable: 1.0.0" -H "Upload-Offset: 0" \
  -H "Content-Type: application/offset+octet-stream" \
  --data-binary @red-dragon.stl
```

### With JavaScript

Using [`tus-js-client`](https://github.com/tus/tus-js-client) in Node:

```js
import { createReadStream, statSync } from "node:fs";
import * as tus from "tus-js-client";

const api = "https://printbench.example.com/api/v1";
const headers = {
  Authorization: `Bearer ${process.env.TOKEN}`,
  "Content-Type": "application/json",
};
const file = "red-dragon.stl";
const size = statSync(file).size;

const ticket = await fetch(`${api}/uploads`, {
  method: "POST",
  headers,
  body: JSON.stringify({
    libraryId: process.env.LIBRARY_ID,
    path: `dragons/${file}`,
    size,
  }),
}).then((response) => response.json());

await new Promise((resolve, reject) => {
  new tus.Upload(createReadStream(file), {
    endpoint: ticket.uploadUrl,
    uploadSize: size,
    onSuccess: resolve,
    onError: reject,
  }).start();
});

console.log("Uploaded. Follow it at", `${api}/uploads/${ticket.id}`);
```

### With Python

Using [`requests`](https://requests.readthedocs.io) and the two-request form of tus:

```python
import os
import requests

api = "https://printbench.example.com/api/v1"
auth = {"Authorization": f"Bearer {os.environ['TOKEN']}"}
file = "red-dragon.stl"
size = os.path.getsize(file)

ticket = requests.post(f"{api}/uploads", headers=auth, json={
    "libraryId": os.environ["LIBRARY_ID"],
    "path": f"dragons/{file}",
    "size": size,
}).json()

tus = {"Tus-Resumable": "1.0.0"}
created = requests.post(ticket["uploadUrl"], headers={**tus, "Upload-Length": str(size)})
created.raise_for_status()

with open(file, "rb") as body:
    requests.patch(created.headers["Location"], data=body, headers={
        **tus,
        "Upload-Offset": "0",
        "Content-Type": "application/offset+octet-stream",
    }).raise_for_status()

print(requests.get(f"{api}/uploads/{ticket['id']}", headers=auth).json()["state"])
```

For large files on an unreliable connection, use a tus client that resumes, such as [`tuspy`](https://github.com/tus/tus-py-client).

## Importing from a link

`POST /api/v1/imports` brings in a model from a MakerWorld or Thingiverse page: its files, title, creator, description, tags, licence and cover image. It works as an [import from the Upload page](/guide/imports) does.

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"libraryId": "d0b1b7f3-0ada-4709-8a29-d8a296f6515f", "url": "https://www.thingiverse.com/thing:123"}' \
  https://printbench.example.com/api/v1/imports
```

The answer is `202` with the import's `id`. Follow it at `GET /api/v1/imports/{id}`: `state` is `queued`, `importing`, `complete` or `failed`, and once complete `modelPublicId` names the new model.

- MakerWorld and Thingiverse use the connections saved in the token owner's **Account settings**. Without them the import is refused with a message saying what to save.
- Printables links are refused with a message, because [Printables only lets a browser download files](/guide/imports#printables). [Upload the files](#uploading-a-file) instead.
- Importing the same link into the same library again returns the existing import rather than starting another.
- Only you can see your own uploads and imports. Anyone else's id answers `404`.
