# Agent 编排规则

1. 主 Agent 是唯一协调者，负责确认任务边界、分配文件所有权、合并结果和质量审核。
2. 分析类角色 product-analyst、ui-researcher、architect 不修改源码。
3. frontend-engineer 只改分配的 UI 文件；api-engineer 只改 services、mocks、types、持久化和测试；两者不共享同一文件组。
4. qa-engineer 可以新增或修复测试，不得为通过测试修改产品实现。
5. release-engineer 只改构建、CI/CD 和部署配置。
6. 跨角色依赖必须先产出规格或契约，再进入实现。
7. 每个实现任务必须在 `pnpm verify` 通过后交给主 Agent 验收。
