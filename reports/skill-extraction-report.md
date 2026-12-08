# Phase 7 Skill 提取报告

## 结论

已将 Atoms Clone 项目中的通用方法提取为个人级 `website-replication` Skill，并建立可复制的新项目模板库。

个人级安装位置：

```text
/Users/krab/.agents/skills/website-replication/
```

首次安装前目标目录不存在。后续格式化同步时已按规则创建时间戳备份：

```text
/Users/krab/.agents/skills/website-replication.backup.20261208235559
/Users/krab/code/website-replication/factory.backup.20261208235559
```

Factory 模板位置：

```text
/Users/krab/code/website-replication/factory/templates/
```

## 现有 Skill 分析

### 可跨项目复用

- 通过公网页面、导航和页面跳转建立 Sitemap。
- 截图、DOM、截图时间和访问状态的证据规则。
- Design Tokens、响应式断点和无障碍检查。
- Harness 阶段、任务依赖和文件所有权。
- Agent 角色分工。
- Service Layer、统一响应、业务错误码、OpenAPI。
- MSW Mock API 与 Mock/Real 模式。
- 版本化本地持久化、损坏恢复、Reset/Export。
- Vitest、API 契约测试、Playwright E2E 和视觉回归。
- GitHub Pages 子路径、SPA fallback、MSW worker 和 artifact 部署。

### Atoms 专属内容

- Atoms 页面名称、模块文案和业务数据。
- Agent 角色名称、Project/Task 领域模型和 API 路径。
- Atoms 的 Design Token、颜色和品牌素材。
- `/atoms-clone-demo/` 路径和 Atom 仓库配置。
- Pricing、FAQ、Builder 内容和本地数据库 key。

这些内容没有复制到个人 Skill。

### 实践中需要调整

1. 原 Skill 入口混合流程、模板和具体经验，改为“短入口 + 按需 references”。
2. 原流程把 UI、API、QA、部署分别描述，但没有明确阶段验收和停止条件，现补齐门禁。
3. 截图必须逐屏滚动触发懒加载，并区分动态活动层与实际差异。
4. Playwright runner 不应依赖滚动的 `ubuntu-latest`；在支持矩阵明确时固定 runner。
5. Mock 模式必须默认可部署，不能要求真实后端。
6. 报告使用 phase 编号，避免跨阶段文件含义不清。

### 未有实际价值的规范

- 对每个项目强制固定数量的 Agent。
- 将某一项目的组件名、数据模型和页面清单当作通用规则。
- 为覆盖率而编写没有行为意义的测试。
- 仅凭搜索摘要或记忆推断页面。
- 把未运行的 deployment 或截图检查描述为通过。

## 新 Skill 结构

```text
website-replication/
  SKILL.md
  agents/openai.yaml
  references/
    discovery.md
    ui-reconstruction.md
    architecture.md
    api-and-persistence.md
    api-contract-template.md
    harness-and-agents.md
    qa-and-visual.md
    qa-checklist.md
    github-pages.md
```

`SKILL.md` 只保留适用边界、必需输入、阶段门禁、reference 路由和停止条件。详细流程按当前任务按需加载。

## Factory 模板

已生成：

- `AGENTS.md`
- `harness/specs/requirements.md`
- `harness/specs/architecture.md`
- `harness/specs/tasks.md`
- `harness/scripts/task-init.sh`
- `harness/scripts/verify.sh`
- `agents/roles.md`
- `prompts/01-discovery.md` 到 `06-deploy.md`
- `api-mock/openapi.yaml`
- `api-mock/schemas.ts`
- `api-mock/domain-api.ts`
- `api-mock/msw-handler.ts`
- `api-mock/storage-repository.ts`
- `github-actions/ci.yml`
- `github-actions/deploy.yml`

## 独立前向测试

临时项目：

```text
/private/tmp/phase7-forward.UJtr7D/
```

唯一产品输入：

```text
https://vite.dev/
```

验证结果：

- 目标 URL 可访问。
- Skill 首先路由到 `references/discovery.md`。
- 临时项目没有 Atoms 历史文档。
- 初始需求文件只包含证据采集任务和未决范围。
- 未提前生成产品页面、API 或设计结论。

该测试验证 Skill 启动和项目隔离，不包含完整 Vite 官网复刻。

## 验证

- 自定义 frontmatter 解析：通过。
- 9 个 reference 链接存在：通过。
- 个人 Skill 与 factory 模板 `Atoms` 关键词扫描：0 命中。
- 个人 Skill 与项目内 Skill 目录内容一致。
- `quick_validate.py` 未运行：当前 Python 环境缺少 PyYAML，脚本在导入阶段失败；未为一次校验引入新依赖。

## 报告重命名

已统一阶段报告：

- `phase-3-implementation-report.md`
- `phase-3-ui-comparison-report.md`
- `phase-4-api-report.md`
- `phase-5-qa-report.md`
- `phase-5-test-report.md`
- `phase-5-visual-regression-report.md`
- `phase-6-deployment-report.md`

## 使用方法

在任意新项目中：

```text
Use $website-replication.

Target site: https://example.com
Project workspace: /path/to/project
Scope: pages and flows you want replicated
Constraints: assets, auth, API, storage, deployment
```

Skill 会先完成 Discovery 并列出访问结果、Sitemap、模块、截图、交互、Tokens 和不确定项；在证据确认前不会进入正式 UI 开发。
