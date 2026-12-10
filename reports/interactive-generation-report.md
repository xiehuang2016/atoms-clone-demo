# 交互式 Mini App 生成验证报告

## 结论

Builder 已从固定“实施方案”升级为确定性的本地 Mini App 生成器。不同 Prompt 现在会生成不同的应用规格、Agent 事件和可操作预览：

- Todo：新增、完成、筛选、删除和刷新恢复。
- 2048：方向键移动、合并、计分、重开和 Game Over 检测。
- 未匹配模板：生成通用概念页，并明确说明没有匹配专用模板。

本轮没有接入真实大模型，也没有执行模型生成的任意 JavaScript。界面明确标注 `Local template preview` 和 `Deterministic Mock generation`。

## 实现思路

核心链路：

```text
ProjectInput
  → buildGenerationBlueprint()
  → GeneratedAppSpec
  → Interactive Preview
```

关键取舍：

1. 生成逻辑保持单一深模块，调用方只提供项目输入。
2. Prompt 分类决定应用类型、摘要、功能、技术栈和 Agent 事件。
3. 预览只使用两个经过测试的专用运行时，避免把静态说明误称为应用生成。
4. `ProjectResult.app` 为可选字段，旧持久化项目仍可读取。
5. Todo 数据按 Project ID 独立持久化；项目删除时同步清理。
6. 2048 使用确定性种子生成方块，不使用无边界随机逻辑。
7. 中文“待办”和英文 `todo` 均可触发 Todo 模板。

## 验证结果

- `pnpm verify`：通过。
- 单元测试：15 个测试文件、57 项测试全部通过。
- Playwright：32/32 通过。
- 生产构建：通过。
- 390px 视口：无横向溢出。
- 历史页和 JSON 导出：保留 `result.app`。

## 截图证据

截图按项目规则保留在本地，不提交到 Git：

- [Todo 桌面预览](evidence/interactive-generation/todo-desktop-1440.png)
- [Todo Builder 全页](evidence/interactive-generation/todo-builder-desktop-1440.png)
- [Todo 移动端预览](evidence/interactive-generation/todo-mobile-390.png)
- [2048 桌面预览](evidence/interactive-generation/game-2048-desktop-1440.png)
- [2048 Builder 全页](evidence/interactive-generation/game-2048-builder-desktop-1440.png)
- [截图运行结果](evidence/interactive-generation/results.json)

2048 截图记录的状态为 4 次有效移动、得分 8；Todo 截图记录了一个已完成任务和一个活动任务。

## 当前完成程度

已完成：

- Prompt 驱动的 Todo、2048 和 generic fallback。
- 动态摘要、功能、技术栈和 Agent 事件。
- Builder 预览、构建详情、历史详情、保存与导出。
- API Schema 和 OpenAPI 契约同步。
- 单元、API 契约和全量 E2E 验证。
- 桌面和移动端视觉取证。

未完成：

- 任意自然语言应用生成。
- 真实模型调用和后端任务队列。
- 模型输出到受限 AppSpec 的安全校验代理。
- 更多专用模板，例如表单、仪表盘、日历和电商。

已知风险：

- 生产构建仍有主 JavaScript chunk 超过 500 kB 的警告，当前不影响功能，但后续应做路由级拆包。
- 生成应用的任务数据暂未并入项目 JSON 导出，只在对应项目本地持久化。

## 后续优先级

1. P0：接入后端模型代理，只允许模型返回经过 Zod 校验的受限 AppSpec。
2. P0：当分类置信度低或生成失败时，保持明确的 fallback 和错误提示。
3. P1：增加模板注册表，按业务类型独立扩展 Todo、2048、表单和仪表盘。
4. P1：把生成应用数据纳入项目导出与删除级联的正式契约。
5. P2：引入视觉回归快照，区分内容变化和模板布局变化。
