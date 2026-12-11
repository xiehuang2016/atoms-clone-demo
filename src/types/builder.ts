// AI Builder 领域模型：Mock 执行与持久化共用同一套类型契约。
export type ProjectType = 'web' | 'app'
export type BuildMode = 'prototype' | 'production'
export type ProjectStatus = 'draft' | 'running' | 'generated' | 'failed'
export type AgentRunStage =
  | 'idle'
  | 'validating'
  | 'running'
  | 'researching'
  | 'planning'
  | 'designing'
  | 'coding'
  | 'reviewing'
  | 'generated'
  | 'failed'

export type AgentLogEntry = {
  id: string
  agentId: string
  stage: AgentRunStage
  message: string
  createdAt: string
}

export type GeneratedAppKind = 'todo' | 'expense-report' | 'game-2048' | 'generic-landing'

export type GeneratedAppFeature = {
  id: string
  label: string
  description: string
}

export type GeneratedAppSpec = {
  kind: GeneratedAppKind
  title: string
  subtitle: string
  confidence: number
  features: GeneratedAppFeature[]
  theme: {
    mode: 'light' | 'dark'
    accent: string
    background: string
    surface: string
    text: string
  }
}

export type ProjectResult = {
  summary: string
  sections: Array<{ id: string; title: string; description: string }>
  techStack: string[]
  app?: GeneratedAppSpec
}

export type Project = {
  id: string
  name: string
  prompt: string
  projectType: ProjectType
  buildMode: BuildMode
  agents: string[]
  status: ProjectStatus
  createdAt: string
  updatedAt: string
  logs: AgentLogEntry[]
  result: ProjectResult | null
}

export type ProjectInput = {
  name: string
  prompt: string
  projectType: ProjectType
  buildMode: BuildMode
  agents: string[]
}

export type AgentRuntimeEvent = {
  stage: AgentRunStage
  agentId: string
  message: string
  progress: number
}
