import { describe, expect, it } from 'vitest'
import type { MockDatabaseState, Task } from '../../src/types/api'
import { createDefaultDatabaseState } from '../../src/mocks/api/fixtures'
import { advanceTask, taskCompletionMs } from '../../src/mocks/api/task-machine'

function createTaskState(): MockDatabaseState {
  const state = createDefaultDatabaseState()
  const project = state.projects[0]
  project.agents = [
    'team-leader',
    'research-agent',
    'product-manager-agent',
    'architect-agent',
    'engineer-agent',
    'seo-agent',
  ]

  state.tasks = []
  state.executions = []
  state.history = []
  state.tasks.push({
    id: 'task-fixed',
    projectId: project.id,
    status: 'queued',
    stage: 'validating',
    progress: 0,
    startedAt: '2026-12-08T00:00:00.000Z',
    completedAt: null,
    updatedAt: '2026-12-08T00:00:00.000Z',
    executions: [],
  })

  return state
}

describe('mock task state machine', () => {
  it('uses fixed 600ms milestones instead of random progress', () => {
    const state = createTaskState()
    const startedAt = Date.parse('2026-12-08T00:00:00.000Z')

    expect(advanceTask(state, 'task-fixed', startedAt)).toMatchObject({
      status: 'running',
      stage: 'validating',
      progress: 0,
    })
    expect(advanceTask(state, 'task-fixed', startedAt + 599).stage).toBe('validating')
    expect(advanceTask(state, 'task-fixed', startedAt + 600).stage).toBe('researching')
    expect(advanceTask(state, 'task-fixed', startedAt + 1_200).stage).toBe('planning')
    expect(advanceTask(state, 'task-fixed', startedAt + 1_800).stage).toBe('designing')
    expect(advanceTask(state, 'task-fixed', startedAt + 2_400).stage).toBe('coding')
    expect(advanceTask(state, 'task-fixed', startedAt + 3_000).stage).toBe('reviewing')
  })

  it('completes once, syncs project data, and records stable history', () => {
    const state = createTaskState()
    const startedAt = Date.parse('2026-12-08T00:00:00.000Z')
    const completionMs = taskCompletionMs(state.projects[0]!)
    const completed = advanceTask(state, 'task-fixed', startedAt + completionMs)
    const historyCount = state.history.length

    expect(completed).toMatchObject({
      status: 'generated',
      stage: 'generated',
      progress: 100,
      completedAt: '2026-12-08T00:00:03.600Z',
    })
    expect(completed.executions).toHaveLength(7)
    expect(state.executions).toHaveLength(7)
    expect(state.projects[0].status).toBe('generated')
    expect(state.projects[0].result).not.toBeNull()
    expect(state.projects[0].result?.app).toMatchObject({
      kind: 'todo',
      title: 'Launch week tasks',
    })
    expect(state.projects[0].logs).toHaveLength(7)
    expect(state.history.map((entry) => entry.action)).toEqual(['task_completed'])

    advanceTask(state, 'task-fixed', startedAt + completionMs + 1_000)
    expect(state.history).toHaveLength(historyCount)
  })

  it('derives event count and completion time from the selected agents', () => {
    const state = createTaskState()
    const project = state.projects[0]!
    project.agents = ['team-leader', 'engineer-agent']

    expect(taskCompletionMs(project)).toBe(1_200)

    const completed = advanceTask(state, 'task-fixed', Date.parse('2026-12-08T00:00:00.000Z') + 1_200)
    expect(completed.executions.map((execution) => execution.agentId)).toEqual([
      'team-leader',
      'engineer-agent',
      'team-leader',
    ])
  })

  it('keeps failed tasks stable', () => {
    const state = createTaskState()
    const task = state.tasks[0] as Task
    task.status = 'failed'
    task.stage = 'failed'
    task.progress = 67

    expect(advanceTask(state, task.id, Date.parse('2026-12-09T00:00:00.000Z'))).toBe(task)
    expect(state.history).toHaveLength(0)
  })
})
