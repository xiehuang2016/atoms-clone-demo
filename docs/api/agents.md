# Agent API

## GET `/api/agents`

返回全部 Agent。

### Response 200

```json
{
  "code": "SUCCESS",
  "message": "success",
  "data": [
    {
      "id": "research-agent",
      "name": "Researcher",
      "role": "Discovery",
      "description": "Studies demand and turns broad input into a focused opportunity.",
      "capabilities": ["Audience research", "Demand signals"]
    }
  ],
  "timestamp": 1765180800000
}
```

| 字段           | 类型     | 必填 | 说明           |
| -------------- | -------- | ---- | -------------- |
| `id`           | string   | 是   | Agent 唯一标识 |
| `name`         | string   | 是   | 展示名称       |
| `role`         | string   | 是   | 专业角色       |
| `description`  | string   | 是   | 能力说明       |
| `capabilities` | string[] | 是   | 能力标签       |

## GET `/api/agents/{agentId}`

参数：

| 参数      | 位置 | 类型   | 必填 |
| --------- | ---- | ------ | ---- |
| `agentId` | path | string | 是   |

响应：

- `200 SUCCESS`：返回单个 Agent。
- `404 NOT_FOUND`：Agent 不存在。
- `500 INTERNAL_ERROR`：Mock Handler 未处理异常。

失败示例：

```json
{
  "code": "NOT_FOUND",
  "message": "Agent unknown-agent was not found.",
  "data": null,
  "timestamp": 1765180800000
}
```
