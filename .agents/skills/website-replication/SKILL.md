# Website Replication Skill

这是一个跨项目可复用的网站复刻流程，不绑定任何具体业务。使用本 Skill 时，把目标网站、项目名称、技术栈和存储约束作为参数传入。

## 适用场景

1. 复刻营销官网、产品官网、文档站首页或可交互 Demo。
2. 建立可验证的前端工程、API 模拟、持久化与自动化部署链路。
3. 需要在不同项目之间沉淀同一套研究、实现、测试和发布流程。

## 输入参数

| 参数            | 说明                                 |
| --------------- | ------------------------------------ |
| target_site     | 主要视觉与交互基准 URL               |
| reference_sites | 辅助理解 URL，不得替代主基准         |
| project_name    | kebab-case 项目名                    |
| repository_name | 用于 GitHub Pages base               |
| tech_stack      | 框架、样式、路由、状态、测试与部署栈 |
| data_model      | 需要 Mock 或持久化的业务对象         |
| api_contract    | Mock 与 Real API 共用的契约          |

## 工作流程

### 1. 网站调研

1. 记录目标站点、辅助站点、采集时间和采集方式。
2. 区分公开静态内容、交互行为与外部服务边界。
3. 不复制版权资产；需要占位资源时替换为自建或开源素材。

### 2. Sitemap 分析

1. 从首页导航、页脚、HTML links、公开 sitemap.xml 或 robots.txt 建立页面清单。
2. 标记每页类型：landing、feature、pricing、docs、auth、dashboard、404。
3. 定义路由别名、锚点、跳转关系和多语言范围。

### 3. 页面逆向

1. 按桌面、平板、手机断点观察导航、hero、内容区、卡片、表单、页脚。
2. 记录组件层级、布局栅格、视觉密度、空状态和交互反馈。
3. 将每个复杂区块拆解为可测试的组件或 section。

### 4. UI 截图

1. 使用浏览器工具采集桌面和移动截图。
2. 截图只作研究证据，不进入生产 bundle。
3. 对动态区域记录状态：默认、hover、focus、loading、error、empty。

### 5. Design Tokens

1. 从 CSS、计算样式和视觉观察归纳颜色、字体、字号、行高、间距、圆角、阴影、动效时长。
2. 先写入语义 Token，再映射到框架主题。
3. 保留原始观察值和映射值，便于后续校准。

### 6. 技术选型

1. 根据页面复杂度、团队维护性、测试需求和部署目标选型。
2. 优先稳定版本；每个依赖必须说明用途与替代方案。
3. 不要为复刻单页而引入重量级后端或过度状态管理。

### 7. 组件架构

```text
app/        路由与 Provider
components/ 基础展示组件
features/   领域页面
hooks/      复用交互逻辑
services/   API Service Layer
mocks/      Mock 数据与拦截器
stores/     本地状态
types/      契约类型
styles/     设计 Token
```

### 8. API 契约

1. 先定义资源、字段、类型、必填性、响应包装和错误码。
2. 使用 OpenAPI 记录路径、方法、参数、响应和示例。
3. 页面组件不得直接 fetch，必须通过 Service Layer。

### 9. Mock API

1. Mock 与 Real API 使用同一 URL、方法、状态码和响应结构。
2. 使用请求拦截器或服务端模拟，不要把假数据写死在组件中。
3. Mock 数据覆盖成功、失败、空数据、分页和超时场景。

### 10. 持久化

1. 明确存储介质：localStorage、IndexedDB、本地文件或数据库。
2. 定义 schema 版本、迁移、读写失败和清空策略。
3. 持久化访问封装在 repository 或 service，不进入组件。

### 11. 自动化测试

1. 单元测试覆盖工具函数、Service 错误处理、状态机和关键组件。
2. E2E 覆盖核心用户路径和关键渲染结果。
3. 测试不得依赖随机顺序或真实第三方服务。

### 12. 视觉验收

1. 逐页对照主基准截图，检查布局、间距、字号、颜色、交互和响应式。
2. 记录还原等级：匹配、近似、待修、未实现。
3. 视觉差异必须有证据，不接受“看起来差不多”。

### 13. GitHub Pages 部署

1. 构建路径必须匹配项目子路径。
2. CI 先跑 lint、typecheck、test、build，成功后再部署。
3. SPA 路由使用 404 回退或复制 index.html 方案。
4. 检查静态资源 404、路由刷新、Service Worker 缓存和自定义域名。

## 交付产物

- product spec
- UI audit
- architecture plan
- task list
- implementation
- API contract
- QA report
- deployment report

## 停止条件

1. 主基准不可访问且无可替代证据。
2. 需求或文件所有权冲突未解决。
3. 关键测试或构建失败。
4. 需要引入新依赖、改变部署目标或修改 API 契约但未获确认。
