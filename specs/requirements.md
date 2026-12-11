# Atoms Clone 需求规格

## 背景

本项目复刻 `https://atoms.dev` 英文官网，并实现一个可操作的 AI Application Builder 模拟工作台。中文站仅用于语义理解，不作为视觉基准。

## 产品定位

Atoms 是一个从想法到可发布产品的 AI Agent 构建平台，强调：

- 通过自然语言创建网站、Web App 和浏览器游戏。
- 使用多 Agent 协作完成调研、设计、开发、营销等任务。
- 支持模板、预览、发布、集成和增长相关能力。
- 通过 Credits 和订阅计划控制使用量。

## 范围边界

### 在范围内

1. P0：英文首页完整复刻和核心交互。
2. P1：核心产品页面和 AI Builder 工作台。
3. P2：官网实际存在且对面试 Demo 有价值的辅助页面。
4. Mock 数据、本地状态持久化、JSON 导出。
5. 桌面与移动响应式。

### 在范围外

1. 真实 AI 模型调用。
2. 真实登录、注册、权限、支付。
3. 真实第三方集成、数据库、部署服务。
4. 完整 CMS。
5. 与官网完全一致的品牌素材复制。
6. 中文站作为视觉基准。

## 核心用户流程

### 官网浏览

1. 访问首页。
2. 浏览导航或页面模块。
3. 查看 Agent、用例、成功案例和价格。
4. 展开 FAQ。
5. 点击 `Start Building`、`Try Now`、`Get Started` 等 CTA。

### AI Builder 模拟

1. 打开首页。
2. 点击 Start Building。
3. 进入 `/builder`。
4. 输入 Prompt。
5. 选择 Web 或 App。
6. 选择 Build 模式。
7. 选择 Agent。
8. 提交任务。
9. 查看 Agent 执行日志。
10. 查看模拟生成结果。
11. 保存项目。
12. 查看历史项目。
13. 导出 JSON。

## 功能需求

### FR-1 首页复刻

- Header / Footer。
- Hero。
- What can Atoms build?
- Why do people trust Atoms?
- AI Agent team。
- Research, design, coding, marketing all in one place。
- Everything you need to build, launch and generate revenue in one place。
- Success stories。
- Pricing。
- FAQ。
- CTA。

验收：

- [ ] 模块顺序与实际官网一致。
- [ ] Desktop 和 Mobile 可用。
- [ ] 无明显通用模板感。
- [ ] 核心交互可操作。

### FR-2 导航

- Header 多级菜单。
- 移动端菜单。
- CTA 跳转。
- 登录/注册入口仅作为 Demo 展示。
- 桌面菜单悬停打开后，单击触发器必须保持菜单打开，不能被同一操作立即关闭。

验收：

- [ ] 所有主要入口可跳转或给出明确禁用原因。
- [ ] 移动端菜单可打开和关闭。

### FR-3 Pricing

- Free / Pro / Max / Enterprise。
- Yearly / Monthly 切换。
- Get Started / Submit a request。
- 计划卡片完整显示。

验收：

- [ ] 切换状态更新价格和说明。
- [ ] CTA 可操作。

### FR-4 FAQ

- 手风琴展开/收起。
- 至少覆盖官网首页 FAQ 主题。

验收：

- [ ] 同一时间可以只展开一项或按设计允许多项展开。
- [ ] 键盘和语义结构可用。

### FR-5 AI Builder 工作台

- 项目创建。
- Prompt 输入。
- Web / App 选择。
- Build 模式选择。
- Agent 选择。
- 任务提交。
- 执行进度。
- Agent 日志。
- 模拟生成结果。
- 项目保存。
- 历史项目。
- JSON 导出。

验收：

- [ ] 必填字段校验。
- [ ] 提交后可见明确进度。
- [ ] 日志按模拟事件顺序显示。
- [ ] 保存后刷新可恢复。
- [ ] 导出 JSON 与持久化数据一致。

### FR-6 状态处理

- Loading。
- Empty。
- Error。
- Disabled。
- Success。

验收：

- [ ] 表单错误可见。
- [ ] 无历史项目时有 Empty 状态。
- [ ] 任务执行时有 Loading 或 Progress。
- [ ] 失败路径不静默。

## 非功能需求

1. Desktop 1440 / 1280 和 Mobile 390 可用。
2. 页面通过 Service Layer 获取业务数据。
3. Mock 和 Real API 共用契约。
4. 关键业务逻辑有测试。
5. GitHub Pages 部署使用 `/atoms-clone-demo/`。
6. CI 通过后才可部署。
7. 不伪造真实 AI、登录、支付或部署结果。

## 证据

- `reports/evidence/phase2/data/phase2-site-audit.json`
- `reports/evidence/phase2/screenshots/`
- `reports/evidence/phase3/screenshots/`
- `reports/evidence/phase3/comparisons/`
- `reports/evidence/phase3.1/screenshots/`
- `reports/evidence/phase3.1/comparisons/`
- `reports/phase-3-implementation-report.md`
- `reports/phase-3-ui-comparison-report.md`
- `reports/phase-3.1-optimization-report.md`
- `reports/phase-3.1-ui-comparison.md`
- `reports/phase-3.1-next-optimization-analysis.md`
- `reports/evidence/phase3.2/screenshots/`
- `reports/evidence/phase3.2/comparisons/`
- `reports/phase-3.2-quality-report.md`
- `reports/phase-3.2-web-interface-audit.md`
- `reports/evidence/phase5/screenshots/`
- `reports/evidence/phase5/comparisons/`
- `reports/phase-5-test-report.md`
- `reports/phase-5-visual-regression-report.md`
