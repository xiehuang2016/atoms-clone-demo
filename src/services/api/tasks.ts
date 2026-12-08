import type { ApiResponse, Task } from '../../types/api'
import { apiRequest } from './client'
import { createApiFailure } from './response'
import {
  firstValidationMessage,
  resourceIdSchema,
  taskCreateSchema,
  taskListSchema,
  taskSchema,
} from './schemas'

export const tasksApi = {
  create(projectId: string, signal?: AbortSignal): Promise<ApiResponse<Task>> {
    const parsed = taskCreateSchema.safeParse({ projectId })
    if (!parsed.success) {
      return Promise.resolve(createApiFailure('VALIDATION_ERROR', firstValidationMessage(parsed.error)))
    }

    return apiRequest('/api/tasks', {
      method: 'POST',
      body: JSON.stringify(parsed.data),
      schema: taskSchema,
      signal,
    })
  },

  get(id: string, signal?: AbortSignal): Promise<ApiResponse<Task>> {
    const parsed = resourceIdSchema.safeParse(id)
    if (!parsed.success) {
      return Promise.resolve(createApiFailure('VALIDATION_ERROR', firstValidationMessage(parsed.error)))
    }

    return apiRequest(`/api/tasks/${encodeURIComponent(parsed.data)}`, {
      method: 'GET',
      schema: taskSchema,
      signal,
    })
  },

  listByProject(projectId: string, signal?: AbortSignal): Promise<ApiResponse<Task[]>> {
    const parsed = resourceIdSchema.safeParse(projectId)
    if (!parsed.success) {
      return Promise.resolve(createApiFailure('VALIDATION_ERROR', firstValidationMessage(parsed.error)))
    }

    return apiRequest(`/api/projects/${encodeURIComponent(parsed.data)}/tasks`, {
      method: 'GET',
      schema: taskListSchema,
      signal,
    })
  },
}
