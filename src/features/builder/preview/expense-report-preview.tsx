import { useState } from 'react'
import { Plus, ReceiptText } from 'lucide-react'
import type { GeneratedAppSpec } from '../../../types/builder'
import {
  expenseCategories,
  loadExpensePreviewState,
  saveExpensePreviewState,
  type ExpenseCategory,
  type ExpensePreviewEntry,
} from './expense-persistence'

type ExpenseReportPreviewProps = {
  app: GeneratedAppSpec
  projectId: string
}

type ExpenseFilter = 'All' | ExpenseCategory

function createEntryId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `expense-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function formatCurrency(value: number): string {
  return value.toFixed(2)
}

// 报销清单模板：记录、合计、分类筛选与浏览器持久化在同一运行时完成。
function ExpenseReportPreview({ app, projectId }: ExpenseReportPreviewProps) {
  const [initialState] = useState(() => loadExpensePreviewState(projectId))
  const [entries, setEntries] = useState<ExpensePreviewEntry[]>(initialState.entries)
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState<ExpenseCategory>('Meals')
  const [filter, setFilter] = useState<ExpenseFilter>('All')
  const [storageNotice, setStorageNotice] = useState<string | null>(
    initialState.recovered
      ? 'Saved expenses were invalid and have been reset. A backup was kept in this browser.'
      : null,
  )
  const supportsFilter = app.features.some((feature) => feature.id === 'filter')

  const replaceEntries = (nextEntries: ExpensePreviewEntry[]) => {
    setEntries(nextEntries)
    if (!saveExpensePreviewState(projectId, nextEntries)) {
      setStorageNotice('This browser could not save the expense list. Changes remain in this session.')
    }
  }

  const addEntry = () => {
    const normalizedDescription = description.trim()
    const normalizedAmount = Number(amount)
    if (!normalizedDescription || !Number.isFinite(normalizedAmount) || normalizedAmount <= 0) return

    replaceEntries([
      ...entries,
      {
        id: createEntryId(),
        description: normalizedDescription,
        category,
        amount: Math.round(normalizedAmount * 100) / 100,
        createdAt: new Date().toISOString(),
      },
    ])
    setDescription('')
    setAmount('')
  }

  const visibleEntries =
    supportsFilter && filter !== 'All' ? entries.filter((entry) => entry.category === filter) : entries
  const visibleTotal = visibleEntries.reduce((total, entry) => total + entry.amount, 0)
  const filterOptions: ExpenseFilter[] = ['All', ...expenseCategories]

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h4 className="text-2xl font-semibold" style={{ color: app.theme.text }}>
            {app.title}
          </h4>
          <p className="mt-2 max-w-xl text-sm leading-6 opacity-70">{app.subtitle}</p>
        </div>
        <div
          className="min-w-32 rounded-2xl px-4 py-3 text-right"
          style={{ backgroundColor: `${app.theme.accent}16` }}
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] opacity-60">
            {supportsFilter && filter !== 'All' ? `${filter} total` : 'Total'}
          </p>
          <p
            data-testid="expense-report-total"
            className="mt-1 text-2xl font-bold tabular-nums"
            style={{ color: app.theme.text }}
          >
            ${formatCurrency(visibleTotal)}
          </p>
        </div>
      </div>

      <form
        className="mt-5 grid gap-2 rounded-2xl border border-black/5 bg-white/75 p-3 shadow-sm md:grid-cols-[minmax(0,1fr)_140px_110px_auto]"
        onSubmit={(event) => {
          event.preventDefault()
          addEntry()
        }}
      >
        <label className="sr-only" htmlFor="expense-description">
          Description
        </label>
        <input
          id="expense-description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={120}
          placeholder="Expense description"
          className="h-10 min-w-0 rounded-xl border bg-white px-3 text-sm outline-none"
          style={{ borderColor: `${app.theme.text}24`, color: app.theme.text }}
        />
        <label className="sr-only" htmlFor="expense-category">
          Category
        </label>
        <select
          id="expense-category"
          value={category}
          onChange={(event) => setCategory(event.target.value as ExpenseCategory)}
          className="h-10 rounded-xl border bg-white px-3 text-sm outline-none"
          style={{ borderColor: `${app.theme.text}24`, color: app.theme.text }}
        >
          {expenseCategories.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <label className="sr-only" htmlFor="expense-amount">
          Amount
        </label>
        <input
          id="expense-amount"
          type="number"
          inputMode="decimal"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          placeholder="0.00"
          className="h-10 rounded-xl border bg-white px-3 text-sm outline-none"
          style={{ borderColor: `${app.theme.text}24`, color: app.theme.text }}
        />
        <button
          type="submit"
          disabled={!description.trim() || !amount || Number(amount) <= 0}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
          style={{ backgroundColor: app.theme.accent }}
        >
          <Plus className="size-4" aria-hidden="true" />
          Add expense
        </button>
      </form>

      {supportsFilter ? (
        <div
          role="group"
          className="mt-4 flex flex-wrap items-center gap-2"
          aria-label="Expense category filters"
        >
          <span className="text-xs font-semibold opacity-60">Filter</span>
          {filterOptions.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
              className="rounded-full px-3 py-1.5 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: filter === option ? app.theme.text : 'rgba(255,255,255,0.72)',
                color: filter === option ? app.theme.background : app.theme.text,
              }}
            >
              {option}
            </button>
          ))}
        </div>
      ) : null}

      <div className="mt-4 overflow-hidden rounded-2xl border border-black/5 bg-white/75 shadow-sm">
        {visibleEntries.length ? (
          <ul aria-label="Expense entries" className="divide-y divide-black/5">
            {visibleEntries.map((entry) => (
              <li key={entry.id} className="grid gap-2 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_110px_100px]">
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className="flex size-8 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${app.theme.accent}16`, color: app.theme.accent }}
                  >
                    <ReceiptText className="size-4" aria-hidden="true" />
                  </span>
                  <span className="truncate text-sm font-medium" style={{ color: app.theme.text }}>
                    {entry.description}
                  </span>
                </div>
                <span className="text-sm opacity-65 sm:text-right">{entry.category}</span>
                <span className="text-sm font-semibold tabular-nums sm:text-right">
                  ${formatCurrency(entry.amount)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="px-4 py-10 text-center">
            <p className="text-sm font-medium">
              {supportsFilter && filter !== 'All'
                ? `No ${filter.toLowerCase()} expenses yet.`
                : 'No expenses yet. Add your first record above.'}
            </p>
          </div>
        )}
      </div>

      {storageNotice ? (
        <p role="status" className="mt-3 text-xs leading-5 opacity-70">
          {storageNotice}
        </p>
      ) : (
        <p className="mt-3 text-xs opacity-55">
          Expenses stay in this browser and are scoped to this project.
        </p>
      )}
    </div>
  )
}

export default ExpenseReportPreview
