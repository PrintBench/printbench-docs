# Connecting an App

This page is for people building an app that works with any PrintBench instance: a phone app, a desktop tool, a slicer plugin or a Home Assistant integration. It shows how the app should ask for access, check it and keep it.

## What the app asks for

Two things, and nothing else:

1. **The instance's address**, such as `https://printbench.example.com`.
2. **An API token** the person makes for the app in their PrintBench.

There is no separate secret, and the app never asks for the person's PrintBench password. The token acts as them, limited to the scopes they chose, and they can revoke it at any time without changing their password or affecting other apps. See [Tokens & Scopes](/api/tokens).

::: info Why not a username and password?
An app that takes a password holds the key to the whole account, for every app and every scope, and has to be trusted not to keep it. A token gives the app only what it needs, and taking it back doesn't lock the person out. PrintBench does not offer a way to sign in to the API with a password.
:::

## Connecting, step by step

### 1. Ask for the address, and check it

Let people type the address the way they open PrintBench in their browser. Add `https://` if they leave it out, and drop a trailing `/`.

Then fetch `/api/v1/openapi.json`. It needs no token, so it tells you whether a PrintBench server is there before you ask for anything else. Its `info.title` is `PrintBench API` and `info.version` is the server's version. If it isn't there, the address is wrong, or the instance runs a version from before the API.

### 2. Tell the person which token to make

Say exactly what to choose, using the scope names they will see. For example:

> In PrintBench, open **Account settings → API tokens** and choose **New token**. Name it _Spool Tracker_, tick `filament:read` and `filament:write`, then paste the token here. It starts `pb_pat_`.

Ask for the fewest scopes the app needs. If only some features need a scope, say which ones, so the person can leave it out. The full list is in [Scopes](/api/tokens#scopes).

Use a password field for the token, and check it looks like `pb_pat_` followed by 43 characters before sending it anywhere.

### 3. Check the token with `GET /api/v1/me`

Every working token can call `/api/v1/me`, whatever its scopes. The answer says whose token it is and what it can do:

```json
{
  "user": {
    "id": "1y5RKmeAmDcxw2qdvwhnhgnKsRPeE1Xq",
    "name": "Sam",
    "role": "member"
  },
  "token": {
    "id": "6f2a3e3c-8b8f-4a8e-9c55-1f4e6f0d2b71",
    "name": "Spool Tracker",
    "displayPrefix": "pb_pat_x7Qk2",
    "scopes": ["filament:read", "filament:write"],
    "createdAt": "2026-12-08T15:00:00.000Z",
    "expiresAt": "2027-03-08T15:00:00.000Z",
    "lastUsedAt": null
  }
}
```

Use it to:

- show who the app is connected as ("Connected to printbench.example.com as Sam");
- compare `token.scopes` with what the app needs, and say which are missing, rather than failing later;
- warn ahead of `token.expiresAt`, so the person can make a new token before the app stops working.

### 4. Keep the token safe

Store the address and token together in the platform's secure store: the Keychain on macOS and iOS, the Android Keystore, Windows Credential Manager, or the Secret Service on Linux. Never put the token in logs, crash reports or URLs. Use HTTPS for anything beyond the person's own machine: whoever reads a token can use it.

### 5. Handle being disconnected

A token can stop working at any time. Errors are [problem details](/api/conventions), and the `code` says what happened:

| Answer | `code`               | What the app should do                                                                                                        |
| ------ | -------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `401`  | `token_expired`      | Say the token has expired and ask for a new one.                                                                              |
| `401`  | `token_revoked`      | Say access was removed in PrintBench, and ask for a new token.                                                                |
| `401`  | `unauthenticated`    | The token is wrong or missing: ask for it again.                                                                              |
| `403`  | `insufficient_scope` | Name the missing scope (it is in the `WWW-Authenticate` header) and say which feature needs it. Keep everything else working. |
| `429`  | `rate_limited`       | Wait for the `Retry-After` seconds, then try again.                                                                           |

On a `401`, keep the address, so the person only has to paste a new token.

## Example

::: code-group

```ts [TypeScript]
const TOKEN_SHAPE = /^pb_pat_[A-Za-z0-9_-]{43}$/;
const NEEDED = ["filament:read", "filament:write"];

export async function connect(address: string, token: string) {
  let base = address.trim().replace(/\/+$/, "");
  if (!/^https?:\/\//.test(base)) base = "https://" + base;
  if (!TOKEN_SHAPE.test(token.trim()))
    throw new Error("That doesn't look like a PrintBench API token.");

  // 1. Is there a PrintBench server here?
  const spec = await fetch(`${base}/api/v1/openapi.json`).catch(() => null);
  const info = spec?.ok ? (await spec.json()).info : null;
  if (info?.title !== "PrintBench API") {
    throw new Error(
      "No PrintBench server answered at that address, or it predates the API.",
    );
  }

  // 2. Does the token work, and can it do what the app needs?
  const me = await fetch(`${base}/api/v1/me`, {
    headers: { Authorization: `Bearer ${token.trim()}` },
  });
  if (!me.ok) {
    const problem = await me.json().catch(() => ({}));
    throw new Error(problem.detail ?? `PrintBench answered ${me.status}.`);
  }
  const { user, token: granted } = await me.json();
  const missing = NEEDED.filter((scope) => !granted.scopes.includes(scope));

  // 3. Save base and token in the platform's secure store, then report back.
  return {
    base,
    version: info.version,
    user,
    expiresAt: granted.expiresAt,
    missing,
  };
}
```

```python [Python]
import re
import requests

TOKEN_SHAPE = re.compile(r"^pb_pat_[A-Za-z0-9_-]{43}$")
NEEDED = {"filament:read", "filament:write"}

def connect(address: str, token: str) -> dict:
    base = address.strip().rstrip("/")
    if not re.match(r"^https?://", base):
        base = "https://" + base
    token = token.strip()
    if not TOKEN_SHAPE.match(token):
        raise ValueError("That doesn't look like a PrintBench API token.")

    # 1. Is there a PrintBench server here?
    try:
        info = requests.get(f"{base}/api/v1/openapi.json", timeout=10).json()["info"]
    except (requests.RequestException, ValueError, KeyError):
        info = {}
    if info.get("title") != "PrintBench API":
        raise ValueError("No PrintBench server answered at that address, or it predates the API.")

    # 2. Does the token work, and can it do what the app needs?
    me = requests.get(f"{base}/api/v1/me", headers={"Authorization": f"Bearer {token}"}, timeout=10)
    if not me.ok:
        try:
            detail = me.json().get("detail")
        except ValueError:
            detail = None
        raise ValueError(detail or f"PrintBench answered {me.status_code}.")
    body = me.json()
    missing = sorted(NEEDED - set(body["token"]["scopes"]))

    # 3. Save base and token in the platform's secure store (for example, keyring), then report back.
    return {"base": base, "version": info["version"], "user": body["user"],
            "expires_at": body["token"]["expiresAt"], "missing": missing}
```

:::

Every later request sends the same header, `Authorization: Bearer <token>`, to `<base>/api/v1/…`.

## Web apps on another site

The API does not send CORS headers, so a web page served from another address cannot call it from the browser. Call it from your own server instead, or from a native app, a script or a browser extension. The [browser clipper](/api/clipper) is an extension for this reason.

## Signing in through the browser

Some apps let you sign in by opening a browser page (OAuth). PrintBench does not offer this yet: apps connect with a token, as above. If browser sign-in is added, it will give apps the same kind of token, so an app built as described here will not need to change how it calls the API.
