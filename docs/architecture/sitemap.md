# Atoms Clone Sitemap 调研

## 采集方式

- 工具：Playwright Chromium。
- 视口：Desktop 1440 / Desktop 1280 / Mobile 390。
- 证据目录：`reports/evidence/phase2/screenshots/`。
- 结构数据：`reports/evidence/phase2/data/phase2-site-audit.json`。
- 采集范围：首页、About、AI Agents、Use Cases、AI App Builder、AI Website Builder。

## 已访问页面

| URL                                             | 状态 | 标题                                                  | 优先级 | 结论         |
| ----------------------------------------------- | ---: | ----------------------------------------------------- | ------ | ------------ |
| `https://atoms.dev/`                            |  200 | Atoms: Build websites & apps with AI, no code needed  | P0     | 首页完整复刻 |
| `https://atoms.dev/about`                       |  200 | About Atoms                                           | P2     | About 页     |
| `https://atoms.dev/ai-agents`                   |  200 | AI Agents for Building Apps, Websites & SaaS \| Atoms | P1     | Agent 页     |
| `https://atoms.dev/usecases`                    |  200 | AI Website, App & Game Builder Use Cases \| Atoms     | P1     | 用例列表     |
| `https://atoms.dev/usecases/ai-app-builder`     |  200 | AI App Builder                                        | P1     | 核心用例页   |
| `https://atoms.dev/usecases/ai-website-builder` |  200 | AI Website Builder: Create a Website with AI \| Atoms | P1     | 核心用例页   |

## 从首页发现的页面

| URL                                       | 类型         | 优先级 | 结论             |
| ----------------------------------------- | ------------ | ------ | ---------------- |
| `/templates`                              | Product      | P2     | 模板入口         |
| `/models`                                 | Product      | P2     | 模型入口         |
| `/tools`                                  | Product      | P2     | 工具入口         |
| `/pricing`                                | Product      | P2     | 价格页           |
| `/blog`                                   | Content      | P2     | 博客             |
| `/discover`                               | Product      | P2     | 发现页           |
| `/explorer`                               | Product      | P2     | 探索页           |
| `/join`                                   | Community    | P2     | 社区入口         |
| `/comparison`                             | Marketing    | P2     | 对比页           |
| `/privacy-policy`                         | Legal        | P2     | 隐私政策         |
| `/terms-of-service`                       | Legal        | P2     | 服务条款         |
| `/ai-agents/ads-agent`                    | Product      | P2     | 广告 Agent       |
| `/ai-agents/architect-agent`              | Product      | P2     | 架构 Agent       |
| `/ai-agents/data-analyst-agent`           | Product      | P2     | 数据分析 Agent   |
| `/ai-agents/engineer-agent`               | Product      | P2     | 工程 Agent       |
| `/ai-agents/product-manager-agent`        | Product      | P2     | 产品经理 Agent   |
| `/ai-agents/research-agent`               | Product      | P2     | 调研 Agent       |
| `/ai-agents/seo-agent`                    | Product      | P2     | SEO Agent        |
| `/ai-agents/team-leader-agent`            | Product      | P2     | 团队负责人 Agent |
| `/usecases/ai-agency-website-builder`     | Use case     | P2     | 代理机构网站     |
| `/usecases/ai-clinic-website-builder`     | Use case     | P2     | 诊所网站         |
| `/usecases/ai-clothing-store-builder`     | Use case     | P2     | 服装店网站       |
| `/usecases/ai-consulting-website-builder` | Use case     | P2     | 咨询网站         |
| `/usecases/ai-page-generator`             | Use case     | P2     | 页面生成器       |
| `/usecases/ai-presentation-maker`         | Use case     | P2     | 演示生成器       |
| `/usecases/ai-spa-website-builder`        | Use case     | P2     | SPA 网站         |
| `/usecases/ai-video-generator`            | Use case     | P2     | 视频生成器       |
| `/usecases/dating-website-builder`        | Use case     | P2     | 约会网站         |
| `/usecases/game-maker-ai`                 | Use case     | P2     | 游戏生成器       |
| `/usecases/school-website-builder`        | Use case     | P2     | 学校网站         |
| `/usecases/women-clothing-store-builder`  | Use case     | P2     | 女装店网站       |
| `/solutions/for-work`                     | Solution     | P2     | For Work         |
| `/solutions/small-business`               | Solution     | P2     | Small Business   |
| `/solutions/founders`                     | Solution     | P2     | Founders         |
| `/solutions/product-managers`             | Solution     | P2     | Product Managers |
| `/solutions/designers`                    | Solution     | P2     | Designers        |
| `/solutions/marketers`                    | Solution     | P2     | Marketers        |
| `/solutions/sales`                        | Solution     | P2     | Sales            |
| `/solutions/ops`                          | Solution     | P2     | Ops              |
| `/solutions/people`                       | Solution     | P2     | People           |
| `/prompts/seedance-2.0`                   | Prompt       | P2     | Seedance 2.0     |
| `/prompts/seedance-2.5`                   | Prompt       | P2     | Seedance 2.5     |
| `/mgx-is-now-atoms`                       | Announcement | P2     | MGX to Atoms     |

## 登录相关

| URL                    | 说明         |
| ---------------------- | ------------ |
| `/login`               | 登录         |
| `/register`            | 注册         |
| `/login?redirect=/`    | 带跳转的登录 |
| `/register?redirect=/` | 带跳转的注册 |

Demo 中只保留入口，不实现真实账号体系。

## Demo 路由

| 路由                           | 内容                    | 优先级 |
| ------------------------------ | ----------------------- | ------ |
| `/`                            | 首页复刻                | P0     |
| `/builder`                     | AI Builder 工作台       | P1     |
| `/builder/history`             | 历史项目                | P1     |
| `/builder/history/:projectId`  | 历史项目详情            | P1     |
| `/ai-agents`                   | Agent 页复刻            | P1     |
| `/usecases`                    | 用例列表复刻            | P1     |
| `/usecases/ai-app-builder`     | AI App Builder 复刻     | P1     |
| `/usecases/ai-website-builder` | AI Website Builder 复刻 | P1     |
| `/pricing`                     | 价格页                  | P2     |
| `/templates`                   | 模板页                  | P2     |
| `/models`                      | 模型页                  | P2     |
| `/tools`                       | 工具页                  | P2     |
| `/blog`                        | 博客页                  | P2     |
| `/about`                       | About                   | P2     |

## 外部链接

| URL                                                                        | 用途         |
| -------------------------------------------------------------------------- | ------------ |
| `https://help.atoms.dev/en`                                                | 官方文档     |
| `https://help.atoms.dev/en/articles/12129577-publish-your-project`         | 发布项目文档 |
| `https://help.atoms.dev/en/articles/15112407-connect-and-use-integrations` | 集成文档     |
| `https://router.atoms.dev/`                                                | 路由服务     |
| `https://github.com/FoundationAgents`                                      | 开源组织     |
| `https://discord.gg/NMrp44aahe`                                            | 社区         |
