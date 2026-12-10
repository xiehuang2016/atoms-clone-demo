import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import TodoPreview from '../../src/features/builder/preview/todo-preview'
import { loadTodoPreviewState } from '../../src/features/builder/preview/todo-persistence'
import type { GeneratedAppSpec } from '../../src/types/builder'

const app: GeneratedAppSpec = {
  kind: 'todo',
  title: 'Launch checklist',
  subtitle: 'Keep the next action visible.',
  confidence: 0.97,
  features: [
    { id: 'create', label: 'Create tasks', description: 'Add a task.' },
    { id: 'complete', label: 'Complete tasks', description: 'Mark tasks complete.' },
  ],
  theme: {
    mode: 'light',
    accent: '#2563eb',
    background: '#f4f7fb',
    surface: '#ffffff',
    text: '#172033',
  },
}

describe('generated todo preview', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('adds, completes, filters and deletes tasks', () => {
    render(<TodoPreview app={app} projectId="project-todo" />)

    fireEvent.change(screen.getByLabelText('Add a task'), {
      target: { value: 'Review launch copy' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Add task' }))
    expect(screen.getByText('Review launch copy')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Mark Review launch copy as complete' }))
    fireEvent.click(screen.getByRole('button', { name: 'Completed' }))
    expect(screen.getByText('Review launch copy')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Delete Review launch copy' }))
    expect(screen.queryByText('Review launch copy')).not.toBeInTheDocument()
    expect(loadTodoPreviewState('project-todo').tasks).toEqual([])
  })
})
