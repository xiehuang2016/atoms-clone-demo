# Phase 3.1 后续优化判断

> 本报告推荐的高优先级项目已在 Phase 3.2 完成，见 `reports/phase-3.2-quality-report.md`。

## 结论

建议继续优化，但只做一轮“质量收口”，不建议立即进入 P2 页面扩张。

Phase 3.1 已经解决了 Phase 3 中影响演示完整度的主要问题：导航密度、Trust 拼贴、案例轮播、Pricing 信息密度、Footer 结构、历史详情与重新打开、Use Case Remix/Preview。

当前继续增加页面数量，收益低于修复语义结构、键盘交互和表单反馈。建议将下一轮定义为 Phase 3.2，目标是提高可访问性、可验证性和浏览器交互质量。

## 继续优化的理由

### 1. 首页缺少 main landmark 和跳过导航

```text
src/app/App.tsx:26 - 页面壳仅使用 div，没有 Skip to content
src/features/landing/landing-page.tsx:20 - 首页直接返回 section fragments，没有 main
```

影响：

- 屏幕阅读器用户无法快速跳转到主要内容。
- 其他产品页已有 `main`，首页结构不一致。
- 这是低改动、高收益修复。

### 2. 导航和 Footer 的键盘焦点不够明确

```text
src/components/ui/app-header.tsx:117 - Dropdown 按钮只有 hover，没有 focus-visible
src/components/ui/app-header.tsx:143 - 一级导航链接没有 focus-visible
src/components/ui/app-footer.tsx:77 - Footer 外链没有 focus-visible
src/components/ui/app-footer.tsx:87 - Footer 内链没有 focus-visible
```

影响：

- 键盘导航时不容易看到当前焦点。
- 与 Button 已有 focus-visible 规则不一致。
- 应增加统一 focus ring，而不是只在鼠标 hover 时提供反馈。

### 3. Header Dropdown 的键盘关闭和焦点管理不足

```text
src/components/ui/app-header.tsx:114 - 依赖 mouse enter/leave 控制
src/components/ui/app-header.tsx:120 - 点击可切换，但未处理 Escape
```

影响：

- 键盘打开菜单后，Escape 不能关闭。
- 切换到下一组导航时，上一组浮层可能保留。
- 应补充 Escape、点击外部关闭和焦点回到触发按钮。

### 4. Builder 表单错误与字段关联不完整

```text
src/features/builder/components/builder-form.tsx:46 - input 缺少 name/autocomplete
src/features/builder/components/builder-form.tsx:53 - 只有 aria-invalid
src/features/builder/components/builder-form.tsx:55 - 错误文本没有 id/aria-describedby
src/features/builder/components/builder-form.tsx:62 - textarea 缺少 name/autocomplete
src/features/builder/components/builder-form.tsx:130 - checkbox 缺少 name
```

影响：

- 屏幕阅读器无法从输入框直接读取对应错误。
- 浏览器表单工具和自动化识别字段的能力较弱。
- 提交失败后没有自动聚焦第一个错误字段。

### 5. 异步状态与锚点仍有小缺口

```text
src/features/builder/components/builder-runtime.tsx:70 - 错误信息没有 aria-live
src/features/builder/components/builder-runtime.tsx:118 - 保存成功信息没有 aria-live
src/components/ui/pricing-section.tsx:21 - 固定 Header 下缺少 scroll-margin-top
```

影响：

- 异步错误和保存结果不一定被辅助技术主动播报。
- 从 Header 跳转 `#pricing` 时，标题可能被 sticky Header 轻微遮挡。

## 优先级建议

| 优先级 | 项目                                       | 预计收益     | 是否建议现在做 |
| ------ | ------------------------------------------ | ------------ | -------------- |
| P0     | 首页 `main` 与 Skip link                   | 高           | 是             |
| P0     | 导航、Footer、表单统一 focus-visible       | 高           | 是             |
| P0     | 表单错误关联、首个错误聚焦、异步 aria-live | 高           | 是             |
| P0     | Header Dropdown Escape 与外部点击关闭      | 中高         | 是             |
| P1     | `#pricing` / `#showcase` 滚动偏移          | 中           | 是             |
| P1     | Pricing 和 Success Stories 状态写入 URL    | 中低         | 可延后         |
| P1     | theme-color、字体 preconnect/preload       | 低中         | 可延后         |
| P2     | P2 页面扩展                                | 演示收益低   | 暂不做         |
| P2     | 继续用 CSS 模拟官网媒体                    | 边际收益递减 | 暂不做         |

## 不建议继续投入的方向

### 1. P2 页面数量扩张

当前面试演示最需要证明的是：

- 首页还原能力。
- 组件拆分与数据流。
- 可交互 Builder。
- 持久化、导出和测试。

Pricing、Templates、Models、Tools、Blog 等独立页面不会显著提升这些核心信号的密度。

### 2. 没有原始素材时继续追求像素级视觉

Phase 3.1 的 1280px SSIM 已从 `0.762681` 提升到 `0.779332`。在没有官网真实视频、案例照片和模板素材的情况下，继续微调 CSS 的边际收益较低。

下一轮若继续视觉优化，应优先获取合法媒体素材，而不是重复调整通用卡片圆角和间距。

## 推荐 Phase 3.2 范围

建议只建立以下任务：

1. 增加 Skip link 与统一 `main` landmark。
2. 统一所有导航、Footer、表单和自定义按钮的 focus-visible。
3. 表单错误使用 `aria-describedby`，提交失败聚焦首个错误。
4. Header Dropdown 支持 Escape、外部点击关闭和焦点返回。
5. Builder 错误/保存状态增加 `aria-live`。
6. 为 `#showcase`、`#pricing` 增加 sticky Header 偏移。
7. 补充对应 Playwright 键盘与表单错误用例。

## 当前判断

Phase 3.1 可以作为完整面试 Demo 基线。

若还有一轮时间，优先做 Phase 3.2 的可访问性和交互收口；若时间有限，当前版本已经比继续增加 P2 页面更完整、更可演示。
