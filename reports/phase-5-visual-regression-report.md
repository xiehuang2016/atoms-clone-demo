# Phase 5 视觉与响应式验证报告

## 结论

1440×900、1280×800 和 390×844 三档视口均完成截图和人工抽查。Header、Hero、主内容宽度、字体、模块间距、卡片、渐变、移动端重排和页脚结构正常，三档视口均无文档级横向溢出。

本轮结论是“满足当前 Phase 5 视觉验收”，不是像素级复刻通过。官网动态模板推广层、真实品牌素材和部分尺寸仍存在已知差异。

## 验证方法

- 使用生产构建和 Vite Preview。
- 截图前逐屏滚动，触发 `whileInView` 动画。
- 检查 `document.documentElement.scrollWidth <= window.innerWidth`。
- 检查 Hero 标题使用 IBM Plex Sans、位于视口内且 Hero 渐变层存在。
- 使用 Phase 2 英文官网截图作为首屏参考。
- 对比图中左侧为官网，右侧为 Phase 5 实现。

英文官网基准截图采集时间：

- 1440×900：`2026-12-08T11:37:31.836Z`
- 1280×800：`2026-12-08T11:38:25.398Z`
- 390×844：`2026-12-08T11:38:30.637Z`

1280×800 首屏直接 SSIM 为 `0.779332`。该指标只用于记录像素差异，不替代人工结构检查，也不作为像素级复刻通过标准。

视觉截图默认只保留在本地，不进入 Git。CI 中如果缺少 Phase 2 参考截图，用例仍会采集当前实现截图，并记录“缺少参考图、跳过首屏对比”的测试 annotation，而不是失败。

## 视口与证据

| 视口     | 首页全页截图                                                | 首屏对比                                                                 |
| -------- | ----------------------------------------------------------- | ------------------------------------------------------------------------ |
| 1440×900 | `reports/evidence/phase5/screenshots/home-desktop-1440.png` | `reports/evidence/phase5/comparisons/home-desktop-1440-fold-compare.png` |
| 1280×800 | `reports/evidence/phase5/screenshots/home-desktop-1280.png` | `reports/evidence/phase5/comparisons/home-desktop-1280-fold-compare.png` |
| 390×844  | `reports/evidence/phase5/screenshots/home-mobile-390.png`   | `reports/evidence/phase5/comparisons/home-mobile-390-fold-compare.png`   |

Builder 与历史页证据：

- `reports/evidence/phase5/screenshots/builder-desktop-1440.png`
- `reports/evidence/phase5/screenshots/builder-mobile-390.png`
- `reports/evidence/phase5/screenshots/history-desktop-1440.png`
- `reports/evidence/phase5/screenshots/history-mobile-390.png`

## 检查结果

| 项目       | 1440 / 1280                              | 390                                  |
| ---------- | ---------------------------------------- | ------------------------------------ |
| Header     | 64px Sticky Header，导航项完整           | 折叠菜单按钮可见，品牌与菜单不重叠   |
| Hero       | 标题、说明、Prompt 与 CTA 层级清晰       | 标题换行正常，Prompt 与 CTA 保持完整 |
| 主内容宽度 | 最大宽度 1306px，桌面留白稳定            | 内容左右留白一致，无被裁切的主内容   |
| 字体       | IBM Plex Sans                            | IBM Plex Sans                        |
| 模块间距   | 主要区块形成稳定纵向节奏                 | 区块间距压缩但层级保持清晰           |
| 卡片       | 产品、Trust、Agent、Pricing 卡片边界清楚 | Agent 区使用可横向滑动的 snap 卡片   |
| 渐变       | Hero 径向渐变、Agent/CTA 渐变正常        | 渐变未造成文字对比度或溢出问题       |
| 响应式     | 三列、四列与双栏按断点切换               | 单列与双列自动重排                   |
| 横向溢出   | `scrollWidth == viewportWidth`           | `scrollWidth == viewportWidth`       |
| Builder    | 表单与执行区并排，API 控件清晰           | 控件、表单、Agent 和执行区纵向排列   |
| History    | 项目操作与元数据在单卡内完整展示         | 操作按钮自动换行，详情与删除均可达   |

## 已知视觉差异

1. Phase 2 参考站首屏截图中存在动态模板推广层，Phase 5 实现展示产品核心 Hero。动态活动层不在复刻范围。
2. 官网使用真实 Agent 头像、Logo、案例视频和模板媒体；实现使用 CSS/文字结构化替代，符合当前素材边界。
3. 1280px 对比中，实现的 Prompt 区域高度高于官网参考，Hero 整体更宽松。
4. 品牌字为 `Atoms Clone`，用于明确非生产复刻 Demo。
5. 官网长页截图存在懒加载空白和动态弹层，不能直接作为像素级全页比较依据。

以上差异属于已声明的素材与动态内容边界，不作为 P0/P1 缺陷，也不影响桌面/移动核心流程。

## 验收结论

三档视口证据齐全，核心页面响应式可用，未发现布局阻断、横向溢出或不可达操作。视觉验收可以交付，但保留上述已知还原度差异。
