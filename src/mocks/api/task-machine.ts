import type { AgentExecutionRecord, MockDatabaseState, ProjectHistoryEntry, Task } from '../../types/api'
import type { AgentLogEntry, Project, ProjectResult } from '../../types/builder'
import { createGeneratedResult } from './fixtures'
import { getTaskStageFixtures } from './fixtures'

export const TASK_STAGE_INTERVAL_MS = 600
export const TASK_COMPLETION_MS = TASK_STAGE_INTERVAL_MS * 6

const taskStages = getTaskStageFixtures()

function createId(prefix: string): string {
  const randomId =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2)
  return `${prefix}-${randomId}`
}

function buildExecutionRecords(task: Task, nowMs: number): AgentExecutionRecord[] {
  const startedAt = Date.parse(task.startedAt)
  const elapsedMs = Math.max(0, nowMs - startedAt)
  const visibleStageCount = Math.min(6, Math.floor(elapsedMs / TASK_STAGE_INTERVAL_MS))

  return taskStages.slice(0, visibleStageCount + 1).map((stage, index) => ({
    id: `${task.id}-execution-${index + 1}`,
    taskId: task.id,
    projectId: task.projectId,
    agentId: stage.agentId,
    stage: stage.stage,
    message: stage.message,
    progress: stage.progress,
    createdAt: new Date(startedAt + index * TASK_STAGE_INTERVAL_MS).toISOString(),
  }))
}

function toProjectLogs(executions: AgentExecutionRecord[]): AgentLogEntry[] {
  return executions.map((execution) => ({
    id: execution.id,
    agentId: execution.agentId,
    stage: execution.stage,
    message: execution.message,
    createdAt: execution.createdAt,
  }))
}

function addHistory(
  state: MockDatabaseState,
  projectId: string,
  action: ProjectHistoryEntry['action'],
  message: string,
  timestamp: string,
): void {
  state.history.push({
    id: createId('history'),
    projectId,
    action,
    message,
    createdAt: timestamp,
  })
}

function resultForProject(project: Project): ProjectResult {
  return project.result ?? createGeneratedResult(project.name)
}

export function advanceTask(state: MockDatabaseState, taskId: string, nowMs = Date.now()): Task {
  const task = state.tasks.find((item) => item.id === taskId)
  if (!task) {
    throw new Error(`Task ${taskId} was not found.`)
  }

  if (task.status === 'failed') {
    return task
  }

  const previousStage = task.stage
  const executions = buildExecutionRecords(task, nowMs)
  const latestExecution = executions.at(-1) ?? taskStages[0]
  const completed = latestExecution.stage === 'generated'
  const startedAt = Date.parse(task.startedAt)
  const visibleDuration = (executions.length - 1) * TASK_STAGE_INTERVAL_MS
  const updatedAt = new Date(startedAt + visibleDuration).toISOString()

  task.status = completed ? 'generated' : 'running'
  task.stage = latestExecution.stage
  task.progress = latestExecution.progress
  task.completedAt = completed ? new Date(startedAt + TASK_COMPLETION_MS).toISOString() : null
  task.updatedAt = updatedAt
  task.executions = executions

  state.executions = [...state.executions.filter((execution) => execution.taskId !== task.id), ...executions]

  const project = state.projects.find((item) => item.id === task.projectId)
  if (!project) {
    throw new Error(`Project ${task.projectId} was not found.`)
  }

  project.status = completed ? 'generated' : 'running'
  project.logs = toProjectLogs(executions)
  project.result = completed ? resultForProject(project) : null
  project.updatedAt = updatedAt

  if (previousStage !== task.stage) {
    addHistory(
      state,
      project.id,
      completed ? 'task_completed' : 'task_updated',
      completed
        ? 'Mock agent task completed and generated a reviewable result.'
        : `Mock agent task advanced to ${task.stage}.`,
      updatedAt,
    )
  }

  return task
}
