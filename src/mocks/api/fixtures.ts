import type {
  Agent,
  AgentExecutionRecord,
  MockDatabaseState,
  ProjectHistoryEntry,
  Task,
} from '../../types/api'
import type { AgentLogEntry, Project, ProjectInput } from '../../types/builder'
import { buildGenerationBlueprint } from './generation-blueprint'

export const AGENT_FIXTURES: Agent[] = [
  {
    id: 'team-leader',
    name: 'Team Leader',
    role: 'Coordination',
    description: 'Keeps the workflow aligned and hands work to the right specialist.',
    capabilities: ['Task orchestration', 'Progress tracking', 'Quality coordination'],
  },
  {
    id: 'research-agent',
    name: 'Researcher',
    role: 'Discovery',
    description: 'Studies demand and turns broad input into a focused opportunity.',
    capabilities: ['Audience research', 'Demand signals', 'Opportunity framing'],
  },
  {
    id: 'product-manager-agent',
    name: 'Product Manager',
    role: 'Planning',
    description: 'Turns the brief into a scoped product plan and acceptance criteria.',
    capabilities: ['Scope definition', 'Prioritization', 'Acceptance criteria'],
  },
  {
    id: 'architect-agent',
    name: 'Architect',
    role: 'Structure',
    description: 'Maps the product surface, layout and interaction hierarchy.',
    capabilities: ['Information architecture', 'Interaction flow', 'System boundaries'],
  },
  {
    id: 'engineer-agent',
    name: 'Engineer',
    role: 'Implementation',
    description: 'Produces the first working interface and component structure.',
    capabilities: ['Interface generation', 'Component structure', 'Responsive layout'],
  },
  {
    id: 'seo-agent',
    name: 'SEO Analyst',
    role: 'Discoverability',
    description: 'Improves clarity, headings and search-aligned structure.',
    capabilities: ['Content clarity', 'Metadata review', 'Launch readiness'],
  },
]

const FIXTURE_STARTED_AT = '2026-01-15T08:00:00.000Z'
const FIXTURE_STAGE_INTERVAL_MS = 600

const fixtureInput: ProjectInput = {
  name: 'Launch week tasks',
  prompt:
    'Build a todo app where users add tasks, mark them complete, filter active and completed items, and keep tasks after refresh.',
  projectType: 'app',
  buildMode: 'prototype',
  agents: ['team-leader', 'research-agent', 'product-manager-agent', 'architect-agent', 'engineer-agent'],
}

const fixtureBlueprint = buildGenerationBlueprint(fixtureInput)
const fixtureCompletedAt = new Date(
  Date.parse(FIXTURE_STARTED_AT) + (fixtureBlueprint.events.length - 1) * FIXTURE_STAGE_INTERVAL_MS,
).toISOString()

const fixtureProject: Project = {
  id: 'demo-project-atoms-launch',
  ...fixtureInput,
  status: 'generated',
  createdAt: FIXTURE_STARTED_AT,
  updatedAt: fixtureCompletedAt,
  logs: [],
  result: {
    summary: fixtureBlueprint.summary,
    sections: fixtureBlueprint.sections,
    techStack: fixtureBlueprint.techStack,
    app: fixtureBlueprint.app,
  },
}

const fixtureExecutions: AgentExecutionRecord[] = fixtureBlueprint.events.map((event, index) => ({
  id: `demo-task-atoms-launch-execution-${index + 1}`,
  taskId: 'demo-task-atoms-launch',
  projectId: fixtureProject.id,
  agentId: event.agentId,
  stage: event.stage,
  message: event.message,
  progress: Math.round((index / Math.max(1, fixtureBlueprint.events.length - 1)) * 100),
  createdAt: new Date(Date.parse(FIXTURE_STARTED_AT) + index * FIXTURE_STAGE_INTERVAL_MS).toISOString(),
}))

fixtureProject.logs = fixtureExecutions.map(
  (execution): AgentLogEntry => ({
    id: execution.id,
    agentId: execution.agentId,
    stage: execution.stage,
    message: execution.message,
    createdAt: execution.createdAt,
  }),
)

const fixtureTask: Task = {
  id: 'demo-task-atoms-launch',
  projectId: fixtureProject.id,
  status: 'generated',
  stage: 'generated',
  progress: 100,
  startedAt: FIXTURE_STARTED_AT,
  completedAt: fixtureCompletedAt,
  updatedAt: fixtureCompletedAt,
  executions: fixtureExecutions,
}

const fixtureHistory: ProjectHistoryEntry[] = [
  {
    id: 'demo-history-created',
    projectId: fixtureProject.id,
    action: 'created',
    message: 'Demo project was created.',
    createdAt: FIXTURE_STARTED_AT,
  },
  {
    id: 'demo-history-task-started',
    projectId: fixtureProject.id,
    action: 'task_started',
    message: 'Mock agent task started.',
    createdAt: FIXTURE_STARTED_AT,
  },
  {
    id: 'demo-history-task-completed',
    projectId: fixtureProject.id,
    action: 'task_completed',
    message: 'Mock agent task completed and generated an interactive preview.',
    createdAt: fixtureCompletedAt,
  },
]

export function cloneValue<TValue>(value: TValue): TValue {
  return JSON.parse(JSON.stringify(value)) as TValue
}

export function createMockId(prefix: string): string {
  const randomId =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2)
  return `${prefix}-${randomId}`
}

export function createDefaultDatabaseState(): MockDatabaseState {
  return cloneValue({
    version: 1,
    projects: [fixtureProject],
    tasks: [fixtureTask],
    executions: fixtureExecutions,
    history: fixtureHistory,
  })
}
