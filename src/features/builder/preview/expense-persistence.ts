import { z } from 'zod'

export const expenseCategories = ['Meals', 'Travel', 'Supplies', 'Other'] as const

export type ExpenseCategory = (typeof expenseCategories)[number]

export type ExpensePreviewEntry = {
  id: string
  description: string
  category: ExpenseCategory
  amount: number
  createdAt: string
}

const expensePreviewEntrySchema = z.object({
  id: z.string().min(1),
  description: z.string().trim().min(1).max(120),
  category: z.enum(expenseCategories),
  amount: z.number().finite().positive(),
  createdAt: z.iso.datetime({ offset: true }),
})

const expensePreviewStateSchema = z.object({
  version: z.literal(1),
  entries: z.array(expensePreviewEntrySchema),
})

export type ExpensePreviewLoadResult = {
  entries: ExpensePreviewEntry[]
  recovered: boolean
}

export function expensePreviewStorageKey(projectId: string): string {
  return `atoms-clone.generated-expense.${projectId}.v1`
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

export function loadExpensePreviewState(
  projectId: string,
  storage: Storage | null = getStorage(),
): ExpensePreviewLoadResult {
  if (!storage) return { entries: [], recovered: false }

  const key = expensePreviewStorageKey(projectId)
  let raw: string | null = null

  try {
    raw = storage.getItem(key)
  } catch {
    return { entries: [], recovered: false }
  }

  if (!raw) return { entries: [], recovered: false }

  try {
    const parsed = expensePreviewStateSchema.safeParse(JSON.parse(raw))
    if (parsed.success) {
      return { entries: parsed.data.entries, recovered: false }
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
  return { entries: [], recovered: true }
}

export function saveExpensePreviewState(
  projectId: string,
  entries: ExpensePreviewEntry[],
  storage: Storage | null = getStorage(),
): boolean {
  if (!storage) return false

  const state = expensePreviewStateSchema.parse({ version: 1, entries })
  try {
    storage.setItem(expensePreviewStorageKey(projectId), JSON.stringify(state))
    return true
  } catch {
    return false
  }
}

export function removeExpensePreviewState(projectId: string, storage: Storage | null = getStorage()): void {
  if (!storage) return

  try {
    storage.removeItem(expensePreviewStorageKey(projectId))
  } catch {
    // 删除失败不应阻塞项目删除。
  }
}
