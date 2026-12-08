import type { ApiResponse, Project } from '../../types/api'
import type { ProjectInput } from '../../types/builder'
import { apiRequest } from './client'
import { createApiFailure } from './response'
import {
  firstValidationMessage,
  projectIdSchema,
  projectInputSchema,
  projectListSchema,
  projectSchema,
  resourceIdSchema,
} from './schemas'

export type DeleteProjectResult = { id: string }

export const projectsApi = {
  list(signal?: AbortSignal): Promise<ApiResponse<Project[]>> {
    return apiRequest('/api/projects', {
      method: 'GET',
      schema: projectListSchema,
      signal,
    })
  },

  get(id: string, signal?: AbortSignal): Promise<ApiResponse<Project>> {
    const parsed = resourceIdSchema.safeParse(id)
    if (!parsed.success) {
      return Promise.resolve(createApiFailure('VALIDATION_ERROR', firstValidationMessage(parsed.error)))
    }

    return apiRequest(`/api/projects/${encodeURIComponent(parsed.data)}`, {
      method: 'GET',
      schema: projectSchema,
      signal,
    })
  },

  create(input: ProjectInput, signal?: AbortSignal): Promise<ApiResponse<Project>> {
    const parsed = projectInputSchema.safeParse(input)
    if (!parsed.success) {
      return Promise.resolve(createApiFailure('VALIDATION_ERROR', firstValidationMessage(parsed.error)))
    }

    return apiRequest('/api/projects', {
      method: 'POST',
      body: JSON.stringify(parsed.data),
      schema: projectSchema,
      signal,
    })
  },

  update(id: string, input: ProjectInput, signal?: AbortSignal): Promise<ApiResponse<Project>> {
    const parsedId = resourceIdSchema.safeParse(id)
    if (!parsedId.success) {
      return Promise.resolve(createApiFailure('VALIDATION_ERROR', firstValidationMessage(parsedId.error)))
    }

    const parsed = projectInputSchema.safeParse(input)
    if (!parsed.success) {
      return Promise.resolve(createApiFailure('VALIDATION_ERROR', firstValidationMessage(parsed.error)))
    }

    return apiRequest(`/api/projects/${encodeURIComponent(parsedId.data)}`, {
      method: 'PUT',
      body: JSON.stringify(parsed.data),
      schema: projectSchema,
      signal,
    })
  },

  remove(id: string, signal?: AbortSignal): Promise<ApiResponse<DeleteProjectResult>> {
    const parsed = resourceIdSchema.safeParse(id)
    if (!parsed.success) {
      return Promise.resolve(createApiFailure('VALIDATION_ERROR', firstValidationMessage(parsed.error)))
    }

    return apiRequest(`/api/projects/${encodeURIComponent(parsed.data)}`, {
      method: 'DELETE',
      schema: projectIdSchema,
      signal,
    })
  },
}
