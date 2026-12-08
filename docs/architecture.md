# 架构方案

## Phase 1 结论

采用 React 19 + TypeScript 5.9 + Vite 7 + Tailwind CSS 4。React Router 负责页面路由，Zustand 保留给本地状态，TanStack Query 保留给服务端状态，MSW 用于 Mock API，Zod 用于运行时契约校验，OpenAPI 3.1 作为 API 文档源。

## 分层

```text
app/         路由、Provider 与页面组合
components/  跨 feature 使用的展示组件
features/    业务页面与领域组件
hooks/       可复用 Hook
services/    HTTP Client 与领域 API Service
mocks/       MSW handlers 与浏览器/Node 启动器
stores/      Zustand 本地状态
types/       前端类型与 API 类型
styles/      Tailwind 与设计 Token
```

## 原则

1. 页面组件只负责组织和呈现，不直接调用 `fetch`。
2. Service Layer 统一处理请求包装、错误码、超时和异常。
3. Mock 与 Real API 使用同一 URL、请求体、响应体和状态语义。
4. 设计 Token 先沉淀在 CSS 变量和 Tailwind Theme，再落到组件。
5. Phase 2 前只保留启动页，不实现正式业务页面。

## 部署架构

1. GitHub Actions 先跑 CI，成功后才允许 Deploy。
2. Vite 使用项目子路径 base，GitHub Pages 使用静态构建产物。
3. React Router 在 Pages 上通过 404 回退策略处理 SPA 刷新。
4. MSW Service Worker 属于开发与模拟运行资源，正式静态构建需按环境选择启用方式。
