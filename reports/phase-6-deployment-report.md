# Phase 6 发布验证报告

## 结论

本地构建、Pages 产物校验和浏览器烟测已通过，发布工作流具备“只有在完整 CI 成功后才部署同一 SHA artifact”的约束。远端 GitHub Actions、GitHub Pages 和真实公网 URL 尚未执行，因此当前状态是可交付配置，不是已上线。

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
| Remote HEAD      | `76634db1f48da8d39e949be025dbebbb86c88ea9`         |
| GitHub Pages API | 404，仓库 `has_pages: false`                       |
| 预期 Pages URL   | `https://xiehuang2016.github.io/atoms-clone-demo/` |
| 当前预期 URL     | HTTP 404                                           |
| Deployment time  | 尚未部署                                           |

因此 Phase 6 的本地发布配置已完成，但 GitHub Pages 实际发布被仓库设置阻塞。

## 用户需要完成

在 GitHub 打开：

```text
xiehuang2016/atoms-clone-demo → Settings → Pages → Build and deployment
```

将 Source 选择为：

```text
GitHub Actions
```

完成后需要主 Agent 继续执行：

1. 提交并推送 `main`。
2. 等待并检查 CI。
3. 等待 Deploy job。
4. 运行真实 URL 健康检查。
5. 回填部署时间和在线结果。

## 未验证项

- 当前本机 Node.js 为 `26.13.1`，本地命令不是用 `.node-version` 锁定的 `22.22.3` 执行。GitHub Actions 已通过 `node-version-file` 使用该精确版本，但远端运行时尚未取证。
- 当前没有可用的远端 CI run 日志或已发布 Pages URL。
- 仓库公开 API 已确认 Pages 尚未启用。
- 工作流与相关文件尚未提交、推送；在提交并运行前，不能引用 `deploy.yml` 部署成功。

## 上线前检查

1. 将 Pages Source 设置为 GitHub Actions。
2. 提交并推送触发 CI 的 `main` 提交。
3. 确认 `quality` 与 `browser` 均通过。
4. 确认 Deploy 下载的是该 CI run 的 `production-dist`，并使用同一 `head_sha`。
5. 确认部署后健康检查通过并记录 deployment URL。

真实部署结果必须来自 GitHub Actions run 和发布后健康检查，不得使用本报告替代。
