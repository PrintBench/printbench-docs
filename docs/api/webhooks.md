# Webhooks

A webhook tells another service when something changes in PrintBench: a print logged, a model added, a spool running low. Instead of polling the API, Home Assistant, n8n or your own script receives a signed `POST` within seconds.

Webhooks are for admins. Add them in **Manage → Webhooks**, or over the API with a token holding `webhook:manage`.

## Adding a webhook

1. In **Manage → Webhooks**, choose **Add a webhook**.
2. Enter the address that should receive events, such as a Home Assistant webhook URL, and optionally what it is.
3. Choose the events to send, or **All events**, which includes events added in later versions.
4. Copy the **signing secret** (`whsec_…`) into the receiver. The receiver uses it to check that each event really came from PrintBench.

**Ping** sends a test event, and each webhook lists its recent deliveries with the answer it got. **Pause** stops sending without losing the webhook.

The secret is never sent over the API. An admin can show it again or rotate it in **Manage → Webhooks**. After **Rotate**, events are signed with both the old and the new secret for 24 hours, so you can update the receiver without missing any.

## What is sent

Each event is a `POST` with a JSON body:

```json
{
  "type": "print.logged",
  "timestamp": "2026-12-08T15:08:02.587Z",
  "data": {
    "id": "1e2c6fed-46df-4a66-9398-55407450fe19",
    "href": "/api/v1/prints/1e2c6fed-46df-4a66-9398-55407450fe19",
    "modelPublicId": "ClLTHkjmVgAs",
    "modelHref": "/api/v1/models/ClLTHkjmVgAs",
    "status": "success"
  }
}
```

`data` says which thing changed and gives an `href` to read it from the API, plus a few fields to tell events apart. It does not carry the whole resource. Fetch `href` with a token when you need the details: that way you always see the current state, even for an event retried hours later.

The headers follow [Standard Webhooks](https://www.standardwebhooks.com):

| Header              | Meaning                                                                       |
| ------------------- | ----------------------------------------------------------------------------- |
| `webhook-id`        | The event's id. The same on every retry, so use it to ignore duplicates.      |
| `webhook-timestamp` | When this attempt was signed, in Unix seconds.                                |
| `webhook-signature` | `v1,` and the signature. During a rotation, two of them separated by a space. |
| `User-Agent`        | `PrintBench/<version> (webhooks)`.                                            |

## Sending to Discord

PrintBench can post events straight to a Discord channel:

1. In Discord, open the channel's settings, choose **Integrations → Webhooks**, create a webhook and copy its URL.
2. Add that URL in **Manage → Webhooks**, and choose the events to post. There is nothing to do with the signing secret.
3. Press **Ping**. A test message appears in the channel.

Discord only accepts messages in its own format, so an address like `https://discord.com/api/webhooks/…` receives a readable message instead of the JSON above, naming the model, print request or filament the event is about. To post in a thread, add `?thread_id=` and the thread's id to the URL.

Treat the URL as a password: anyone who has it can post in the channel. **All events** can be a lot of messages, for example while a scan adds a new library. Discord limits how fast a webhook can post, and messages it turns away are retried later.

## Checking the signature

The signature is an HMAC-SHA256, in base64, of `<webhook-id>.<webhook-timestamp>.<body>`. The key is the part of the secret after `whsec_`, decoded from base64. Check it against the raw body, before parsing the JSON, and reject events whose timestamp is more than five minutes old.

Any [Standard Webhooks library](https://github.com/standard-webhooks/standard-webhooks/tree/main/libraries) does this for you. Without one:

::: code-group

```js [Node]
import { createHmac, timingSafeEqual } from "node:crypto";

export function verify(secret, headers, body) {
  const id = headers["webhook-id"];
  const timestamp = headers["webhook-timestamp"];
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;

  const key = Buffer.from(secret.replace(/^whsec_/, ""), "base64");
  const expected = createHmac("sha256", key)
    .update(`${id}.${timestamp}.${body}`)
    .digest("base64");
  return headers["webhook-signature"].split(" ").some((candidate) => {
    const [version, signature] = candidate.split(",");
    return (
      version === "v1" &&
      signature.length === expected.length &&
      timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
    );
  });
}
```

```python [Python]
import base64, hashlib, hmac, time

def verify(secret: str, headers, body: bytes) -> bool:
    msg_id = headers["webhook-id"]
    timestamp = headers["webhook-timestamp"]
    if abs(time.time() - int(timestamp)) > 300:
        return False

    key = base64.b64decode(secret.removeprefix("whsec_"))
    signed = f"{msg_id}.{timestamp}.".encode() + body
    expected = base64.b64encode(hmac.new(key, signed, hashlib.sha256).digest()).decode()
    return any(
        version == "v1" and hmac.compare_digest(signature, expected)
        for version, _, signature in (c.partition(",") for c in headers["webhook-signature"].split(" "))
    )
```

:::

## Answering, and retries

Answer with any `2xx` status within 10 seconds. Do the slow work afterwards. Redirects are not followed, and only the start of your answer is kept in the delivery log.

Any other answer, or none, is retried after about 1 minute, 5 minutes, 30 minutes, 2 hours, 6 hours, 12 hours and 24 hours: eight attempts over roughly two days. **Retry now** in the delivery log, or `POST /api/v1/webhooks/{id}/deliveries/{deliveryId}/retry`, sends one again at once.

A webhook whose every delivery has failed for three days is switched off, with the reason shown in **Manage → Webhooks** and recorded in the audit trail. Turn it back on once the receiver is fixed.

Events can arrive out of order, and the same event can arrive twice. Use `webhook-id` to ignore repeats and `timestamp` to ignore an event older than one you have already handled.

## Events

| Event                     | Sent when                                                                                                                                     |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `model.created`           | A model was added: found by a scan, uploaded or imported.                                                                                     |
| `model.updated`           | A model's details were changed.                                                                                                               |
| `model.deleted`           | A model was removed from PrintBench. A model whose files went missing is reported when it is pruned, with `reason: "missing"`.                |
| `upload.completed`        | An upload made through the API was stored and indexed.                                                                                        |
| `upload.failed`           | An upload made through the API could not be stored.                                                                                           |
| `import.completed`        | An import from a model site finished. `modelPublicId` names the new model.                                                                    |
| `import.failed`           | An import from a model site failed.                                                                                                           |
| `library.created`         | A library was added.                                                                                                                          |
| `library.updated`         | A library's settings were changed.                                                                                                            |
| `library.removed`         | A library was removed.                                                                                                                        |
| `scan.completed`          | A library scan finished, with how many models it added, updated and found missing.                                                            |
| `scan.failed`             | A library scan failed, or was stopped to protect metadata.                                                                                    |
| `queue.created`           | A print request was added to the queue.                                                                                                       |
| `queue.updated`           | A print request was changed.                                                                                                                  |
| `queue.status_changed`    | A print request moved to another status, with `from` and `to`.                                                                                |
| `queue.deleted`           | A print request was deleted.                                                                                                                  |
| `print.logged`            | A print was logged.                                                                                                                           |
| `print.updated`           | A logged print was changed.                                                                                                                   |
| `print.deleted`           | A logged print was deleted.                                                                                                                   |
| `printer.job_sent`        | A file was sent from PrintBench to a printer.                                                                                                 |
| `printer.print_started`   | A printer followed through Bambu Cloud started a print.                                                                                       |
| `printer.print_paused`    | A printer followed through Bambu Cloud paused its print.                                                                                      |
| `printer.print_resumed`   | A printer followed through Bambu Cloud resumed a paused print.                                                                                |
| `printer.print_completed` | A printer followed through Bambu Cloud completed a print.                                                                                     |
| `printer.print_failed`    | A print failed or was cancelled on a printer followed through Bambu Cloud. Bambu gives both the same state.                                   |
| `filament.created`        | A filament was added.                                                                                                                         |
| `filament.updated`        | A filament was changed.                                                                                                                       |
| `filament.archived`       | A filament was archived.                                                                                                                      |
| `spool.updated`           | A spool was added, changed, weighed or archived.                                                                                              |
| `spool.low`               | A spool's remaining filament fell to its low-stock warning. Sent once as it crosses, not on every print after.                                |
| `problems.changed`        | A health check found new library problems, such as missing files or duplicates, or found that earlier ones were fixed, with how many of each. |
| `settings.updated`        | System settings were changed, with which ones.                                                                                                |
| `webhook.ping`            | A test event, sent when an admin presses **Ping**.                                                                                            |

### Prints on a Bambu printer

The `printer.print_*` events come from the printer itself, so they need [Bambu Cloud monitoring](/admin/printers) switched on for that printer. They are separate from `print.logged`, which is about PrintBench's own print history. Each one names the printer and the job:

```json
{
  "type": "printer.print_completed",
  "timestamp": "2026-12-28T15:08:02.587Z",
  "data": {
    "id": "0c1f6c55-1c8e-4a55-9f0e-5d0f3f9f7a10",
    "href": "/api/v1/printers/0c1f6c55-1c8e-4a55-9f0e-5d0f3f9f7a10",
    "printerName": "Workshop A1",
    "jobId": "41",
    "jobName": "Benchy"
  }
}
```

`jobId` and `jobName` are Bambu's own, and are `null` when the printer does not report them. PrintBench only sends what it saw: a print already running when monitoring starts sends no `printer.print_started`, and one whose outcome Bambu never reported sends neither `printer.print_completed` nor `printer.print_failed`.

### Listing events from the API

`GET /api/v1/webhook-events` lists the same events from your instance, so a client can offer the ones its version knows about. New events may be added in any release. A webhook set to **All events** receives them without being changed.

## Addresses webhooks may reach

A webhook makes your server send requests to an address someone typed, so PrintBench limits where they go:

- **Never** to link-local addresses or the cloud metadata services (`169.254.169.254` and the like), multicast or reserved ranges, in any spelling of the address. These could hand out a cloud server's credentials.
- **Private network addresses** (`10.x`, `192.168.x`, `127.0.0.1` and the like) are allowed by default, because Home Assistant and n8n usually live there. Turn off **Allow webhooks to private network addresses** in **Manage → System settings → API** if the people who can manage webhooks should not reach your network.
- The address is checked when the webhook is saved, and again on every delivery after its name is resolved, so a DNS change cannot point an existing webhook somewhere forbidden.

## Keeping the history

Events and their delivery logs are kept for 30 days, then removed overnight.

Webhooks are not in [portable backups](/deploy/backups): their signing secrets belong to the instance they were made on. After a restore, add them again and give each receiver its new secret.
