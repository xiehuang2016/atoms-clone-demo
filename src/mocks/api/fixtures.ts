import type {
  Agent,
  AgentExecutionRecord,
  MockDatabaseState,
  ProjectHistoryEntry,
  Task,
} from '../../types/api'
import type { AgentLogEntry, Project, ProjectResult } from '../../types/builder'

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
const FIXTURE_COMPLETED_AT = '2026-01-15T08:00:03.600Z'

export function createGeneratedResult(projectName: string): ProjectResult {
  return {
    summary: `${projectName} now has a structured landing flow, a primary call to action and reviewable supporting sections.`,
    sections: [
      {
        id: 'hero',
        title: 'Hero',
        description: 'Clarifies the product promise and directs users to the next action.',
      },
      {
        id: 'features',
        title: 'Features',
        description: 'Explains the core capability in scannable cards.',
      },
      {
        id: 'use-cases',
        title: 'Use cases',
        description: 'Maps product value to concrete jobs to be done.',
      },
      {
        id: 'cta',
        title: 'Call to action',
        description: 'Creates a direct path to the next step.',
      },
    ],
    techStack: ['HTML structure', 'Responsive layout', 'Component sections', 'Form-ready interactions'],
  }
}

const fixtureProject: Project = {
  id: 'demo-project-atoms-launch',
  name: 'Atoms launch brief',
  prompt: 'Create a focused launch page for a multi-agent product-building workspace.',
  projectType: 'web',
  buildMode: 'prototype',
  agents: ['team-leader', 'research-agent', 'architect-agent', 'engineer-agent', 'seo-agent'],
  status: 'generated',
  createdAt: FIXTURE_STARTED_AT,
  updatedAt: FIXTURE_COMPLETED_AT,
  logs: [],
  result: createGeneratedResult('Atoms launch brief'),
}

const FIXTURE_STAGES = [
  {
    stage: 'validating',
    agentId: 'team-leader',
    message: 'Validating brief and selected agents.',
    progress: 0,
  },
  {
    stage: 'researching',
    agentId: 'research-agent',
    message: 'Collecting demand signals and narrowing the product focus.',
    progress: 17,
  },
  {
    stage: 'planning',
    agentId: 'product-manager-agent',
    message: 'Drafting scope, priorities and acceptance criteria.',
    progress: 33,
  },
  {
    stage: 'designing',
    agentId: 'architect-agent',
    message: 'Defining page structure, layout and interaction flow.',
    progress: 50,
  },
  {
    stage: 'coding',
    agentId: 'engineer-agent',
    message: 'Generating the first working interface and component structure.',
    progress: 67,
  },
  {
    stage: 'reviewing',
    agentId: 'seo-agent',
    message: 'Reviewing copy clarity, information hierarchy and launch readiness.',
    progress: 83,
  },
  {
    stage: 'generated',
    agentId: 'team-leader',
    message: 'First version is ready for review.',
    progress: 100,
  },
] as const

const fixtureExecutions: AgentExecutionRecord[] = FIXTURE_STAGES.map((stage, index) => ({
  id: `demo-task-atoms-launch-execution-${index + 1}`,
  taskId: 'demo-task-atoms-launch',
  projectId: fixtureProject.id,
  agentId: stage.agentId,
  stage: stage.stage,
  message: stage.message,
  progress: stage.progress,
  createdAt: new Date(Date.parse(FIXTURE_STARTED_AT) + index * 600).toISOString(),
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
  completedAt: FIXTURE_COMPLETED_AT,
  updatedAt: FIXTURE_COMPLETED_AT,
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
    message: 'Mock agent task completed and generated a reviewable result.',
    createdAt: FIXTURE_COMPLETED_AT,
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

export type TaskStageFixture = (typeof FIXTURE_STAGES)[number]

export function getTaskStageFixtures(): readonly TaskStageFixture[] {
  return cloneValue(FIXTURE_STAGES)
}
