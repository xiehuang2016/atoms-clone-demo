import { beforeEach, describe, expect, it } from 'vitest'
import { useBuilderStore } from '../../src/stores/builder-store'
import type { Task } from '../../src/types/api'
import type { Project } from '../../src/types/builder'

const project: Project = {
  id: 'project-store',
  name: 'Store project',
  prompt: 'Build a focused store test workspace for a small product team.',
  projectType: 'web',
  buildMode: 'prototype',
  agents: ['research-agent'],
  status: 'running',
  createdAt: '2026-12-08T10:00:00.000Z',
  updatedAt: '2026-12-08T10:00:00.000Z',
  logs: [],
  result: null,
}

const task: Task = {
  id: 'task-store',
  projectId: project.id,
  status: 'running',
  stage: 'researching',
  progress: 17,
  startedAt: '2026-12-08T10:00:00.000Z',
  completedAt: null,
  updatedAt: '2026-12-08T10:00:00.600Z',
  executions: [],
}

describe('Builder store', () => {
  beforeEach(() => {
    useBuilderStore.getState().reset()
  })

  it('keeps project, task and execution state together', () => {
    useBuilderStore.setState({
      project,
      task,
      status: task.stage,
      progress: task.progress,
      isSubmitting: true,
    })

    expect(useBuilderStore.getState()).toMatchObject({
      project: { id: project.id },
      task: { id: task.id },
      status: 'researching',
      progress: 17,
      error: null,
      isSubmitting: true,
    })

    useBuilderStore.setState({
      status: 'generated',
      progress: 100,
      isSubmitting: false,
    })

    expect(useBuilderStore.getState()).toMatchObject({
      project: { id: project.id },
      task: { id: task.id },
      status: 'generated',
      progress: 100,
      isSubmitting: false,
    })
  })

  it('resets transient state without retaining errors or progress', () => {
    useBuilderStore.setState({
      project,
      task,
      status: 'failed',
      progress: 67,
      error: 'Task failed.',
      isSubmitting: false,
    })

    useBuilderStore.getState().reset()

    expect(useBuilderStore.getState()).toMatchObject({
      project: null,
      task: null,
      status: 'idle',
      progress: 0,
      error: null,
      isSubmitting: false,
    })
  })
})
