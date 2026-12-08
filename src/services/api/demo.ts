import type { ApiResponse, MockDatabaseState } from '../../types/api'
import { apiRequest } from './client'
import { mockDatabaseStateSchema } from './schemas'

export const demoApi = {
  reset(signal?: AbortSignal): Promise<ApiResponse<MockDatabaseState>> {
    return apiRequest('/api/demo/reset', {
      method: 'POST',
      schema: mockDatabaseStateSchema,
      signal,
    })
  },

  export(signal?: AbortSignal): Promise<ApiResponse<MockDatabaseState>> {
    return apiRequest('/api/demo/export', {
      method: 'GET',
      schema: mockDatabaseStateSchema,
      signal,
    })
  },
}
