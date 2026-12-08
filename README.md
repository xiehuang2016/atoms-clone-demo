# Atoms Clone

一个复刻 [Atoms](https://atoms.dev) 英文官网的可交互前端 Demo，同时沉淀可跨项目复用的 AI Website Replication Harness。

> `https://atoms.dev` 是唯一主要视觉基准。中文站只用于语义理解，不作为设计基准。

## Phase 7 状态

Atoms Clone 已完成首页、核心产品页、AI Builder、Mock/Real API、自动化测试和 GitHub Pages 发布配置。项目中的通用开发方法已经提取为个人级 Skill：

```text
/Users/krab/.agents/skills/website-replication/
/Users/krab/code/website-replication/factory/templates/
```

项目级 Skill 与个人级 Skill 保持一致，不包含 Atoms 页面、业务数据或 API 定义。

关键报告：

- `reports/phase-3-implementation-report.md`
- `reports/phase-3-ui-comparison-report.md`
- `reports/phase-4-api-report.md`
- `reports/phase-5-qa-report.md`
- `reports/phase-5-test-report.md`
- `reports/phase-5-visual-regression-report.md`
- `reports/phase-6-deployment-report.md`
- `reports/skill-extraction-report.md`
- `reports/phase-7-skill-guide.md`

## 快速开始

```bash
pnpm install
pnpm dev
```

打开 <http://localhost:5173/atoms-clone-demo/>。

## 常用命令

| 命令                                                    | 说明                                   |
| ------------------------------------------------------- | -------------------------------------- |
| `pnpm dev`                                              | 启动 Vite 开发服务器                   |
| `pnpm lint`                                             | 运行 ESLint                            |
| `pnpm typecheck`                                        | 运行 TypeScript 类型检查               |
| `pnpm test`                                             | 运行 Vitest 单元测试                   |
| `pnpm build`                                            | 类型检查并构建生产产物                 |
| `pnpm preview`                                          | 预览生产构建                           |
| `pnpm smoke`                                            | 构建并运行 Playwright E2E              |
| `pnpm verify`                                           | 格式、Lint、类型、测试、构建一站式验证 |
| `pnpm harness:init <task-id> <risk> "<goal>" <path>...` | 创建 Harness 任务                      |
| `pnpm harness:verify <task-id>`                         | 执行统一验证并写入证据                 |

首次运行 `pnpm smoke` 前需要安装 Playwright 浏览器：

```bash
pnpm exec playwright install chromium
```

## 目录结构

```text
.agents/skills/website-replication/   通用网站复刻 Skill
.codex/agents/                         Codex Agent Roles
.github/workflows/                     CI 与 GitHub Pages Deploy
docs/                                  架构与 API 约定
prompts/                               可独立执行的 Codex Prompt
reports/                               阶段报告与测试报告
specs/                                 宪法、规格模板与后续需求
src/app/                               路由与应用入口
src/components/                        跨 feature 组件
src/features/                          业务页面
src/hooks/                             可复用 Hook
src/services/                          Service Layer
src/mocks/                             MSW Mock API
src/stores/                            Zustand 本地状态
src/types/                             类型契约
src/styles/                            Tailwind 与设计 Token
tests/unit/                            Vitest
tests/e2e/                             Playwright
```

## Harness

`scripts/task-init.sh` 创建任务档案，记录目标、风险级别和允许改动路径。`scripts/verify.sh` 统一执行格式、Lint、类型、测试和构建，并为任务写入证据账本。

```bash
pnpm harness:init phase-2 low "执行 Phase 2" specs docs reports
pnpm harness:verify phase-2
```

## Agent Roles

`.codex/agents/` 下定义七个角色：

- product-analyst：产品需求与验收标准。
- ui-researcher：英文站 UI 逆向与 Design Token。
- architect：架构、契约和任务拆解。
- frontend-engineer：React 页面与组件实现。
- api-engineer：Service Layer、Mock、持久化与 OpenAPI。
- qa-engineer：单元、E2E、视觉与质量报告。
- release-engineer：CI/CD 与 GitHub Pages。

主 Agent 负责调度、文件所有权分配、集成和质量审核。

## 网站复刻 Skill

`.agents/skills/website-replication/SKILL.md` 是通用流程，不绑定 Atoms 业务。个人级安装使用：

```text
Use $website-replication.

Target site: https://example.com
Project workspace: /path/to/project
Scope: pages and flows to replicate
Constraints: assets, auth, API, storage, deployment
```

Skill 先进入 Discovery，不读取其他项目的历史结论。详细 references 覆盖发现、UI 重建、架构、API/Mock、持久化、Harness、Agent 分工、QA 和 GitHub Pages。

## 部署

仓库为 `xiehuang2016/atoms-clone-demo`，线上 Pages 地址：

```text
https://xiehuang2016.github.io/atoms-clone-demo/
```

GitHub Actions 先运行完整 CI 和浏览器烟测，通过后 `deploy.yml` 复用同一提交的 Pages artifact 并发布。构建会复制 `index.html` 为 `404.html` 以支持 React Router 刷新，并加入 `.nojekyll`。Vite 默认使用 `/atoms-clone-demo/`，也可通过 `VITE_BASE_PATH` 覆盖；Router basename 自动读取 Vite `BASE_URL`。

GitHub Pages Source 为 `GitHub Actions`。Deploy 只在完整 CI（包括 Playwright smoke）成功后触发；如需人工批准，在 `Settings → Environments → github-pages` 配置 Required reviewers。详细说明见 `docs/deployment.md` 与 `reports/phase-6-deployment-report.md`。
