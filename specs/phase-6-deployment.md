# Phase 6 GitHub Actions 与 Pages 部署

## Repository

- Remote：`git@github.com:xiehuang2016/atoms-clone-demo.git`
- Default branch：`main`
- Pages base：`/atoms-clone-demo/`
- Public URL：`https://xiehuang2016.github.io/atoms-clone-demo/`

该 URL 已通过真实 GitHub Pages deployment 和 HTTP 200 健康检查。

## Runtime Lock

- Node.js：`22.22.3` LTS。
- pnpm：`12.21.0`。
- 版本由 `.node-version`、`packageManager` 和 workflow 共同约束。

## CI

触发：

- Pull Request。
- Push `main`。
- `workflow_dispatch`。

步骤：

1. Checkout。
2. Setup pnpm + Node。
3. `pnpm install --frozen-lockfile`。
4. Format、Lint、Typecheck、Vitest、Build。
5. 安装 Playwright Chromium。
6. 运行完整 Playwright E2E。
7. 失败时上传 Playwright 报告。
8. 上传 Production Artifact。

权限：

```yaml
permissions:
  contents: read
```

## Deploy

CI 与 Deploy 位于同一个 workflow。仅在 `main` push 或手动触发时，`quality` 和 Playwright smoke 都成功后，`prepare-pages` 与需要环境批准的 `deploy` 才会执行。

官方 Pages Artifact 流程：

```text
configure-pages
  → upload-pages-artifact
  → deploy-pages
```

权限：

```yaml
permissions:
  contents: read
  pages: write
  id-token: write
```

Environment：`github-pages`。

在 Repository Settings → Environments → `github-pages` 配置 Required reviewers 后，Deploy job 在发布前等待人工批准。

## Build

- Vite base 默认 `/atoms-clone-demo/`。
- React Router basename 从 `import.meta.env.BASE_URL` 推导。
- `VITE_API_MODE=mock`。
- `VITE_API_BASE_URL=`。
- 复制 `dist/index.html` 为 `dist/404.html`。
- 生成 `dist/.nojekyll`。
- 保留 `dist/mockServiceWorker.js`。

## SPA / MSW

- 独立路由刷新由 404 fallback 承载。
- Service Worker URL 使用 `BASE_URL + mockServiceWorker.js`。
- Mock API 路径使用 `BASE_URL + /api/*`。
- 不允许把 Mock 当作真实后端。

## 验证

构建后检查：

- `dist/index.html`。
- `dist/404.html`。
- `dist/.nojekyll`。
- `dist/mockServiceWorker.js`。
- HTML 资源路径带项目 base。

在线部署后检查：

- 首页。
- 主要路由。
- CSS/JS 静态资源。
- 独立路径刷新。
- MSW Mock API。
- Project 创建。
- LocalStorage。

## GitHub 设置

用户需要在：

```text
Repository → Settings → Pages
```

确认 Source 为 `GitHub Actions`。

未实际 push、workflow 未运行或 Pages 未开启时，不得宣称部署成功。
