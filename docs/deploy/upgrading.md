# Upgrading

PrintBench tells you when a newer version has been released: see
[Update Notifications](/deploy/update-notifications) for the notice, what it
checks and how to turn it off.

## Local quick start

Back up the instance and keep its `credentials`, `pgdata` and `data` volumes.
Replace `compose.yaml` with the asset from the new
[GitHub release](https://github.com/PrintBench/printbench/releases), then run
`docker compose up -d` in the same folder. The file selects the matching app and
nginx images.

## Existing source-based deployment

```bash
git pull
docker compose -f docker-compose.yml -f docker-compose.local.yml up -d --build
```

Migrations run automatically at startup, **before** the app accepts traffic. They are **forward-only**, take a database backup before a major or minor version bump, and read the release notes' _Upgrade notes_.

## Before you upgrade

1. **Back up the database**: see [Backups & Restore](/deploy/backups).
2. **Read the release notes** for every version you're skipping. Each lists migrations and any renamed variables. They're collected under [Release Notes](/releases/index).
3. **Keep** your `LIBRARY_PATH`, database volume and data volume.
4. **Keep your credentials.** The quick start stores them in the `credentials` volume. Source-based deployments use `.env`, including `BETTER_AUTH_SECRET`.

## What happens at startup

Migrations run once, from the **`web`** container's entrypoint, which applies pending migrations and then starts the server. The `worker` waits for the schema to be ready rather than racing to apply it. If a migration fails the web container stops rather than serving a half-migrated database. Check `docker compose logs web`.

When a release ships newer [filament catalogue](/guide/filaments#filament-catalogue) data, the worker loads it on its first start, which takes a few seconds and needs no internet access. Until then the **Catalogue** tab says it is being prepared. Your own spools are never changed by a catalogue update.

## Rolling back

Migrations are forward-only, so there is no automatic downgrade. To roll back to an older version, restore the database backup you took beforehand, and deploy the older release.

## Notes on specific releases

| Version                     | Watch for                                                                                                                   |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| [0.16.0](/releases/v0.16.0) | Migrations `0035`–`0039` backfill queue references, requester names and printer links. Back up PostgreSQL before upgrading. |
| [0.5.1](/releases/v0.5.1)   | `LIBRARY_READ_ONLY` replaces `LIBRARY_MODE`. Coolify compose fix.                                                           |
| [0.5.0](/releases/v0.5.0)   | Migrations `0012`–`0014` (embedded metadata state, source imports, provider credentials).                                   |
| [0.3.0](/releases/v0.3.0)   | New 3MF size limits; opt-in writable libraries; memory diagnostics.                                                         |
| [0.2.0](/releases/v0.2.0)   | Migration `0011` adds `models.is_package`.                                                                                  |

## Releases and images

Releases are cut by pushing a `vX.Y.Z` tag that matches `package.json`. The release workflow validates the tag and authored notes and runs CI before publishing the app and nginx images with provenance attestations. The GitHub release includes the versioned Compose file. Stable releases update rolling image tags; prereleases publish only their explicit version tag and are never marked latest. Nothing is published by merging to `main`.

## After upgrading

- Open **Manage → Libraries** and run a scan if the release notes mention new analysis.
- Check **Library health** for anything new.
- Previously indexed records aren't automatically backfilled for new features such as embedded 3MF metadata. See [Importing from Model Sites](/guide/imports#what-3mf-files-can-supply).
