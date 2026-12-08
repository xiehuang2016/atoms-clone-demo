# Discovery and Evidence

## Scope

Use this for Sitemap discovery, page inventory, interaction mapping, screenshots, and evidence capture.

## Procedure

1. Record the primary and secondary URLs, access time, browser, and viewport.
2. Open the homepage and enumerate links from header, footer, body, CTAs, and visible navigation menus.
3. Visit each candidate URL. Record HTTP/browser result, title, primary modules, and whether it is in scope.
4. Distinguish:
   - public static page;
   - authenticated page;
   - external service;
   - campaign/temporary overlay;
   - unavailable or unknown page.
5. Capture at least desktop and mobile evidence for in-scope pages.
6. Record dynamic states: loading, empty, error, hover, focus, open menu, carousel position, selected tab.
7. Note lazy-loaded gaps and overlays so they are not mistaken for permanent page structure.

## Evidence Layout

```text
reports/evidence/<phase>/data/
reports/evidence/<phase>/screenshots/
reports/evidence/<phase>/comparisons/
```

Use stable names containing page, state, viewport, and timestamp when the state changes.

## Evidence Record

For every material claim capture:

```text
Claim:
URL:
Viewport:
Captured at:
Screenshot:
DOM/computed-style evidence:
Confidence:
Unknowns:
```

## Sitemap Table

| URL | Status | Title | Page type | Entry point | Modules | In scope |
| --- | ------ | ----- | --------- | ----------- | ------- | -------- |

## Interaction Table

| Control | Observed behavior | Keyboard behavior | State persistence | Demo behavior | Contract impact |
| ------- | ----------------- | ----------------- | ----------------- | ------------- | --------------- |

## Rules

- Do not use search-result summaries as UI evidence.
- Do not assume navigation targets exist.
- Do not capture or reproduce protected user data.
- If a page changes during capture, preserve both observations and record the timestamp.
