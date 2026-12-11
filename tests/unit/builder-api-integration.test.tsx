import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import BuilderPage from '../../src/features/builder/builder-page'
import ProjectDetailPage from '../../src/features/builder/project-detail-page'
import { useBuilderStore } from '../../src/stores/builder-store'
import type { Agent, Project, Task } from '../../src/types/api'

const apiMocks = vi.hoisted(() => ({
  agentsList: vi.fn(),
  demoExport: vi.fn(),
  projectsCreate: vi.fn(),
  projectsGet: vi.fn(),
  projectsList: vi.fn(),
  projectsUpdate: vi.fn(),
  tasksCreate: vi.fn(),
  tasksGet: vi.fn(),
  tasksListByProject: vi.fn(),
  historyListByProject: vi.fn(),
}))

vi.mock('../../src/services/api', () => ({
  agentsApi: { list: apiMocks.agentsList },
  createApiConfig: (mode: 'mock' | 'real', baseUrl = '') => ({
    mode,
    baseUrl,
    source: mode,
    error: null,
  }),
  demoApi: { export: apiMocks.demoExport },
  getApiRuntimeState: () => ({
    mode: 'mock',
    baseUrl: '',
    source: 'mock',
    status: 'ready',
    error: null,
  }),
  historyApi: { listByProject: apiMocks.historyListByProject },
  initializeApiRuntime: vi.fn().mockResolvedValue({
    mode: 'mock',
    baseUrl: '',
    source: 'mock',
    status: 'ready',
    error: null,
  }),
  projectsApi: {
    create: apiMocks.projectsCreate,
    get: apiMocks.projectsGet,
    list: apiMocks.projectsList,
    update: apiMocks.projectsUpdate,
  },
  subscribeApiRuntime: () => () => {},
  tasksApi: {
    create: apiMocks.tasksCreate,
    get: apiMocks.tasksGet,
    listByProject: apiMocks.tasksListByProject,
  },
}))

const agents: Agent[] = [
  {
    id: 'team-leader',
    name: 'Team Leader',
    role: 'Coordination',
    description: 'Coordinates the workflow.',
    capabilities: ['Planning'],
  },
  {
    id: 'research-agent',
    name: 'Researcher',
    role: 'Discovery',
    description: 'Researches the opportunity.',
    capabilities: ['Research'],
  },
]

const project: Project = {
  id: 'project-api',
  name: 'API project',
  prompt: 'Build a focused API-driven project workspace for a small product team.',
  projectType: 'web',
  buildMode: 'prototype',
  agents: ['research-agent'],
  status: 'generated',
  createdAt: '2026-12-08T08:00:00.000Z',
  updatedAt: '2026-12-08T08:00:03.600Z',
  logs: [],
  result: {
    summary: 'A generated result loaded from the API.',
    sections: [{ id: 'hero', title: 'Hero', description: 'Introduces the product.' }],
    techStack: ['React'],
  },
}

const generatedTask: Task = {
  id: 'task-api',
  projectId: project.id,
  status: 'generated',
  stage: 'generated',
  progress: 100,
  startedAt: '2026-12-08T08:00:00.000Z',
  completedAt: '2026-12-08T08:00:03.600Z',
  updatedAt: '2026-12-08T08:00:03.600Z',
  executions: [
    {
      id: 'execution-api',
      taskId: 'task-api',
      projectId: project.id,
      agentId: 'research-agent',
      stage: 'generated',
      message: 'Generated from the Task API.',
      progress: 100,
      createdAt: '2026-12-08T08:00:03.600Z',
    },
  ],
}

function success<TData>(data: TData) {
  return { code: 'SUCCESS' as const, message: 'success', data, timestamp: Date.now() }
}

describe('Builder API integration', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    useBuilderStore.getState().reset()
    apiMocks.agentsList.mockResolvedValue(success(agents))
    apiMocks.projectsCreate.mockResolvedValue(
      success({ ...project, status: 'draft', result: null, logs: [] }),
    )
    apiMocks.tasksCreate.mockResolvedValue(
      success({ ...generatedTask, status: 'queued', stage: 'validating', progress: 0, executions: [] }),
    )
    apiMocks.tasksGet.mockResolvedValue(success(generatedTask))
    apiMocks.projectsGet.mockResolvedValue(success(project))
    apiMocks.projectsList.mockResolvedValue(success([project]))
    apiMocks.projectsUpdate.mockResolvedValue(success(project))
  })

  it('loads agents, creates a project, polls its task and renders execution records', async () => {
    render(
      <MemoryRouter initialEntries={['/builder']}>
        <BuilderPage />
      </MemoryRouter>,
    )

    expect(await screen.findByRole('checkbox', { name: 'Researcher' })).toBeInTheDocument()
    fireEvent.change(screen.getByLabelText('Project name'), { target: { value: 'API project' } })
    fireEvent.change(screen.getByLabelText('Prompt'), {
      target: { value: 'Build a focused API-driven project workspace for a small product team.' },
    })
    fireEvent.click(screen.getByRole('checkbox', { name: 'Researcher' }))
    fireEvent.click(screen.getByRole('button', { name: 'Submit task' }))

    await waitFor(() => {
      expect(apiMocks.projectsCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'API project',
          agents: ['research-agent'],
        }),
      )
      expect(apiMocks.tasksCreate).toHaveBeenCalledWith('project-api')
      expect(apiMocks.tasksGet).toHaveBeenCalledWith('task-api', expect.any(AbortSignal))
    })

    expect(await screen.findByText('Status: generated')).toBeInTheDocument()
    expect(screen.getByText('Generated from the Task API.')).toBeInTheDocument()
    expect(screen.getByText('Task task-api · 1 execution record')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Recent project history' })).toBeInTheDocument()
    expect(await screen.findByRole('link', { name: 'View details for API project' })).toHaveAttribute(
      'href',
      '/builder/history/project-api',
    )
  })

  it('loads project details from Project, Task and History APIs', async () => {
    apiMocks.projectsGet.mockResolvedValue(success(project))
    apiMocks.tasksListByProject.mockResolvedValue(success([generatedTask]))
    apiMocks.historyListByProject.mockResolvedValue(
      success([
        {
          id: 'history-api',
          projectId: project.id,
          action: 'task_completed',
          message: 'The task completed through the API.',
          createdAt: '2026-12-08T08:00:03.600Z',
        },
      ]),
    )

    render(
      <MemoryRouter initialEntries={['/builder/history/project-api']}>
        <Routes>
          <Route path="/builder/history/:projectId" element={<ProjectDetailPage />} />
        </Routes>
      </MemoryRouter>,
    )

    expect(await screen.findByRole('heading', { name: 'API project' })).toBeInTheDocument()
    expect(screen.getByText('Generated from the Task API.')).toBeInTheDocument()
    expect(screen.getByText('The task completed through the API.')).toBeInTheDocument()
  })

  it('saves the current form and creates a revision under the same project id', async () => {
    apiMocks.tasksListByProject.mockResolvedValue(success([generatedTask]))
    const updatedProject: Project = {
      ...project,
      name: 'Revised API project',
      prompt: 'Add category filters to the API-driven project without losing saved records.',
    }
    apiMocks.projectsUpdate.mockResolvedValue(success(updatedProject))

    render(
      <MemoryRouter initialEntries={['/builder?project=project-api']}>
        <BuilderPage />
      </MemoryRouter>,
    )

    expect(await screen.findByRole('button', { name: 'Generate revision' })).toBeInTheDocument()
    fireEvent.change(screen.getByLabelText('Project name'), {
      target: { value: 'Revised API project' },
    })
    fireEvent.change(screen.getByLabelText('Prompt'), {
      target: { value: 'Add category filters to the API-driven project without losing saved records.' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Save project' }))

    await waitFor(() => {
      expect(apiMocks.projectsUpdate).toHaveBeenCalledWith(
        'project-api',
        expect.objectContaining({
          name: 'Revised API project',
          prompt: expect.stringContaining('category filters'),
        }),
      )
    })

    fireEvent.click(screen.getByRole('button', { name: 'Generate revision' }))
    await waitFor(() => {
      expect(apiMocks.projectsUpdate).toHaveBeenCalledTimes(2)
      expect(apiMocks.projectsCreate).not.toHaveBeenCalled()
      expect(apiMocks.tasksCreate).toHaveBeenCalledWith('project-api')
    })
  })
})
