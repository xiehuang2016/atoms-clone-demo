import type { ApiResponse, Agent } from '../../types/api'
import { apiRequest } from './client'
import { createApiFailure } from './response'
import { agentListSchema, agentSchema, firstValidationMessage, resourceIdSchema } from './schemas'

export const agentsApi = {
  list(signal?: AbortSignal): Promise<ApiResponse<Agent[]>> {
    return apiRequest('/api/agents', {
      method: 'GET',
      schema: agentListSchema,
      signal,
    })
  },

  get(id: string, signal?: AbortSignal): Promise<ApiResponse<Agent>> {
    const parsed = resourceIdSchema.safeParse(id)
    if (!parsed.success) {
      return Promise.resolve(createApiFailure('VALIDATION_ERROR', firstValidationMessage(parsed.error)))
    }

    return apiRequest(`/api/agents/${encodeURIComponent(parsed.data)}`, {
      method: 'GET',
      schema: agentSchema,
      signal,
    })
  },
}
