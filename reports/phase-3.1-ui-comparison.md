# Phase 3.1 UI 对比报告

## 对比方法

- 参考证据：`reports/evidence/phase2/screenshots/`
- Phase 3 证据：`reports/evidence/phase3/screenshots/`
- Phase 3.1 证据：`reports/evidence/phase3.1/screenshots/`
- 视口：1440×900、1280×800、390×844。
- 截图使用生产构建和 Vite preview。
- 截图前逐屏滚动触发 `whileInView`。
- 通过 E2E 检查三档视口无横向溢出。

## 1280px 首屏差异

参考站与 Phase 3.1 的 1280×800 首屏仍存在字体抗锯齿、Header 品牌差异和 Prompt 高度差异。直接计算 SSIM：

| 版本      |     SSIM |
| --------- | -------: |
| Phase 3   | 0.762681 |
| Phase 3.1 | 0.779332 |

SSIM 变化用于确认本轮没有造成整体回退，不代表达到像素级验收。官网动态内容、Logo 和真实媒体仍会显著影响该指标。

## 首屏对比

- `comparisons/home-desktop-1440-fold-compare.png`
- `comparisons/home-desktop-1280-fold-compare.png`
- `comparisons/home-mobile-390-fold-compare.png`

首屏对比图左侧为官网，右侧为 Phase 3.1 实现。

## 全页对比

- `comparisons/home-desktop-1440-fullpage-stack.png`
- `comparisons/home-desktop-1280-fullpage-stack.png`
- `comparisons/home-mobile-390-fullpage-stack.png`

全页堆叠图上方为官网，下方为 Phase 3.1 实现。官网长截图中存在懒加载空白和动态弹层，因此全页图用于结构检查。

## 实现尺寸

| 页面      | 尺寸      |
| --------- | --------- |
| 首页 1440 | 1440×9823 |
| 首页 1280 | 1280×9857 |
| 首页 390  | 390×15741 |

## 模块变化

| 模块    | Phase 3                              | Phase 3.1                                         | 结果             |
| ------- | ------------------------------------ | ------------------------------------------------- | ---------------- |
| Header  | Product、Pricing                     | Templates、Product、Solution、Resources、Pricing  | 导航密度接近官网 |
| Hero    | 居中标题和较高 Prompt                | 缩短文案、降低 Prompt 高度、增加 8 个头像         | 首屏结构接近官网 |
| Trust   | 视频占位与三指标                     | 非对称六卡拼贴与 Product of the Week              | 明显改善         |
| Success | 四卡网格                             | 单案例轮播                                        | 结构接近官网     |
| Pricing | 三条能力卡                           | 7 条能力、credits、价格和 CTA                     | 信息密度明显提升 |
| Footer  | Product、Builder、Resources、Company | Product、Resources、Company、Community 与品牌大字 | 接近官网结构     |

## 响应式结论

- 1440 与 1280 保持三列产品卡、四列 Pricing 和非对称 Trust 拼贴。
- 390 下 Trust 自动变为单列。
- 390 下 Pricing 为纵向计划卡。
- Success 轮播箭头在移动端保持在视口内。
- Footer 在移动端为两列/单列并保留完整可用链接。
- 三档视口 `documentElement.scrollWidth` 均未超过视口宽度。

## 剩余视觉差距

1. 官网真实品牌 Logo、案例视频和模板媒体未复制。
2. Hero Agent 头像使用 CSS 视觉替代，不具备官网角色表情细节。
3. Header 品牌字仍为 Atoms Clone，以明确这是非生产复刻 Demo。
4. Trust 卡片使用结构化文字和 CSS 拼贴，未复制论文与 Product Hunt 的官方徽标。
5. 官网动态活动层和模板弹窗不在复刻范围内。
