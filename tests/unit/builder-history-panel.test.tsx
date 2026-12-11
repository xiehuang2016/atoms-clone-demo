import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import BuilderHistoryPanel from '../../src/features/builder/components/builder-history-panel'
import type { Project } from '../../src/types/builder'

const project: Project = {
  id: 'project-history',
  name: 'Expense report',
  prompt: 'Create an expense report with categories and a visible total.',
  projectType: 'app',
  buildMode: 'prototype',
  agents: ['engineer-agent'],
  status: 'generated',
  createdAt: '2026-12-11T08:00:00.000Z',
  updatedAt: '2026-12-11T08:10:00.000Z',
  logs: [],
  result: null,
}

describe('builder history panel', () => {
  it('shows recent projects with links to the complete list and project details', () => {
    render(
      <MemoryRouter>
        <BuilderHistoryPanel
          projects={[project]}
          isLoading={false}
          error={null}
          currentProjectId={project.id}
        />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Recent project history' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Expense report' })).toBeInTheDocument()
    expect(screen.getByText('Current')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /View all history/i })).toHaveAttribute(
      'href',
      '/builder/history',
    )
    expect(screen.getByRole('link', { name: 'View details for Expense report' })).toHaveAttribute(
      'href',
      '/builder/history/project-history',
    )
  })

  it('renders loading, empty and error states', () => {
    const { rerender } = render(
      <MemoryRouter>
        <BuilderHistoryPanel projects={[]} isLoading error={null} />
      </MemoryRouter>,
    )
    expect(screen.getByRole('status')).toHaveTextContent('Loading recent projects')

    rerender(
      <MemoryRouter>
        <BuilderHistoryPanel projects={[]} isLoading={false} error={null} />
      </MemoryRouter>,
    )
    expect(screen.getByText('No project history yet')).toBeInTheDocument()

    rerender(
      <MemoryRouter>
        <BuilderHistoryPanel projects={[]} isLoading={false} error="History is unavailable." />
      </MemoryRouter>,
    )
    expect(screen.getByRole('alert')).toHaveTextContent('History is unavailable.')
  })
})
