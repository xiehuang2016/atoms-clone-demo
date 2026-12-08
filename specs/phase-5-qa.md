# Phase 5 QA 自动化与质量验收

## 目标

对 Phase 4 完成后的网站视觉、交互、Builder、API Mock、持久化、响应式和构建质量执行完整自动化验收。

## 测试环境

- React 19 + TypeScript + Vite。
- Vitest + Testing Library + jsdom。
- MSW Node Server 与 Browser Worker。
- Playwright Chromium。
- Vite Preview：`http://127.0.0.1:4173/atoms-clone-demo/`。
- 数据来源：Mock API。
- LocalStorage 独立浏览器上下文。
- OpenAPI：`docs/api/openapi.yaml`。

## 单元与 API 测试

必须覆盖：

- API Client 成功、业务错误、网络错误、超时、取消、非法响应。
- API Response Parser 与 Zod Envelope/领域 Schema。
- Builder Zustand Store。
- Mock LocalStorage 初始化、版本校验、损坏恢复、写入失败、Reset、Export。
- Project CRUD 与级联删除。
- Task 创建、固定状态推进、执行记录、Conflict。
- Agent list/detail 与 NotFound。
- History 查询。
- Mock/Real 配置与切换中止。
- 数据导出。

## E2E 场景

### A 官网交互

- Header 与主要导航跳转。
- CTA 进入 Builder。
- Pricing 切换。
- FAQ 展开。
- 移动端导航 Open/Escape/关闭。

### B/C Builder

- 输入项目名与 Prompt。
- 选择 Web/App。
- 选择 Prototype/Production。
- 选择 Agent。
- 创建项目。
- 检查 running/generated。
- 检查 Agent 执行记录与生成结果。

### D 持久化与删除

- 创建项目并等待生成。
- 保存/修改项目。
- 刷新页面后从 Project API 恢复。
- 打开历史项目详情。
- 删除项目。
- 确认列表、Task、Execution 和 History 不再可访问。

### E 导出

- 触发 JSON 下载。
- 解析下载文件。
- 验证 `code` 不属于文件内容，文件为完整 Database 或 Project JSON。
- 验证 Projects、Tasks、Executions、History 关键字段。

## 响应式与视觉

视口：

- 1440×900。
- 1280×800。
- 390×844。

检查：

- Header。
- Hero。
- 主内容宽度。
- 字体。
- 模块间距。
- 卡片。
- 渐变。
- 响应式。
- 横向溢出。

证据目录：

```text
reports/evidence/phase5/screenshots/
reports/evidence/phase5/comparisons/
```

参考基准使用 Phase 2 英文官网截图。动态模板弹层和懒加载空白必须与真实页面差异区分。

## 缺陷流程

1. 记录 Bug ID、严重度、复现步骤、预期、实际。
2. 定位根因。
3. 修复实现或测试。
4. 重新运行相关测试。
5. 更新缺陷状态。

改变 API 契约或页面结构前必须由主 Agent 向用户说明。

## 最终命令

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright test
```

## 交付

- `reports/phase-5-test-report.md`
- `reports/phase-5-visual-regression-report.md`

报告必须记录真实执行结果，不得把未执行项标记为通过。
