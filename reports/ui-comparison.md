# Phase 3 UI 对比报告

## 对比方法

- 参考站：`https://atoms.dev`
- 参考证据：`reports/evidence/phase2/screenshots/`
- 实现证据：`reports/evidence/phase3/screenshots/`
- 对比图：`reports/evidence/phase3/comparisons/`
- Playwright 视口：1440×900、1280×800、390×844。
- 截图均使用生产构建和 Vite preview。
- 首页截图前逐屏滚动触发 `whileInView`，避免全页截图把未进入视口的元素记录为透明。

## 参考截图限制

Phase 2 的参考截图包含两类动态内容：

1. 1440 和 390 快照中出现了模板推广弹层，覆盖首屏内容。
2. 部分长页面资源采用懒加载，完整截图中出现空白区域。

因此：

- 1280px 首屏是当前最可靠的像素比较样本。
- 全页对比用于检查模块顺序、背景、布局和响应式，不用于宣称像素级一致性。
- 不根据搜索摘要或缺失页面补造官网内容。

## 对比文件

| 视口     | 首屏对比                                         | 全页堆叠对比                                       |
| -------- | ------------------------------------------------ | -------------------------------------------------- |
| 1440×900 | `comparisons/home-desktop-1440-fold-compare.png` | `comparisons/home-desktop-1440-fullpage-stack.png` |
| 1280×800 | `comparisons/home-desktop-1280-fold-compare.png` | `comparisons/home-desktop-1280-fullpage-stack.png` |
| 390×844  | `comparisons/home-mobile-390-fold-compare.png`   | `comparisons/home-mobile-390-fullpage-stack.png`   |

首屏对比图左侧为官网，右侧为当前实现。全页堆叠图上方为官网，下方为当前实现。

## 实现截图

| 页面                    | 文件                                                       | 实现尺寸  |
| ----------------------- | ---------------------------------------------------------- | --------- |
| 首页 1440               | `screenshots/home-desktop-1440.png`                        | 1440×8764 |
| 首页 1280               | `screenshots/home-desktop-1280.png`                        | 1280×8791 |
| 首页 390                | `screenshots/home-mobile-390.png`                          | 390×13948 |
| Builder 1440            | `screenshots/builder-desktop-1440.png`                     | 1440 宽   |
| AI Agents 1440          | `screenshots/ai-agents-desktop-1440.png`                   | 1440 宽   |
| Use Cases 1440          | `screenshots/usecases-desktop-1440.png`                    | 1440 宽   |
| AI App Builder 1440     | `screenshots/usecases-ai-app-builder-desktop-1440.png`     | 1440 宽   |
| AI Website Builder 1440 | `screenshots/usecases-ai-website-builder-desktop-1440.png` | 1440 宽   |

## 模块对比

| 模块                 | 官网特征                                         | 当前实现                                      | 结论                                 |
| -------------------- | ------------------------------------------------ | --------------------------------------------- | ------------------------------------ |
| Header               | Templates、Product、Solution、Resources、Pricing | Product、Pricing，移动端可折叠                | 结构不足，导航项偏少                 |
| Hero                 | Agent 头像、居中标题、Prompt 输入框              | 对齐官网结构，使用 CSS 头像和本地 Prompt 入口 | 方向一致，文案与尺寸仍需微调         |
| What can Atoms build | 6 张真实产品媒体卡                               | 6 张 CSS 产品预览卡                           | 结构一致，媒体可信度低于官网         |
| Trust                | 视频、研究、GitHub、Product of the Week 密集布局 | 视频占位、研究与指标卡                        | 缺 Product of the Week，信息密度偏低 |
| AI Agent team        | 彩色角色卡和横向浏览                             | 彩色角色卡和移动端横向滚动                    | 结构接近                             |
| Capability           | 完整产品链路展示                                 | 五张能力卡                                    | 结构可用，内容密度偏简化             |
| Platform             | 大段功能列表和多入口                             | 四阶段分区和 Try Now                          | 模块方向一致，官网细节缺失           |
| Success stories      | 单案例大视觉和轮播                               | 四案例网格                                    | 结构与官网不同                       |
| Pricing              | 高密度四列价格表                                 | 四列简化计划卡                                | 可操作，但细节和密度差距明显         |
| FAQ                  | 全宽手风琴                                       | 全宽手风琴                                    | 结构与交互一致                       |
| CTA                  | 大渐变容器和 Prompt 入口                         | 渐变 CTA 与 Builder 链接                      | 方向一致                             |
| Footer               | 多列链接、社交和品牌大字                         | 分组链接、社交图标和版权                      | 核心结构一致，品牌大字未实现         |

## 视口结论

### Desktop 1440

- 页面无横向溢出。
- 主内容最大宽度约 1306px，模块顺序完整。
- 与官网相比，Hero 输入框更高、文案更长、卡片内容更简化。

### Desktop 1280

- 首屏布局已经形成“头像 → 居中 H1 → 说明 → Prompt 框”的官网结构。
- 六卡片保持三列。
- Pricing 保持四列。
- 1280×800 首屏 SSIM 为 `0.762681`。

SSIM 只用于记录当前像素差异。由于字体渲染、背景渐变、导航项、Prompt 文案和官网动态内容不同，该数值不代表视觉验收通过。

### Mobile 390

- 两列导航 CTA 使用纵向堆叠。
- 六卡片改为单列。
- Pricing 改为纵向堆叠。
- FAQ、CTA 和 Footer 可用。
- 无横向溢出。
- 页面总高度明显高于参考截图，原因是参考截图存在懒加载空白，当前实现完整渲染了所有模块。

## 测试覆盖

- Header Dropdown 打开与关闭。
- Pricing 锚点定位。
- Yearly / Monthly 价格切换。
- FAQ 展开。
- 移动菜单导航后收起。
- Builder 表单提交与 Mock 状态机完成。
- 首页三档视口与核心产品页截图。

## 结论

当前实现已满足结构和交互可验收，但视觉仍不是高保真完成：

1. 核心问题是媒体资产、导航项、信息密度和部分模块结构与官网不同。
2. 不应通过调整截图、隐藏差异或伪造素材来提升验收结果。
3. 下一轮应优先校准 Header、Trust、Success stories、Pricing 和 Footer 品牌区。
