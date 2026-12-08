# Architecture

## Choose by Evidence

Select the smallest architecture that supports:

- observed routes and interactions;
- reusable UI primitives;
- API and persistence boundaries;
- automated tests;
- target deployment constraints.

Avoid adding a backend, state library, or component framework only for perceived sophistication.

## Default Browser App Structure

```text
src/app/            route composition and providers
src/components/     shared UI primitives
src/features/       domain-owned pages and sections
src/services/       business services and HTTP client
src/mocks/          Mock API, fixtures, and database
src/stores/         local UI/domain state
src/types/          domain and API contracts
src/styles/         design tokens and global styles
tests/unit/
tests/e2e/
```

Adapt when the project has a real backend or server-rendering requirement.

## Data Flow

```text
Page
  → Feature hook
  → Domain service
  → HTTP client
  → Mock API or Real API
  → repository/database
```

Pages must not bypass the service layer for business data.

## Contract Requirements

Define routes, components, data ownership, response envelopes, errors, persistence, loading/empty/error states, and test seams before implementation.

## Decisions to Record

| Decision | Alternatives | Reason | Reversibility | Risk |
| -------- | ------------ | ------ | ------------- | ---- |

## File Ownership

Allocate non-overlapping paths before parallel work. Shared integration files belong to the coordinating agent.
