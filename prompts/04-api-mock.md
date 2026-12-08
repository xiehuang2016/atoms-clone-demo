# Prompt：实现 API Service、Mock 与持久化

## 输入

- `specs/architecture/plan.md`
- `specs/architecture/tasks.md`
- 产品功能和数据模型需求
- `.agents/skills/website-replication/references/api-contract.md`

## 执行任务

1. architect 先固化资源模型、endpoint、响应包装、错误码和持久化 schema。
2. api-engineer 实现统一 `api-client.ts`、领域 Service、Mock handler 和持久化 repository。
3. 使用 Zod 校验关键响应并转换为稳定错误。
4. 提供 Mock/Real API 切换机制，默认行为写入文档。
5. 生成或更新 `openapi.yaml`。
6. 为契约、错误处理、持久化和切换逻辑编写测试。

## 输出

- `src/services/*`
- `src/mocks/*`
- `src/types/*`
- 持久化 repository
- `openapi.yaml`
- API 测试

## 验收标准

- [ ] 页面组件不直接调用 `fetch`。
- [ ] Mock 与 Real API 契约一致。
- [ ] 成功、失败、空数据、超时和无效响应有处理。
- [ ] 持久化读写和迁移可测试。
- [ ] OpenAPI 能描述全部公开 endpoint。
- [ ] 相关测试通过。

## 停止条件

1. 数据模型或存储介质需要用户确认。
2. 需要真实第三方服务凭证。
3. Mock 与 Real 契约存在无法调和的冲突。
4. 测试或类型检查失败。

完成后交回主 Agent 审核契约与实现。
