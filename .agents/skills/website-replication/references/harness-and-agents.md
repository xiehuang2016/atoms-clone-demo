# Harness and Agents

## Initialize Before Coding

Create:

```text
specs/requirements.md
specs/architecture.md
specs/design-spec.md
specs/tasks.md
reports/evidence/
```

Each task records:

- objective;
- inputs;
- allowed paths;
- dependencies;
- acceptance commands;
- stop conditions.

## Phase Numbers

Use phase numbers in reports and task IDs when traceability matters:

```text
phase-1-discovery
phase-2-architecture
phase-3-implementation
phase-4-api
phase-5-qa
phase-6-deploy
```

## Agent Roles

| Role              | Owns                               | Must not do                        |
| ----------------- | ---------------------------------- | ---------------------------------- |
| Product analyst   | requirements, flows, acceptance    | silently expand scope              |
| UI researcher     | evidence, tokens, responsive audit | guess unvisited pages              |
| Architect         | contracts, boundaries, task graph  | implement competing copies         |
| Frontend engineer | pages, components, interactions    | bypass service contracts           |
| API engineer      | services, mocks, storage, OpenAPI  | change product scope unilaterally  |
| QA engineer       | tests, evidence, defects           | hide failures or weaken assertions |
| Release engineer  | CI/CD, artifact, live checks       | claim an unverified deployment     |

## Parallel Work

1. Assign disjoint file paths.
2. Publish the shared contract before parallel implementation.
3. Require agents to preserve each other's edits.
4. Integrate centrally and rerun full gates.

## Phase Acceptance

Do not advance when:

- evidence is insufficient;
- scope conflicts remain;
- required tests/build fail;
- API or deployment contracts are only partially implemented;
- reports describe unexecuted work as passed.
