import { describe, expect, it } from 'vitest'
import { buildGenerationBlueprint } from '../../src/mocks/api/generation-blueprint'
import { projectResultSchema } from '../../src/services/api/schemas'
import type { ProjectInput } from '../../src/types/builder'

function input(prompt: string, agents: string[]): ProjectInput {
  return {
    name: 'Generated concept',
    prompt,
    projectType: 'app',
    buildMode: 'prototype',
    agents,
  }
}

describe('generation blueprint', () => {
  it('builds a distinct playable 2048 specification and only planned agent events', () => {
    const blueprint = buildGenerationBlueprint(
      input(
        'Build a playable 2048 game with arrow-key moves, tile merging, scoring, restart and game over.',
        ['team-leader', 'engineer-agent'],
      ),
    )

    expect(blueprint.app).toMatchObject({
      kind: 'game-2048',
      title: 'Generated concept',
      confidence: 0.99,
    })
    expect(blueprint.app.features.map((feature) => feature.label)).toEqual([
      '4×4 board',
      'Tile merging',
      'Score tracking',
      'Restart and game over',
    ])
    expect(blueprint.summary).toContain('playable 2048 game')
    expect(blueprint.events.map((event) => event.agentId)).toEqual([
      'team-leader',
      'engineer-agent',
      'team-leader',
    ])
    expect(blueprint.events[1]?.message).toContain('4×4 board')
  })

  it('builds a todo specification with task-specific copy and selected roles', () => {
    const blueprint = buildGenerationBlueprint(
      input('Create a todo task list where users add, complete, filter and delete tasks after refresh.', [
        'research-agent',
        'product-manager-agent',
        'engineer-agent',
        'seo-agent',
      ]),
    )

    expect(blueprint.app.kind).toBe('todo')
    expect(blueprint.summary).toContain('working todo app')
    expect(blueprint.events.map((event) => event.agentId)).toEqual([
      'team-leader',
      'research-agent',
      'product-manager-agent',
      'engineer-agent',
      'seo-agent',
      'team-leader',
    ])
    expect(blueprint.events.some((event) => event.agentId === 'architect-agent')).toBe(false)
  })

  it('recognizes Chinese todo briefs used in real feedback', () => {
    const blueprint = buildGenerationBlueprint(
      input('创建一个待办事项应用，支持添加任务、标记完成、筛选和刷新后恢复。', ['engineer-agent']),
    )

    expect(blueprint.app.kind).toBe('todo')
  })

  it('builds an expense report and enables filtering only in a revision that asks for it', () => {
    const initial = buildGenerationBlueprint(
      input('Create an expense report with categories and a visible total.', ['engineer-agent']),
    )
    const revised = buildGenerationBlueprint(
      input(
        'Add category filters to the expense report. Keep the records and recalculate totals when filtering.',
        ['engineer-agent'],
      ),
    )

    expect(initial.app).toMatchObject({
      kind: 'expense-report',
      title: 'Generated concept',
    })
    expect(initial.app.features.map((feature) => feature.id)).toEqual([
      'add-entry',
      'category',
      'total',
      'persist',
    ])
    expect(revised.app.features.map((feature) => feature.id)).toContain('filter')
    expect(revised.summary).toContain('category filtering')
  })

  it('recognizes Chinese reimbursement briefs', () => {
    const blueprint = buildGenerationBlueprint(
      input('生成一个带分类和总额的报销清单，用户可以录入费用。', ['engineer-agent']),
    )

    expect(blueprint.app.kind).toBe('expense-report')
  })

  it('uses an explicit generic fallback for unmatched prompts and validates as a result contract', () => {
    const blueprint = buildGenerationBlueprint(
      input('Create a focused launch page for a neighborhood repair service with clear contact details.', [
        'architect-agent',
        'ads-agent',
      ]),
    )

    expect(blueprint.app.kind).toBe('generic-landing')
    expect(blueprint.summary).toContain('No specialized app template matched')
    expect(blueprint.events.map((event) => event.agentId)).toEqual([
      'team-leader',
      'architect-agent',
      'ads-agent',
      'team-leader',
    ])
    expect(() =>
      projectResultSchema.parse({
        summary: blueprint.summary,
        sections: blueprint.sections,
        techStack: blueprint.techStack,
        app: blueprint.app,
      }),
    ).not.toThrow()
  })
})
