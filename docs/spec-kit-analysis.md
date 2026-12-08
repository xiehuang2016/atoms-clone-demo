# spec-kit-demo 复用分析报告

## 分析范围

只读取 `/Users/krab/code/spec-kit-demo`，未修改原项目。重点检查目录结构、`AGENTS.md`、宪法、模板、Harness 脚本和 Codex 辅助材料。

## 原项目结构

- `AGENTS.md`：AI 工作规则与验证入口。
- `spec/constitution.md`：先规格后代码、验证优于断言、安全边界等原则。
- `spec/templates/`：spec、plan、tasks 模板。
- `.harness/`：任务档案、上下文简报、范围守卫与证据账本。
- `scripts/`：task-init、context-brief、diff scope、secret scan、boundary scan、verify、evidence、delivery、release gate。
- `.codex/prompts/`：需求、计划、变更、实施与交付评审提示词。
- `docs/`：Harness 说明、能力清单、AI 边界和架构文档。

## 可复用

| 能力                 | 复用价值                   | 本项目落地                                  |
| -------------------- | -------------------------- | ------------------------------------------- |
| 任务档案             | 明确目标、风险和允许路径   | `scripts/task-init.sh` + `.harness/tasks/`  |
| 上下文简报           | 让 Agent 只读必要上下文    | `scripts/context-brief.sh`                  |
| Diff 范围守卫        | 防止 Agent 修改任务外文件  | `scripts/check-diff-scope.sh`               |
| 统一验证             | 用命令结果代替口头完成     | `scripts/verify.sh` + `pnpm verify`         |
| 证据账本             | 源码指纹与验证结果绑定     | `.harness/evidence/<task-id>/evidence.json` |
| Spec/Plan/Tasks 模板 | 保证需求到实施可追溯       | `specs/templates/`                          |
| 交付说明             | 记录目标、变更、证据和风险 | 任务目录 `delivery.md`                      |
| Prompt 分段          | 每个阶段职责独立           | `prompts/`                                  |

## 需要简化

1. 原 Maven/JPA/Postgres 边界扫描不适用于 React 项目，不复制。
2. 原 AI 凭据脱敏脚本与本项目当前无后端、无真实凭据的场景无关，暂不引入。
3. `source-fingerprint` 排除规则调整为前端构建产物。
4. “Maven 编译”改为 Prettier、ESLint、TypeScript、Vitest、Build 组合。
5. 单一后端 feature 模板扩展为产品规格、UI 审计、API 契约、QA 清单和部署报告。

## 不复用

1. Spring Boot 分层与数据库边界规则。
2. Maven `verify.sh` 实现。
3. Postgres secret 与 passwordHash 边界扫描。
4. 面向原项目的必读 feature spec。

## 本项目差异

- 主要风险从数据库凭据和 API 响应边界转向视觉还原、Mock/Real 契约一致性和静态部署路径。
- UI 研究需要截图、断点、Design Token 与版权替代策略。
- 部署需要 GitHub Pages 子路径、SPA 回退和静态资源验证。
- Agent 数量从通用工程流程细化为产品、UI、架构、前端、API、QA 和发布七类。
