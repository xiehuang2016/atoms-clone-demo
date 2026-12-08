import type { MockDatabaseState } from '../../types/api'
import { mockDatabaseStateSchema } from '../../services/api/schemas'
import { cloneValue, createDefaultDatabaseState } from './fixtures'

export const DATABASE_STORAGE_KEY = 'atoms-clone.api-database.v1'
export const DATABASE_BACKUP_KEY = `${DATABASE_STORAGE_KEY}.backup`

let memoryDatabase: MockDatabaseState | null = null
let memoryDatabaseNeedsWrite = false

function getStorage(): Storage | null {
  if (typeof window === 'undefined') return null

  try {
    return window.localStorage
  } catch {
    return null
  }
}

function readRawDatabase(): string | null {
  const storage = getStorage()
  if (!storage) return null

  try {
    return storage.getItem(DATABASE_STORAGE_KEY)
  } catch {
    return null
  }
}

function writeRawDatabase(raw: string): boolean {
  const storage = getStorage()
  if (!storage) return false

  try {
    storage.setItem(DATABASE_STORAGE_KEY, raw)
    return true
  } catch {
    // 浏览器禁用存储时保留内存快照，避免 Mock API 直接崩溃。
    return false
  }
}

function backupCorruptDatabase(raw: string): void {
  const storage = getStorage()
  if (!storage) return

  try {
    storage.setItem(DATABASE_BACKUP_KEY, raw)
  } catch {
    // 备份失败不应阻塞默认数据库恢复。
  }
}

function saveDefaultAndCache(): MockDatabaseState {
  const next = createDefaultDatabaseState()
  memoryDatabase = next
  memoryDatabaseNeedsWrite = !writeRawDatabase(JSON.stringify(next))
  return cloneValue(next)
}

// 首次读取自动初始化；坏数据先备份，再恢复默认数据库。
export function loadMockDatabase(): MockDatabaseState {
  if (memoryDatabase && memoryDatabaseNeedsWrite) {
    return cloneValue(memoryDatabase)
  }

  const raw = readRawDatabase()

  if (!raw) {
    if (memoryDatabase) return cloneValue(memoryDatabase)
    return saveDefaultAndCache()
  }

  try {
    const parsed: unknown = JSON.parse(raw)
    const result = mockDatabaseStateSchema.safeParse(parsed)

    if (!result.success) {
      backupCorruptDatabase(raw)
      return saveDefaultAndCache()
    }

    memoryDatabase = cloneValue(result.data)
    memoryDatabaseNeedsWrite = false
    return cloneValue(result.data)
  } catch {
    backupCorruptDatabase(raw)
    return saveDefaultAndCache()
  }
}

export function saveMockDatabase(state: MockDatabaseState): MockDatabaseState {
  const parsed = mockDatabaseStateSchema.parse(state)
  const next = cloneValue(parsed)
  memoryDatabase = next
  memoryDatabaseNeedsWrite = !writeRawDatabase(JSON.stringify(next))
  return cloneValue(next)
}

export function resetMockDatabase(): MockDatabaseState {
  return saveDefaultAndCache()
}

export function updateMockDatabase(
  updater: (state: MockDatabaseState) => MockDatabaseState | void,
): MockDatabaseState {
  const current = loadMockDatabase()
  const updated = updater(current) ?? current
  return saveMockDatabase(updated)
}

export function exportMockDatabase(): string {
  return JSON.stringify(loadMockDatabase(), null, 2)
}

export function readDatabaseBackup(): string | null {
  const storage = getStorage()
  if (!storage) return null

  try {
    return storage.getItem(DATABASE_BACKUP_KEY)
  } catch {
    return null
  }
}

export function clearMockDatabaseMemory(): void {
  memoryDatabase = null
  memoryDatabaseNeedsWrite = false
}
