import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  clearMockDatabaseMemory,
  DATABASE_BACKUP_KEY,
  DATABASE_STORAGE_KEY,
  exportMockDatabase,
  loadMockDatabase,
  readDatabaseBackup,
  resetMockDatabase,
  saveMockDatabase,
} from '../../src/mocks/api/database'

describe('mock API database', () => {
  beforeEach(() => {
    window.localStorage.clear()
    clearMockDatabaseMemory()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('initializes demo fixtures and persists version 1 state', () => {
    const state = loadMockDatabase()

    expect(state.version).toBe(1)
    expect(state.projects).toHaveLength(1)
    expect(state.tasks).toHaveLength(1)
    expect(state.executions).toHaveLength(6)
    expect(state.projects[0]?.result?.app).toMatchObject({
      kind: 'todo',
      title: 'Launch week tasks',
    })
    expect(state.history).toHaveLength(3)
    expect(JSON.parse(window.localStorage.getItem(DATABASE_STORAGE_KEY) ?? '{}')).toMatchObject({
      version: 1,
    })
  })

  it('backs up malformed JSON and restores the default database', () => {
    window.localStorage.setItem(DATABASE_STORAGE_KEY, '{broken')

    const state = loadMockDatabase()

    expect(state.projects).toHaveLength(1)
    expect(readDatabaseBackup()).toBe('{broken')
    expect(window.localStorage.getItem(DATABASE_BACKUP_KEY)).toBe('{broken')
  })

  it('backs up a schema version mismatch and rebuilds state', () => {
    window.localStorage.setItem(DATABASE_STORAGE_KEY, JSON.stringify({ version: 2 }))

    expect(loadMockDatabase().version).toBe(1)
    expect(readDatabaseBackup()).toContain('"version":2')
  })

  it('validates writes and exports JSON', () => {
    const emptyState = {
      version: 1 as const,
      projects: [],
      tasks: [],
      executions: [],
      history: [],
    }

    saveMockDatabase(emptyState)
    expect(JSON.parse(exportMockDatabase())).toEqual(emptyState)
    expect(() =>
      saveMockDatabase({
        ...emptyState,
        version: 2,
      } as never),
    ).toThrow()
  })

  it('resets locally mutated state to fresh fixtures', () => {
    saveMockDatabase({
      version: 1,
      projects: [],
      tasks: [],
      executions: [],
      history: [],
    })

    expect(resetMockDatabase().projects).toHaveLength(1)
  })

  it('keeps an in-memory snapshot when localStorage writes fail', () => {
    const emptyState = {
      version: 1 as const,
      projects: [],
      tasks: [],
      executions: [],
      history: [],
    }
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded.', 'QuotaExceededError')
    })

    saveMockDatabase(emptyState)

    expect(loadMockDatabase()).toEqual(emptyState)
  })
})
