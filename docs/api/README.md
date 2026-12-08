# Atoms Clone API

## 契约源

- OpenAPI：`docs/api/openapi.yaml`
- 根目录同步副本：`openapi.yaml`
- 浏览器 Mock：MSW
- 执行模式：`VITE_API_MODE=mock|real`

API 路径保持 `/api/*` 逻辑契约。应用部署在 `/atoms-clone-demo/` 时，Mock 请求实际位于 `/atoms-clone-demo/api/*`，以匹配 MSW Service Worker 作用域；Real 模式请求 `VITE_API_BASE_URL + /api/*`。

## 统一响应

HTTP 状态码表示传输结果，业务 `code` 表示应用层结果。

成功：

```json
{
  "code": "SUCCESS",
  "message": "success",
  "data": {},
  "timestamp": 1765180800000
}
```

失败：

```json
{
  "code": "NOT_FOUND",
  "message": "Project project-1 was not found.",
  "data": null,
  "timestamp": 1765180800000
}
```

## 业务错误码

| code               |      HTTP 示例 | 说明                                 |
| ------------------ | -------------: | ------------------------------------ |
| `SUCCESS`          |        200/201 | 成功                                 |
| `VALIDATION_ERROR` |        400/422 | 请求参数或响应数据不符合契约         |
| `NOT_FOUND`        |            404 | 资源不存在                           |
| `CONFLICT`         |            409 | 当前状态不允许操作                   |
| `INVALID_RESPONSE` |     客户端生成 | 响应包装或领域数据无效               |
| `NETWORK_ERROR`    |     客户端生成 | 网络请求失败                         |
| `API_MODE_ERROR`   | 503/客户端生成 | Real 配置缺失、Worker 失败或切换中止 |
| `INTERNAL_ERROR`   |            500 | 未处理的服务错误                     |

## Endpoint

| Domain  | Method | Path                                | operationId          |
| ------- | ------ | ----------------------------------- | -------------------- |
| Agent   | GET    | `/api/agents`                       | `listAgents`         |
| Agent   | GET    | `/api/agents/{agentId}`             | `getAgent`           |
| Project | GET    | `/api/projects`                     | `listProjects`       |
| Project | POST   | `/api/projects`                     | `createProject`      |
| Project | GET    | `/api/projects/{projectId}`         | `getProject`         |
| Project | PUT    | `/api/projects/{projectId}`         | `updateProject`      |
| Project | DELETE | `/api/projects/{projectId}`         | `deleteProject`      |
| Task    | POST   | `/api/tasks`                        | `createTask`         |
| Task    | GET    | `/api/tasks/{taskId}`               | `getTask`            |
| Task    | GET    | `/api/projects/{projectId}/tasks`   | `listProjectTasks`   |
| History | GET    | `/api/projects/{projectId}/history` | `listProjectHistory` |
| Demo    | POST   | `/api/demo/reset`                   | `resetDemo`          |
| Demo    | GET    | `/api/demo/export`                  | `exportDemo`         |

## Mock / Real

### Mock

- 启动 MSW Worker。
- 请求经过真实 HTTP transport，由 Worker 拦截。
- 数据持久化到 `atoms-clone.api-database.v1`。
- 无数据时初始化 Demo fixture，损坏数据先备份再恢复。

### Real

- 停止 MSW Worker。
- 请求发送到 `VITE_API_BASE_URL`。
- 未配置 Base URL 时返回 `API_MODE_ERROR`，不发送请求，不回退 Mock。

## Demo Data

### Reset

```http
POST /api/demo/reset
```

恢复默认 Projects、Tasks、Executions 和 History。

### Export

```http
GET /api/demo/export
```

返回完整版本化数据库：

```json
{
  "code": "SUCCESS",
  "message": "success",
  "data": {
    "version": 1,
    "projects": [],
    "tasks": [],
    "executions": [],
    "history": []
  },
  "timestamp": 1765180800000
}
```

## 领域文档

- `agents.md`
- `projects.md`
- `tasks.md`
- `history.md`
