# Atoms Clone

一个参考 [Atoms](https://atoms.dev) 英文官网实现的可交互前端 Demo，包含官网首页、核心产品页面和 AI Application Builder 模拟工作台。

线上地址：

<https://xiehuang2016.github.io/atoms-clone-demo/>

本项目仅用于前端实现与面试演示：

- 不调用真实 AI 模型。
- 不提供真实登录、支付或第三方集成。
- Mock 数据只保存在当前浏览器。
- 所有视觉参考均来自公开英文官网；受保护媒体使用替代视觉。

## 功能

- 英文首页、导航、Pricing、FAQ、案例与响应式 Footer。
- AI Agents、Use Cases 和核心 Use Case 详情页。
- AI Builder 表单、Mock Agent 执行、进度、日志和生成结果。
- 已保存项目内续改，复用 Project ID 并保留原生成数据。
- Todo、2048 和带分类、合计、筛选的报销清单本地运行时。
- 项目历史、详情、重新打开、删除和 JSON 导出。
- Mock/Real API 切换和明确的数据来源展示。
- LocalStorage 版本化持久化与损坏恢复。

## 技术栈

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- React Router
- Zustand
- Zod
- MSW
- Vitest
- Playwright

## 本地开发

```bash
pnpm install
pnpm dev
```

打开：

```text
http://localhost:5173/atoms-clone-demo/
```

## 验证

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright test
```

一次执行全部代码质量门禁：

```bash
pnpm verify
```

## API 模式

默认使用无需后端的 Mock API：

```bash
VITE_API_MODE=mock
VITE_API_BASE_URL=
```

Real 模式需要配置可访问的后端地址，且不会静默回退到 Mock。

## 部署

部署由单一 workflow 完成：

```text
quality
  → Playwright smoke
  → prepare Pages artifact
  → github-pages environment approval
  → deploy
  → live health check
```

GitHub Pages Source 必须为 `GitHub Actions`。生产构建使用：

```text
VITE_BASE_PATH=/atoms-clone-demo/
VITE_API_MODE=mock
```

详细配置和故障处理见 [docs/deployment.md](docs/deployment.md)。
