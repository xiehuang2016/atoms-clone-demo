import { Route, Routes } from 'react-router'
import AgentsPage from '../features/agents/agents-page'
import BuilderPage from '../features/builder/builder-page'
import ProjectDetailPage from '../features/builder/project-detail-page'
import ProjectHistoryPage from '../features/builder/project-history-page'
import LandingPage from '../features/landing/landing-page'
import NotFoundPage from '../features/landing/not-found-page'
import UsecaseDetailPage from '../features/usecases/usecase-detail-page'
import UsecasesPage from '../features/usecases/usecases-page'

// 根路由：只注册当前 Demo 范围内已实现的页面。
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/builder" element={<BuilderPage />} />
      <Route path="/builder/history" element={<ProjectHistoryPage />} />
      <Route path="/builder/history/:projectId" element={<ProjectDetailPage />} />
      <Route path="/ai-agents" element={<AgentsPage />} />
      <Route path="/usecases" element={<UsecasesPage />} />
      <Route path="/usecases/ai-app-builder" element={<UsecaseDetailPage usecaseId="ai-app-builder" />} />
      <Route
        path="/usecases/ai-website-builder"
        element={<UsecaseDetailPage usecaseId="ai-website-builder" />}
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default AppRoutes
