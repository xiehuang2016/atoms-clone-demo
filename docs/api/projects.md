# Project API

## Project 字段

| 字段          | 类型                                      | 必填 | 说明                       |
| ------------- | ----------------------------------------- | ---- | -------------------------- |
| `id`          | string                                    | 是   | 项目 ID                    |
| `name`        | string                                    | 是   | 项目名称                   |
| `prompt`      | string                                    | 是   | 用户需求，至少 20 字符     |
| `projectType` | `web \| app`                              | 是   | 项目类型                   |
| `buildMode`   | `prototype \| production`                 | 是   | 构建模式                   |
| `agents`      | string[]                                  | 是   | 选择的 Agent ID，至少 1 个 |
| `status`      | `draft \| running \| generated \| failed` | 是   | 项目状态                   |
| `createdAt`   | date-time                                 | 是   | 创建时间                   |
| `updatedAt`   | date-time                                 | 是   | 更新时间                   |
| `logs`        | AgentLogEntry[]                           | 是   | 执行日志快照               |
| `result`      | ProjectResult \| null                     | 是   | 生成结果                   |

## GET `/api/projects`

返回按 `updatedAt` 倒序排列的项目。

成功示例：

```json
{
  "code": "SUCCESS",
  "message": "success",
  "data": [],
  "timestamp": 1765180800000
}
```

空数据使用 `data: []`。

## GET `/api/projects/{projectId}`

- `200 SUCCESS`：项目详情。
- `404 NOT_FOUND`：项目不存在。

## POST `/api/projects`

Request：

```json
{
  "name": "Workspace launch",
  "prompt": "Create a focused landing page for a collaborative product-building workspace.",
  "projectType": "web",
  "buildMode": "prototype",
  "agents": ["research-agent", "engineer-agent"]
}
```

Responses：

- `201 SUCCESS`：创建 `draft` 项目。
- `400 VALIDATION_ERROR`：字段缺失或长度不合法。
- `500 INTERNAL_ERROR`。

失败示例：

```json
{
  "code": "VALIDATION_ERROR",
  "message": "Project name is required.",
  "data": null,
  "timestamp": 1765180800000
}
```

## PUT `/api/projects/{projectId}`

Request 与 POST 相同。

- `200 SUCCESS`：返回更新后的项目。
- `400 VALIDATION_ERROR`。
- `404 NOT_FOUND`。
- `409 CONFLICT`：状态冲突。

项目更新会写入 `saved` Project History。

## DELETE `/api/projects/{projectId}`

- `200 SUCCESS`：返回 `{ "id": "project-1" }`。
- `404 NOT_FOUND`。

删除会级联清理：

- Tasks。
- Agent Execution Records。
- Project History。
