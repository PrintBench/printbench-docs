# Roles & Permissions

Authorisation lives in one place: a `can(user, action)` function used by both the server (to enforce) and the UI (to decide what to show). Each action has a **minimum role**; roles are hierarchical, so admins can do everything members can, and members everything viewers can.

## The matrix

| Action                  | What it covers                                                                                                                                          | Viewer | Member | Admin |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | :----: | :----: | :---: |
| `filament:view`         | Browse the shared [filament library](/guide/filaments) and its catalogue                                                                                |   ✅   |   ✅   |  ✅   |
| `filament:manage`       | Add, edit, archive and measure shared spools and filament specifications                                                                                |        |   ✅   |  ✅   |
| `model:view`            | Browse and search models, creators, tags, collections                                                                                                   |   ✅   |   ✅   |  ✅   |
| `project:view`          | See [projects](/guide/projects) and what is in them                                                                                                     |   ✅   |   ✅   |  ✅   |
| `file:download`         | Download files and ZIPs                                                                                                                                 |   ✅   |   ✅   |  ✅   |
| `like:toggle`           | Like models (private)                                                                                                                                   |   ✅   |   ✅   |  ✅   |
| `list:manage`           | Manage your _own_ lists                                                                                                                                 |   ✅   |   ✅   |  ✅   |
| `request:create`        | Raise [print queue](/guide/print-queue) requests                                                                                                        |   ✅   |   ✅   |  ✅   |
| `token:manage`          | Make and revoke your own [API tokens](/api/tokens)                                                                                                      |   ✅   |   ✅   |  ✅   |
| `model:create`          | Create models                                                                                                                                           |        |   ✅   |  ✅   |
| `model:edit`            | Edit name, notes, creator, licence, tags; share; move; merge                                                                                            |        |   ✅   |  ✅   |
| `model:delete`          | Remove from library; delete files                                                                                                                       |        |   ✅   |  ✅   |
| `tag:edit`              | Rename, recolour, delete and merge tags                                                                                                                 |        |   ✅   |  ✅   |
| `collection:edit`       | Create and edit collections                                                                                                                             |        |   ✅   |  ✅   |
| `project:edit`          | Create, edit and delete projects, and choose what is in them                                                                                            |        |   ✅   |  ✅   |
| `creator:edit`          | Edit creators                                                                                                                                           |        |   ✅   |  ✅   |
| `file:upload`           | Upload files, import from model sites, Account-settings connections                                                                                     |        |   ✅   |  ✅   |
| `print:log`             | Log and edit [print history](/guide/print-history)                                                                                                      |        |   ✅   |  ✅   |
| `note:create`           | Write a [note](/guide/models#notes) on a model                                                                                                          |        |   ✅   |  ✅   |
| `note:manage`           | Edit and delete notes — your own; anyone's as an admin                                                                                                  |        |   ✅   |  ✅   |
| `photo:create`          | Upload a [photo](/guide/models#photos) to a model                                                                                                       |        |   ✅   |  ✅   |
| `photo:manage`          | Caption, relink and delete photos — your own; anyone's as an admin                                                                                      |        |   ✅   |  ✅   |
| `request:manage`        | Start, finish, fail and reopen queue requests, assign them to a printer, change other people's, and manage [people](/guide/print-queue#managing-people) |        |   ✅   |  ✅   |
| `scan:trigger`          | Trigger a normal scan                                                                                                                                   |        |   ✅   |  ✅   |
| `problem:resolve`       | Resolve or ignore [health](/admin/health) problems                                                                                                      |        |   ✅   |  ✅   |
| `health:view`           | Read [health](/admin/health) problems through the API                                                                                                   |        |   ✅   |  ✅   |
| `printhost:send`        | Send sliced files to a printer                                                                                                                          |        |   ✅   |  ✅   |
| `printhost:view-status` | See [Bambu printer status](/guide/slicers-and-printers#following-a-bambu-print) on the Dashboard                                                        |        |   ✅   |  ✅   |
| `library:manage`        | Add, edit, delete, schedule libraries; S3 connections; force or deep scans; restore sidecars; health page                                               |        |        |  ✅   |
| `printer:manage`        | Add, edit and remove printers in the list                                                                                                               |        |        |  ✅   |
| `printhost:manage`      | Configure printer connections and [Bambu Cloud status](/admin/printers#bambu-cloud-status)                                                              |        |        |  ✅   |
| `user:manage`           | Invite, create, suspend, delete, reset passwords                                                                                                        |        |        |  ✅   |
| `settings:manage`       | [Instance settings](/admin/settings)                                                                                                                    |        |        |  ✅   |
| `diagnostics:view`      | Audit trail, application logs and debug info                                                                                                            |        |        |  ✅   |
| `instance:backup`       | Download, schedule and restore [backups](/deploy/backups)                                                                                               |        |        |  ✅   |
| `webhook:manage`        | Add and edit [webhooks](/api/webhooks)                                                                                                                  |        |        |  ✅   |

Admins can manage anyone's lists, notes and photos; everyone else only their own.

## Special cases

- **Anonymous visitors** can do nothing, except open a model that has been explicitly [shared](/guide/sharing), when sharing is enabled.
- **A suspended user** is denied everything, even an admin.
- **An unknown role** grants nothing.
- **Scans:** members may trigger a normal scan through the [API](/api/) (the **Libraries** page itself is admin only), but _force/deep_ scans and _restoring sidecars_ need `library:manage`.
- **Password changes** are open to every signed-in user, including viewers.
- **Notes and photos belong to whoever added them.** A member may correct their own; changing a colleague's account of what they did takes an admin. One whose author's account has been deleted is governed by the role alone.
- **Hidden isn't protected.** UI elements you lack permission for are hidden, but every server action re-checks.

## Where things appear

| Sidebar item                    | Needs             |
| ------------------------------- | ----------------- |
| Filaments                       | `filament:view`   |
| Print queue                     | `request:create`  |
| Projects                        | `project:view`    |
| Upload                          | `file:upload`     |
| Libraries, Storage, Diagnostics | `library:manage`  |
| Printers                        | `printer:manage`  |
| People                          | `request:manage`  |
| API                             | `token:manage`    |
| Users                           | `user:manage`     |
| Webhooks                        | `webhook:manage`  |
| Backup                          | `instance:backup` |
| System settings                 | `settings:manage` |

Account settings is in the account menu, for every signed-in user.

## Choosing a role

See [Users & Roles](/admin/users#choosing-roles) for guidance.
