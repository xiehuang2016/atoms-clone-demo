# API and Persistence

## Core Rules

- Use HTTP methods, paths, status codes, and request/response bodies even with Mock API.
- Keep transport status separate from application error codes.
- Validate responses and important request data.
- Let pages consume domain services, not raw fixtures or storage.
- Never silently fall back from Real to Mock.

## Minimum Contract

Define:

- unified success and failure envelopes;
- stable error codes;
- transport status mapping;
- domain schemas;
- list/get/create/update/delete behavior;
- empty, conflict, validation, not-found, timeout, and network cases.

Use [api-contract-template.md](api-contract-template.md).

## Mock API

Recommended implementation:

- intercept real HTTP requests with MSW or an equivalent;
- keep handlers, fixtures, and database separate;
- support deterministic delayed progression for async workflows;
- derive state from timestamps or explicit seeded events, not unbounded randomness;
- validate persisted data before use.

## Local Persistence

Record:

- storage key and medium;
- schema version;
- initialization;
- migration;
- corrupt-data backup/recovery;
- cascade deletion;
- reset;
- export;
- quota/write failure behavior.

Label local persistence as demo-only unless the product requires more.

## Mock / Real Modes

Provide explicit configuration and a visible data-source indicator.

- Real mode missing configuration must return a clear error.
- Switching modes must abort in-flight requests.
- Do not mix records from different sources.

## Verification

Test:

- success and error envelopes;
- validation before transport;
- malformed responses;
- network/timeout/cancellation;
- CRUD and cascade behavior;
- persistence restoration and recovery;
- Mock/Real switching;
- OpenAPI versus handler consistency.
