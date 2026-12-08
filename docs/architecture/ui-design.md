# Atoms Clone UI 设计说明

## 基准

- 主基准：`https://atoms.dev`
- 辅助参考：`https://atoms.dev/zh`
- 证据目录：`reports/evidence/phase2/screenshots/`
- 结构数据：`reports/evidence/phase2/data/phase2-site-audit.json`

## 截图清单

| 文件                                           | 视口     | 说明                  |
| ---------------------------------------------- | -------- | --------------------- |
| `home-desktop-1440.png`                        | 1440x900 | 首页全页截图          |
| `home-desktop-1280.png`                        | 1280x800 | 首页全页截图          |
| `home-mobile-390.png`                          | 390x844  | 首页全页截图          |
| `about-desktop-1440.png`                       | 1440x900 | About 页              |
| `ai-agents-desktop-1440.png`                   | 1440x900 | AI Agents 页          |
| `usecases-desktop-1440.png`                    | 1440x900 | Use Cases 页          |
| `usecases-ai-app-builder-desktop-1440.png`     | 1440x900 | AI App Builder 页     |
| `usecases-ai-website-builder-desktop-1440.png` | 1440x900 | AI Website Builder 页 |

## 首页结构

按截图顺序：

1. **Sales Banner**
   - Black Friday / countdown 样式。
   - 有 `Play now`、关闭按钮、CTA。
   - 可能随活动时间变化，不应做成永久固定业务模块。

2. **Header**
   - Logo。
   - 多级导航。
   - Pricing CTA。
   - Log in / Sign up。
   - 移动端汉堡菜单。

3. **Hero**
   - H1：`Turn ideas into products that sell`。
   - 桌面 `48px / 56px / 500`。
   - 移动 `32px / 40px / 500`。
   - 主 CTA 进入构建流程。

4. **What can Atoms build?**
   - 六个产品示例卡片。
   - SaaS landing page。
   - Independent brands and wholesale。
   - Film studio website。
   - Popular recommendation platform。
   - Creative videos。
   - Shooting game。
   - Desktop 三列，Mobile 单列。

5. **Why do people trust Atoms?**
   - 视频案例。
   - 学术/研究背书。
   - GitHub 数据。
   - Product of the Week。
   - Explore Atoms CTA。

6. **AI Agent team**
   - 多 Agent 协作介绍。
   - 卡片或 carousel。
   - 展示不同 Agent 角色。

7. **Research, design, coding, marketing all in one place**
   - 平台能力分区。
   - 多个能力卡片。
   - 强调完整业务链路。

8. **Everything you need to build, launch and generate revenue in one place**
   - 平台能力汇总。
   - 多个 Try Now 入口。

9. **Success stories across the world**
   - 用户案例展示。
   - 视频或媒体卡片。

10. **Pricing**
    - Free / Pro / Max / Enterprise。
    - Yearly / Monthly。
    - Get Started / Submit a request。

11. **FAQ**
    - 手风琴。
    - 覆盖产品、构建、部署、Credits、所有权、集成、语言支持。

12. **CTA**
    - `Turn ideas into products that sell`。
    - Start Building / Try Now。

13. **Footer**
    - 产品、资源、公司、社区。
    - 社交图标。
    - 法务链接。

## Design Tokens

### Color

| Token             | 值                          | 用法           |
| ----------------- | --------------------------- | -------------- |
| `background-base` | `rgb(35, 35, 36)`           | 主背景         |
| `text-primary`    | `rgba(255, 255, 255, 0.95)` | 标题和正文     |
| `text-muted`      | `rgba(255, 255, 255, 0.6)`  | 辅助文本       |
| `accent-primary`  | `rgb(66, 103, 255)`         | 主按钮         |
| `surface-muted`   | `rgba(255, 255, 255, 0.12)` | 次级按钮       |
| `surface-dark`    | `rgba(71, 71, 72, 0.7)`     | 深色半透明控件 |

### Typography

| Token                   | 值                  |
| ----------------------- | ------------------- |
| `font-sans`             | `IBM Plex Sans`     |
| `text-body`             | `14px / 21px`       |
| `text-h1-desktop`       | `48px / 56px / 500` |
| `text-h1-mobile`        | `32px / 40px / 500` |
| `text-paragraph-small`  | `11px / 16px / 500` |
| `text-paragraph-mobile` | `16px / 24px / 400` |

### Shape

| Token          | 值       |
| -------------- | -------- |
| `radius-pill`  | `9999px` |
| `radius-card`  | 待校准   |
| `radius-input` | 待校准   |

### Motion

| Token             | 值                             |
| ----------------- | ------------------------------ |
| `motion-fast`     | `160ms`                        |
| `motion-base`     | `240ms`                        |
| `motion-slow`     | `360ms`                        |
| `easing-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` |

## 布局规则

### Desktop 1440

- 主内容宽约 `1264px ~ 1306px`。
- 六卡片三列。
- Pricing 四列。
- Agent 和能力区多列。
- Header 多级菜单。

### Desktop 1280

- 保持桌面结构。
- 卡片尺寸略减。
- Pricing 可压缩或响应式网格。

### Mobile 390

- Header 折叠为汉堡菜单。
- Hero 文字缩小。
- 卡片单列。
- Pricing 堆叠或横向滚动。
- FAQ 全宽。
- Footer 堆叠。

## 组件拆解

| 组件                   | 用途                       | 备注                       |
| ---------------------- | -------------------------- | -------------------------- |
| `AppHeader`            | 全站导航                   | 含 dropdown 和 mobile menu |
| `SalesBanner`          | 活动条                     | 可关闭，不作为永久业务模块 |
| `Hero`                 | 首屏                       | 含 H1、说明、CTA           |
| `BuildShowcaseGrid`    | What can Atoms build?      | 六卡片                     |
| `TrustSection`         | Why do people trust Atoms? | 视频和研究背书             |
| `AgentTeamCarousel`    | Agent 团队                 | 多角色                     |
| `CapabilityGrid`       | 平台能力                   | 多卡片                     |
| `SuccessStories`       | 案例展示                   | 视频或卡片                 |
| `PricingSection`       | 价格                       | 计划切换                   |
| `PricingToggle`        | Yearly/Monthly             | 状态切换                   |
| `FaqAccordion`         | FAQ                        | 展开/收起                  |
| `CtaBanner`            | 转化区                     | 进入 Builder               |
| `AppFooter`            | 全站 Footer                | 分组链接                   |
| `BuilderForm`          | Builder 输入               | 表单校验                   |
| `AgentLogList`         | 执行日志                   | mock 事件                  |
| `ProjectResultPreview` | 生成结果                   | mock 预览                  |
| `ProjectHistoryList`   | 历史项目                   | localStorage               |
| `JsonExportButton`     | 导出                       | 下载 JSON                  |

## 交互规范

| 交互              | 要求                  |
| ----------------- | --------------------- |
| Navigation        | 可跳转或禁用时提示    |
| Dropdown          | 可打开/关闭，键盘可用 |
| Tab               | 可切换且状态清晰      |
| FAQ               | 展开收起              |
| Pricing Toggle    | 更新价格和说明        |
| Form Validation   | 必填、格式、错误提示  |
| Project Creation  | 可创建项目            |
| Prompt Submission | 可提交任务            |
| Agent Selection   | 可选择 Agent          |
| Task Progress     | 进度可见              |
| Project History   | 可查看历史            |
| Export JSON       | 可下载 JSON           |

## 状态规范

| 状态     | UI 表现              |
| -------- | -------------------- |
| Loading  | 进度条或骨架         |
| Empty    | 明确空状态和行动建议 |
| Error    | 明确错误信息         |
| Disabled | 降低对比度且阻止操作 |
| Success  | 明确成功提示         |

## 无障碍

- [ ] 语义标题层级。
- [ ] 地标结构。
- [ ] 键盘导航。
- [ ] 焦点可见。
- [ ] 控件名称。
- [ ] 颜色对比。
- [ ] reduced-motion。
