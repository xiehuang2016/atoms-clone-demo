# Builder 实测反馈分析

## 结论

反馈成立：当前 Builder 对 2048 和 Todo 两个不同需求返回同一套“实施方案”，没有生成可操作应用。

本轮只做线上复现和分析，未修改产品代码。

## 实测条件

- 站点：`https://xiehuang2016.github.io/atoms-clone-demo/builder`
- 浏览器：Playwright Chromium
- 视口：1440×1000
- 两个项目均选择：`App`、`Prototype`、`Engineer`
- 均等待到 `Status: generated` 和 100%

## 实测结果

| 场景 | Prompt                                             | 生成摘要                                         |
| ---- | -------------------------------------------------- | ------------------------------------------------ |
| 2048 | 可玩的 2048，方向键合并数字、计分、重开、Game Over | `2048 Game now has a structured landing flow...` |
| Todo | 添加、完成、筛选、删除、刷新恢复任务               | `Todo App now has a structured landing flow...`  |

两次结果除项目名称外完全一致：

- 模块均为 Hero / Features / Use cases / Call to action。
- 技术栈均为 HTML structure / Responsive layout / Component sections / Form-ready interactions。
- 7 条 Agent 日志逐字一致。
- 没有可操作棋盘、任务列表、表单、筛选器或预览。

## 证据

- [2048 生成结果](evidence/builder-feedback/2048-generated.png)
- [Todo 生成结果](evidence/builder-feedback/todo-generated.png)
- [实测 JSON](evidence/builder-feedback/generated-results.json)

## 根因

1. `src/mocks/api/fixtures.ts` 的 `createGeneratedResult` 只接收项目名并返回固定模板。
2. `src/mocks/api/task-machine.ts` 只把 `project.name` 传进固定结果生成器，没有使用 Prompt、类型、模式或 Agent。
3. `ProjectResult` 只包含 `summary / sections / techStack`，无法表达应用控件、数据模型或交互状态。
4. Builder 结果面板只渲染说明卡片，没有应用预览运行时。
5. Agent 日志来自固定阶段数组，不根据 Prompt 或所选 Agent 变化。

## 推荐优先级

### P0：确定性 Mini App 预览

```text
Prompt → Prompt Classifier → GeneratedAppSpec → Interactive Preview
```

先实现两个真实模板：

- Todo：添加、完成、删除、筛选、刷新恢复。
- 2048：方向键移动、合并、分数、重开、Game Over。

`GeneratedAppSpec` 应包含应用类型、标题、主题、功能、初始数据和预览配置。API 持久化和 JSON 导出同时保存该结构。

### P1：动态 Agent 日志

- 让 Researcher、Product Manager、Architect、Engineer 和 SEO 的日志引用当前应用类型和识别出的功能。
- 未选择的 Agent 不产生日志。
- 选择不同 Agent 时，日志和参与角色要真实变化。

### P1：未知需求降级

- 未匹配模板时生成通用交互原型。
- 明确显示 `No specialized app template matched`，不能宣称已生成专用应用。

### P2：真实模型

如需任意应用生成，建议使用后端代理调用模型，并只返回经 Zod 校验的受限 AppSpec。不要在浏览器直接保存模型密钥，也不要执行模型生成的任意 JavaScript。

## 建议

优先做 P0，因为它直接解决反馈中的核心可信度问题；继续增加静态展示模块不会改善当前体验。
