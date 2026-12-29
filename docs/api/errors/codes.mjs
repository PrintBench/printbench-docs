// Every error code the API answers with. One list feeds the index and a page per code,
// because each problem's `type` is https://docs.printbench.app/api/errors/<code>.
// Keep it in step with ERROR_CODES in packages/api/src/errors.ts in the app repository.
export const codes = [
  {
    code: "bad_request",
    status: 400,
    title: "Bad request",
    meaning:
      "PrintBench could not read the request: the body is not valid JSON, or an `Idempotency-Key` is not 1 to 255 printable characters.",
    fix: "Fix the request. Retrying it unchanged will fail the same way.",
  },
  {
    code: "unauthenticated",
    status: 401,
    title: "Authentication required",
    meaning:
      "No token was sent, or PrintBench does not recognise it. A suspended account's tokens get this answer too, on purpose, so it reveals nothing.",
    fix: "Send the token as `Authorization: Bearer <token>`, and check it was copied whole.",
  },
  {
    code: "token_expired",
    status: 401,
    title: "Token expired",
    meaning: "The token reached its expiry date.",
    fix: "Make a new token in **Manage → API** and put it in place of the old one.",
  },
  {
    code: "token_revoked",
    status: 401,
    title: "Token revoked",
    meaning: "Its owner or an admin revoked the token.",
    fix: "Make a new token if this app should still have access.",
  },
  {
    code: "insufficient_scope",
    status: 403,
    title: "Token lacks the required scope",
    meaning:
      "The token works, but was not given the scope this endpoint needs. `detail` names the scope.",
    fix: "Make a token that includes that scope. A token's scopes cannot be changed after it is made.",
  },
  {
    code: "forbidden",
    status: 403,
    title: "Not permitted",
    meaning:
      "The token has the scope, but its owner's role does not allow this, or this item is not theirs to change.",
    fix: "Ask an admin whether your role should allow it. See [Roles & Permissions](/reference/roles).",
  },
  {
    code: "demo_unavailable",
    status: 403,
    title: "Not available in the demo",
    meaning: "The public demo instance does not offer this.",
    fix: "Try it on your own instance.",
  },
  {
    code: "read_only_library",
    status: 403,
    title: "Library is read-only",
    meaning: "The library is an existing folder PrintBench may not write to.",
    fix: "Choose a library that accepts uploads (`GET /libraries?acceptsUploads=true`), or ask an admin to allow writes to this one.",
  },
  {
    code: "not_found",
    status: 404,
    title: "Not found",
    meaning:
      "Nothing exists at that address, or it is not yours to see. Someone else's upload or import is not found rather than forbidden, so ids reveal nothing.",
    fix: "Check the id. Models are addressed by their `publicId`.",
  },
  {
    code: "method_not_allowed",
    status: 405,
    title: "Method not allowed",
    meaning:
      "The path exists but not with this method, such as `PUT` where only `PATCH` is offered.",
    fix: "See the [endpoint list](/api/endpoints).",
  },
  {
    code: "conflict",
    status: 409,
    title: "Conflict",
    meaning:
      "The request is valid but clashes with the current state: a scan already queued, a library already being removed, a printer that refused the file.",
    fix: "Read `detail`. Most clear up on their own; check the state before trying again.",
  },
  {
    code: "idempotency_in_progress",
    status: 409,
    title: "A request with this Idempotency-Key is running",
    meaning:
      "An earlier request with the same `Idempotency-Key` has not finished.",
    fix: "Wait a moment and send it again with the same key. You will get that request's answer.",
  },
  {
    code: "payload_too_large",
    status: 413,
    title: "Payload too large",
    meaning: "The JSON body is over 1 MiB or a print photo is over 25 MiB.",
    fix: "Resize large photos. Send model files through [uploads](/api/uploads).",
  },
  {
    code: "unsupported_media_type",
    status: 415,
    title: "Unsupported media type",
    meaning:
      "The request has an unsupported media type or the photo cannot be decoded.",
    fix: "Send `Content-Type: application/json` for JSON. For a print photo send JPEG, PNG or WebP bytes and the matching image content type.",
  },
  {
    code: "validation_failed",
    status: 422,
    title: "Request validation failed",
    meaning:
      "A field, query parameter or path parameter is missing or not allowed. `errors` lists each one with its `path`, such as `body.libraryId` or `query.limit`, and a message.",
    fix: "Correct the fields listed. The [OpenAPI document](/api/#what-it-promises) gives each field's rules.",
  },
  {
    code: "idempotency_key_reused",
    status: 422,
    title: "Idempotency-Key already used for a different request",
    meaning:
      "The `Idempotency-Key` was used in the last 24 hours for a request with a different method, path or body.",
    fix: "Use a fresh key for each distinct request. A UUID is the easy choice.",
  },
  {
    code: "rate_limited",
    status: 429,
    title: "Too many requests",
    meaning:
      "The token used its requests for the minute, or there were too many failed sign-ins from your address.",
    fix: "Wait for the number of seconds in `Retry-After`, then carry on. See [Rate limits](/api/conventions#rate-limits).",
  },
  {
    code: "internal_error",
    status: 500,
    title: "Internal error",
    meaning:
      "Something went wrong inside PrintBench. Nothing about the cause is sent, in case it is sensitive.",
    fix: "Retry once. If it keeps happening, report it with the `requestId`: an admin can find the request in **Diagnostics** with it.",
  },
  {
    code: "unavailable",
    status: 503,
    title: "Service unavailable",
    meaning:
      "Something PrintBench relies on is not ready, such as the job queue while the worker starts.",
    fix: "Retry after a short wait.",
  },
];
