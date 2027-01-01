# Instance Settings

![The instance Settings page](/images/admin/settings.png)

**Manage → System settings** holds the instance-wide options. Anything that belongs to a single library is on that library instead (see [Libraries](/admin/libraries)).

## This instance

| Setting                   | Default      | What it does                                                                                                                                    |
| ------------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **Name**                  | `PrintBench` | Shown in the sidebar and the browser tab.                                                                                                       |
| **New accounts start as** | Viewer       | The role given to accounts created without an explicit role. _Viewers_ can browse and download; _Members_ can also edit, upload and log prints. |

## Safety

| Setting                         | Default | What it does                                                                                                                                                               |
| ------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Keep missing models for**     | 30 days | A model whose files vanish is kept this long before it can be removed. This is what makes an unmounted drive recoverable, shorten it with care. Allowed range: 1–365 days. |
| **Write metadata back to disk** | On      | Keeps a `.printbench.json` beside each model in _writable_ libraries, so tags, creator and licence survive losing the database. Never touches your model files.            |

See [Safety Guards](/concepts/safety) and [Metadata & Sidecars](/concepts/sidecars).

## Browsing

| Setting                             | Default | What it does                                                                                                                                                                          |
| ----------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Load meshes in the viewer up to** | 150 MB  | Larger models show their thumbnail instead, with the option to load anyway. Raise it if you have the memory.                                                                          |
| **Track metadata problems**         | On      | Reports models with no licence, creator, tags or preview on the [health page](/admin/health). Turn it off if you don't curate that far. The important checks keep running either way. |
| **Allow share links**               | Off     | Lets a signed-out visitor open a model that has been explicitly [shared](/guide/sharing). Off means the instance is entirely private, and turning it off closes every existing link.  |

## Print queue

| Setting              | Default | What it does                                                                                                                                                                        |
| -------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Reference prefix** | `PB`    | Starts the reference of every new [print request](/guide/print-queue#reference-numbers), as in `PB-001`. 1 to 8 letters or numbers. Requests that already have a reference keep it. |

## Print costs

Used by the [cost estimate](/guide/print-history#estimating-cost) on a model's page. Members can change both for a single estimate.

| Setting                       | Default | What it does                                                                                                                    |
| ----------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **Electricity price per kWh** | 0       | The price on your electricity bill, in the currency you use for spool prices. `0` leaves it unset.                              |
| **Average printer power (W)** | 120     | What a printer draws on average over a whole print, not the maximum on its label. A plug-in energy meter gives the best figure. |

## Updates

| Setting                    | Default | What it does                                                                                                                                                                                                                                        |
| -------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Check for new versions** | On      | Compares the version this instance runs against the latest published release every few hours, and shows a notice to admins when a newer one exists. Sends nothing about the instance or its library. Off means no outbound request for this at all. |

The card above the switch shows the version you're running, whether anything newer exists, and a **Check now** button. See [Update Notifications](/deploy/update-notifications).

## Diagnostics

| Setting                       | Default  | What it does                                                                                           |
| ----------------------------- | -------- | ------------------------------------------------------------------------------------------------------ |
| **Keep the audit trail for**  | 365 days | How long the record of sign-ins and changes under **Diagnostics** is kept. `0` keeps everything.       |
| **Keep application logs for** | 14 days  | Logs are for diagnosing a problem while it is fresh, and grow quickly on a busy library. 1 to 90 days. |

## API

| Setting                                         | Default      | What it does                                                                                                                             |
| ----------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| **Longest token lifetime**                      | 365 days     | Expiry choices longer than this are hidden when someone makes an API token. `0` means no limit. Existing tokens keep their dates.        |
| **Allow tokens that never expire**              | Off          | Convenient for an automation that should keep working, but a leaked token then works until someone revokes it.                           |
| **Requests per token**                          | 600 a minute | Each token may make this many requests a minute, with short bursts allowed. A client over the limit is told when to try again.           |
| **Allow webhooks to private network addresses** | On           | Lets webhooks reach services on your network, such as Home Assistant or n8n. Cloud metadata and link-local addresses are always refused. |

See [Tokens & Scopes](/api/tokens) and [Webhooks](/api/webhooks).

## What isn't here

Environment-level settings (database, secrets, ports, storage roots) are set in `.env` and the Compose files, not in the UI. See [Environment Variables](/reference/environment).
