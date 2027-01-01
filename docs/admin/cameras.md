# Blink Cameras

::: warning Beta
Blink camera support is opt-in and uses Blink's **unofficial** app API, which Blink can change without notice. A change at Blink's end can stop it working until PrintBench is updated. It has been verified with a **Blink Indoor** camera. Blink Mini and the outdoor cameras use the same calls but haven't been tested.
:::

A Blink camera pointed at a printer lets PrintBench show a recent picture beside the current job on the [Dashboard](/guide/slicers-and-printers#following-a-bambu-print), and keep the pictures taken during a print with that print's [history](/guide/print-history#camera-pictures).

![The Blink cameras card, with one camera watching a printer and a battery camera not in use](/images/admin/printers-blink.png)

Cameras work alongside [Bambu Cloud status](/admin/printers#bambu-cloud-status): a camera watches one of the Bambu printers shown on the Dashboard, and PrintBench uses that printer's status to know when a print starts, pauses and ends. OctoPrint, Moonraker and PrusaLink printers can't have a camera yet.

PrintBench only takes still pictures. It doesn't show live video, record clips, or change any Blink setting, and it doesn't arm or disarm your cameras.

## Before you start

- [Bambu Cloud status](/admin/printers#bambu-cloud-status) connected, with at least one printer ticked under **Show on Dashboard**.
- A Blink account that signs in with an email and password.
- `BETTER_AUTH_SECRET` set on the server, as the saved sign-in is encrypted with it.
- A running **worker**, and the [outbound connections](#outbound-connections) below.

## Connecting

1. Open **Manage → Printers** and find the **Blink cameras** card.
2. Enter your **Blink account email** and **password**, then **Connect Blink account**.
3. Blink sends a verification code, usually **by text message**, sometimes by email. The form says where it went. Enter it and **Verify code**.
4. Your cameras are listed. Doorbells are left out.

Blink may list PrintBench as a new phone signed in to your account. That's expected: PrintBench signs in the way the Blink app does. It keeps the same device identity whenever you reconnect, so Blink doesn't send a new code each time it refreshes the sign-in.

## Using PrintBench Agent

Leave **Connection** on **Direct** if your server can reach Blink. If a hosted server gets HTTP 406 before sign-in, try making the Blink requests from a computer at home. You need Docker on a machine that stays on and can reach your PrintBench HTTPS address and Blink.

1. Open **Manage → Printers → Blink cameras** at the HTTPS address the home computer will use. If you already connected Blink, choose **Reconnect**.
2. Choose **PrintBench Agent** under **Connection** and click **Add agent**.
3. Click **Copy command** and run it once in a terminal on the home computer. Keep the command private. It pairs one device and expires after 30 minutes.
4. Wait for **Online**, then sign in to Blink on this page and enter the verification code as usual. Try **Take a test picture**.

![The Add agent button after selecting PrintBench Agent for the Blink connection](/images/admin/printers-agent.png)

The container starts automatically after a restart unless you stop it. It needs no inbound port, VPN or database credentials. Use a trusted home computer. It receives your Blink sign-in details and makes the Blink requests, including token refreshes and scheduled pictures. The server still stores the pictures and runs the schedule.

**Offline** means PrintBench has stopped hearing from the container. Check that Docker is running and that the container can reach your HTTPS address without an interactive proxy login. Restart the existing container to reuse its volume. PrintBench won't fall back to direct requests. To switch back, choose **Reconnect → Direct** and sign in again.

One agent can be paired at a time. **Remove agent** revokes its access. If Blink was using it, reconnect to resume pictures. Your printer links and history stay in place. Remove the old `printbench-agent-…` container and its matching volume in Docker when you retire it. If you lose the volume, choose **Remove agent** before pairing a replacement. After losing the volume or restoring a backup, pair the agent again and reconnect Blink.

Removing an agent stops it from collecting new requests. If the home computer was compromised, secure your Blink account too. Removing the agent cannot invalidate Blink tokens the computer already received.

### Updating the agent

The card shows the agent version and warns if it differs from PrintBench. After upgrading the server, update the home container too. In Docker, stop the old container, keep its named volume, and recreate it using the matching PrintBench image with the command `agent`. Keep the same `PRINTBENCH_URL` and mount the original volume at `/data`. Omit `PRINTBENCH_PAIR`. Check for **Online** and take a test picture. You can also remove the pairing and use **Add agent** again if you prefer a new command.

For example, stop and remove the old container in Docker without deleting the volume. Replace the sample name, volume, URL and image below with your own. Keep the restart policy and 65-second stop timeout so the agent can finish sending a result during shutdown.

```sh
docker run -d --name printbench-agent-12345678 --restart unless-stopped --stop-timeout 65 -v printbench-agent-12345678:/data -e PRINTBENCH_URL=https://prints.example.com printbench-agent:local agent
```

For an unpublished source build, including Coolify builds from the repository, set `PRINTBENCH_AGENT_IMAGE` on the web service to the matching image available on the home computer. PrintBench only selects a published image automatically for release builds.

## Choosing cameras

For each camera:

- **Printer**: choose the Bambu printer it watches, or **Not watching a printer**.
- **Every**: the gap between pictures while a print runs, from 5 to 60 minutes. The default is 10.
- **Take a test picture**: asks the camera for a picture now. It appears on the card within a few seconds.

::: info One camera per printer
In this beta each printer can have one camera, and each camera watches one printer. A camera that can see two printers side by side can only be linked to one of them. This is a deliberate choice to keep the first version simple. If it doesn't fit your setup, say so in a [GitHub issue](https://github.com/PrintBench/printbench/issues) or on Discord.
:::

## When pictures are taken

While a linked printer is printing, its camera takes a picture:

| When                   | Picture                                                        |
| ---------------------- | -------------------------------------------------------------- |
| A minute into printing | The first layer.                                               |
| Every interval         | Progress, at the gap you chose.                                |
| When the print pauses  | One picture per pause.                                         |
| When the print ends    | The finished (or failed) print.                                |
| When someone asks      | **Take one now** on the Dashboard, or **Take a test picture**. |

No pictures are taken while the printer is idle, offline or can't be reached, so an idle printer costs nothing. There is always at least a minute between two pictures from one camera, however they are asked for.

If a camera fails to take a picture, PrintBench tries once more a minute later. If that fails too, it waits until the next picture is due rather than waking the camera again and again. The error shows under the camera on this card.

## Battery cameras

Every picture wakes the camera. A camera running on its batteries shows a warning on the card, because frequent pictures during long prints drain them faster. Plug it in by USB if you can, or choose a longer interval. PrintBench checks whether a camera is on batteries every half hour or so, while it is taking pictures.

## Keeping pictures

Pictures are grouped by print job. When someone [logs the print](/guide/print-history#camera-pictures), they can attach that job's pictures to it, and the pictures stay with the print from then on.

Jobs nobody attaches to a print are deleted after **Keep pictures not attached to a print for**, at the bottom of the card. It is 14 days to begin with and can be set from 1 to 365. The check runs with the nightly maintenance.

A print keeps up to 150 pictures. A very long print at a short interval keeps every other progress picture once it reaches that, and always keeps the first, last, pause and asked-for pictures.

Camera pictures are stored with [photos](/guide/models#photos) under `/data/photos`, so [backups](/deploy/backups#_4-uploaded-photographs) carry them. Deleting a print removes the link, and its pictures are deleted with the next nightly check after the retention period has passed.

## Who can see it

Members and admins see the camera picture beside each printer on the Dashboard, and can ask for a new one. Pictures attached to a print can be seen by anyone who can see the model. Only admins can connect the account, link cameras, or change the interval and retention.

## What's stored

PrintBench uses your password only to sign in. In agent mode, pending requests are encrypted in the database and removed when collected or expired. The agent volume holds its own connection credential and server address. Pairings and pending requests are excluded from PrintBench backups. PrintBench keeps the resulting sign-in tokens, encrypted, the device identity it signed in with, your Blink account number and region, each camera's name, model and power source, and the pictures it takes.

## Connection status

| Badge                     | Meaning                                                         | What to do                                                             |
| ------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------- |
| **Connected**             | The sign-in works.                                              | Nothing.                                                               |
| **Blink unreachable**     | The worker couldn't reach Blink, or Blink is limiting requests. | It retries on its own. Check [outbound access](#outbound-connections). |
| **Worker not responding** | A camera is linked but the background worker isn't running.     | Start the worker, and read its log.                                    |
| **Sign-in required**      | Blink no longer accepts the saved sign-in.                      | **Reconnect**.                                                         |

Worker messages about cameras start `[worker] Blink cameras:`.

## Reconnecting and disconnecting

**Reconnect** signs in again. Signing in to the same Blink account keeps your camera choices. Signing in to a different one replaces the cameras.

A linked camera that Blink no longer lists stays, marked as not on the account, so a fault at Blink can't lose your choices. Choose **Not watching a printer** to remove it.

**Disconnect** removes the saved sign-in and camera choices, after asking you to confirm. Pictures already taken stay with their prints.

After eight sign-in attempts in five minutes, sign-in pauses for five minutes.

## Outbound connections

| From       | To                                                                       | Used for                                    |
| ---------- | ------------------------------------------------------------------------ | ------------------------------------------- |
| **Web**    | `api.oauth.blink.com`, HTTPS (443)                                       | Signing in.                                 |
| **Web**    | `rest-prod.immedia-semi.com` and `rest-<region>.immedia-semi.com`, HTTPS | Finding your account and listing cameras.   |
| **Worker** | `api.oauth.blink.com` and `rest-<region>.immedia-semi.com`, HTTPS        | Refreshing the sign-in and taking pictures. |

In direct mode the web and worker make these requests. In agent mode the home computer makes them and contacts your PrintBench server at `/api/agent` over HTTPS. No inbound ports are needed at home.

## Troubleshooting

- **"Blink did not accept the sign-in"**: check the email and password by signing in to the Blink app.
- **HTTP 406 during "starting sign-in" or "opening the sign-in page"**: Blink refused the request before PrintBench sent your email or password. Check that the web container can reach `api.oauth.blink.com` over HTTPS. If you report the problem, include the HTTP status, the step shown in the message and your PrintBench version.
- **"Blink’s sign-in page has changed"**: PrintBench couldn’t find the sign-in form it needs. Check for a PrintBench update.
- **"The camera did not take the picture"**: a camera's very first picture sometimes fails while it wakes. Try again a minute later. If it keeps failing, check the camera is online in the Blink app.
- **No pictures during a print**: check the camera is linked to the printer on this card, and that the printer's status shows on the Dashboard. Pictures follow the printer's status, so a printer whose status isn't updating gets no pictures.
