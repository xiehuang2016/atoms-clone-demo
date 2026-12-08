# Atoms Clone 工作规则

本项目使用 React 19 + TypeScript + Vite + Tailwind CSS 4 构建英文官网复刻 Demo。Phase 1 只建立工程、规范和验收链路。

## 核心流程

1. 需求分析 → 技术选型 → 架构设计 → 任务拆解 → 编码 → 测试 → 验收。
2. 行为或结构变化前，先更新 `specs/` 中对应的 spec、plan 或 task。
3. 主 Agent 负责任务调度、依赖管理、代码集成、质量审核和阶段验收。
4. 不同 Agent 不允许无协调地修改同一组文件；开工前必须读取任务允许范围。
5. 每个阶段必须运行 `pnpm verify`，失败时不得宣告完成。

## 开发边界

1. 所有代码注释使用中文。
2. README、PRD、架构文档、API 文档、测试报告使用中文。
3. 代码变量、函数、类型名称使用规范英文。
4. 优先使用简单清晰实现，禁止过度抽象。
5. 页面组件不得直接硬编码业务 API 数据；必须通过 Service Layer。
6. Mock API 与 Real API 遵循 `docs/api.md` 与 `openapi.yaml` 的同一契约。
7. 统一处理 API Response 与异常，不得把网络错误直接静默吞掉。
8. 关键业务逻辑必须有 Vitest 或 Playwright 测试。
9. 禁止伪造真实 AI 调用、第三方服务、截图证据或部署结果。
10. 禁止通过跳过测试、关闭类型检查或忽略错误来宣称完成。

## 网站基准

1. `https://atoms.dev` 英文站是唯一主要视觉基准。
2. `https://atoms.dev/zh` 只用于理解语义，不得替代英文站设计。
3. `https://help.atoms.dev/en` 用于辅助理解产品能力，不作为视觉基准。

## 常用命令

- `pnpm dev`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm build`
- `pnpm smoke`
- `pnpm harness:init <task-id> <low|medium|high> "<goal>" <allowed-path>...`
- `pnpm harness:verify <task-id>`
