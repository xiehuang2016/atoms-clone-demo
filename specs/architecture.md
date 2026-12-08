# Atoms Clone 架构方案

## 总体目标

用 React + TypeScript + Vite 构建一个高性能、可维护的官网复刻 Demo，并通过独立 Service Layer 和 Mock 状态机实现 AI Builder 工作台。

## 技术栈

| 技术           | 用途              | 结论           |
| -------------- | ----------------- | -------------- |
| React 19       | UI 渲染           | 保留           |
| TypeScript     | 类型安全          | 保留           |
| Vite           | 构建与开发        | 保留           |
| Tailwind CSS 4 | 设计 Token 和样式 | 保留           |
| React Router   | 页面路由          | 保留           |
| Zustand        | Builder 本地状态  | 保留           |
| Motion         | 轻量动画          | 保留           |
| MSW            | Mock API          | 使用           |
| Zod            | 输入和导出校验    | 保留           |
| Playwright     | E2E 与截图        | 保留           |
| TanStack Query | 服务端状态        | 暂缓           |
| shadcn/ui      | 无障碍基础组件    | 暂缓，按需引入 |

## 路由

| 路由                           | 页面               | 优先级 |
| ------------------------------ | ------------------ | ------ |
| `/`                            | 首页               | P0     |
| `/builder`                     | AI Builder 工作台  | P1     |
| `/builder/history`             | 历史项目           | P1     |
| `/builder/history/:projectId`  | 历史项目详情       | P1     |
| `/ai-agents`                   | Agent 介绍页       | P1     |
| `/usecases`                    | 用例列表页         | P1     |
| `/usecases/ai-app-builder`     | AI App Builder     | P1     |
| `/usecases/ai-website-builder` | AI Website Builder | P1     |
| `/pricing`                     | 价格页             | P2     |
| `/templates`                   | 模板页             | P2     |
| `/models`                      | 模型页             | P2     |
| `/tools`                       | 工具页             | P2     |
| `/blog`                        | 博客页             | P2     |
| `/about`                       | About              | P2     |

## 目录架构

```text
src/app/            路由、Provider、页面壳
src/components/     跨 feature 基础组件
src/features/
  landing/          首页模块
  agents/           AI Agents 页面
  usecases/         用例页面
  builder/          AI Builder 工作台
src/hooks/          可复用交互逻辑
src/services/       业务 API / repository / mapper
src/mocks/          MSW 或本地 Mock 数据
src/stores/         Zustand 状态
src/types/          领域类型与 API 类型
src/styles/         Design Tokens
```

## 数据流

```text
UI Component
  ↓ props / hooks
Feature Hook
  ↓
Service / Repository
  ↓
Mock Adapter
  ↓
Persistent Store
```

### UI 组件规则

1. 页面组件负责组装 section。
2. Section 组件只处理布局和视觉。
3. 数据通过 props 或 feature hook 注入。
4. 不在页面组件中直接硬编码业务数据。
5. 不在组件中直接调用 `fetch`。

### Service 层规则

1. 每个领域一个 service。
2. Service 返回统一 `ApiResponse<T>`。
3. Mock 与 Real API 共用类型。
4. 持久化封装在 repository。
5. 使用 Zod 校验关键输入和导出。

## Builder 状态机

```text
idle
  ↓ submit
validating
  ↓ valid
running
  ├─ researching
  ├─ planning
  ├─ designing
  ├─ coding
  └─ reviewing
  ↓ complete
generated
  ↓ save
saved
```

### Mock 事件

| 状态          | 说明         | UI 表现      |
| ------------- | ------------ | ------------ |
| `idle`        | 用户未提交   | 表单可用     |
| `validating`  | 校验输入     | 表单禁用     |
| `running`     | Agent 执行中 | 进度条和日志 |
| `researching` | 模拟调研     | 日志事件     |
| `planning`    | 模拟规划     | 日志事件     |
| `designing`   | 模拟设计     | 日志事件     |
| `coding`      | 模拟生成     | 日志事件     |
| `reviewing`   | 模拟审查     | 日志事件     |
| `generated`   | 结果展示     | 预览/保存    |
| `failed`      | 失败         | 错误提示     |

Agent 执行必须是显式 Mock 状态机，不使用真实 AI 调用。

## 持久化

### 项目存储

使用 `localStorage`。

Key：

```text
atoms-clone.projects.v1
```

字段建议：

```ts
type Project = {
  id: string
  name: string
  prompt: string
  projectType: 'web' | 'app'
  buildMode: 'prototype' | 'production'
  agents: string[]
  status: 'draft' | 'running' | 'generated' | 'failed'
  createdAt: string
  updatedAt: string
  logs: AgentLogEntry[]
  result: ProjectResult | null
}
```

### 迁移

读取时校验 schema version。无效数据进入错误或清空策略，不直接崩溃。

## API 边界

1. 页面组件不直接访问网络。
2. 所有网络或 Mock 请求走 Service Layer。
3. Service Layer 返回统一响应包装。
4. 错误码在 UI 中有稳定映射。
5. Mock 不伪装成真实第三方服务。

## 测试策略

| 层        | 工具                     | 覆盖点                                               |
| --------- | ------------------------ | ---------------------------------------------------- |
| Unit      | Vitest                   | Tokens、formatter、builder reducer、repository、导出 |
| Component | Vitest + Testing Library | Header、FAQ、Pricing、Builder 表单                   |
| E2E       | Playwright               | 首页加载、导航、Builder 全流程                       |
| Visual    | Playwright screenshot    | 1440 / 1280 / 390                                    |
| CI        | GitHub Actions           | format、lint、typecheck、test、build、E2E smoke      |

## 部署

- Base path：`/atoms-clone-demo/`
- GitHub Pages 静态构建。
- CI 先于 Deploy，Deploy 只使用该次成功 CI 生成的同一 SHA artifact。
- SPA 回退使用 `404.html`。
- `.nojekyll` 已加入构建流程。
- 发布前验证入口、静态资源和回退页；发布后验证首页、深层路由回退及线上资源可访问。
