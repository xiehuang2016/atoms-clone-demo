import type { AgentExecutionRecord, MockDatabaseState, ProjectHistoryEntry, Task } from '../../types/api'
import type { AgentLogEntry, Project, ProjectResult } from '../../types/builder'
import { buildGenerationBlueprint, type GenerationBlueprint } from './generation-blueprint'

export const TASK_STAGE_INTERVAL_MS = 600

function createId(prefix: string): string {
  const randomId =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2)
  return `${prefix}-${randomId}`
}

function blueprintForProject(project: Project): GenerationBlueprint {
  return buildGenerationBlueprint(project)
}

export function taskCompletionMs(project: Project): number {
  return Math.max(0, blueprintForProject(project).events.length - 1) * TASK_STAGE_INTERVAL_MS
}

function buildExecutionRecords(task: Task, project: Project, nowMs: number): AgentExecutionRecord[] {
  const startedAt = Date.parse(task.startedAt)
  const elapsedMs = Math.max(0, nowMs - startedAt)
  const blueprint = blueprintForProject(project)
  const completedEventCount = Math.floor(elapsedMs / TASK_STAGE_INTERVAL_MS) + 1
  const visibleEvents = blueprint.events.slice(0, Math.min(blueprint.events.length, completedEventCount))
  const lastEventIndex = Math.max(1, blueprint.events.length - 1)

  return visibleEvents.map((event, index) => ({
    id: `${task.id}-execution-${index + 1}`,
    taskId: task.id,
    projectId: task.projectId,
    agentId: event.agentId,
    stage: event.stage,
    message: event.message,
    progress: Math.round((index / lastEventIndex) * 100),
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
  const blueprint = blueprintForProject(project)

  return {
    summary: blueprint.summary,
    sections: blueprint.sections,
    techStack: blueprint.techStack,
    app: blueprint.app,
  }
}

export function advanceTask(state: MockDatabaseState, taskId: string, nowMs = Date.now()): Task {
  const task = state.tasks.find((item) => item.id === taskId)
  if (!task) {
    throw new Error(`Task ${taskId} was not found.`)
  }

  if (task.status === 'failed') {
    return task
  }

  const project = state.projects.find((item) => item.id === task.projectId)
  if (!project) {
    throw new Error(`Project ${task.projectId} was not found.`)
  }

  const previousStage = task.stage
  const executions = buildExecutionRecords(task, project, nowMs)
  const latestExecution = executions.at(-1)
  if (!latestExecution) {
    throw new Error(`Task ${task.id} did not produce an execution record.`)
  }

  const completed = latestExecution.stage === 'generated'
  const startedAt = Date.parse(task.startedAt)
  const visibleDuration = (executions.length - 1) * TASK_STAGE_INTERVAL_MS
  const updatedAt = new Date(startedAt + visibleDuration).toISOString()

  task.status = completed ? 'generated' : 'running'
  task.stage = latestExecution.stage
  task.progress = latestExecution.progress
  task.completedAt = completed ? new Date(startedAt + taskCompletionMs(project)).toISOString() : null
  task.updatedAt = updatedAt
  task.executions = executions

  state.executions = [...state.executions.filter((execution) => execution.taskId !== task.id), ...executions]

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
