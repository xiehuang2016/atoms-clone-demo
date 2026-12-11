import { z } from 'zod'
import type {
  Agent,
  AgentExecutionRecord,
  ApiFailure,
  ApiResponse,
  MockDatabaseState,
  ProjectHistoryEntry,
  Task,
} from '../../types/api'
import type { AgentLogEntry, Project, ProjectInput, ProjectResult } from '../../types/builder'

export const apiErrorCodeSchema = z.enum([
  'VALIDATION_ERROR',
  'NOT_FOUND',
  'CONFLICT',
  'INVALID_RESPONSE',
  'NETWORK_ERROR',
  'API_MODE_ERROR',
  'INTERNAL_ERROR',
])

const apiTimestampSchema = z.number().int().nonnegative()

const apiSuccessEnvelopeSchema = z.object({
  code: z.literal('SUCCESS'),
  message: z.string(),
  data: z.unknown(),
  timestamp: apiTimestampSchema,
})

export const apiFailureEnvelopeSchema = z.object({
  code: apiErrorCodeSchema,
  message: z.string(),
  data: z.null(),
  timestamp: apiTimestampSchema,
})

export const apiEnvelopeSchema = z.discriminatedUnion('code', [
  apiSuccessEnvelopeSchema,
  apiFailureEnvelopeSchema,
])

export function createApiSuccessSchema<TData extends z.ZodType>(dataSchema: TData) {
  return z.object({
    code: z.literal('SUCCESS'),
    message: z.string(),
    data: dataSchema,
    timestamp: apiTimestampSchema,
  })
}

export const projectTypeSchema = z.enum(['web', 'app'])
export const buildModeSchema = z.enum(['prototype', 'production'])
export const projectStatusSchema = z.enum(['draft', 'running', 'generated', 'failed'])
export const isoDateTimeSchema = z.iso.datetime({ offset: true })
export const agentRunStageSchema = z.enum([
  'idle',
  'validating',
  'running',
  'researching',
  'planning',
  'designing',
  'coding',
  'reviewing',
  'generated',
  'failed',
])

export const resourceIdSchema = z.string().trim().min(1, 'Resource id is required.')

export const projectInputSchema = z
  .object({
    name: z.string().trim().min(1, 'Project name is required.'),
    prompt: z.string().trim().min(20, 'Prompt must be at least 20 characters.'),
    projectType: projectTypeSchema,
    buildMode: buildModeSchema,
    agents: z.array(z.string().trim().min(1, 'Agent id is required.')).min(1, 'Select at least one agent.'),
  })
  .strict()

export const agentLogEntrySchema: z.ZodType<AgentLogEntry> = z.object({
  id: z.string().min(1),
  agentId: z.string().min(1),
  stage: agentRunStageSchema,
  message: z.string(),
  createdAt: isoDateTimeSchema,
})

export const generatedAppKindSchema = z.enum(['todo', 'expense-report', 'game-2048', 'generic-landing'])

export const generatedAppFeatureSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  description: z.string().min(1),
})

export const generatedAppThemeSchema = z.object({
  mode: z.enum(['light', 'dark']),
  accent: z.string().regex(/^#[0-9a-f]{6}$/i),
  background: z.string().regex(/^#[0-9a-f]{6}$/i),
  surface: z.string().regex(/^#[0-9a-f]{6}$/i),
  text: z.string().regex(/^#[0-9a-f]{6}$/i),
})

export const generatedAppSpecSchema = z.object({
  kind: generatedAppKindSchema,
  title: z.string().min(1),
  subtitle: z.string().min(1),
  confidence: z.number().min(0).max(1),
  features: z.array(generatedAppFeatureSchema),
  theme: generatedAppThemeSchema,
})

export const projectResultSchema: z.ZodType<ProjectResult> = z.object({
  summary: z.string(),
  sections: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      description: z.string(),
    }),
  ),
  techStack: z.array(z.string()),
  app: generatedAppSpecSchema.optional(),
})

export const projectSchema: z.ZodType<Project> = z.object({
  id: z.string().min(1),
  name: z.string(),
  prompt: z.string(),
  projectType: projectTypeSchema,
  buildMode: buildModeSchema,
  agents: z.array(z.string()),
  status: projectStatusSchema,
  createdAt: isoDateTimeSchema,
  updatedAt: isoDateTimeSchema,
  logs: z.array(agentLogEntrySchema),
  result: projectResultSchema.nullable(),
})

export const projectListSchema = z.array(projectSchema)
export const projectIdSchema = z.object({ id: z.string().min(1) })

export const agentSchema: z.ZodType<Agent> = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  role: z.string().min(1),
  description: z.string().min(1),
  capabilities: z.array(z.string()),
})

export const agentListSchema = z.array(agentSchema)

export const executionRecordSchema: z.ZodType<AgentExecutionRecord> = z.object({
  id: z.string().min(1),
  taskId: z.string().min(1),
  projectId: z.string().min(1),
  agentId: z.string().min(1),
  stage: agentRunStageSchema,
  message: z.string(),
  progress: z.number().int().min(0).max(100),
  createdAt: isoDateTimeSchema,
})

export const taskSchema: z.ZodType<Task> = z.object({
  id: z.string().min(1),
  projectId: z.string().min(1),
  status: z.enum(['queued', 'running', 'generated', 'failed']),
  stage: agentRunStageSchema,
  progress: z.number().int().min(0).max(100),
  startedAt: isoDateTimeSchema,
  completedAt: isoDateTimeSchema.nullable(),
  updatedAt: isoDateTimeSchema,
  executions: z.array(executionRecordSchema),
})

export const taskListSchema = z.array(taskSchema)
export const taskCreateSchema = z
  .object({ projectId: z.string().trim().min(1, 'Project id is required.') })
  .strict()

export const projectHistoryEntrySchema: z.ZodType<ProjectHistoryEntry> = z.object({
  id: z.string().min(1),
  projectId: z.string().min(1),
  action: z.enum(['created', 'task_started', 'task_updated', 'task_completed', 'saved', 'deleted']),
  message: z.string(),
  createdAt: isoDateTimeSchema,
})

export const projectHistoryListSchema = z.array(projectHistoryEntrySchema)

export const mockDatabaseStateSchema: z.ZodType<MockDatabaseState> = z.object({
  version: z.literal(1),
  projects: z.array(projectSchema),
  tasks: z.array(taskSchema),
  executions: z.array(executionRecordSchema),
  history: z.array(projectHistoryEntrySchema),
})

export type ValidatedProjectInput = z.infer<typeof projectInputSchema>
export type ValidatedTaskCreateInput = z.infer<typeof taskCreateSchema>

export function firstValidationMessage(error: z.ZodError): string {
  return error.issues[0]?.message ?? 'Request validation failed.'
}

export function apiFailureShape(failure: ApiFailure): ApiFailure {
  return failure
}

export function apiSuccessShape<TData>(
  response: ApiResponse<TData>,
): Extract<ApiResponse<TData>, { code: 'SUCCESS' }> {
  if (response.code !== 'SUCCESS') {
    throw new Error(response.message)
  }

  return response
}

// 仅供类型检查与调用方推导使用，不执行运行时逻辑。
export type ProjectInputContract = ProjectInput
