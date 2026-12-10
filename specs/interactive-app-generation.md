# 交互式 Mini App 生成优化

## 问题

当前 Builder 对 2048 和 Todo 返回相同固定方案，Prompt、项目类型、Build Mode 和 Agent 选择都没有影响结果。用户期待“生成可操作应用”，当前结果只是实施说明。

## 目标

在纯前端、无真实大模型后端的约束下，引入确定性的 Mini App 生成器：

```text
ProjectInput
  → Generation Blueprint
  → GeneratedAppSpec
  → Interactive Preview
```

页面必须明确说明这是本地模板生成，不冒充真实 AI 应用生成。

## Generated App Spec

```ts
type GeneratedAppKind = 'todo' | 'game-2048' | 'generic-landing'

type GeneratedAppSpec = {
  kind: GeneratedAppKind
  title: string
  subtitle: string
  confidence: number
  features: Array<{
    id: string
    label: string
    description: string
  }>
  theme: {
    mode: 'light' | 'dark'
    accent: string
    background: string
    surface: string
    text: string
  }
}
```

`ProjectResult` 增加可选 `app` 字段，兼容已有持久化项目。

## 生成模块

单一深模块：

```ts
buildGenerationBlueprint(input: ProjectInput): GenerationBlueprint
```

返回：

- 应用规格。
- 项目摘要、设计分区和技术栈。
- 按已选 Agent 生成的执行事件。

模块内部负责：

- 2048、Todo 和通用页面分类。
- Prompt 特定摘要与功能提取。
- 主题选择。
- 动态 Agent 日志。

## P0 模板

### Todo

- 输入并创建任务。
- 完成/取消完成。
- All / Active / Completed 筛选。
- 删除任务。
- 按 Project ID 持久化并刷新恢复。

### 2048

- 4×4 棋盘。
- 方向键移动。
- 相同数字合并。
- 分数。
- 重新开始。
- Game Over 状态。
- 移动端方向按钮。

## Generic Fallback

未识别 Prompt 时生成通用交互概念页，并明确显示未匹配专用模板，不能宣称生成了专用应用。

## 日志规则

- Team Leader 负责验证和完成事件。
- 只在用户选择的 Agent 参与时生成对应执行事件。
- 日志引用应用类型、识别到的功能和实际交互。
- 未选择的 Agent 不产生日志。

## 验收

- 2048 Prompt 生成 2048 预览。
- Todo Prompt 生成 Todo 预览。
- 两个预览都能完成核心操作。
- Todo 刷新后恢复任务。
- 2048 支持方向键、计分、重开和结束。
- 两种需求的摘要、功能、技术栈和 Agent 日志明显不同。
- 未知 Prompt 显示 generic fallback。
- 项目保存、历史、导出继续携带 AppSpec。
- 现有 API、持久化、认证与部署测试不回退。
