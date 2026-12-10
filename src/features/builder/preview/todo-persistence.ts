import { z } from 'zod'

export type TodoPreviewTask = {
  id: string
  title: string
  completed: boolean
  createdAt: string
}

const todoPreviewTaskSchema = z.object({
  id: z.string().min(1),
  title: z.string().trim().min(1).max(120),
  completed: z.boolean(),
  createdAt: z.iso.datetime({ offset: true }),
})

const todoPreviewStateSchema = z.object({
  version: z.literal(1),
  tasks: z.array(todoPreviewTaskSchema),
})

export type TodoPreviewLoadResult = {
  tasks: TodoPreviewTask[]
  recovered: boolean
}

export function todoPreviewStorageKey(projectId: string): string {
  return `atoms-clone.generated-todo.${projectId}.v1`
}

function getStorage(): Storage | null {
  if (typeof window === 'undefined') return null

  try {
    return window.localStorage
  } catch {
    return null
  }
}

function backupCorruptValue(storage: Storage, key: string, raw: string): void {
  try {
    storage.setItem(`${key}.corrupt`, raw)
  } catch {
    // 备份失败不应阻塞预览恢复。
  }
}

export function loadTodoPreviewState(
  projectId: string,
  storage: Storage | null = getStorage(),
): TodoPreviewLoadResult {
  if (!storage) return { tasks: [], recovered: false }

  const key = todoPreviewStorageKey(projectId)
  let raw: string | null = null

  try {
    raw = storage.getItem(key)
  } catch {
    return { tasks: [], recovered: false }
  }

  if (!raw) return { tasks: [], recovered: false }

  try {
    const parsed = todoPreviewStateSchema.safeParse(JSON.parse(raw))
    if (parsed.success) {
      return { tasks: parsed.data.tasks, recovered: false }
    }
  } catch {
    // 统一进入损坏数据恢复分支。
  }

  backupCorruptValue(storage, key, raw)
  try {
    storage.removeItem(key)
  } catch {
    // 无法删除时仍返回安全空状态。
  }
  return { tasks: [], recovered: true }
}

export function saveTodoPreviewState(
  projectId: string,
  tasks: TodoPreviewTask[],
  storage: Storage | null = getStorage(),
): boolean {
  if (!storage) return false

  const state = todoPreviewStateSchema.parse({ version: 1, tasks })
  try {
    storage.setItem(todoPreviewStorageKey(projectId), JSON.stringify(state))
    return true
  } catch {
    return false
  }
}

export function removeTodoPreviewState(projectId: string, storage: Storage | null = getStorage()): void {
  if (!storage) return

  try {
    storage.removeItem(todoPreviewStorageKey(projectId))
  } catch {
    // 删除失败不应阻塞项目删除。
  }
}
