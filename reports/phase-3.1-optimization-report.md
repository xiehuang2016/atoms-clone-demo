# Phase 3.1 优化报告

## 结论

Phase 3.1 已按 Phase 3 报告中的优先项完成优化：

- Header 与 Hero 更接近官网 1280px 首屏结构。
- Trust 区改为非对称信息拼贴，并补齐 Product of the Week。
- Success Stories 改为单案例轮播。
- Pricing 改为更高密度的四列计划表。
- Footer 改为四组有效链接和品牌大字。
- 历史项目支持独立详情与重新打开。
- Use Cases 支持 Preview、Remix，并在详情页补齐 Pricing。

当前仍不是像素级复刻。官网动态模板弹层、真实案例媒体和部分 P2 页面未复制。

## 页面与交互

### Header

- 桌面导航包含 Templates、Product、Solution、Resources、Pricing。
- Product、Solution、Resources 提供下拉菜单。
- Templates 指向首页产品预览，Resources 包含已确认官方帮助链接。
- Log in / Sign up 保持禁用，并通过 title 明确说明认证未实现。
- 移动菜单在导航后自动收起。

### Hero

- 使用 8 个 Agent 头像、居中标题、单行说明和 Prompt 输入框。
- Prompt 高度、标题字号和上下间距对照 1280px 参考截图。
- 主 CTA 仍进入 `/builder`。

### Trust

- Global reach 使用浅色大卡。
- Creator story、community、GitHub 使用深色卡。
- Research papers 使用浅色长篇卡片。
- Product of the Week 使用独立浅色卡。
- 增加 Trusted by builders 品牌文字行。
- 桌面为非对称拼贴，移动端按阅读顺序堆叠。

### Success Stories

- 单次展示一个完整案例。
- 提供上一条、下一条和位置指示按钮。
- 显示案例作者、地区、说明和 Builder CTA。
- 使用原生按钮，支持键盘操作。

### Pricing

- 四个计划都有 credits、价格、CTA 和至少 7 条能力。
- Yearly / Monthly 切换继续实时更新价格。
- Pro 使用强调背景和 Most popular 标签。
- 明确标注 Mock credits 与不收取真实付款。

### Footer

- 分为 Product、Resources、Company、Community。
- 内部链接使用 React Router。
- 外部链接显示外链图标并在新标签页打开。
- 增加低对比 Atoms 品牌大字和社交入口。

## Builder 与历史项目

新增 `/builder/history/:projectId`：

- 展示项目名称、Prompt、状态、类型、模式、更新时间。
- 展示完整 Agent 日志。
- 展示生成结果、页面分区和技术标签。
- 不存在的项目显示明确 Not found 状态。
- 历史列表提供 View details、Open in builder 和 Export JSON。

Builder 查询参数支持：

```text
/builder?project=<project-id>
/builder?name=<name>&prompt=<prompt>&type=web|app&mode=prototype|production&agents=<id,...>
```

历史项目通过 `project` 重新载入表单和生成结果；Use Case Remix 通过其余参数预填表单。

## Use Cases

- 每个 Use Case 卡提供 Preview 与 Remix。
- Preview 进入对应详情页。
- Remix 预填项目名、Prompt、类型、模式和 Agent。
- AI App Builder 与 AI Website Builder 详情页复用统一 Pricing Section。
- 示例项目卡提供 Remix this example。

## 验证结果

最终执行：

```bash
pnpm verify
pnpm smoke
```

结果：

- Prettier：通过。
- ESLint：通过，0 warning。
- TypeScript：通过。
- Vitest：5 个测试文件、7 个用例通过。
- Playwright：12 个用例通过。
- 首页 1440 / 1280 / 390 无横向溢出。
- Header、FAQ、Pricing、Success Stories、历史详情、重新打开和 Remix 均有 E2E 覆盖。
- Vite Build：通过。

构建产物：

```text
dist/assets/index-D38wxdQM.css   65.68 kB / gzip 10.41 kB
dist/assets/index-BIOR2bmV.js   492.49 kB / gzip 150.69 kB
```

## 证据

- `reports/evidence/phase3.1/screenshots/home-desktop-1440.png`
- `reports/evidence/phase3.1/screenshots/home-desktop-1280.png`
- `reports/evidence/phase3.1/screenshots/home-mobile-390.png`
- `reports/evidence/phase3.1/screenshots/project-history-desktop-1440.png`
- `reports/evidence/phase3.1/screenshots/project-detail-desktop-1440.png`
- `reports/evidence/phase3.1/comparisons/`
- `reports/phase-3.1-ui-comparison.md`

## 仍未完成

1. 未复制官网动态模板推广层和 Black Friday 活动层。
2. 未使用官网真实视频、案例照片或受版权保护的品牌素材。
3. Header 中 Templates 使用 Demo 内产品预览承接，不是独立模板页。
4. Models、Tools、Blog、About 和独立 Pricing 等 P2 页面仍未实现。
5. 登录、支付、真实 AI 调用和线上部署仍未实现，也没有伪造结果。
