import type { AgentLogEntry, AgentRunStage, Project, ProjectResult } from './builder'

export type { AgentLogEntry, AgentRunStage, Project, ProjectInput, ProjectResult } from './builder'

// 统一 API 协议：HTTP 状态只表达传输结果，业务结果由 code 表达。
export type ApiErrorCode =
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'INVALID_RESPONSE'
  | 'NETWORK_ERROR'
  | 'API_MODE_ERROR'
  | 'INTERNAL_ERROR'

export type ApiSuccess<TData> = {
  code: 'SUCCESS'
  message: string
  data: TData
  timestamp: number
}

export type ApiFailure = {
  code: ApiErrorCode
  message: string
  data: null
  timestamp: number
}

export type ApiResponse<TData> = ApiSuccess<TData> | ApiFailure

export type Agent = {
  id: string
  name: string
  role: string
  description: string
  capabilities: string[]
}

export type TaskStatus = 'queued' | 'running' | 'generated' | 'failed'

export type AgentExecutionRecord = {
  id: string
  taskId: string
  projectId: string
  agentId: string
  stage: AgentRunStage
  message: string
  progress: number
  createdAt: string
}

export type Task = {
  id: string
  projectId: string
  status: TaskStatus
  stage: AgentRunStage
  progress: number
  startedAt: string
  completedAt: string | null
  updatedAt: string
  executions: AgentExecutionRecord[]
}

export type ProjectHistoryAction =
  | 'created'
  | 'task_started'
  | 'task_updated'
  | 'task_completed'
  | 'saved'
  | 'deleted'

export type ProjectHistoryEntry = {
  id: string
  projectId: string
  action: ProjectHistoryAction
  message: string
  createdAt: string
}

export type MockDatabaseState = {
  version: 1
  projects: Project[]
  tasks: Task[]
  executions: AgentExecutionRecord[]
  history: ProjectHistoryEntry[]
}

export type ApiMode = 'mock' | 'real'

export type ApiConfig = {
  mode: ApiMode
  baseUrl: string
  source: 'mock' | 'real'
  error: ApiFailure | null
}

export type ApiRuntimeState = ApiConfig & {
  status: 'idle' | 'starting' | 'ready' | 'error'
}

export type ProjectTaskTransition = {
  task: Task
  project: Project
  logs: AgentLogEntry[]
  result: ProjectResult | null
}
