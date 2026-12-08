import { http, HttpResponse } from 'msw'
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { agentsApi, configureApiRuntime, historyApi, projectsApi } from '../../src/services/api'
import { createApiFailure } from '../../src/services/api/response'
import {
  clearMockDatabaseMemory,
  DATABASE_BACKUP_KEY,
  DATABASE_STORAGE_KEY,
  loadMockDatabase,
  saveMockDatabase,
} from '../../src/mocks/api/database'
import { mockApiServer } from '../../src/mocks/api/server'

const emptyDatabase = {
  version: 1 as const,
  projects: [],
  tasks: [],
  executions: [],
  history: [],
}

describe('QA API contract coverage', () => {
  beforeAll(() => {
    mockApiServer.listen({ onUnhandledRequest: 'error' })
  })

  beforeEach(() => {
    window.localStorage.clear()
    clearMockDatabaseMemory()
    configureApiRuntime('mock')
  })

  afterEach(() => {
    mockApiServer.resetHandlers()
    vi.restoreAllMocks()
  })

  afterAll(() => {
    mockApiServer.close()
  })

  it('loads Agent details and preserves business NOT_FOUND errors', async () => {
    const found = await agentsApi.get('research-agent')
    expect(found).toMatchObject({
      code: 'SUCCESS',
      data: {
        id: 'research-agent',
        name: 'Researcher',
      },
    })

    const missing = await agentsApi.get('missing-agent')
    expect(missing).toMatchObject({
      code: 'NOT_FOUND',
      data: null,
    })
  })

  it('returns an empty Project collection without treating it as an error', async () => {
    saveMockDatabase(emptyDatabase)

    const projects = await projectsApi.list()
    expect(projects).toMatchObject({
      code: 'SUCCESS',
      data: [],
    })

    const history = await historyApi.listByProject('missing-project')
    expect(history).toMatchObject({
      code: 'NOT_FOUND',
      data: null,
    })
  })

  it('normalizes malformed JSON as INVALID_RESPONSE', async () => {
    mockApiServer.use(http.get('/api/agents', () => HttpResponse.text('{broken')))

    const response = await agentsApi.list()
    expect(response).toMatchObject({
      code: 'INVALID_RESPONSE',
      data: null,
    })
  })

  it('preserves business error codes returned with HTTP failure statuses', async () => {
    mockApiServer.use(
      http.get('/api/agents', () =>
        HttpResponse.json(createApiFailure('INTERNAL_ERROR', 'Upstream service failed.'), {
          status: 500,
        }),
      ),
    )

    const response = await agentsApi.list()
    expect(response).toMatchObject({
      code: 'INTERNAL_ERROR',
      message: 'Upstream service failed.',
      data: null,
    })
  })

  it('normalizes transport failures as NETWORK_ERROR', async () => {
    mockApiServer.use(http.get('/api/agents', () => HttpResponse.error()))

    const response = await agentsApi.list()
    expect(response).toMatchObject({
      code: 'NETWORK_ERROR',
      data: null,
    })
  })

  it('backs up schema-invalid state before rebuilding the default database', () => {
    const invalidState = JSON.stringify({
      ...emptyDatabase,
      projects: [{ id: '' }],
    })
    window.localStorage.setItem(DATABASE_STORAGE_KEY, invalidState)

    const recovered = loadMockDatabase()
    expect(recovered.projects).toHaveLength(1)
    expect(window.localStorage.getItem(DATABASE_BACKUP_KEY)).toBe(invalidState)
  })

  it('keeps an in-memory snapshot when localStorage writes fail', () => {
    const write = vi.spyOn(window.localStorage, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded.', 'QuotaExceededError')
    })

    saveMockDatabase(emptyDatabase)

    expect(write).toHaveBeenCalled()
    expect(loadMockDatabase()).toEqual(emptyDatabase)
  })
})
