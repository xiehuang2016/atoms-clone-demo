# Atoms Clone 开发任务

## 当前状态

- Phase 7 已完成通用 Website Replication Skill 提取、个人级安装、factory 模板和独立项目启动验证。
- 首页与 Builder 已通过 unit、E2E、生产构建和三档响应式截图验证。
- Builder 已支持 Prompt 驱动的 Todo、2048 本地模板预览，并明确区分通用降级结果。
- 视觉结构已完成，但受版权素材和官网动态内容限制，当前仍未达到像素级复刻。
- 未完成项保留为未勾选，不以占位实现冒充完成。

## Interactive App Generation

### T75 Builder Continuation

- [x] `Save project` 使用当前表单值。
- [x] 已保存项目显示 `Generate revision`。
- [x] 续改更新原项目并复用 Project ID。
- [x] 续改保留原 Task、History 和预览数据。

### T76 Expense Report Runtime

- [x] 识别报销清单 Prompt 并生成 `expense-report` AppSpec。
- [x] 支持说明、分类、金额和记录列表。
- [x] 支持全部合计与分类筛选合计。
- [x] 按 Project ID 持久化并刷新恢复。
- [x] 删除项目时清理报销数据。

### T77 Model Boundary

- [ ] 定义真实模型代理的 Base URL 与统一响应边界。
- [ ] 模型密钥只从服务端环境变量读取。
- [ ] 无后端配置时保持明确错误。
- [ ] 不执行模型生成的任意 JavaScript。

### T78 Acceptance

- [x] 增加报销清单单元和组件测试。
- [x] 增加续改完整 E2E。
- [x] 执行 `pnpm verify`。
- [x] 执行关键路径 Playwright。

### T79 Builder History Preview

- [x] Builder 增加 Recent project history 区块。
- [x] 展示最近项目、状态、更新时间和 Prompt。
- [x] 每项提供详情链接，并支持进入完整历史页。
- [x] 新建、续改、保存和 Task 完成后自动同步列表。
- [x] 覆盖加载、空、错误、桌面和移动端状态。

### T69 Generation Blueprint

- [x] 建立 Prompt Analyzer 和 `GeneratedAppSpec`。
- [x] 生成 Prompt 特定的摘要、功能、分区和技术栈。
- [x] 根据已选 Agent 生成动态执行事件。
- [x] 同时识别英文和中文 Todo 需求。

### T70 Todo Runtime

- [x] 新增、完成、筛选和删除任务。
- [x] 按 Project ID 持久化并刷新恢复。
- [x] 删除项目时清理对应的本地 Todo 数据。

### T71 2048 Runtime

- [x] 4×4 棋盘、移动、合并、计分和重开。
- [x] 支持键盘和移动端方向按钮。
- [x] 支持 Game Over。

### T72 Builder Preview

- [x] 生成结果默认展示可操作 Preview。
- [x] 保留 Build details、日志、保存、历史和导出。
- [x] 明确标注本地 Mock 模板生成。

### T73 Fallback and Tests

- [x] 未识别 Prompt 使用明确 generic fallback。
- [x] 覆盖分类、2048、Todo、动态日志、持久化和 E2E。

### T74 Documentation

- [x] 更新 API Schema、OpenAPI 和验证报告。

## Phase 7 通用 Skill 提取

### T64 Skill 分析

- [x] 识别可跨项目复用流程。
- [x] 移除 Atoms 专属页面、数据、API 和设计规则。
- [x] 调整实践中低价值或重复的规范。

### T65 个人级 Skill

- [x] 精简 `SKILL.md` 入口。
- [x] 按需拆分 references。
- [x] 定义输入、输出、阶段门禁和停止条件。
- [x] 备份已有目标目录后安装。

### T66 Factory 模板

- [x] AGENTS 模板。
- [x] Harness 模板。
- [x] Agent Roles 模板。
- [x] Phase Prompt 模板。
- [x] API/Mock 模板。
- [x] GitHub Actions 模板。

### T67 独立前向测试

- [x] 只提供新参考 URL。
- [x] 验证从 Discovery 启动。
- [x] 验证不读取历史项目文档。
- [x] 验证个人 Skill 不含 Atoms 内容。

### T68 报告与说明

- [x] 生成 `reports/skill-extraction-report.md`。
- [x] 生成实现思路与后续扩展说明。
- [x] 输出个人 Skill 使用方法。

## Phase 6 GitHub Actions 自动化部署

### T60 CI Workflow

- [x] PR、main push、手动触发。
- [x] 锁定 Node/pnpm 并缓存 pnpm。
- [x] Lint、Typecheck、Vitest、Build。
- [x] Playwright Chromium 安装与完整 E2E。
- [x] 测试报告和生产 artifact。

### T61 Deploy Workflow

- [x] 仅在 main CI 成功或手动触发后部署。
- [x] 官方 configure/upload/deploy Pages Actions。
- [x] Pages 和 OIDC 权限。
- [x] 精确部署 CI commit。

### T62 Pages Runtime

- [x] Vite base 和 Router basename 由部署 base 推导。
- [x] 404 SPA fallback。
- [x] MSW Worker 子路径。
- [x] Mock 默认环境变量。
- [x] 构建产物验证脚本。

### T63 GitHub 与在线验收

- [x] 检查 Repository / Branch / remote。
- [x] 确认 Pages Source 需要为 GitHub Actions。
- [x] 实际部署后验证 URL、静态资源、SPA、Mock、创建与刷新。
- [x] 生成 `reports/phase-6-deployment-report.md`。

## Phase 5 QA 自动化与质量验收

### T55 单元与 API 回归

- [x] 复核 API Client、Response Parser、Zod Schema。
- [x] 增加 Zustand Store 测试。
- [x] 复核 LocalStorage、CRUD、Task、导出和错误处理。

### T56 E2E 官网与 Builder

- [x] 覆盖场景 A 官网交互。
- [x] 覆盖场景 B/C Builder 创建与 Agent 执行。

### T57 E2E 持久化与导出

- [x] 覆盖创建、修改、刷新、历史详情、删除和级联一致性。
- [x] 下载并解析 JSON，验证数据字段。

### T58 视觉验收

- [x] 采集 1440、1280、390 截图。
- [x] 对比 Phase 2 英文官网基准。
- [x] 检查 Header、Hero、宽度、字体、间距、卡片、渐变和溢出。
- [x] 生成视觉回归报告。

### T59 最终质量门禁

- [x] 执行 lint、typecheck、test、build、Playwright。
- [x] 生成测试报告。
- [x] 记录缺陷、修复和遗留风险。

## Phase 4 API 抽象、Mock API 与持久化

### T48 API 基础层

- [x] 建立 `src/services/api` 领域模块。
- [x] 统一 Request、Response、错误码和响应解析。
- [x] 使用 Zod 校验 API 包装与重要领域数据。

### T49 MSW Mock API

- [x] 建立独立 fixtures、mock database、handlers 和 browser worker。
- [x] 覆盖 Agent、Project、Task、History、Reset 和 Export endpoint。
- [x] 支持 CRUD、错误、空数据、延迟和固定 Task 状态推进。

### T50 API 文档

- [x] 生成 `docs/api/openapi.yaml` 和 `docs/api/README.md`。
- [x] OpenAPI 覆盖路径、Schema、成功/失败示例和业务错误码。
- [x] Handler 与 OpenAPI 契约一致。

### T51 LocalStorage Mock Database

- [x] 持久化 Projects、Tasks、Executions 和 History。
- [x] 支持 schema version、初始化、损坏恢复和级联删除。
- [x] 提供 Demo Reset 与 JSON Export。

### T52 前端 API 集成

- [x] Builder、历史和导出改为通过领域 API Service。
- [x] 页面不直接 fetch、读取 fixtures、database 或 localStorage。
- [x] Builder 使用 Task API 轮询并展示执行记录。

### T53 Mock / Real 模式切换

- [x] 配置 `VITE_API_MODE` 和 `VITE_API_BASE_URL`。
- [x] Mock 启动 MSW，Real 停止 MSW。
- [x] 显示当前模式和数据来源。
- [x] Real 缺少地址时明确报错，不回退 Mock。
- [x] 切换时中止未完成请求。

### T54 API 测试与报告

- [x] 覆盖 Agent、Project CRUD、Task、History、Response、错误和模式切换。
- [x] 覆盖 localStorage 持久化与损坏恢复。
- [x] 生成 `reports/phase-4-api-report.md`。

## Phase 3.2 质量收口

### T41 页面语义与 Skip link

- [x] App Shell 提供唯一 `main` landmark。
- [x] 提供 Skip to content，并在键盘聚焦时可见。
- [x] 移除页面内部重复的 `main` landmark。

验证：

- [x] 首页、Builder、历史页面均只有一个 `main`。
- [x] Tab 后回车可将焦点移动到主要内容。

### T42 统一焦点状态

- [x] Header 导航、Dropdown、Footer 链接、表单和自定义控件有可见 `focus-visible`。
- [x] 移除没有替代样式的 `outline-none`。

验证：

- [x] 键盘导航时焦点清晰可见。
- [x] 鼠标点击不强制显示键盘焦点环。

### T43 Dropdown 键盘行为

- [x] Product、Solution、Resources 下拉可由键盘打开。
- [x] Escape 关闭下拉并将焦点还给触发按钮。
- [x] 点击浮层外部关闭下拉。
- [x] 移动菜单支持 Escape 关闭。

验证：

- [x] Dropdown 与移动菜单键盘 E2E 通过。

### T44 表单错误可访问性

- [x] Project name、Prompt 和 Agent 字段补充 `name`、`autocomplete` 或等价属性。
- [x] 错误文本使用 `aria-describedby` 关联字段。
- [x] 提交失败后聚焦第一个错误字段。
- [x] 错误文本使用 `aria-live` 或 `role="alert"`。

验证：

- [x] 空表单提交后首个字段获得焦点。
- [x] 屏幕阅读器可读取字段错误关系。

### T45 异步结果播报

- [x] Builder 错误信息提供 `aria-live`。
- [x] 保存成功信息提供 `aria-live`。

验证：

- [x] 错误和保存结果使用状态区域暴露。

### T46 Sticky Header 锚点偏移

- [x] `#showcase` 和 `#pricing` 增加滚动偏移。

验证：

- [x] Header 锚点跳转后标题不被 sticky Header 遮挡。

### T47 浏览器元信息

- [x] 增加与深色背景一致的 `theme-color`。
- [x] 为 Google Fonts 增加 preconnect。

验证：

- [x] 生产 HTML 包含元信息。

## Phase 3.1 优化任务

### T35 Header 与 Hero 收敛

- [x] Header 增加 Templates、Product、Solution、Resources、Pricing 结构。
- [x] 所有导航项必须可跳转，认证入口明确标注 Demo 未实现。
- [x] Hero 文案、Prompt 高度、头像行和标题间距对照 1280px 基准。

验证：

- [x] 桌面和移动导航可用。
- [x] Hero CTA 仍进入 `/builder`。

### T36 Trust 拼贴重做

- [x] Global reach 浅色大卡。
- [x] Creator story、community 和 research paper 卡片。
- [x] GitHub 指标与 Product of the Week 卡。
- [x] Trusted by builders 品牌文字行。

验证：

- [x] 桌面使用官网式非对称拼贴。
- [x] 移动端按阅读顺序堆叠，无横向溢出。

### T37 Success Stories 轮播

- [x] 单案例大卡与上一条/下一条控制。
- [x] 案例作者、地区、说明和 CTA。
- [x] 键盘可操作，并显示当前案例位置。

验证：

- [x] 切换案例更新内容。
- [x] CTA 进入 Builder。

### T38 Pricing 密度与 Footer 品牌区

- [x] 四个计划使用官网式高密度信息层级。
- [x] Yearly / Monthly 切换保持可用。
- [x] Footer 改为 Product、Resources、Company、Community 四组。
- [x] Footer 增加低对比 Atoms 品牌大字。

验证：

- [x] Pricing 切换价格正确。
- [x] Footer 链接均可用或为明确外部链接。

### T39 历史项目详情与重新打开

- [x] 新增 `/builder/history/:projectId`。
- [x] 展示项目元数据、Prompt、日志和生成结果。
- [x] 历史列表可打开详情。
- [x] 历史项目可重新载入 `/builder?project=<id>`。

验证：

- [x] 不存在的项目显示明确 Empty/Not found 状态。
- [x] 重新打开后表单和结果恢复。

### T40 Use Case Remix / Preview 与 Pricing

- [x] Use Cases 卡片提供 Preview 与 Remix。
- [x] Remix 通过查询参数预填 Builder。
- [x] 两个 Use Case 详情页使用统一 Pricing Section。

验证：

- [x] Remix 后 Builder 表单可见预填内容。
- [x] 页面无未实现的死按钮。

## P0：首页完整复刻

### T1 Design Tokens 和全局样式

- [x] 建立 Tailwind CSS Token。
- [x] 建立颜色、字体、间距、圆角、动效 Token。
- [x] 建立基础布局容器。
- [x] 建立 dark background。

验证：

- [x] 页面背景和字体与截图方向一致。
- [x] Desktop 1440 / 1280 / Mobile 390 可用。

### T2 App Shell

- [x] Header。
- [x] Footer。
- [x] Route Outlet。
- [x] 页面级 Loading / Error 状态。

验证：

- [x] Header 可用。
- [x] Footer 链接结构清晰。
- [x] Mobile 菜单可开关。

### T3 Header

- [x] Logo。
- [x] 一级导航。
- [x] Dropdown。
- [x] Log in / Sign up Demo 禁用入口。
- [x] Pricing 入口。
- [x] 移动端菜单。

验证：

- [x] Dropdown 可打开/关闭。
- [x] 移动端菜单可用。
- [x] 无未说明的无功能按钮。

### T4 Hero

- [x] 主标题。
- [x] 辅助说明。
- [x] Start building CTA。
- [x] 提示输入式替代视觉。
- [x] 响应式布局。

验证：

- [x] Desktop 和 Mobile 与设计 Token 一致。
- [x] CTA 跳转 `/builder`。

### T5 What can Atoms build?

- [x] 六个展示卡片。
- [x] 标签、标题、说明。
- [x] 六种 CSS 产品预览替代视觉。
- [x] Hover 状态。
- [x] Desktop 三列，Mobile 单列。

验证：

- [x] 卡片布局与截图结构一致。
- [x] Hover 可见且可操作。

### T6 Why do people trust Atoms?

- [x] 视频可访问性占位视觉。
- [x] 研究与开源背书。
- [x] Product of the Week。
- [x] Explore Atoms CTA。

验证：

- [x] 桌面与移动布局可用。
- [x] 无版权素材直接盗用。

### T7 AI Agent team

- [x] Agent 角色卡片。
- [x] 横向滚动交互。
- [x] Agent 描述。
- [x] 移动端可滑动。

验证：

- [x] 角色信息清晰。
- [x] 交互不被遮挡。

### T8 Research, design, coding, marketing all in one place

- [x] 能力卡片。
- [x] 说明文案。
- [x] 视觉分区。
- [x] Hover / focus 状态。

验证：

- [x] 内容按官网模块顺序呈现。

### T9 Everything you need to build, launch and generate revenue in one place

- [x] 平台能力汇总。
- [x] Try Now 入口。
- [x] 分区视觉。
- [x] 响应式布局。

验证：

- [x] 不使用死链接。
- [x] CTA 明确。

### T10 Success stories across the world

- [x] 案例视觉。
- [x] 案例说明。
- [x] 响应式网格。
- [x] 抽象渐变替代素材。

验证：

- [x] 布局与截图结构一致。
- [x] 图片比例可控。

### T11 Pricing

- [x] Free / Pro / Max / Enterprise。
- [x] Yearly / Monthly 切换。
- [x] 能力列表。
- [x] Get Started / Submit a request。
- [x] Enterprise 差异化。

验证：

- [x] 切换更新价格。
- [x] CTA 可操作。
- [x] 桌面四列，移动端可堆叠。

### T12 FAQ

- [x] 手风琴组件。
- [x] 问题与答案。
- [x] 展开/收起动画。
- [x] 无障碍语义。

验证：

- [x] 点击可用。
- [x] 原生按钮支持键盘。
- [x] 内容不跳动。

### T13 Homepage CTA

- [x] 主标题。
- [x] Start Building 按钮。
- [x] 深色渐变视觉。
- [x] CTA 跳转 Builder。

验证：

- [x] 视觉与官网节奏一致。
- [x] CTA 可用。

### T14 Footer

- [x] 产品、资源和公司链接。
- [x] 社交图标。
- [x] 法务链接。
- [x] 版权信息。

验证：

- [x] 链接分组清晰。
- [x] 外部链接有明确语义。

## P1：核心产品页面与 AI Builder

### T15 `/ai-agents`

- [x] Agent Hero。
- [x] 多 Agent 团队。
- [x] 能力区。
- [x] 工作流说明。
- [x] FAQ。
- [x] CTA。

验证：

- [x] 内容来自已验证官网结构。
- [x] 无虚构页面。

### T16 `/usecases`

- [x] Hero。
- [x] 分类入口。
- [x] 示例项目。
- [x] Remix / Preview。
- [x] CTA。

验证：

- [x] 列表和跳转清晰。
- [x] 无死链接。

### T17 `/usecases/ai-app-builder`

- [x] Hero。
- [x] 示例 App。
- [x] App 能力。
- [x] Build flow。
- [x] Pricing。
- [x] FAQ。
- [x] CTA。

验证：

- [x] 页面结构与已确认的官网模块方向一致。

### T18 `/usecases/ai-website-builder`

- [x] Hero。
- [x] Website 示例。
- [x] Build flow。
- [x] Pricing。
- [x] FAQ。
- [x] CTA。

验证：

- [x] 页面结构与已确认的官网模块方向一致。

### T19 Builder Shell

- [x] `/builder` 路由。
- [x] 项目创建表单。
- [x] Prompt 输入。
- [x] Web / App 选择。
- [x] Build 模式选择。
- [x] Agent 选择。

验证：

- [x] 表单校验。
- [x] 禁用状态明确。
- [x] 业务内容通过 Service 和 Mock 数据提供。

### T20 Builder Execution

- [x] 提交动作。
- [x] Mock 状态机。
- [x] 执行进度。
- [x] Agent 日志。
- [x] 生成结果。

验证：

- [x] 日志顺序稳定。
- [x] 进度明确。
- [x] 失败路径可测。

### T21 Project Persistence

- [x] localStorage repository。
- [x] 项目保存。
- [x] 项目读取。
- [x] 项目更新。
- [x] schema version。

验证：

- [x] 保存后可读取。
- [x] 无效数据不崩溃。

### T22 History

- [x] `/builder/history`。
- [x] 项目列表。
- [x] Empty 状态。
- [x] 独立详情查看。
- [x] 再次打开项目。

验证：

- [x] 列表可读。
- [x] Empty 状态清晰。

### T23 Export JSON

- [x] 导出按钮。
- [x] JSON 格式化。
- [x] Zod 校验。
- [x] 文件下载。

验证：

- [x] 导出内容与持久化数据一致。
- [x] 校验失败时给出错误。

## P2：辅助页面与延展

### T24 `/pricing`

### T25 `/templates`

### T26 `/models`

### T27 `/tools`

### T28 `/blog`

### T29 `/about`

### T30 Privacy / Terms

## 横切任务

### T31 Visual Audit

- [x] Playwright 截图。
- [x] 1440 / 1280 / 390。
- [x] 与官网同视口比较。
- [x] 输出差异报告。

### T32 Test Coverage

- [x] Builder Mock 状态机。
- [x] Repository。
- [x] Pricing toggle。
- [x] FAQ。
- [x] Header dropdown。
- [x] E2E Builder flow。

### T33 Accessibility

- [x] 语义标题层级。
- [x] 键盘导航。
- [x] 焦点可见。
- [x] 控件名称。
- [x] 颜色对比。
- [x] reduced-motion。

### T34 CI / Deploy

- [x] CI 已存在。
- [x] Deploy 已存在。
- [x] Base path `/atoms-clone-demo/`。
- [x] SPA 回退。
- [x] MSW worker 处理。
- [x] Deploy 复用成功 CI 的同一 SHA artifact。
- [x] 发布前后执行 Pages 静态资源与路由回退验证。

## 依赖关系

```text
T1 → T2 → T3 → T4 → T5/T6/T7/T8/T9/T10/T11/T12/T13/T14
T2 → T15/T16/T17/T18
T1 → T19 → T20 → T21 → T22 → T23
T5/T11/T12/T19 → T31/T32
T31 → T33
T32/T33 → T34
```
