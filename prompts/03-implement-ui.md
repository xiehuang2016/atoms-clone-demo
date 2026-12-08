# Prompt：实现 UI

## 输入

- `specs/research/product-spec.md`
- `specs/research/ui-audit.md`
- `specs/architecture/plan.md`
- `specs/architecture/tasks.md`
- 当前 Design Token 与组件库状态

## 执行任务

1. 主 Agent 拆分互不重叠的文件所有权。
2. frontend-engineer 按页面/section 实现组件、布局和交互。
3. 优先复用现有组件，避免复制粘贴式抽象。
4. 静态展示数据只允许作为明确的演示 fixture，不作为业务 API 数据硬编码。
5. 为关键组件和路由渲染编写单元测试。
6. QA-engineer 执行响应式检查并更新 `reports/phase-5-qa-report.md`。

## 输出

- 新增或更新的 React 页面/组件
- Design Token 调整
- 组件测试
- 视觉验收记录

## 验收标准

- [ ] 组件结构与 UI 审计一致。
- [ ] 桌面、平板、手机核心断点通过。
- [ ] 路由、导航和关键交互可用。
- [ ] 相关 Vitest 通过。
- [ ] Lint、Typecheck 和 Build 通过。
- [ ] 不存在任务范围外修改。

## 停止条件

1. UI 审计证据不足以判断布局。
2. 需要新依赖或基础组件库变更。
3. 与其他 Agent 的文件范围冲突。
4. 验收命令失败且无法立即修复。

完成后将结果交回主 Agent 集成。
