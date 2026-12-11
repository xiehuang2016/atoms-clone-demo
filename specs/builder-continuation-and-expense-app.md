# Builder 续改与报销清单

## 背景

公开 Builder 已能生成可操作的 Todo 和 2048 模板，但保存与再生成没有复用同一个项目：

- 保存时提交旧项目对象，表单中的标题和 Prompt 不会落盘。
- 再次生成时始终创建新项目，原项目数据和预览状态无法延续。
- 生成器没有报销清单类型，无法验证分类、金额、合计、筛选和刷新恢复。

本轮补齐“同一项目内续改”的闭环，并为真实模型代理保留统一的服务端边界。

## 目标

```text
ProjectInput
  → buildGenerationBlueprint()
  → GeneratedAppSpec
  → ExpenseReportPreview
  → Project-scoped local persistence
```

同一项目再次提交时必须保持 Project ID 不变，保留历史 Task、生成结果和预览数据。

## 报销清单规格

`GeneratedAppKind` 增加 `expense-report`。

识别关键词：

- expense report
- reimbursement
- expense tracker
- 报销
- 费用清单

基础能力：

- 录入说明、分类和金额。
- 标准分类为 Meals、Travel、Supplies、Other。
- 展示记录列表。
- 计算全部记录总额。

续改能力：

- Prompt 包含 filter、筛选或分类筛选时，增加分类筛选控件。
- 筛选后只展示匹配记录，并重新计算可见记录总额。
- 切回全部时恢复全部总额。

持久化：

- 存储键按 Project ID 隔离。
- 数据包含 schema version。
- 刷新后恢复记录。
- 损坏数据备份后恢复为空状态。
- 删除项目时同步清理。

## 保存与续改

### Save project

- 使用当前表单值保存，而不是旧项目快照。
- 已生成项目的标题和 Prompt 更新后，重新构建当前 AppSpec，使预览标题和能力与已保存输入一致。
- 保存动作不新增 Task。

### Generate revision

- 打开已保存项目时，主按钮显示 `Generate revision`。
- 先更新原项目，再在原 Project ID 下创建新 Task。
- 不创建第二个 Project。
- 续改完成后保留原项目内的预览数据、Task 和 History。

## 真实模型边界

- 浏览器只允许配置 API Base URL，不保存模型密钥。
- 真实模式必须连接独立后端；GitHub Pages 静态站本身不能托管模型密钥。
- 后端必须返回经过 Zod 校验的受限 AppSpec，不执行模型生成的任意 JavaScript。
- Mock 与 Real 使用同一响应契约。
- 没有后端配置时保持明确的 Real 模式错误，不回退到 Mock。

## 验收场景

1. 从空白项目生成带分类和总额的报销清单。
2. 录入两笔不同分类的记录。
3. 保存项目。
4. 打开同一项目，将 Prompt 改为增加分类筛选。
5. 提交续改后 Project ID 不变。
6. 分类筛选出现，切换分类时合计变化。
7. 刷新页面后两笔记录仍存在。
8. 标题修改后重新打开历史项目显示新标题。
9. Todo、2048、通用 fallback 和现有 API 契约不回退。

## 测试

- 单元：分类、报销功能识别、AppSpec schema、存储恢复、损坏数据、删除清理。
- 组件：新增记录、总额、筛选合计、空状态。
- API：PUT 后结果同步、同一项目多次 Task。
- E2E：完整面试官场景。
- 质量门禁：`pnpm verify` 与关键路径 Playwright。
