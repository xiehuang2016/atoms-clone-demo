# Atoms Clone 设计规范

## 基准

- 主基准：`https://atoms.dev`
- 辅助参考：`https://atoms.dev/zh`
- 官方文档：`https://help.atoms.dev/en`
- 证据：`reports/evidence/phase2/screenshots/`
- 结构数据：`reports/evidence/phase2/data/phase2-site-audit.json`

## 设计基调

1. 深色主界面，高对比白色文字。
2. 卡片化信息密度较高。
3. 使用 IBM Plex Sans 作为主字体。
4. 主按钮以圆角胶囊为主。
5. 页面节奏从 Hero 进入产品能力、信任证明、Agent 团队、功能聚合、案例、定价、FAQ、CTA。
6. 动画服务于状态变化和滚动呈现，不做装饰性噪音。

## Color Tokens

| Token                     | 值                          | 用法                 |
| ------------------------- | --------------------------- | -------------------- |
| `--color-bg-base`         | `rgb(35, 35, 36)`           | 页面主背景           |
| `--color-text-primary`    | `rgba(255, 255, 255, 0.95)` | 标题、主要文本       |
| `--color-text-muted`      | `rgba(255, 255, 255, 0.6)`  | 辅助文案             |
| `--color-accent-primary`  | `rgb(66, 103, 255)`         | 主按钮、强调链接     |
| `--color-surface-muted`   | `rgba(255, 255, 255, 0.12)` | 次级按钮、玻璃感表面 |
| `--color-surface-dark`    | `rgba(71, 71, 72, 0.7)`     | 深色半透明控件       |
| `--color-border-subtle`   | 待实现校准                  | 卡片和分隔线         |
| `--color-card-gradient-1` | 待实现校准                  | 彩色卡片             |
| `--color-card-gradient-2` | 待实现校准                  | 彩色卡片             |

## Typography Tokens

| Token                   | 值                                                      | 用法             |
| ----------------------- | ------------------------------------------------------- | ---------------- |
| `font-sans`             | `"IBM Plex Sans", ui-sans-serif, system-ui, sans-serif` | 全站默认         |
| `text-body`             | `14px / 21px`                                           | 默认正文         |
| `text-h1-desktop`       | `48px / 56px / 500`                                     | 首页 H1          |
| `text-h1-mobile`        | `32px / 40px / 500`                                     | 移动端 H1        |
| `text-h2-desktop`       | 约 `32px ~ 56px`，按模块校准                            | 区块标题         |
| `text-paragraph-small`  | `11px / 16px / 500`                                     | 桌面小号说明文字 |
| `text-paragraph-mobile` | `16px / 24px / 400`                                     | 移动端说明文字   |
| `text-caption`          | `11px ~ 12px`，按组件校准                               | 标签和辅助说明   |

## Space Tokens

| Token                   | 建议值                     | 用法             |
| ----------------------- | -------------------------- | ---------------- |
| `space-page-desktop`    | `64px`                     | 桌面左右主间距   |
| `space-page-mobile`     | `16px`                     | 移动端左右主间距 |
| `space-section-desktop` | `96px ~ 128px`，按截图校准 | 桌面区块间距     |
| `space-section-mobile`  | `64px ~ 80px`，按截图校准  | 移动端区块间距   |
| `space-card-gap`        | `16px ~ 24px`，按模块校准  | 卡片间距         |
| `space-card-padding`    | `16px ~ 24px`，按模块校准  | 卡片内边距       |

## Shape Tokens

| Token           | 值                         | 用法             |
| --------------- | -------------------------- | ---------------- |
| `radius-pill`   | `9999px`                   | 主按钮、胶囊控件 |
| `radius-card`   | 待校准，建议 `16px ~ 24px` | 卡片             |
| `radius-input`  | 待校准，建议 `12px ~ 16px` | 表单控件         |
| `shadow-subtle` | 低透明度深色阴影           | 卡片悬浮         |

## Layout

### Desktop 1440

- 页面横向空间充足，主内容宽度约 `1264px ~ 1306px`。
- 六个展示卡片采用三列布局。
- Pricing 四列布局。
- Agent 和能力区使用多列卡片。
- Hero 使用居中或左中结构，具体按截图校准。

### Desktop 1280

- 保持桌面结构，减少部分卡片尺寸和间距。
- 六卡片仍可三列。
- Pricing 可压缩为四列或根据组件实现改为响应式网格。

### Mobile 390

- Header 折叠为汉堡菜单。
- Hero 文本尺寸缩小。
- 六卡片改为单列。
- Pricing 改为纵向堆叠或横向滚动。
- FAQ 全宽。
- Footer 多列改为堆叠。

## Motion Tokens

| Token             | 建议值                         | 用法           |
| ----------------- | ------------------------------ | -------------- |
| `motion-fast`     | `160ms`                        | hover、focus   |
| `motion-base`     | `240ms`                        | 展开收起       |
| `motion-slow`     | `360ms`                        | 区块进入       |
| `easing-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | 通用缓动       |
| `reduced-motion`  | 遵循系统设置                   | 关闭大范围动画 |

## Component Visual Rules

### Header

- 左侧 Logo。
- 中部导航。
- 右侧 Pricing CTA、Log in、Sign up。
- 深色背景。
- 移动端显示菜单按钮。

### Button

- Primary：蓝色背景、白色文字、胶囊形。
- Secondary：半透明白色或深色表面、白色文字。
- Disabled：降低对比度并阻止点击。
- Hover/Focus 必须可见。

### Card

- 深色或渐变表面。
- 内部包含标签、标题、说明和视觉。
- 圆角明显，间距充足。
- 不使用默认框架样式堆叠。

### FAQ

- 全宽行。
- 问题在左，展开图标在右。
- 展开后答案清晰、留白充足。

### Pricing

- 卡片顶部显示计划名和价格。
- 中部显示能力列表。
- 底部显示 CTA。
- Enterprise 使用差异化设计。

## Homepage Section Map

按实际截图顺序：

1. Sales Banner。
2. Header。
3. Hero。
4. What can Atoms build?
5. Why do people trust Atoms?
6. AI Agent team。
7. Research, design, coding, marketing all in one place。
8. Everything you need to build, launch and generate revenue in one place。
9. Success stories across the world。
10. Pricing。
11. Frequently asked questions。
12. CTA。
13. Footer。

##不确定项

1. 所有渐变、卡片圆角和内部阴影仍需实现阶段对照截图校准。
2. 动画时长和缓动需要进一步采样。
3. 部分文案和媒体需要替换为合法素材。
4. 官网可能存在动态 Banner 和模板引导层，需要在开发时避免把临时活动层误判为永久模块。
