# Phase 5 测试报告

## 结论

Phase 5 强制测试链路通过。最终结果为 11 个 Vitest 测试文件、44 个用例全部通过；Playwright Chromium 29 个用例全部通过；生产构建成功。

本轮未发现 P0 或 P1 缺陷。存在 1 个 P3 构建性能警告，不影响功能、交互、持久化或视觉验收。

## 环境

| 项目           | 实际值                                    |
| -------------- | ----------------------------------------- |
| 运行日期       | 2026-12-08                                |
| Node.js        | v26.13.1                                  |
| pnpm           | 12.21.0                                   |
| React          | 19.2.1                                    |
| Vitest         | 4.0.16                                    |
| Playwright     | 1.57.0                                    |
| 浏览器         | Chromium                                  |
| Preview 地址   | `http://127.0.0.1:4173/atoms-clone-demo/` |
| API 数据源     | MSW Mock API + LocalStorage               |
| OpenAPI 契约源 | `openapi.yaml`                            |

## 命令结果

| 命令                        | 结果 | 说明                                                    |
| --------------------------- | ---- | ------------------------------------------------------- |
| `pnpm verify`               | 通过 | 格式、ESLint、TypeScript、Vitest 与生产构建全部通过     |
| `pnpm test`                 | 通过 | 11 个文件、44 个用例通过                                |
| `pnpm exec playwright test` | 通过 | 29 个 Chromium E2E 用例通过，用时 1.3 分钟              |
| `pnpm build`                | 通过 | 2451 个模块完成转换，仅有主 JS 超过 500 kB 的非阻断警告 |

Playwright 首次在受限沙箱内启动 Preview 时出现 `listen EPERM 0.0.0.0:4173`。在沙箱外重跑后通过，该错误属于本地监听权限限制，不是产品缺陷。

Phase 5 新增用例首次执行结果为 7 通过、1 失败。失败原因是测试同时匹配了 Demo 数据导出与当前项目导出两个同名按钮。修正测试定位并补充页面导航后，目标用例和完整 29 个 E2E 均通过。产品实现未因测试失败而修改。

主 Agent 独立复跑时另发现 1 个测试误报：场景 A 将故意访问 `/missing-page` 产生的预期 404 console 日志计入“正常路由无错误”断言。测试已拆分为正常路由检查与预期 404 页面检查，目标用例重新执行为 1/1，通过后完整 E2E 再次执行为 29/29。产品实现未修改。

## 单元与 API 覆盖

### API Client 与响应契约

- 成功、业务错误、网络错误、超时、调用方取消和 API 模式切换取消。
- 非 JSON、缺少 Envelope、领域 Schema 不匹配和 HTTP 业务错误。
- Real 模式缺少 Base URL 时返回 `API_MODE_ERROR`，且不发送请求。
- Mock 路径保持 GitHub Pages 的 `/atoms-clone-demo/` 子路径。

### OpenAPI

- 13 个 operationId 和 10 个公开路径。
- 成功/失败 Envelope 与稳定业务错误码。
- 请求校验和持久化版本约束。
- 根目录 `openapi.yaml` 与 `docs/api/openapi.yaml` 内容一致。

### Mock Database 与 Task

- 首次初始化、版本校验、损坏恢复、内存快照和写入失败降级。
- Reset、Export、Project CRUD、Conflict。
- 固定 600ms Task 状态推进、7 条执行记录和完成状态同步。
- Project 删除时级联删除 Task、Execution 和 History。

### 前端状态与 API 集成

- Builder Zustand Store 的项目、Task、进度、错误和提交状态。
- Builder 从 Agent、Project、Task API 加载并轮询执行记录。
- Project Detail 聚合 Project、Task 和 History API。
- Pricing、FAQ、API 模式提示与 App 壳结构。

## E2E 覆盖

### 官网与路由

- Header 主导航、Dropdown、外点关闭、Escape 和焦点返回。
- Skip link、Pricing 锚点、Pricing 切换、FAQ 与 Success Stories。
- 390px 移动菜单打开、跳转关闭、Escape 关闭和焦点返回。
- 首页 CTA 进入 Builder。
- AI Agents、Use Cases、两个 Use Case 详情、History 与 404 路由。

### Builder

- 必填校验、首错聚焦和错误字段关联。
- Web/App、Prototype/Production 与 Agent 选择。
- 创建 Project、创建 Task、轮询 7 条 Execution、生成结果与 100% 进度。
- 保存、刷新恢复、历史详情和重新打开 Builder。
- Mock/Real 数据源切换与 Real API 加载。

### 持久化、导出与删除

- Project 创建、保存和刷新后恢复。
- 完整 Demo Database 下载与 JSON 解析。
- Project 单独下载与 JSON 解析。
- 两种导出文件均不包含统一 API Envelope 的 `code` 字段。
- 完整导出包含 Projects、Tasks、Executions 和 History。
- 删除后 Project、Task、Execution、History 均不可访问。

## 缺陷

| ID         | 严重度 | 状态   | 描述                                                     |
| ---------- | ------ | ------ | -------------------------------------------------------- |
| QA-PERF-01 | P3     | 已知项 | 主 JS 构建产物约 520.16 kB，超过 Vite 默认 500 kB 建议线 |
| QA-AUTO-01 | P3     | 已修复 | 404 路由的预期 console 日志被误判为正常路由错误          |

### QA-PERF-01 复现

1. 执行 `pnpm build`。
2. 观察 Vite 输出：`dist/assets/index-B3WHAMcw.js 520.16 kB / gzip 157.73 kB`。
3. 构建退出码为 0，页面和全部 E2E 正常。

预期：当前验收未定义硬性 bundle 上限，不阻断 Phase 5。

实际：存在非阻断 chunk size warning。后续可通过路由级代码分割处理。

### QA-AUTO-01 修复

1. `phase5-qa.spec.ts` 先检查正常公开路由的 console error。
2. 再单独访问 `/missing-page` 并检查 `Page not found`。
3. 目标用例 1/1 通过后，完整 Playwright 29/29 通过。

## 结论

- 所有强制命令通过。
- 关键路径 E2E 通过。
- 未发现 P0/P1 缺陷。
- 无未处理的页面 console error。
- 自动化与视觉证据完整。

验收结论：可以交付。QA-PERF-01 作为后续性能优化项保留，不要求本轮返工。
