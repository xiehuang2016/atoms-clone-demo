import { delay, http, HttpResponse } from 'msw'
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import type { ProjectInput } from '../../src/types/builder'
import {
  agentsApi,
  apiRequest,
  configureApiRuntime,
  demoApi,
  historyApi,
  projectsApi,
  resolveApiConfig,
  switchApiRuntime,
  tasksApi,
} from '../../src/services/api'
import { resolveRequestUrl } from '../../src/services/api/client'
import { mockApiPath } from '../../src/services/api/paths'
import { createApiSuccess } from '../../src/services/api/response'
import { agentListSchema } from '../../src/services/api/schemas'
import {
  clearMockDatabaseMemory,
  DATABASE_STORAGE_KEY,
  loadMockDatabase,
  saveMockDatabase,
} from '../../src/mocks/api/database'
import { mockApiServer } from '../../src/mocks/api/server'

const projectInput: ProjectInput = {
  name: 'Workspace launch',
  prompt: 'Create a focused landing page for a collaborative product-building workspace.',
  projectType: 'web',
  buildMode: 'prototype',
  agents: ['research-agent', 'engineer-agent'],
}

describe('typed API services and MSW contract', () => {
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

  it('loads agents through the shared response contract', async () => {
    const response = await agentsApi.list()

    expect(response.code).toBe('SUCCESS')
    if (response.code !== 'SUCCESS') throw new Error(response.message)
    expect(response.data).toHaveLength(6)
    expect(response.data[0]).toMatchObject({
      id: 'team-leader',
      capabilities: expect.any(Array),
    })
    expect(response.timestamp).toEqual(expect.any(Number))
  })

  it('supports project CRUD and returns typed failures', async () => {
    const created = await projectsApi.create(projectInput)
    expect(created.code).toBe('SUCCESS')
    if (created.code !== 'SUCCESS') throw new Error(created.message)
    expect(created.data.status).toBe('draft')

    const listed = await projectsApi.list()
    expect(listed.code).toBe('SUCCESS')
    if (listed.code !== 'SUCCESS') throw new Error(listed.message)
    expect(listed.data.some((project) => project.id === created.data.id)).toBe(true)

    const updated = await projectsApi.update(created.data.id, {
      ...projectInput,
      name: 'Updated workspace launch',
    })
    expect(updated.code).toBe('SUCCESS')
    if (updated.code !== 'SUCCESS') throw new Error(updated.message)
    expect(updated.data.name).toBe('Updated workspace launch')

    const removed = await projectsApi.remove(created.data.id)
    expect(removed).toMatchObject({
      code: 'SUCCESS',
      data: { id: created.data.id },
    })

    const missing = await projectsApi.get(created.data.id)
    expect(missing).toMatchObject({
      code: 'NOT_FOUND',
      data: null,
    })
  })

  it('advances tasks on a fixed schedule and cascades project deletion', async () => {
    const createdProject = await projectsApi.create(projectInput)
    if (createdProject.code !== 'SUCCESS') throw new Error(createdProject.message)

    const createdTask = await tasksApi.create(createdProject.data.id)
    expect(createdTask).toMatchObject({
      code: 'SUCCESS',
      data: {
        status: 'queued',
        stage: 'validating',
      },
    })
    if (createdTask.code !== 'SUCCESS') throw new Error(createdTask.message)

    const researchState = loadMockDatabase()
    const researchTask = researchState.tasks.find((task) => task.id === createdTask.data.id)
    if (!researchTask) throw new Error('Created task was not persisted.')
    researchTask.startedAt = new Date(Date.now() - 600).toISOString()
    saveMockDatabase(researchState)

    const researching = await tasksApi.get(createdTask.data.id)
    expect(researching.code).toBe('SUCCESS')
    if (researching.code !== 'SUCCESS') throw new Error(researching.message)
    expect(researching.data.stage).toBe('researching')
    expect(researching.data.executions.map((execution) => execution.stage)).toEqual([
      'validating',
      'researching',
    ])

    const completedState = loadMockDatabase()
    const completedTask = completedState.tasks.find((task) => task.id === createdTask.data.id)
    if (!completedTask) throw new Error('Created task was not persisted.')
    completedTask.startedAt = new Date(Date.now() - 3_600).toISOString()
    saveMockDatabase(completedState)

    const completed = await tasksApi.get(createdTask.data.id)
    expect(completed.code).toBe('SUCCESS')
    if (completed.code !== 'SUCCESS') throw new Error(completed.message)
    expect(completed.data.status).toBe('generated')
    expect(completed.data.progress).toBe(100)
    expect(completed.data.executions).toHaveLength(4)

    const project = await projectsApi.get(createdProject.data.id)
    expect(project.code).toBe('SUCCESS')
    if (project.code !== 'SUCCESS') throw new Error(project.message)
    expect(project.data.status).toBe('generated')
    expect(project.data.result).not.toBeNull()
    expect(project.data.result?.app).toMatchObject({
      kind: 'generic-landing',
      title: 'Workspace launch',
    })

    const history = await historyApi.listByProject(createdProject.data.id)
    expect(history.code).toBe('SUCCESS')
    if (history.code !== 'SUCCESS') throw new Error(history.message)
    expect(history.data.map((entry) => entry.action)).toEqual(
      expect.arrayContaining(['created', 'task_started', 'task_updated', 'task_completed']),
    )

    const removed = await projectsApi.remove(createdProject.data.id)
    expect(removed.code).toBe('SUCCESS')
    const state = loadMockDatabase()
    expect(state.tasks.some((task) => task.projectId === createdProject.data.id)).toBe(false)
    expect(state.executions.some((execution) => execution.projectId === createdProject.data.id)).toBe(false)
    expect(state.history.some((entry) => entry.projectId === createdProject.data.id)).toBe(false)
  })

  it('exports and resets the complete demo database', async () => {
    const exported = await demoApi.export()
    expect(exported.code).toBe('SUCCESS')
    if (exported.code !== 'SUCCESS') throw new Error(exported.message)
    expect(exported.data).toMatchObject({
      version: 1,
      projects: expect.any(Array),
      tasks: expect.any(Array),
      executions: expect.any(Array),
      history: expect.any(Array),
    })

    saveMockDatabase({
      version: 1,
      projects: [],
      tasks: [],
      executions: [],
      history: [],
    })

    const reset = await demoApi.reset()
    expect(reset.code).toBe('SUCCESS')
    if (reset.code !== 'SUCCESS') throw new Error(reset.message)
    expect(reset.data.projects).toHaveLength(1)
    expect(JSON.parse(window.localStorage.getItem(DATABASE_STORAGE_KEY) ?? '{}')).toMatchObject({
      version: 1,
    })
  })

  it('rejects responses whose data does not match the endpoint schema', async () => {
    mockApiServer.use(http.get('/api/agents', () => HttpResponse.json(createApiSuccess({ invalid: true }))))

    const response = await agentsApi.list()
    expect(response).toMatchObject({
      code: 'INVALID_RESPONSE',
      data: null,
    })
  })

  it('rejects malformed failure envelopes and success envelopes with transport errors', async () => {
    mockApiServer.use(
      http.get('/api/agents', () =>
        HttpResponse.json({
          code: 'NOT_FOUND',
          message: 'Agent was not found.',
          data: { id: 'not-null' },
          timestamp: Date.now(),
        }),
      ),
    )
    const invalidFailure = await agentsApi.list()
    expect(invalidFailure).toMatchObject({
      code: 'INVALID_RESPONSE',
      data: null,
    })

    mockApiServer.use(
      http.get('/api/agents', () =>
        HttpResponse.json(createApiSuccess([]), {
          status: 500,
          statusText: 'Server error',
        }),
      ),
    )
    const invalidTransport = await agentsApi.list()
    expect(invalidTransport).toMatchObject({
      code: 'INTERNAL_ERROR',
      data: null,
    })
  })

  it('normalizes malformed responses and transport failures', async () => {
    mockApiServer.use(http.get('/api/agents', () => HttpResponse.text('not json')))
    const malformed = await agentsApi.list()
    expect(malformed).toMatchObject({
      code: 'INVALID_RESPONSE',
      data: null,
    })

    mockApiServer.use(
      http.get('/api/agents', () => new HttpResponse(null, { status: 500, statusText: 'Server error' })),
    )
    const serverFailure = await agentsApi.list()
    expect(serverFailure).toMatchObject({
      code: 'INTERNAL_ERROR',
      message: 'Server error',
      data: null,
    })

    mockApiServer.use(http.get('/api/agents', () => HttpResponse.error()))
    const networkFailure = await agentsApi.list()
    expect(networkFailure).toMatchObject({
      code: 'NETWORK_ERROR',
      data: null,
    })
  })

  it('returns a stable validation error before sending invalid requests', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
    const emptyName = await projectsApi.create({
      ...projectInput,
      name: '',
    })
    const extraField = await projectsApi.create({
      ...projectInput,
      unsupported: 'not part of the contract',
    } as ProjectInput)
    const blankAgent = await projectsApi.create({
      ...projectInput,
      agents: [' '],
    })
    const blankId = await agentsApi.get(' ')

    expect(emptyName).toMatchObject({
      code: 'VALIDATION_ERROR',
      data: null,
    })
    expect(extraField).toMatchObject({
      code: 'VALIDATION_ERROR',
      data: null,
    })
    expect(blankAgent).toMatchObject({
      code: 'VALIDATION_ERROR',
      data: null,
    })
    expect(blankId).toMatchObject({
      code: 'VALIDATION_ERROR',
      data: null,
    })
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('blocks real mode without a base URL and never falls back to mock', async () => {
    configureApiRuntime('real', '')
    const fetchSpy = vi.spyOn(globalThis, 'fetch')

    const response = await agentsApi.list()
    expect(response).toMatchObject({
      code: 'API_MODE_ERROR',
      data: null,
    })
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('aborts in-flight requests when the API mode changes', async () => {
    mockApiServer.use(
      http.get('/api/agents', async () => {
        await delay(1_000)
        return HttpResponse.json(createApiSuccess([]))
      }),
    )

    const pending = agentsApi.list()
    configureApiRuntime('real', 'https://api.example.test')
    const response = await pending

    expect(response).toMatchObject({
      code: 'API_MODE_ERROR',
      data: null,
    })
  })

  it('classifies caller cancellation separately from runtime changes', async () => {
    mockApiServer.use(
      http.get('/api/agents', async () => {
        await delay(1_000)
        return HttpResponse.json(createApiSuccess([]))
      }),
    )
    const controller = new AbortController()

    const pending = agentsApi.list(controller.signal)
    controller.abort()
    const response = await pending

    expect(response).toMatchObject({
      code: 'NETWORK_ERROR',
      message: 'Request was cancelled by the caller.',
      data: null,
    })
  })

  it('handles signals that are already aborted and request timeouts', async () => {
    const alreadyAborted = new AbortController()
    alreadyAborted.abort()

    const cancelled = await agentsApi.list(alreadyAborted.signal)
    expect(cancelled).toMatchObject({
      code: 'NETWORK_ERROR',
      message: 'Request was cancelled by the caller.',
      data: null,
    })

    mockApiServer.use(
      http.get('/api/agents', async () => {
        await delay(250)
        return HttpResponse.json(createApiSuccess([]))
      }),
    )
    const timedOut = await apiRequest('/api/agents', {
      schema: agentListSchema,
      timeoutMs: 20,
    })
    expect(timedOut).toMatchObject({
      code: 'NETWORK_ERROR',
      message: 'Request timed out.',
      data: null,
    })
  })

  it('rejects a second active task for the same project', async () => {
    const createdProject = await projectsApi.create(projectInput)
    if (createdProject.code !== 'SUCCESS') throw new Error(createdProject.message)

    const firstTask = await tasksApi.create(createdProject.data.id)
    expect(firstTask.code).toBe('SUCCESS')

    const conflictingTask = await tasksApi.create(createdProject.data.id)
    expect(conflictingTask).toMatchObject({
      code: 'CONFLICT',
      data: null,
    })
  })

  it('switches runtime modes through the worker-aware entry point', async () => {
    const realRuntime = await switchApiRuntime('real', 'https://api.example.test')
    expect(realRuntime).toMatchObject({
      mode: 'real',
      source: 'real',
      baseUrl: 'https://api.example.test',
      status: 'ready',
      error: null,
    })

    const mockRuntime = await switchApiRuntime('mock')
    expect(mockRuntime).toMatchObject({
      mode: 'mock',
      source: 'mock',
      status: 'ready',
      error: null,
    })
  })

  it('keeps mock requests inside the deployed application base path', () => {
    expect(mockApiPath('/api/agents', '/atoms-clone-demo/')).toBe('/atoms-clone-demo/api/agents')
    expect(mockApiPath('/api/tasks', '/')).toBe('/api/tasks')
    expect(
      resolveRequestUrl('/api/agents', {
        mode: 'mock',
        baseUrl: '',
        source: 'mock',
        error: null,
      }),
    ).toBe(mockApiPath('/api/agents'))
    expect(
      resolveRequestUrl('/api/agents', {
        mode: 'real',
        baseUrl: 'https://api.example.test',
        source: 'real',
        error: null,
      }),
    ).toBe('https://api.example.test/api/agents')
  })

  it('normalizes real API configuration', () => {
    expect(
      resolveApiConfig({
        VITE_API_MODE: 'real',
        VITE_API_BASE_URL: 'https://api.example.test/',
      }),
    ).toMatchObject({
      mode: 'real',
      source: 'real',
      baseUrl: 'https://api.example.test',
      error: null,
    })
    expect(
      resolveApiConfig({
        VITE_API_MODE: 'invalid',
        VITE_API_BASE_URL: 'https://api.example.test',
      }).error,
    ).toMatchObject({ code: 'API_MODE_ERROR' })
  })
})
