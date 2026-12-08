# Task API

## Task 字段

| 字段          | 类型                                       | 必填 | 说明         |
| ------------- | ------------------------------------------ | ---- | ------------ |
| `id`          | string                                     | 是   | Task ID      |
| `projectId`   | string                                     | 是   | 所属项目     |
| `status`      | `queued \| running \| generated \| failed` | 是   | Task 状态    |
| `stage`       | AgentRunStage                              | 是   | 当前执行阶段 |
| `progress`    | integer 0–100                              | 是   | 进度         |
| `startedAt`   | date-time                                  | 是   | 开始时间     |
| `completedAt` | date-time \| null                          | 是   | 完成时间     |
| `updatedAt`   | date-time                                  | 是   | 更新时间     |
| `executions`  | AgentExecutionRecord[]                     | 是   | 执行记录     |

## POST `/api/tasks`

Request：

```json
{
  "projectId": "project-1"
}
```

- `201 SUCCESS`：创建 `queued` Task。
- `400 VALIDATION_ERROR`。
- `404 NOT_FOUND`：项目不存在。
- `409 CONFLICT`：项目已有活动 Task。

## GET `/api/tasks/{taskId}`

根据 `startedAt` 和当前时间推进固定状态：

| 经过时间 | stage         | progress |
| -------: | ------------- | -------: |
|      0ms | `validating`  |        0 |
|    600ms | `researching` |       17 |
|   1200ms | `planning`    |       33 |
|   1800ms | `designing`   |       50 |
|   2400ms | `coding`      |       67 |
|   3000ms | `reviewing`   |       83 |
|   3600ms | `generated`   |      100 |

每次查询会补齐缺失的执行记录，并同步项目状态、日志和结果。

响应：

- `200 SUCCESS`：Task 当前状态。
- `404 NOT_FOUND`。
- `500 INTERNAL_ERROR`。

## GET `/api/projects/{projectId}/tasks`

返回项目 Task，按 `startedAt` 倒序排列。

- `200 SUCCESS`。
- `404 NOT_FOUND`。

## Agent Execution Record

| 字段        | 类型          | 说明       |
| ----------- | ------------- | ---------- |
| `id`        | string        | 记录 ID    |
| `taskId`    | string        | Task ID    |
| `projectId` | string        | Project ID |
| `agentId`   | string        | Agent ID   |
| `stage`     | AgentRunStage | 执行阶段   |
| `message`   | string        | 日志内容   |
| `progress`  | integer       | 阶段进度   |
| `createdAt` | date-time     | 记录时间   |
