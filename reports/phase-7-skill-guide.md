# Phase 7 简要说明

## 实现思路

本次提取的原则是“保留决策规则，移除项目记忆”。

入口 `SKILL.md` 只解决三个问题：

1. 什么时候使用这个 Skill。
2. 新项目按什么阶段推进以及何时停止。
3. 当前任务应该读取哪份 reference。

详细采集、架构、API、QA 和部署步骤放入 references，避免每次加载整本手册。

## 关键取舍

### 采用

- 证据优先：每个重要 UI/交互结论必须带 URL、视口和时间。
- 阶段门禁：Discovery 证据确认前不开发正式 UI。
- 技术中立：给默认结构和决策标准，不强制每个项目使用同一套框架。
- Mock 即真实 HTTP：Mock/Real 共用契约，默认 Mock 也可以独立部署。
- 报告阶段编号：降低多轮优化后的文件歧义。
- 可复制模板：新项目从 factory 初始化，而不是复制 Atoms 领域代码。

### 未采用

- 自动生成完整业务项目：会掩盖需求分析阶段。
- 固定 Agent 数量：小项目可能不需要所有角色。
- 固定 React 目录和 API 模型：会限制其他技术栈。
- 大而全的截图仓库进入源码提交：证据应本地或 CI artifact 保存。
- 用覆盖率数字代替行为断言。

## 当前完成程度

已完成：

- 现有 Skill 的复用/专属内容分析。
- 个人级 Skill 重构与安装。
- 9 份 references。
- factory 六类模板。
- 项目级 Skill 同步。
- 阶段报告命名统一。
- 独立新 URL 的 Discovery 启动测试。
- 个人 Skill 使用方法。

未完成：

- 没有运行官方 `quick_validate.py`，因为当前 Python 缺少 PyYAML。
- 没有完成 Vite 官网的完整复刻，前向测试只验证 Skill 启动流程。
- Factory 目前是模板集合，不是交互式项目生成器。
- 目前只包含 GitHub Pages 部署参考，不含 Vercel、Netlify、Cloudflare Pages。

## 后续扩展与优先级

### P0

1. 增加 `scripts/create-project.mjs`：复制模板、替换占位符、生成 phase task 和报告目录。
2. 增加不依赖 PyYAML 的 Skill 结构校验脚本。

### P1

1. 增加 React/Vite、Next.js 和纯静态三套 stack profiles。
2. 增加 Playwright 采集脚本模板，统一首页、Sitemap、截图和 computed style 输出。
3. 增加部署 profiles：GitHub Pages、Cloudflare Pages、Netlify。

### P2

1. 增加视觉 token 提取和截图 diff 辅助脚本。
2. 增加可复用的无障碍与响应式检查清单。
3. 针对大项目增加 Agent 文件所有权和上下文简报生成器。

## 建议使用方式

新项目只提供：

- 目标 URL；
- 项目目录；
- 必要业务范围；
- 部署与数据约束。

不要粘贴旧项目的 Sitemap、组件树或 API，除非它确实是新项目的输入。
