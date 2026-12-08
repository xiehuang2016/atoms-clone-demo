export { agentsApi } from './agents'
export { apiRequest } from './client'
export type { ApiRequestOptions } from './client'
export { createApiConfig, resolveApiConfig } from './config'
export { demoApi } from './demo'
export { historyApi } from './history'
export { projectsApi } from './projects'
export { createApiFailure, createApiSuccess, normalizeErrorCode } from './response'
export {
  configureApiRuntime,
  getApiConfig,
  getApiRuntimeState,
  initializeApiRuntime,
  stopApiRuntime,
  subscribeApiRuntime,
  switchApiRuntime,
} from './runtime'
export { tasksApi } from './tasks'

import { agentsApi } from './agents'
import { demoApi } from './demo'
import { historyApi } from './history'
import { projectsApi } from './projects'
import { tasksApi } from './tasks'

export const api = {
  agents: agentsApi,
  projects: projectsApi,
  tasks: tasksApi,
  history: historyApi,
  demo: demoApi,
}
