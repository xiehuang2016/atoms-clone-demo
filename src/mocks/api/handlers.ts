import { http } from 'msw'
import type { MockDatabaseState, Project, ProjectHistoryEntry, Task } from '../../types/api'
import { projectInputSchema, taskCreateSchema } from '../../services/api/schemas'
import { mockApiPath } from '../../services/api/paths'
import { loadMockDatabase, resetMockDatabase, saveMockDatabase, updateMockDatabase } from './database'
import { AGENT_FIXTURES, createMockId } from './fixtures'
import { failureResponse, readJsonBody, runHandler, successResponse } from './http'
import { advanceTask } from './task-machine'
import { buildGenerationBlueprint } from './generation-blueprint'

function apiRoute(path: string): string {
  return mockApiPath(path)
}

function nowIso(): string {
  return new Date().toISOString()
}

function sortProjects(projects: Project[]): Project[] {
  return [...projects].sort((left, right) => right.updatedAt.localeCompare(left.updatedAt))
}

function appendHistory(
  state: MockDatabaseState,
  projectId: string,
  action: ProjectHistoryEntry['action'],
  message: string,
): void {
  state.history.push({
    id: createMockId('history'),
    projectId,
    action,
    message,
    createdAt: nowIso(),
  })
}

function pathParam(value: string | readonly string[] | undefined): string {
  return typeof value === 'string' ? value : (value?.[0] ?? '')
}

function syncExecutions(state: MockDatabaseState): MockDatabaseState {
  state.executions = state.tasks.flatMap((task) => task.executions)
  return state
}

export const handlers = [
  http.get(apiRoute('/api/agents'), () => runHandler(() => successResponse(AGENT_FIXTURES))),

  http.get(apiRoute('/api/agents/:id'), ({ params }) =>
    runHandler(() => {
      const id = pathParam(params.id)
      const agent = AGENT_FIXTURES.find((item) => item.id === id)
      return agent ? successResponse(agent) : failureResponse('NOT_FOUND', `Agent ${id} was not found.`)
    }),
  ),

  http.get(apiRoute('/api/projects'), () =>
    runHandler(() => {
      const state = loadMockDatabase()
      return successResponse(sortProjects(state.projects))
    }),
  ),

  http.get(apiRoute('/api/projects/:id'), ({ params }) =>
    runHandler(() => {
      const id = pathParam(params.id)
      const project = loadMockDatabase().projects.find((item) => item.id === id)
      return project ? successResponse(project) : failureResponse('NOT_FOUND', `Project ${id} was not found.`)
    }),
  ),

  http.post(apiRoute('/api/projects'), async ({ request }) =>
    runHandler(async () => {
      const parsed = await readJsonBody(request, projectInputSchema)
      if (!parsed.success) return parsed.response

      const timestamp = nowIso()
      const project: Project = {
        id: createMockId('project'),
        ...parsed.data,
        status: 'draft',
        createdAt: timestamp,
        updatedAt: timestamp,
        logs: [],
        result: null,
      }

      const state = loadMockDatabase()
      state.projects.unshift(project)
      appendHistory(state, project.id, 'created', 'Project was created.')
      saveMockDatabase(state)
      return successResponse(project, 201)
    }),
  ),

  http.put(apiRoute('/api/projects/:id'), async ({ params, request }) =>
    runHandler(async () => {
      const id = pathParam(params.id)
      const parsed = await readJsonBody(request, projectInputSchema)
      if (!parsed.success) return parsed.response

      const state = loadMockDatabase()
      const project = state.projects.find((item) => item.id === id)
      if (!project) {
        return failureResponse('NOT_FOUND', `Project ${id} was not found.`)
      }

      Object.assign(project, parsed.data, { updatedAt: nowIso() })
      if (project.result) {
        const blueprint = buildGenerationBlueprint(project)
        project.result = {
          summary: blueprint.summary,
          sections: blueprint.sections,
          techStack: blueprint.techStack,
          app: blueprint.app,
        }
      }
      appendHistory(state, project.id, 'saved', 'Project details were saved.')
      saveMockDatabase(state)
      return successResponse(project)
    }),
  ),

  http.delete(apiRoute('/api/projects/:id'), ({ params }) =>
    runHandler(() => {
      const id = pathParam(params.id)
      const state = loadMockDatabase()
      const projectExists = state.projects.some((item) => item.id === id)
      if (!projectExists) {
        return failureResponse('NOT_FOUND', `Project ${id} was not found.`)
      }

      state.projects = state.projects.filter((item) => item.id !== id)
      state.tasks = state.tasks.filter((item) => item.projectId !== id)
      state.executions = state.executions.filter((item) => item.projectId !== id)
      state.history = state.history.filter((item) => item.projectId !== id)
      saveMockDatabase(syncExecutions(state))
      return successResponse({ id })
    }),
  ),

  http.post(apiRoute('/api/tasks'), async ({ request }) =>
    runHandler(async () => {
      const parsed = await readJsonBody(request, taskCreateSchema)
      if (!parsed.success) return parsed.response

      const state = loadMockDatabase()
      const project = state.projects.find((item) => item.id === parsed.data.projectId)
      if (!project) {
        return failureResponse('NOT_FOUND', `Project ${parsed.data.projectId} was not found.`)
      }

      const activeTask = state.tasks.find(
        (task) => task.projectId === project.id && (task.status === 'queued' || task.status === 'running'),
      )
      if (activeTask) {
        return failureResponse('CONFLICT', `Project ${project.id} already has an active task.`)
      }

      const timestamp = nowIso()
      const task: Task = {
        id: createMockId('task'),
        projectId: project.id,
        status: 'queued',
        stage: 'validating',
        progress: 0,
        startedAt: timestamp,
        completedAt: null,
        updatedAt: timestamp,
        executions: [],
      }

      project.status = 'running'
      project.result = null
      project.updatedAt = timestamp
      state.tasks.unshift(task)
      appendHistory(state, project.id, 'task_started', 'Mock agent task started.')
      saveMockDatabase(state)
      return successResponse(task, 201)
    }),
  ),

  http.get(apiRoute('/api/tasks/:id'), ({ params }) =>
    runHandler(() => {
      const id = pathParam(params.id)
      let selectedTask: Task | null = null

      updateMockDatabase((state) => {
        const existing = state.tasks.find((item) => item.id === id)
        if (!existing) return
        selectedTask = advanceTask(state, id)
      })

      return selectedTask
        ? successResponse(selectedTask)
        : failureResponse('NOT_FOUND', `Task ${id} was not found.`)
    }),
  ),

  http.get(apiRoute('/api/projects/:id/tasks'), ({ params }) =>
    runHandler(() => {
      const projectId = pathParam(params.id)
      let projectTasks: Task[] = []

      updateMockDatabase((state) => {
        const project = state.projects.find((item) => item.id === projectId)
        if (!project) return

        for (const task of state.tasks.filter((item) => item.projectId === projectId)) {
          advanceTask(state, task.id)
        }
        projectTasks = state.tasks
          .filter((item) => item.projectId === projectId)
          .sort((left, right) => right.startedAt.localeCompare(left.startedAt))
      })

      const exists = loadMockDatabase().projects.some((item) => item.id === projectId)
      return exists
        ? successResponse(projectTasks)
        : failureResponse('NOT_FOUND', `Project ${projectId} was not found.`)
    }),
  ),

  http.get(apiRoute('/api/projects/:id/history'), ({ params }) =>
    runHandler(() => {
      const projectId = pathParam(params.id)
      const state = loadMockDatabase()
      const exists = state.projects.some((item) => item.id === projectId)
      if (!exists) {
        return failureResponse('NOT_FOUND', `Project ${projectId} was not found.`)
      }

      const entries = state.history
        .filter((item) => item.projectId === projectId)
        .sort((left, right) => left.createdAt.localeCompare(right.createdAt))
      return successResponse(entries)
    }),
  ),

  http.post(apiRoute('/api/demo/reset'), () => runHandler(() => successResponse(resetMockDatabase()))),

  http.get(apiRoute('/api/demo/export'), () => runHandler(() => successResponse(loadMockDatabase()))),
]
