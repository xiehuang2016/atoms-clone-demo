---
name: website-replication
description: Reverse-engineer and rebuild websites through evidence-driven discovery, UI reconstruction, API mocking, automated QA, and deployment. Use when a user provides a public reference site or asks to clone a web experience; do not use for backend-only work or to copy protected assets.
---

# Website Replication

Build a faithful, testable reproduction from observed evidence, not memory or search snippets.

## Required Inputs

- `target_site`: public URL and the primary visual/interaction source.
- Project workspace or permission to create one.
- Required pages, user flows, and deployment target.
- Constraints for authentication, third-party services, data, and assets.

Optional inputs: `reference_sites`, design files, screenshots, API specifications, and brand assets.

If the target is inaccessible and no authorized evidence exists, stop. Do not invent the site.

## Operating Rules

1. Treat the target site as the source of truth. Secondary URLs may clarify behavior but never replace its visuals.
2. Record the URL, access result, viewport, timestamp, and evidence path for every important conclusion.
3. Visit pages and interactions directly. Do not infer unvisited pages from navigation labels.
4. Prefer original assets only when their use is permitted. Replace protected media with self-created or clearly licensed alternatives.
5. Keep business content out of page components. Use a service layer or explicit fixture boundary.
6. Put behavior, architecture, contract, or deployment changes into `specs/` before implementation.
7. Do not mark a phase complete when a required gate fails.

## Start a New Project

Do not reuse another project's historical conclusions.

1. Capture the brief in `specs/requirements.md`.
2. Create a task list with dependencies and file ownership in `specs/tasks.md`.
3. Establish quality commands and evidence directories before coding.
4. Initialize the repo using the factory templates when available; otherwise create only the directories the project actually needs.

Read [references/harness-and-agents.md](references/harness-and-agents.md) before project scaffolding, task delegation, or parallel file edits.

## Phase Gates

### 1. Discovery

Verify the public surface, sitemap, page structure, interactions, tokens, responsive behavior, and unknowns.

Read:

- [references/discovery.md](references/discovery.md)
- [references/ui-reconstruction.md](references/ui-reconstruction.md)

Stop after evidence and requirements are reviewable. Do not start production UI.

### 2. Architecture

Choose the smallest stack that supports the observed UI, state, Mock/Real API boundary, tests, and target deployment.

Read [references/architecture.md](references/architecture.md).

Output routes, component boundaries, data flow, ownership, storage, and test strategy.

### 3. UI and Interaction

Implement verified pages in priority order. Reuse components when they represent the same interaction, not merely because they look similar.

Use screenshots and computed styles to calibrate typography, spacing, color, responsive behavior, focus states, and motion.

### 4. API and Persistence

Use HTTP semantics even for local Mock API. Keep Mock and Real implementations on one contract.

Read:

- [references/api-and-persistence.md](references/api-and-persistence.md)
- [references/api-contract-template.md](references/api-contract-template.md)

### 5. QA and Visual Acceptance

Test real user paths and failure states. Compare identical viewports against captured evidence.

Read:

- [references/qa-and-visual.md](references/qa-and-visual.md)
- [references/qa-checklist.md](references/qa-checklist.md)

Do not report visual acceptance from screenshots that hide dynamic or lazy-loaded differences.

### 6. Deployment

Verify the production artifact before deployment. After deployment, verify the live URL, static assets, direct routes, Mock service worker or API path, and persistence.

Read [references/github-pages.md](references/github-pages.md).

Never claim a live deployment without a real workflow result and live check.

## Agent Coordination

When delegation is authorized, assign non-overlapping ownership:

- Product analyst: requirements, flows, acceptance criteria.
- UI researcher: site evidence, tokens, responsive behavior.
- Architect: contracts, module boundaries, task graph.
- Frontend engineer: pages and interactions.
- API engineer: service layer, Mock API, persistence, OpenAPI.
- QA engineer: tests and quality reports.
- Release engineer: CI/CD and deployment.

The coordinating agent owns integration and resolves conflicts. Do not let two agents edit the same files without coordination.

## Expected Outputs

Use phase-numbered filenames when the workspace requires traceable delivery:

```text
specs/
  requirements.md
  architecture.md
  tasks.md
  design-spec.md
docs/
  api/openapi.yaml
reports/
  phase-1-discovery-report.md
  phase-2-architecture-report.md
  phase-3-implementation-report.md
  phase-5-test-report.md
  phase-5-visual-regression-report.md
  phase-6-deployment-report.md
```

## Quality Gates

Run the project's declared verification commands after each phase. At minimum:

- Format or equivalent consistency check.
- Lint.
- Typecheck.
- Unit/contract tests.
- Production build.
- Critical-path E2E before deployment.

## Stop Conditions

Stop when:

- the primary site is inaccessible without authorized evidence;
- a page or interaction cannot be verified;
- protected assets cannot be replaced lawfully;
- a dependency, storage choice, API contract, authentication flow, deployment target, or permission requires user approval;
- required tests or build fail and cannot be fixed within scope;
- two agents have unresolved overlapping ownership;
- a live deployment requires credentials or repository settings the user has not provided.
