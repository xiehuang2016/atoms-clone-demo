# History API

## GET `/api/projects/{projectId}/history`

返回项目历史，按 `createdAt` 升序排列。

### Response 200

```json
{
  "code": "SUCCESS",
  "message": "success",
  "data": [
    {
      "id": "history-1",
      "projectId": "project-1",
      "action": "task_completed",
      "message": "Mock agent task completed and generated a reviewable result.",
      "createdAt": "2026-12-08T00:00:03.600Z"
    }
  ],
  "timestamp": 1765180800000
}
```

### History 字段

| 字段        | 类型      | 说明        |
| ----------- | --------- | ----------- |
| `id`        | string    | 历史记录 ID |
| `projectId` | string    | 项目 ID     |
| `action`    | enum      | 事件类型    |
| `message`   | string    | 事件说明    |
| `createdAt` | date-time | 事件时间    |

`action` 取值：

- `created`
- `task_started`
- `task_updated`
- `task_completed`
- `saved`
- `deleted`

### HTTP / 业务状态

- `200 SUCCESS`：历史列表，可为空数组。
- `404 NOT_FOUND`：项目不存在。
- `500 INTERNAL_ERROR`。

失败示例：

```json
{
  "code": "NOT_FOUND",
  "message": "Project missing-project was not found.",
  "data": null,
  "timestamp": 1765180800000
}
```
