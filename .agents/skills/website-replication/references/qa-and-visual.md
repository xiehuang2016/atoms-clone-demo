# QA and Visual Acceptance

## Test Layers

- Unit: pure logic, contracts, stores, persistence, state machines.
- Component: user-visible behavior and accessibility.
- API: successful/error requests against the shared Mock contract.
- E2E: real browser paths, refresh, persistence, error recovery, responsive navigation.
- Visual: identical viewport and state comparison.

## Quality Commands

Run the project's declared commands, commonly:

```bash
<format-check>
<lint>
<typecheck>
<unit-test>
<build>
<e2e-test>
```

## Test Design

Prefer deterministic data and explicit clocks. Test observable outcomes, not implementation details. Do not raise coverage with assertions that cannot fail meaningfully.

## Visual Procedure

1. Capture the reference with URL, viewport, state, and timestamp.
2. Capture the implementation at the same viewport and state.
3. Scroll through lazy-loaded regions before full-page implementation captures.
4. Compare first fold and module structure separately.
5. Record dynamic campaigns, unavailable media, and loading gaps as distinct from layout defects.
6. Use numeric similarity only as supporting evidence; it does not replace structural review.

## Defect Record

| ID  | Severity | Symptom | Reproduction | Expected | Actual | Evidence | Status |
| --- | -------- | ------- | ------------ | -------- | ------ | -------- | ------ |

## Final Report

Include:

- scope and environment;
- executed commands and timestamps;
- passed/failed counts;
- defects and fixes;
- visual evidence and known differences;
- unexecuted checks;
- delivery decision.

Never report an unexecuted command as passed.
