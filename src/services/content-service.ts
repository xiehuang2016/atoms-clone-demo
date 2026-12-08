import { landingContent } from '../mocks/landing-content'
import type { LandingContent } from '../types/content'

// 内容服务：页面组件只通过这里获取结构化内容，方便后续替换为真实 API。
export const contentService = {
  getLandingContent(): LandingContent {
    return landingContent
  },
}
