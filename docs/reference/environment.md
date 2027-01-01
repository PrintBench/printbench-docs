# Environment Variables

For the [Quick Start](/getting-started/quick-start), PrintBench generates credentials automatically. To change the host port or mount an existing library, set `PRINTBENCH_PORT` or `LIBRARY_PATH` in an optional `.env` alongside the downloaded `compose.yaml`.

For source-based deployments, copy `.env.example` to `.env` and edit it. Docker reads only the keys under **Secrets**, **Your library** and **Docker stack**; Compose interpolates them into the containers. The **Local development** keys are read by the app itself when run outside Docker, and the containers never see them.

## Secrets

| Variable             | Required | Description                                                                                                                                                                                                                                          |
| -------------------- | :------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `POSTGRES_PASSWORD`  |    ✅    | Password for the bundled Postgres. No default. Compose refuses to start without it.                                                                                                                                                                  |
| `BETTER_AUTH_SECRET` |    ✅    | Signs sessions and links, and derives the key that encrypts stored printer, S3, import and Bambu Cloud credentials. Generate with `openssl rand -base64 32`. **Back it up; rotating it signs everyone out and makes stored credentials unreadable.** |

## Your library

| Variable            | Default       | Description                                                                                                                                        |
| ------------------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `LIBRARY_PATH`      | `./libraries` | Host folder holding your print files. Mounted at `/libraries`, read-only unless `LIBRARY_READ_ONLY=false`. nginx always mounts it read-only.       |
| `LIBRARY_READ_ONLY` | `true`        | Set to `false` to let `web` and `worker` write metadata sidecars into existing libraries. Replaces `LIBRARY_MODE` (`rw` → `false`, `ro` → `true`). |

## Docker stack

| Variable                 | Default                              | Description                                                                                                                                                                                                                                                                           |
| ------------------------ | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                   | `8080`                               | Port published by `docker-compose.local.yml`. Coolify doesn't publish it; Traefik proxies to nginx's port 80.                                                                                                                                                                         |
| `POSTGRES_USER`          | `printbench`                         | Database user.                                                                                                                                                                                                                                                                        |
| `POSTGRES_DB`            | `printbench`                         | Database name.                                                                                                                                                                                                                                                                        |
| `APP_URL`                | unset                                | Public URL the app is served from. Used for auth callbacks and signed links. Unset, links are built from the address each request arrived on. The `auth:reset` command needs it either way. Set it to your real origin (`https://prints.example.com`) when you put a domain in front. |
| `BETTER_AUTH_URL`        | `APP_URL`                            | Optional. Falls back to `APP_URL`; set it only if auth must use a different origin.                                                                                                                                                                                                   |
| `FILE_DELIVERY`          | `xaccel` in Docker, `stream` locally | `stream`: Node streams the bytes (development only). `xaccel`: hand off to nginx via `X-Accel-Redirect`. **S3 libraries ignore this** and always redirect to a presigned URL. Leave unset.                                                                                            |
| `LOG_LEVEL`              | `info`                               | How much of the application log is kept for **Diagnostics → Logs**: `debug`, `info`, `warn` or `error`. Everything still goes to `docker logs`.                                                                                                                                       |
| `WORKER_MEMORY_LOG`      | `0`                                  | Set to `1` for opt-in job and scan memory diagnostics. Logs IDs and process memory, not file contents. See [Large Libraries & Memory](/deploy/large-libraries).                                                                                                                       |
| `PRINTBENCH_AGENT_IMAGE` | unset                                | Image used in the [Blink agent pairing command](/admin/cameras#using-printbench-agent). Set it on web for source builds, including Coolify, to an image the home computer can run. Published versions use their matching image by default.                                            |

## Not passed through by Compose

The app reads these, but the Compose file does not hand them to the containers, so setting them in `.env` alone does nothing. Set them on the services named in an override file (`docker-compose.override.yml`, or a third `-f` file). When running locally with `npm run dev`, `.env` works as usual.

| Variable                      | Default | Service         | Description                                                                                                                                         |
| ----------------------------- | ------- | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BETTER_AUTH_TRUSTED_ORIGINS` | n/a     | `web`           | Optional. Further origins allowed to sign in, comma-separated, for when people reach the app by more than one address. `APP_URL` is always trusted. |
| `DATABASE_POOL_MAX`           | `10`    | `web`, `worker` | Most Postgres connections each process opens.                                                                                                       |
| `TZ`                          | `UTC`   | `web`, `worker` | Time zone for scan and backup schedules, such as `Europe/London`. The containers run in UTC whatever the host uses.                                 |

```yaml
services:
  web:
    environment:
      BETTER_AUTH_TRUSTED_ORIGINS: http://192.168.1.20:8080
      TZ: Europe/London
  worker:
    environment:
      TZ: Europe/London
```

## Set by Compose

You rarely change these; Compose sets them on the containers.

| Variable        | Value in Compose                                                       | Description                                                                    |
| --------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `DATABASE_URL`  | built from the Postgres settings                                       | Connection string.                                                             |
| `DATA_DIR`      | `/data`                                                                | Where thumbnails and derived assets are written, and where uploads are staged. |
| `LIBRARY_ROOTS` | `/libraries:/data/libraries`                                           | Where an admin may point a library. Confines the folder picker.                |
| `ACCEL_MOUNTS`  | `/_protected/library/=/libraries,/_protected/managed/=/data/libraries` | Maps nginx's internal locations to roots. **Must match `docker/nginx.conf`.**  |

## Local development

| Variable               | Default                                                      | Description                                                                                                                                                                                                               |
| ---------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NODE_ENV`             | `development`                                                | Ignored by Docker.                                                                                                                                                                                                        |
| `DATABASE_URL`         | `postgres://printbench:printbench@localhost:5433/printbench` | Matches `npm run db:up`. The test suite reads this too, without it the database-backed third of the suite can't run, and a green result proves much less than it appears to.                                              |
| `DATA_DIR`             | `./data`                                                     | Where generated thumbnails and derived assets are written.                                                                                                                                                                |
| `LIBRARY_ROOTS`        | the repository                                               | Where an admin may point a library, separated by the platform path separator (`:` on Linux/macOS, `;` on Windows). Unset in development means the repository, which makes the demo library visible without configuration. |
| `MANAGED_LIBRARY_ROOT` | `<DATA_DIR>/libraries`                                       | Where _somewhere to upload to_ libraries are created. Must be writable.                                                                                                                                                   |
| `WORKER_PORT`          | `3001`                                                       | Port the worker's HTTP server listens on (uploads, ZIPs).                                                                                                                                                                 |

## Verification scripts

Only used by the `verify:*` commands:

| Variable                                                                                 | Description                                                                                                                                                                            |
| ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `VERIFY_BASE_URL`                                                                        | Base URL of the running dev server the scripts drive.                                                                                                                                  |
| `VERIFY_S3_ENDPOINT`, `VERIFY_S3_BUCKET`, `VERIFY_S3_ACCESS_KEY`, `VERIFY_S3_SECRET_KEY` | Point `npm run verify:s3` at a bucket other than the bundled dev S3 server (SeaweedFS on `http://localhost:9000`). See [S3 & Compatible Storage](/deploy/s3#verifying-a-bucket-works). |

## What's configured in the UI instead

Site name, default role, grace period, sidecar writing, viewer size limit, metadata-problem tracking and sharing are **instance settings**, not environment variables. See [Instance Settings](/admin/settings). Library locations, schedules, S3 buckets and printers are configured per library or per printer in the UI.
