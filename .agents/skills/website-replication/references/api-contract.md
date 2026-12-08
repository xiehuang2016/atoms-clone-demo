# API Contract 模板

## 通用约定

- Base URL：
- Content-Type：`application/json`
- Response wrapper：
- Error code rule：
- Idempotency：
- Authentication：

## 数据模型

| 名称 | 字段 | 类型 | 必填 | 说明 |
| ---- | ---- | ---- | ---- | ---- |

## Endpoints

### `METHOD /path`

- Summary：
- Auth：
- Request：
- Response 200：
- Response 400：
- Response 404：
- Response 500：
- Mock behavior：
- Real behavior：
- Zod schema：

## Error Codes

| Code | HTTP | Meaning | Client action |
| ---- | ---- | ------- | ------------- |

## 持久化契约

| 对象 | 存储 | Schema version | 读取 | 写入 | 清空 |
| ---- | ---- | -------------- | ---- | ---- | ---- |

## Mock/Real Switch

| Item | Source of truth | Toggle | Default | Validation |
| ---- | --------------- | ------ | ------- | ---------- |

## 测试要求

- [ ] Success response schema
- [ ] Error response schema
- [ ] Empty data
- [ ] Invalid data
- [ ] Network failure
- [ ] Timeout
