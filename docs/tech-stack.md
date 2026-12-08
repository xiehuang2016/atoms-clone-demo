# 技术栈评估

## 当前选择

| 类别              | 版本           | 用途                |
| ----------------- | -------------- | ------------------- |
| React             | 19.2.1         | UI 运行时           |
| React DOM         | 19.2.1         | DOM 渲染            |
| TypeScript        | 5.9.3          | 静态类型            |
| Vite              | 7.2.7          | 开发与构建          |
| Tailwind CSS      | 4.1.17         | 样式与 Design Token |
| React Router      | 7.9.6          | SPA 路由            |
| Zustand           | 5.0.9          | 轻量本地状态        |
| TanStack Query    | 5.101.0        | 服务端状态与缓存    |
| MSW               | 2.12.4         | Mock API            |
| Zod               | 4.1.13         | 运行时契约校验      |
| Vitest            | 4.0.16         | 单元测试            |
| Playwright        | 1.57.0         | E2E 测试            |
| ESLint / Prettier | 9.39.2 / 3.7.4 | 质量与格式          |
| Motion            | 12.23.26       | 动效                |
| Lucide React      | 0.554.0        | 图标                |

## 决策理由

1. React 19 和 Vite 7 是当前稳定组合，Vite 适合静态站点与 GitHub Pages。
2. Tailwind 4 通过 CSS-first 配置降低额外状态与运行时成本。
3. Zustand 处理工作台本地状态；TanStack Query 只用于服务端状态，避免用一个状态库覆盖所有场景。
4. MSW 允许 Mock 与 Real API 共用 Service Layer，不把假数据写进组件。
5. OpenAPI 3.1 作为契约文档源，Zod 作为前端运行时校验。
6. Vitest 与 jsdom 提供快速单元验证，Playwright 验证真实浏览器路径。
7. shadcn/ui 不在 Phase 1 引入，待 Phase 2 根据实际组件需求接入，避免提前生成未使用组件。

## 兼容性检查

- Node `26.13.1` 满足 engines `>=22.0.0`。
- pnpm `12.21.0` 满足 engines `>=10.0.0`。
- `pnpm install` 通过，lockfile 固定全部版本。
- esbuild 与 MSW 构建脚本已按 pnpm 安全策略批准。

## 后续评估点

1. `VITE_API_BASE_URL` 与部署域名的 CSP/跨域策略。
2. Workbench 是否需要 TanStack Query 还是只用 Zustand。
3. shadcn/ui 是否优于手写基础组件。
4. Playwright 视觉快照是否需要固定基准资产。
