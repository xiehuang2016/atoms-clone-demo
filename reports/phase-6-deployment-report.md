# Phase 6 发布验证报告

## 结论

发布已完成。GitHub Pages 公网地址返回 HTTP 200：

```text
https://xiehuang2016.github.io/atoms-clone-demo/
```

部署链路满足“质量门禁与 Playwright smoke 全部通过后才部署同一 SHA artifact”的约束。

## 本地验证

| 检查                | 命令                                    | 结果                                                                             |
| ------------------- | --------------------------------------- | -------------------------------------------------------------------------------- |
| 完整质量门禁        | `pnpm verify`                           | 通过；Format、ESLint、TypeScript、11 个测试文件共 44 个单测、Vite build 全部成功 |
| Pages 构建          | `pnpm build:pages`                      | 通过；生成 `dist/404.html` 与 `dist/.nojekyll`                                   |
| Pages 产物复检      | `pnpm verify:pages`                     | 通过；base、哈希 JS/CSS、fallback 和 MSW worker 均有效                           |
| 浏览器烟测          | `pnpm smoke`                            | 通过；Chromium 29/29，覆盖直接路由、刷新、Builder、移动端和视觉证据              |
| 工作流语法          | Ruby YAML 解析 + Prettier               | 通过；CI 包含 `quality`、`browser`，Deploy 包含 `prepare`、`deploy`              |
| 本地 Pages 健康检查 | `verify-pages-deployment.mjs` + Preview | 通过；首页、静态资源、深层路由 fallback 与 `404.html` 均实际请求成功             |

生产构建存在一条非阻断的 Vite chunk size warning：主 JS 约 520.16 kB，超过 500 kB 提示线。该警告不影响当前构建和验收；后续可通过页面级代码分割处理。

工作流使用当前官方主版本：

- `actions/checkout@v7`
- `pnpm/action-setup@v6`
- `actions/setup-node@v7`
- `actions/upload-artifact@v6`
- `actions/download-artifact@v7`
- `actions/configure-pages@v5`
- `actions/upload-pages-artifact@v5`
- `actions/deploy-pages@v5`

所有 CI/Deploy job 固定到 `ubuntu-24.04`，避免 `ubuntu-latest` 切换到 Playwright 1.57 尚不支持的 Ubuntu 26.04。

## GitHub 远端状态

| 项目             | 实际状态                                           |
| ---------------- | -------------------------------------------------- |
| Repository       | `xiehuang2016/atoms-clone-demo`                    |
| Visibility       | Public                                             |
| Default branch   | `main`                                             |
| Remote HEAD      | `6359342a66a0d05fb669060f98cc4f2cd6ab458c`         |
| Pages URL        | `https://xiehuang2016.github.io/atoms-clone-demo/` |
| Live status      | HTTP 200                                           |
| CI run           | `48102142513`，success                             |
| Deploy run       | `48103800159`，success                             |
| Deploy completed | `2026-12-08T16:21:25Z`                             |

GitHub 未认证的 Pages 元数据 API 仍可能返回 404；线上页面与实际 Deploy run 已成功，因此以 workflow 与 HTTP 健康检查为准。

## Smoke Gate 与人工审批

CI workflow 包含：

- `Full verification and Pages artifact`
- `Playwright smoke tests`

单一 workflow 中的 `deploy` job 依赖 `quality`、Playwright smoke 和 `prepare-pages` 全部成功；任一前置 job 失败时不会进入部署。

如需部署前人工批准，在：

```text
Settings → Environments → github-pages
```

配置 `Required reviewers`。Deploy job 会显示 `Waiting for approval`，审批后继续。

## 未验证项

- 当前本机 Node.js 为 `26.13.1`，本地命令不是用 `.node-version` 锁定的 `22.22.3` 执行。GitHub Actions 已通过 `node-version-file` 使用该精确版本，但远端运行时尚未取证。
- 当前未通过认证 API 读取 Environment reviewer 配置；审批人需在仓库 Settings 中确认。

## 上线前检查

1. 保持 Pages Source 为 GitHub Actions。
2. 在 `github-pages` Environment 配置 Required reviewers。
3. 后续 `main` 推送需等待质量、smoke 和人工审批全部通过。
