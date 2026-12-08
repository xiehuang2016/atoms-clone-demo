# Phase 3.2 质量收口报告

## 结论

Phase 3.2 已完成 Phase 3.1 后续分析中建议的高优先级收口项：

- 唯一 `main` landmark 与 Skip to content。
- 全站统一 `focus-visible`。
- Dropdown 与移动菜单的 Escape、外部点击和焦点返回。
- Builder 表单字段属性、错误关联和首错聚焦。
- Builder 错误与保存状态播报。
- Sticky Header 锚点偏移。
- `theme-color`、页面描述和字体 preconnect。

当前版本可以作为最终面试 Demo 基线。

## 页面语义

App Shell 现在只提供一个主内容地标：

```text
Skip to content
  → #main-content
  → AppRoutes
```

所有页面内部的重复 `main` 已移除，首页、Builder、历史和产品页共享同一结构。

## 键盘与焦点

- Skip link 首次 Tab 可见，回车后聚焦主内容。
- 导航、Footer、表单控件和自定义操作统一使用 `:focus-visible`。
- Product、Solution、Resources Dropdown 支持键盘打开。
- Escape 关闭 Dropdown，并将焦点返回触发按钮。
- 点击 Header 外部关闭 Dropdown。
- 移动菜单支持 Escape 关闭并返回菜单按钮。

## Builder 表单

- Project name、Prompt 和 Agent 字段补充 `name` 与 `autocomplete`。
- Project name、Prompt 和 Agent 错误使用稳定 `id`。
- 输入控件通过 `aria-describedby` 读取对应错误。
- 提交失败后自动聚焦第一个错误字段。
- 错误使用 `role="alert"`，状态更新可被辅助技术读取。
- 运行状态文案使用 `Running…`。

## 异步状态

- Builder 全局错误使用 `role="alert"` 和 `aria-live="polite"`。
- 项目保存成功使用 `role="status"` 和 `aria-live="polite"`。

## 锚点与元信息

- `#showcase`、`#pricing` 使用 `scroll-mt-20`，避免被 64px sticky Header 遮挡。
- `index.html` 增加：
  - `theme-color="#232324"`。
  - 页面 description。
  - Google Fonts preconnect。

## 自动验证

```bash
pnpm verify
pnpm smoke
```

结果：

- Prettier：通过。
- ESLint：通过，0 warning。
- TypeScript：通过。
- Vitest：5 个测试文件、7 个用例通过。
- Playwright：16 个 E2E 通过。
- 1440 / 1280 / 390 截图与无横向溢出检查通过。
- 生产构建通过。

构建产物：

```text
dist/assets/index-BryvNIMn.css   66.21 kB / gzip 10.58 kB
dist/assets/index-BEb0lTbS.js   494.28 kB / gzip 151.23 kB
```

## 新增测试覆盖

- Skip link 聚焦主内容。
- 导航使用真实 Tab 序列获得可见焦点。
- Dropdown Enter、Escape 和 Header 外部点击。
- 移动菜单 Escape 与焦点返回。
- 空表单首错聚焦与 `aria-describedby`。
- Agent 错误与 fieldset 关系。
- Builder 保存状态的 `role="status"`。
- Sticky Header 锚点偏移。
- `theme-color` 元信息。

## 剩余低优先级项

1. Success Stories 和 Pricing 选择尚未写入 URL。
2. Builder 尚未在离开未保存表单时提示。
3. P2 页面、真实认证、支付和 AI 调用仍不在范围内。

这些项目不影响当前桌面/移动演示和核心面试流程，本轮不再扩大范围。
