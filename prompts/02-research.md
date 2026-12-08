# Phase 2 Prompt：官网调研与 UI 逆向

## 输入

- `https://atoms.dev` 英文官网作为唯一主要视觉基准。
- `https://atoms.dev/zh` 仅用于语义理解。
- `https://help.atoms.dev/en` 仅用于产品能力理解。
- `prompts/01-init.md` 输出的工程结构。
- `.agents/skills/website-replication/references/ui-audit.md`。

## 执行任务

1. 运行 product-analyst，梳理页面清单、核心用户流程、功能范围和验收标准，输出 `specs/research/product-spec.md`。
2. 运行 ui-researcher，采集英文站桌面与移动证据，输出 `specs/research/ui-audit.md`。
3. 汇总 sitemap、页面结构、导航、Design Tokens、响应式断点、动效和状态。
4. 记录每条视觉结论的证据来源；无法验证时写入“不确定项”。
5. 主 Agent 审核 output，确认范围后才能进入架构设计。

## 输出

- `specs/research/product-spec.md`
- `specs/research/ui-audit.md`
- 视觉证据索引
- 复刻优先级清单

## 验收标准

- [ ] 英文站页面清单覆盖首页导航可达页面。
- [ ] 每个核心页面至少有桌面和移动观察记录。
- [ ] 颜色、字体、间距、圆角、阴影和动效 Token 有来源。
- [ ] 无证据结论标记为不确定。
- [ ] 中文站没有被用作视觉基准。

## 停止条件

1. 英文站无法访问且没有已授权的离线证据。
2. 需要抓取登录后数据或绕过访问限制。
3. 版权资产无法找到可替代方案。
4. 范围或优先级需要用户决策。

完成后停止，等待用户确认进入架构设计。
