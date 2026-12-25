# Tokens & Scopes

A token lets a script or app act as you. It carries **scopes**, the kinds of thing it may touch, and every call is checked twice: the token must hold the scope, and you must be allowed to do it. A token can never do more than your role allows. If an admin narrows your role, every token you hold narrows with it.

## Making a token

Open **Manage → API** in the sidebar and choose **New token**. Every role has this page, viewers included.

![The New token form](/images/guide/api-token-new.png)

1. **Name it** after what will use it, such as _Home Assistant_ or _Print farm dashboard_. The name is how you will recognise it later.
2. **Choose when it expires**: 30 days, 90 days or 1 year. _Never_ is offered only if an admin allows it. Choices longer than the instance's limit are hidden.
3. **Choose its scopes.** Scopes are grouped by resource, such as **Models** and **Libraries**. Start from a preset and adjust individual scopes within each group:
   - **Read only**: every `:read` scope your role can use.
   - **Browser clipper**: `library:read` and `model:upload`, enough for the [browser clipper](/guide/imports#use-the-browser-clipper).
   - **Full access (as me)**: everything your role can use.
4. **Copy the token.** The message beside the Copy button confirms when the token reaches the clipboard. It starts `pb_pat_` and is shown once. PrintBench keeps only a hash, so a lost token cannot be shown again: make a new one.

Give each app its own token with the fewest scopes it needs. Then revoking one app's access leaves the others working, and a leaked token can do less.

Building an app that others will connect? See [Connecting an App](/api/apps).

## Scopes

| Scope              | Lets a token…                                                                                          | Least role |
| ------------------ | ------------------------------------------------------------------------------------------------------ | ---------- |
| `library:read`     | List libraries and their scan status.                                                                  | Viewer     |
| `library:write`    | Create, change and remove libraries.                                                                   | Admin      |
| `library:scan`     | Start library scans.                                                                                   | Member     |
| `model:read`       | Browse and download models, and read creators, collections, tags and search.                           | Viewer     |
| `model:write`      | Edit models, tags, collections and creators.                                                           | Member     |
| `model:delete`     | Remove models.                                                                                         | Member     |
| `model:upload`     | Upload files and import models from links.                                                             | Member     |
| `like:write`       | Like and unlike models.                                                                                | Viewer     |
| `queue:read`       | Read the print queue.                                                                                  | Viewer     |
| `queue:write`      | Add to the print queue, and work through it if your role allows.                                       | Viewer     |
| `print:read`       | Read print history.                                                                                    | Viewer     |
| `print:write`      | Log, edit and delete prints, and record printer maintenance.                                           | Member     |
| `filament:read`    | Read filaments and spools.                                                                             | Viewer     |
| `filament:write`   | Add, change and archive filaments and spools.                                                          | Member     |
| `printer:read`     | List printers and, from member up, the maintenance they are due. Never their addresses or credentials. | Viewer     |
| `printer:send`     | Send files to printers.                                                                                | Member     |
| `health:read`      | Read library health problems.                                                                          | Member     |
| `health:write`     | Ignore and resolve library health problems.                                                            | Member     |
| `user:read`        | List accounts.                                                                                         | Admin      |
| `settings:read`    | Read system settings.                                                                                  | Admin      |
| `settings:write`   | Change system settings.                                                                                | Admin      |
| `diagnostics:read` | Read the audit trail, logs and the debug report.                                                       | Admin      |
| `webhook:manage`   | Manage webhooks.                                                                                       | Admin      |

A scope is only offered to roles that can use it. Within a scope your role still decides: with `queue:write`, a viewer can ask for prints and change or cancel their own requests, while starting or finishing a print needs a member. See [Roles & Permissions](/reference/roles).

`GET /api/v1/me` and the token endpoints under `/me/tokens` need no scope. Any working token can see who it belongs to and revoke itself.

## Expiry and revoking

- A token stops working when it expires or when it is revoked: at once, with no grace period. A call with it is answered `401` with the code `token_expired` or `token_revoked`.
- Revoke your own tokens in **Manage → API**, or with `DELETE /api/v1/me/tokens/{id}`.
- Each token shows when it was last used, so a token nothing uses any more is easy to spot.
- If your account is suspended, your tokens stop working until it is restored.

## For admins

For an admin, **Manage → API** also lists everyone else's live tokens under **Other people's tokens**, with their owner, scopes and last use. Everyone else sees only their own. It flags tokens the current policy would not allow, such as one that never expires after non-expiring tokens were turned off, and an admin can revoke any of them. Revoking is recorded in the audit trail.

The policy is in **Manage → System settings → API**:

| Setting                                         | Default      | What it does                                                                                                           |
| ----------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------- |
| **Longest token lifetime**                      | 365 days     | Expiry choices longer than this are hidden when a token is made. `0` means no limit. Existing tokens keep their dates. |
| **Allow tokens that never expire**              | Off          | Convenient for automations that should keep working, but a leaked token then works until someone revokes it.           |
| **Requests per token**                          | 600 a minute | Each token may make this many requests a minute, with short bursts allowed.                                            |
| **Allow webhooks to private network addresses** | On           | See [Webhooks](/api/webhooks#addresses-webhooks-may-reach).                                                            |

Browser clipper tokens made before the API existed still work. See [Clipper Routes](/api/clipper).
