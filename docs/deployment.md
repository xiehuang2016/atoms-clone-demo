# GitHub Pages 部署与验证

## 部署目标

- 仓库：`xiehuang2016/atoms-clone-demo`
- Pages 地址：`https://xiehuang2016.github.io/atoms-clone-demo/`
- Vite base：默认 `/atoms-clone-demo/`，可由 `VITE_BASE_PATH` 覆盖
- Router basename：由 Vite `BASE_URL` 自动推导，不单独硬编码
- 发布分支：`main`
- Node.js：`.node-version` 中锁定的 `22.22.3`
- GitHub Actions Runner：`ubuntu-24.04`

仓库 Settings → Pages 的 Source 必须设为 **GitHub Actions**。这是仓库的一次性配置，CI 不能代替管理员开启 Pages。

## 人工审批

Deploy job 使用 `github-pages` Environment。要强制人工批准：

1. 打开 GitHub `Settings → Environments`。
2. 选择或创建 `github-pages`。
3. 在 Deployment protection rules 中添加 `Required reviewers`。
4. 选择审批人或团队并保存。

之后每次 `main` 的 CI 完整成功并准备好 Pages artifact 后，Deploy job 会进入 Waiting for approval，审批后才执行线上发布和健康检查。

单一 workflow 同时包含质量门禁、Playwright smoke、Pages prepare 和 Deploy。`deploy` job 依赖 `quality`、`smoke`、`prepare-pages` 全部成功。

## 可复现构建

本地使用与 CI 一致的版本：

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm verify
pnpm build:pages
pnpm verify:pages
```

`pnpm verify` 执行格式检查、Lint、类型检查、单元测试和生产构建。`pnpm build:pages` 在 `dist` 中复制 `index.html` 为 `404.html` 并生成 `.nojekyll`。`pnpm verify:pages` 检查子路径、入口资源、哈希资源、回退页和 MSW worker。

如需使用其他仓库子路径，设置 `VITE_BASE_PATH` 并同步工作流中的 `PAGES_BASE_PATH`。Router basename 会自动读取 Vite 的 `BASE_URL`，不要恢复为独立硬编码值。

## CI 与发布顺序

所有步骤都位于 `.github/workflows/ci.yml`：

1. `quality` 运行 `pnpm verify`，准备并验证 Pages 产物，上传 `production-dist`。
2. `browser` 安装 Chromium 并运行完整 Playwright smoke。
3. `prepare-pages` 仅在 `main` 上依赖前两个 job 成功，下载同一 run 的 artifact，再执行 `configure-pages` 和 `upload-pages-artifact`。
4. `deploy` 使用 `github-pages` Environment，等待 Required reviewers 批准。
5. 审批通过后执行 `deploy-pages`。
6. 部署完成后检查首页、静态资源、`/atoms-clone-demo/ai-agents` 的 SPA 回退和 `404.html`。

需要重新发布当前 `main` 时，在 Actions 中手动运行 CI；不要绕过 CI 直接运行构建。

## SPA 回退

GitHub Pages 对未匹配的深层路由返回 `404.html`。构建将 SPA 的 `index.html` 原样复制为 `404.html`，浏览器随后加载同一哈希资源，React Router 根据 `basename="/atoms-clone-demo"` 渲染目标路由。深层路由本身可能返回 HTTP 404，这是 GitHub Pages 静态站的回退语义；以页面成功挂载和入口资源可加载作为验收标准。

`.nojekyll` 用于阻止 GitHub Pages 的 Jekyll 处理，避免以下划线开头的静态文件被忽略。

## 缓存与资源路径

Vite 为 JS、CSS 生成内容哈希文件名，可长期缓存；`index.html` 与 `404.html` 每次发布应重新获取。GitHub Pages 不支持在仓库内自定义响应头，因此缓存故障优先通过确认部署 SHA、强制刷新和检查 CDN 传播处理。

所有生产静态资源必须位于 `/atoms-clone-demo/` 下。不要在业务代码中写死 `http://localhost`、绝对文件系统路径或根路径 `/assets/...`。

## 故障处理

| 现象                             | 优先检查                                                          | 处理                                                 |
| -------------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------- |
| 首页 404                         | Pages Source、最近 Deploy 结论、artifact 是否包含 `index.html`    | 将 Source 改为 GitHub Actions；修复 CI 后重新运行 CI |
| 样式或 JS 404                    | `vite.config.ts` base、构建 HTML 的 `src`/`href`、仓库名          | 同步 base 与应用 basename 后重新构建                 |
| 深层路由刷新空白                 | `dist/404.html` 是否存在且与 `index.html` 一致                    | 运行 `pnpm build:pages`；检查 Pages 传播             |
| 发布内容仍是旧版本               | Deploy 使用的 CI run、commit SHA、浏览器缓存                      | 对比 run SHA；硬刷新；从 main 重新触发 CI            |
| Service Worker 或 Mock API 失败  | `/atoms-clone-demo/mockServiceWorker.js`、作用域、浏览器旧 worker | 确认 worker 200；注销旧 Service Worker 后刷新        |
| 全部检查成功但未发布             | `github-pages` 是否等待 Required reviewers                        | 在 Actions run 中批准 Deploy job                     |
| 部署后健康检查失败               | 首页、入口资源、`404.html` 与传播时间                             | 保留失败 run 日志；修复后重新部署，不标记为成功      |
| Playwright 提示 Ubuntu 26 不支持 | Runner 是否使用 `ubuntu-latest`，Playwright 版本支持矩阵          | 固定 workflow 到 `ubuntu-24.04`，不要依赖滚动 latest |

## 验证边界

本地验证只能证明构建产物和回退文件正确；线上结果以 `.github/workflows/ci.yml` 的 deploy job 和发布后健康检查为准。未实际运行远端工作流时，不得把配置提交描述为“已发布成功”。
