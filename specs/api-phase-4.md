# Phase 4 API 抽象与 Mock 架构

## 目标

把当前直接调用本地 repository 的模式升级为统一 HTTP API 层：

```text
React Feature
  ↓
Domain API Service
  ↓
API Client
  ↓
MSW Mock API 或 Real HTTP API
  ↓
Mock Database / Real Backend
```

页面不得直接调用 `fetch`、MSW handler、fixtures、mock database 或 localStorage。

## 统一响应

成功：

```json
{
  "code": "SUCCESS",
  "message": "success",
  "data": {},
  "timestamp": 0
}
```

失败：

```json
{
  "code": "VALIDATION_ERROR",
  "message": "Project name is required.",
  "data": null,
  "timestamp": 0
}
```

HTTP 状态只表示传输层结果；业务状态由 `code` 表示。

## 业务错误码

- `SUCCESS`
- `VALIDATION_ERROR`
- `NOT_FOUND`
- `CONFLICT`
- `INVALID_RESPONSE`
- `NETWORK_ERROR`
- `API_MODE_ERROR`
- `INTERNAL_ERROR`

客户端网络错误和响应解析错误使用同一错误结构，但由 client 生成。

## Endpoint

| Domain  | Method | Path                        | 说明                     |
| ------- | ------ | --------------------------- | ------------------------ |
| Agent   | GET    | `/api/agents`               | Agent 列表               |
| Agent   | GET    | `/api/agents/:id`           | Agent 详情               |
| Project | GET    | `/api/projects`             | 项目列表                 |
| Project | GET    | `/api/projects/:id`         | 项目详情                 |
| Project | POST   | `/api/projects`             | 创建项目                 |
| Project | PUT    | `/api/projects/:id`         | 更新项目                 |
| Project | DELETE | `/api/projects/:id`         | 删除项目及关联数据       |
| Task    | POST   | `/api/tasks`                | 创建并启动 Mock Task     |
| Task    | GET    | `/api/tasks/:id`            | 获取 Task 状态与执行记录 |
| Task    | GET    | `/api/projects/:id/tasks`   | 获取项目 Task 列表       |
| History | GET    | `/api/projects/:id/history` | 获取项目历史             |
| Demo    | POST   | `/api/demo/reset`           | 重置 Demo 数据           |
| Demo    | GET    | `/api/demo/export`          | 导出完整 Demo 数据       |

## 数据模型

### Agent

```ts
type Agent = {
  id: string
  name: string
  role: string
  description: string
  capabilities: string[]
}
```

### Project

保留 Builder 现有 UI 所需字段：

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

### Task

```ts
type Task = {
  id: string
  projectId: string
  status: 'queued' | 'running' | 'generated' | 'failed'
  stage: AgentRunStage
  progress: number
  startedAt: string
  completedAt: string | null
  updatedAt: string
  executions: AgentExecutionRecord[]
}
```

### Project History

```ts
type ProjectHistoryEntry = {
  id: string
  projectId: string
  action: 'created' | 'task_started' | 'task_updated' | 'task_completed' | 'saved' | 'deleted'
  message: string
  createdAt: string
}
```

## Mock Database

LocalStorage key：

```text
atoms-clone.api-database.v1
```

数据：

```ts
type MockDatabaseState = {
  version: 1
  projects: Project[]
  tasks: Task[]
  executions: AgentExecutionRecord[]
  history: ProjectHistoryEntry[]
}
```

要求：

- 首次读取时初始化 Demo fixtures。
- Zod 校验持久化数据。
- 损坏或版本不匹配时备份坏数据并重建默认数据库。
- 删除项目时级联删除 Tasks、Executions 和 History。
- 重置时恢复默认状态并写入初始化历史。

## Mock Task 状态机

POST Task 后保存 `startedAt`。GET Task 根据经过时间确定阶段：

```text
0ms       validating
600ms     researching
1200ms    planning
1800ms    designing
2400ms    coding
3000ms    reviewing
3600ms    generated
```

Task 查询会补齐缺失的 execution records，并同步更新对应 Project 的 status、logs 和 result。事件顺序固定，不使用无边界随机数据。

## API Client

`src/services/api/client.ts` 负责：

- 拼接 Mock 相对路径或 Real API base URL。
- 注入 JSON Header。
- 抛出/返回统一错误。
- 统一解析 `code/message/data/timestamp`。
- 使用 Zod 验证响应包装。
- 管理 AbortController；模式切换时中止未完成请求。

## Mock / Real 模式

配置来源：

```text
VITE_API_MODE=mock|real
VITE_API_BASE_URL=
```

运行时：

- Mock：启动 MSW Worker，所有领域 API 使用 `/api/*`。
- Real：停止 MSW，所有领域 API 请求 `${VITE_API_BASE_URL}/api/*`。
- Real 未配置 Base URL：进入明确错误状态，不发送请求，不回退 Mock。
- 切换模式时中止当前请求并清空 Builder 进行中的本地状态。
- Header 或 Builder 展示当前模式和来源数据标识。

## 文件所有权

### api-engineer

- `src/services/api/**`
- `src/mocks/**`
- `src/types/api*.ts`
- `openapi.yaml`
- `docs/api/**`
- `docs/api/openapi.yaml`
- API unit tests

### frontend-engineer

- `src/main.tsx`
- `src/app/**`
- `src/components/**`
- `src/features/**`
- `src/stores/**`
- 本阶段 UI 集成测试

### qa-engineer

- `tests/unit/**`
- `tests/e2e/**`
- `reports/phase-4-api-report.md`
- 只修复测试，不修改 API 实现；发现缺陷回到主 Agent 协调。

## 验收

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

另需验证：

- Agent 查询。
- Project CRUD。
- Task 创建、查询和固定状态推进。
- History 查询。
- Response 解析和错误处理。
- Mock / Real 模式切换。
- localStorage 初始化、恢复、损坏恢复和级联删除。
- JSON 导出与 Demo 重置。
