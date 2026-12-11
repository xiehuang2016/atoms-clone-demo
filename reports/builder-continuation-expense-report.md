# Builder 续改与报销清单验收报告

## 结论

本轮已补齐已保存项目的保存与续改闭环，并新增可操作的报销清单运行时：

- 保存使用当前表单值，标题和 Prompt 立即写入原项目。
- 打开已保存项目后，主操作变为 `Generate revision`。
- 续改更新原 Project ID，不再创建重复项目。
- 报销清单支持分类、金额、记录列表、全部合计和分类筛选合计。
- 两笔记录在续改和页面刷新后保留。
- 删除项目时同步清理报销数据。
- Builder 提供 Recent project history 区块、详情链接和完整历史入口。

公开站仍使用 Mock 模板，尚未连接真实模型。该边界在页面和文档中保持明确，没有把模板结果伪装成模型调用。

## 实现

### 保存与续改

`Save project` 先校验当前表单，再保存当前输入。Mock API 对已生成项目重新构建 AppSpec，使预览标题和能力与保存内容一致。

已保存项目再次提交时：

```text
ProjectInput
  → PUT /api/projects/:id
  → POST /api/tasks { projectId: same id }
  → project.result = revised AppSpec
```

原 Project、历史 Task、History 和项目内预览数据都继续复用。

### 报销清单

`expense-report` 支持：

- Meals、Travel、Supplies、Other。
- 说明、分类、金额录入。
- 当前可见记录合计。
- 可选分类筛选。
- Project ID 作用域的 LocalStorage、schema version、损坏备份和刷新恢复。

Prompt 首次不要求筛选时不显示筛选；续改 Prompt 增加 `filter`、`筛选` 或 `分类筛选` 后显示分类筛选控件。

### Builder 历史区块

Builder 主操作区下方新增最近项目区块：

- 通过 Project API 加载最近 4 个项目。
- 当前项目显示 `Current` 标记。
- 每项显示状态、类型、更新时间和截断 Prompt。
- `View details` 进入 `/builder/history/:projectId`。
- `View all history` 进入 `/builder/history`。
- 新建、续改、保存和 Task 轮询完成后即时更新。
- 包含 Loading、Empty、Error 和移动端布局。

## 验收

已执行：

- `pnpm verify`：通过。
- 单元/组件测试：17 个文件、65 项通过。
- `pnpm test:e2e`：34/34 通过。
- 1440×1000 和 390×844 生产构建视觉检查：无横向溢出。

关键浏览器场景：

1. 生成带分类和总额的报销清单。
2. 录入 Client lunch / Meals / 12.50。
3. 录入 Rail ticket / Travel / 30.25。
4. 保存后标题立即更新。
5. 从历史重新打开同一项目并生成续改。
6. 续改后的 URL 和 Project ID 不变。
7. Travel 合计为 30.25，Meals 合计为 12.50，All 合计为 42.75。
8. 刷新后两笔记录仍在。
9. 历史中只有一个续改后项目，没有创建重复项目。
10. Builder 历史块能看到当前项目，并可进入详情和完整历史页。

## 未完成

真实模型代理仍需要：

- 可部署的后端目标。
- 模型供应商与模型名称。
- 服务端密钥配置。

当前 GitHub Pages 只能提供静态前端。浏览器端不得保存模型密钥，因此在没有上述配置时不能提供“真实模型已接通”的公开入口。
