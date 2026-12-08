import { describe, expect, it } from 'vitest'
import docsOpenApiDocument from '../../docs/api/openapi.yaml?raw'
import openApiDocument from '../../openapi.yaml?raw'

// OpenAPI 是 Mock 与 Real API 的共同契约源，测试确保公开端点不会无意漂移。
describe('OpenAPI API contract', () => {
  it('keeps the public and documentation copies in sync', () => {
    expect(docsOpenApiDocument).toBe(openApiDocument)
  })

  it('documents every public operation and response envelope', () => {
    const expectedOperations = [
      'listAgents',
      'getAgent',
      'listProjects',
      'createProject',
      'getProject',
      'updateProject',
      'deleteProject',
      'createTask',
      'getTask',
      'listProjectTasks',
      'listProjectHistory',
      'resetDemo',
      'exportDemo',
    ]

    for (const operationId of expectedOperations) {
      expect(openApiDocument).toContain(`operationId: ${operationId}`)
    }
    expect(openApiDocument.match(/operationId:/g)).toHaveLength(expectedOperations.length)

    for (const path of [
      '/api/agents:',
      '/api/agents/{agentId}:',
      '/api/projects:',
      '/api/projects/{projectId}:',
      '/api/tasks:',
      '/api/tasks/{taskId}:',
      '/api/projects/{projectId}/tasks:',
      '/api/projects/{projectId}/history:',
      '/api/demo/reset:',
      '/api/demo/export:',
    ]) {
      expect(openApiDocument).toContain(`  ${path}`)
    }

    expect(openApiDocument).toContain('code: SUCCESS')
    expect(openApiDocument).toContain('data:')
    expect(openApiDocument).toContain('timestamp:')
    expect(openApiDocument).toContain('minimum: 0')
  })

  it('documents all stable business error codes', () => {
    for (const code of [
      'VALIDATION_ERROR',
      'NOT_FOUND',
      'CONFLICT',
      'INVALID_RESPONSE',
      'NETWORK_ERROR',
      'API_MODE_ERROR',
      'INTERNAL_ERROR',
    ]) {
      expect(openApiDocument).toContain(`        - ${code}`)
    }
  })

  it('matches key validation and persistence constraints', () => {
    expect(openApiDocument).toContain('additionalProperties: false')
    expect(openApiDocument).toContain('minLength: 20')
    expect(openApiDocument).toContain('const: 1')
  })
})
