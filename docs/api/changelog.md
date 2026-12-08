# API Changelog

What changed in `/api/v1`, release by release. Within v1 changes only add (see [What it promises](/api/#what-it-promises)), so nothing here should break a working client. Deprecations are listed with the date they end.

## Unreleased

The first version of the public API.

- **Tokens:** personal API tokens with scopes, made in **Account settings → API tokens**. Admins set the longest lifetime, whether tokens may never expire, and the rate limit, and can see and revoke every token in **Manage → API**.
- **Endpoints:** 89 of them, covering libraries, models, search, uploads and imports, the print queue, print history, filaments and spools, printers, health, settings, the audit trail and logs. See [Endpoints](/api/endpoints).
- **Webhooks:** signed events for changes to models, libraries, scans, the queue, prints, filament, printers, health and settings. See [Webhooks](/api/webhooks).
- **OpenAPI 3.1** document at `/api/v1/openapi.json`.
- **Deprecated:** the browser clipper's own routes under `/api/v1/clipper`. They may be removed from 30 June 2027. See [Clipper Routes](/api/clipper).
