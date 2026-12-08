import { setupWorker } from 'msw/browser'
import { handlers } from './handlers'

// 浏览器 Worker 只用于显式 Mock 模式，不伪装任何真实第三方服务。
export const worker = setupWorker(...handlers)
