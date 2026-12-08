import { setupServer } from 'msw/node'
import { handlers } from './handlers'

// Node server 供单元测试复用同一组 handlers，避免 Mock 与测试契约漂移。
export const mockApiServer = setupServer(...handlers)
