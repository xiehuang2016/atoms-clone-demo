import { agentPageContent, usecaseDetails, usecasePageContent } from '../mocks/site-content'
import type { AgentPageContent, UsecaseDetailContent, UsecasePageContent } from '../types/content'

// 产品页内容服务：保持页面组件与业务内容解耦。
export const agentsService = {
  getAgentPageContent(): AgentPageContent {
    return agentPageContent
  },

  getUsecasePageContent(): UsecasePageContent {
    return usecasePageContent
  },

  getUsecaseDetail(id: string): UsecaseDetailContent | null {
    return usecaseDetails[id as keyof typeof usecaseDetails] ?? null
  },
}
