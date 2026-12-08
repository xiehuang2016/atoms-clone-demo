import type { ApiResponse, ProjectHistoryEntry } from '../../types/api'
import { apiRequest } from './client'
import { createApiFailure } from './response'
import { firstValidationMessage, projectHistoryListSchema, resourceIdSchema } from './schemas'

export const historyApi = {
  listByProject(projectId: string, signal?: AbortSignal): Promise<ApiResponse<ProjectHistoryEntry[]>> {
    const parsed = resourceIdSchema.safeParse(projectId)
    if (!parsed.success) {
      return Promise.resolve(createApiFailure('VALIDATION_ERROR', firstValidationMessage(parsed.error)))
    }

    return apiRequest(`/api/projects/${encodeURIComponent(parsed.data)}/history`, {
      method: 'GET',
      schema: projectHistoryListSchema,
      signal,
    })
  },
}
