# Phase 1 Prompt：初始化 Website Replication 工程

## 输入

- 项目名：`atoms-clone`
- 仓库/Pages 名：待确认，实际仓库名与 Pages base：`atoms-clone-demo`
- 主基准：`https://atoms.dev`
- 辅助参考：`https://atoms.dev/zh`
- 文档参考：`https://help.atoms.dev/en`
- 技术栈：React 19、TypeScript、Vite、Tailwind CSS 4、React Router、Zustand、TanStack Query、MSW、Zod、OpenAPI 3.1、Vitest、Playwright、pnpm

## 执行任务

1. 读取根目录 `AGENTS.md`、`specs/constitution.md` 和 `docs/architecture.md`。
2. 初始化或检查 React + TypeScript + Vite 工程。
3. 配置 Tailwind、ESLint、Prettier、Vitest、Playwright 和 `pnpm` 脚本。
4. 建立目录结构：`specs/`、`docs/`、`prompts/`、`reports/`、`src/`、`tests/`、`public/`、`.github/workflows/`。
5. 只创建启动页和 E2E/单元冒烟测试，不实现正式业务页面。
6. 预留 GitHub Actions CI 与 GitHub Pages Deploy。

## 输出

- `AGENTS.md`
- `specs/constitution.md`
- `docs/architecture.md`
- 可运行启动页
- CI/Deploy workflow
- Phase 1 报告

## 验收标准

- [ ] `pnpm install` 成功。
- [ ] `pnpm lint`、`pnpm typecheck`、`pnpm test`、`pnpm build` 全部通过。
- [ ] 启动页在 `pnpm dev` 可访问。
- [ ] 测试和构建输出无未处理错误。
- [ ] `.codex/agents/` 与 `.agents/skills/website-replication/` 配置完整。

## 停止条件

1. 依赖安装或网络不可用且无本地替代方案。
2. 发现依赖不兼容，需要更改技术栈。
3. 需要新增未批准依赖。
4. 验收命令存在失败。

完成后停止，等待用户确认进入下一阶段。
