# Phase 4 API 抽象与 Mock API 报告

## 结论

Phase 4 完成，以下链路已通过统一验收：

```text
React Feature
  → 领域 API Service
  → 统一 API Client
  → MSW Mock API 或 Real HTTP API
  → 版本化 Mock Database / 后端
```

页面不再直接调用 `fetch`、读取 fixtures、Mock Database 或业务 localStorage。Builder 已改为 Project + Task API，并通过固定 Task 状态机轮询执行记录。

## API 架构

核心目录：

```text
src/services/api/
  client.ts
  config.ts
  response.ts
  runtime.ts
  schemas.ts
  agents.ts
  projects.ts
  tasks.ts
  history.ts
  demo.ts
  request-registry.ts
  paths.ts

src/mocks/api/
  browser.ts
  server.ts
  handlers.ts
  database.ts
  fixtures.ts
  task-machine.ts
  http.ts
```

客户端统一处理：

- 拼接 Mock 子路径或 Real Base URL。
- Accept/JSON Header。
- 15 秒超时和 AbortSignal。
- 模式切换时中止在途请求。
- `code/message/data/timestamp` 响应解析。
- Zod Response Envelope 与领域数据校验。
- 网络、超时、取消、业务错误和非法响应的稳定映射。

## API 列表

| Domain  | Method | Path                                | 说明                |
| ------- | ------ | ----------------------------------- | ------------------- |
| Agent   | GET    | `/api/agents`                       | Agent 列表          |
| Agent   | GET    | `/api/agents/{agentId}`             | Agent 详情          |
| Project | GET    | `/api/projects`                     | 项目列表            |
| Project | POST   | `/api/projects`                     | 创建项目            |
| Project | GET    | `/api/projects/{projectId}`         | 项目详情            |
| Project | PUT    | `/api/projects/{projectId}`         | 更新项目            |
| Project | DELETE | `/api/projects/{projectId}`         | 删除项目并级联清理  |
| Task    | POST   | `/api/tasks`                        | 创建并启动 Task     |
| Task    | GET    | `/api/tasks/{taskId}`               | Task 状态与执行记录 |
| Task    | GET    | `/api/projects/{projectId}/tasks`   | 项目 Task 列表      |
| History | GET    | `/api/projects/{projectId}/history` | 项目历史            |
| Demo    | POST   | `/api/demo/reset`                   | 重置 Demo 数据      |
| Demo    | GET    | `/api/demo/export`                  | 导出完整 Demo 数据  |

业务错误码：

- `SUCCESS`
- `VALIDATION_ERROR`
- `NOT_FOUND`
- `CONFLICT`
- `INVALID_RESPONSE`
- `NETWORK_ERROR`
- `API_MODE_ERROR`
- `INTERNAL_ERROR`

HTTP 状态与业务 code 分离。

## OpenAPI

- `openapi.yaml`
- `docs/api/openapi.yaml`
- `docs/api/README.md`
- `docs/api/agents.md`
- `docs/api/projects.md`
- `docs/api/tasks.md`
- `docs/api/history.md`

OpenAPI 3.1 契约解析结果：

- 10 个路径。
- 23 个 Schema。
- 根契约与 `docs/api/openapi.yaml` 一致。
- MSW handler 与契约使用同一路径、方法和响应模型。

## Mock API

- MSW Worker 路径兼容 `/atoms-clone-demo/` GitHub Pages 子路径。
- Mock 请求为真实 HTTP 请求，由 Service Worker 拦截。
- Agent fixtures 与项目默认数据独立存放。
- Project CRUD 覆盖成功、Validation、NotFound 和 Conflict。
- Task 使用固定 600ms 阶段推进，不依赖随机 progress。
- History 记录 created、task_started、task_updated、task_completed、saved。
- handlers 暴露统一错误响应，不把 HTTP 状态当业务 code。

## 持久化

LocalStorage key：

```text
atoms-clone.api-database.v1
```

持久化内容：

- Projects。
- Prompts。
- Tasks。
- Agent Execution Records。
- Project History。

能力：

- 首次读取自动初始化 Demo 数据。
- `version: 1` schema version。
- Zod 校验完整数据库。
- 损坏 JSON/结构/版本先备份，再恢复默认数据。
- localStorage 写入失败时保留内存快照。
- 删除 Project 时级联删除 Tasks、Executions 和 History。
- Reset Demo 恢复默认数据。
- Export 下载完整 JSON。

## Mock / Real 模式

环境变量：

```text
VITE_API_MODE=mock|real
VITE_API_BASE_URL=
```

Builder 页面提供可操作模式切换：

- Mock：启动 MSW，使用本地 Demo 数据。
- Real：停止 MSW，使用配置的 Base URL。
- 模式偏好独立保存在 `atoms-clone.api-mode.v1`。
- 当前模式和数据来源明确展示。
- Real 缺少 Base URL 返回 `API_MODE_ERROR`，不发送请求，不回退 Mock。
- 切换时中止在途请求并清空进行中的 Builder Session。

## 前端集成

- Builder 使用 Agent、Project、Task API。
- 提交后创建 Project 和 Task，按固定间隔轮询 Task。
- 执行记录来自 Task API，完成后从 Project API 获取最终结果。
- 保存使用 Project PUT API。
- History、Detail、Delete 和 JSON Export 全部通过 API。
- 历史详情聚合 Project、Task 和 History API。
- Agent 选择来自 Agent API，并有 Loading、Error、Empty 状态。

## 测试结果

```text
pnpm verify  通过
pnpm test:e2e  21/21 通过
```

明细：

- Prettier：通过。
- ESLint：0 warning。
- TypeScript：通过。
- Vitest：10 个测试文件、41 个用例通过。
- Playwright：21 个 E2E 通过。
- Vite Build：通过。

构建产物：

```text
dist/assets/index-DmcVWngV.css   67.31 kB / gzip 10.74 kB
dist/assets/browser-BUcGE2fD.js 278.82 kB / gzip 93.43 kB
dist/assets/index-B3WHAMcw.js   520.16 kB / gzip 157.73 kB
```

构建存在主 JS 超过 500 kB 的非阻断警告。

## 证据

- `reports/evidence/phase4/screenshots/builder-mobile-390.png`
- `reports/evidence/phase4/screenshots/history-mobile-390.png`
- `reports/evidence/phase4/screenshots/project-detail-desktop-1440.png`

## 遗留问题

1. 未连接真实后端，Real 模式使用测试时同源 API 完成验收。
2. 主 JS 超过 Vite 500 kB 警告线，后续可按页面路由做代码分割。
3. Task 状态机为固定 Mock 时间轴，不代表真实 AI 执行耗时。
4. LocalStorage 只适合单浏览器 Demo，不是多用户云端数据库。
