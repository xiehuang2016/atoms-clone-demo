# Harness 使用说明

## 流程

```text
Constitution
  ↓
Product / UI Research
  ↓
Architecture Plan
  ↓
Task List + File Ownership
  ↓
Implement by Agent
  ↓
pnpm verify
  ↓
Evidence Ledger
  ↓
Delivery Review
  ↓
Phase Acceptance
```

## 任务生命周期

1. 创建任务：`pnpm harness:init <task-id> <low|medium|high> "<goal>" <allowed-path>...`
2. 阅读 `.harness/tasks/<task-id>/context.md`。
3. 主 Agent 分配文件所有权。
4. 开发完成后运行 `pnpm harness:verify <task-id>`。
5. 检查 `.harness/evidence/<task-id>/evidence.json`。
6. 完整填写 `.harness/tasks/<task-id>/delivery.md`。

## 强制门禁

1. 改动不得超出任务允许路径。
2. Prettier、ESLint、TypeScript、Vitest、Build 必须通过。
3. 关键行为有测试。
4. 文档和规格同步。
5. 交付说明包含风险和遗留。
6. 不得伪造验证或部署结果。
