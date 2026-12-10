import { beforeEach, describe, expect, it } from 'vitest'
import {
  loadTodoPreviewState,
  removeTodoPreviewState,
  saveTodoPreviewState,
  todoPreviewStorageKey,
} from '../../src/features/builder/preview/todo-persistence'

const task = {
  id: 'task-1',
  title: 'Ship the preview',
  completed: false,
  createdAt: '2026-12-10T00:00:00.000Z',
}

describe('generated todo persistence', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('stores versioned tasks per project', () => {
    expect(saveTodoPreviewState('project-a', [task])).toBe(true)
    expect(loadTodoPreviewState('project-a')).toEqual({ tasks: [task], recovered: false })
    expect(loadTodoPreviewState('project-b')).toEqual({ tasks: [], recovered: false })
  })

  it('backs up and resets malformed task data', () => {
    const key = todoPreviewStorageKey('project-corrupt')
    window.localStorage.setItem(key, '{broken')

    expect(loadTodoPreviewState('project-corrupt')).toEqual({ tasks: [], recovered: true })
    expect(window.localStorage.getItem(`${key}.corrupt`)).toBe('{broken')
    expect(window.localStorage.getItem(key)).toBeNull()
  })

  it('removes generated todo data when its project is deleted', () => {
    saveTodoPreviewState('project-delete', [task])
    removeTodoPreviewState('project-delete')

    expect(loadTodoPreviewState('project-delete').tasks).toEqual([])
  })
})
