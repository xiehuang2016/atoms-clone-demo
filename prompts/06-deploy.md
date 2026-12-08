# Prompt：GitHub Pages 部署

## 输入

- GitHub 仓库名
- Pages base
- React Router 路由清单
- MSW/静态资源需求
- QA 通过报告

## 执行任务

1. release-engineer 检查 Vite base 和资源引用。
2. 配置 CI：install → lint → typecheck → test → build。
3. 配置 Deploy：CI 成功后构建 Pages artifact 并部署。
4. 处理 SPA 刷新：将构建后的 `index.html` 复制为 `404.html`。
5. 添加 `.nojekyll`，检查 MSW worker 和静态资源路径。
6. 验证部署后首页、路由直达、刷新和资源加载。

## 输出

- `.github/workflows/ci.yml`
- `.github/workflows/deploy.yml`
- 部署验证说明
- 回滚建议

## 验收标准

- [ ] CI 成功后才会执行 Deploy。
- [ ] 首页与路由直达可访问。
- [ ] 路由刷新不出现 GitHub Pages 404。
- [ ] JS/CSS/图片/字体无 404。
- [ ] MSW worker 不影响生产路径或按预期启用。
- [ ] 部署结果来自真实 workflow 运行。

## 停止条件

1. 仓库名或 Pages 目标未确认。
2. CI 未通过。
3. 部署权限或 Pages 配置缺失。
4. 部署后关键资源 404。
