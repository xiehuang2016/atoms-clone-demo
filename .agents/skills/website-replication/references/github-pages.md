# GitHub Pages Deployment

## Preconditions

- Repository and default branch confirmed.
- Pages Source set to `GitHub Actions`.
- Node and package-manager versions locked.
- Vite or equivalent base matches the repository subpath.
- Router basename derives from the build base.
- Static assets, API Mock worker, and 404 fallback paths are verified.

## CI

Trigger on pull request, default-branch push, and manual dispatch.

Run:

1. Dependency installation with the lockfile.
2. Format/lint/typecheck.
3. Unit and API tests.
4. Production build.
5. Browser installation and critical E2E.
6. Upload the verified production artifact and failure diagnostics.

Pin runner images when tool versions have a bounded OS support matrix. `ubuntu-latest` may move ahead of the current browser/tool support.

## Deploy

Use GitHub's artifact flow:

```text
configure-pages
  → upload-pages-artifact
  → deploy-pages
```

Deploy only after the CI workflow succeeds for the default branch, and preferably deploy the exact artifact from that CI run/commit.

## SPA

Choose either:

- HashRouter; or
- a verified static-host fallback such as copying `index.html` to `404.html`.

Prefer the simplest option that preserves the required URLs. Verify direct route load and browser refresh.

## Mock API

- Verify the service worker URL includes the project base.
- Verify Mock API requests are within the service worker scope.
- Confirm the default production configuration does not require a real backend when Mock is intended.

## Live Verification

Check:

- homepage;
- important routes;
- CSS, JS, and worker assets;
- direct route refresh;
- Mock API;
- project creation and persistence;
- console/network failures.

If Pages is disabled, the deployment workflow or repository settings are incomplete. Do not invent a live URL or successful deployment.
