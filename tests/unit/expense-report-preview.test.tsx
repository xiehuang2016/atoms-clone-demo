import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import ExpenseReportPreview from '../../src/features/builder/preview/expense-report-preview'
import { expensePreviewStorageKey } from '../../src/features/builder/preview/expense-persistence'
import type { GeneratedAppSpec } from '../../src/types/builder'

const projectId = 'expense-project'

function expenseApp(withFilter: boolean): GeneratedAppSpec {
  return {
    kind: 'expense-report',
    title: 'Interview expenses',
    subtitle: 'Record spending by category and keep the total visible.',
    confidence: 0.98,
    features: [
      { id: 'add-entry', label: 'Expense entries', description: 'Add entries.' },
      { id: 'category', label: 'Categories', description: 'Group entries.' },
      { id: 'total', label: 'Running total', description: 'Show the total.' },
      ...(withFilter
        ? [
            {
              id: 'filter',
              label: 'Category filter',
              description: 'Filter entries and recalculate the total.',
            },
          ]
        : []),
      { id: 'persist', label: 'Keep records', description: 'Restore entries.' },
    ],
    theme: {
      mode: 'light',
      accent: '#15803d',
      background: '#f5faf6',
      surface: '#ffffff',
      text: '#17351f',
    },
  }
}

function addExpense(description: string, category: string, amount: string) {
  fireEvent.change(screen.getByLabelText('Description'), { target: { value: description } })
  fireEvent.change(screen.getByLabelText('Category'), { target: { value: category } })
  fireEvent.change(screen.getByLabelText('Amount'), { target: { value: amount } })
  fireEvent.click(screen.getByRole('button', { name: 'Add expense' }))
}

describe('expense report preview', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('adds expenses, filters by category, recalculates totals and restores records', () => {
    const { unmount } = render(<ExpenseReportPreview app={expenseApp(true)} projectId={projectId} />)

    addExpense('Client lunch', 'Meals', '12.50')
    addExpense('Rail ticket', 'Travel', '30.25')

    expect(screen.getByText('$42.75')).toBeInTheDocument()
    expect(screen.getByText('Client lunch')).toBeInTheDocument()
    expect(screen.getByText('Rail ticket')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Travel' }))
    expect(screen.getByTestId('expense-report-total')).toHaveTextContent('$30.25')
    expect(screen.getByText('Rail ticket')).toBeInTheDocument()
    expect(screen.queryByText('Client lunch')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'All' }))
    expect(screen.getByTestId('expense-report-total')).toHaveTextContent('$42.75')

    unmount()
    render(<ExpenseReportPreview app={expenseApp(true)} projectId={projectId} />)

    expect(screen.getByText('Client lunch')).toBeInTheDocument()
    expect(screen.getByText('Rail ticket')).toBeInTheDocument()
    expect(screen.getByTestId('expense-report-total')).toHaveTextContent('$42.75')
  })

  it('hides the category filter until the generated app spec includes it', () => {
    render(<ExpenseReportPreview app={expenseApp(false)} projectId={projectId} />)

    expect(screen.queryByRole('group', { name: 'Expense category filters' })).not.toBeInTheDocument()
    addExpense('Notebook', 'Supplies', '4.20')
    expect(screen.getByTestId('expense-report-total')).toHaveTextContent('$4.20')
  })

  it('recovers safely from corrupt project-scoped storage', () => {
    window.localStorage.setItem(expensePreviewStorageKey(projectId), '{not-json')

    render(<ExpenseReportPreview app={expenseApp(true)} projectId={projectId} />)

    expect(screen.getByText(/Saved expenses were invalid/)).toBeInTheDocument()
    expect(screen.getByTestId('expense-report-total')).toHaveTextContent('$0.00')
    expect(window.localStorage.getItem(`${expensePreviewStorageKey(projectId)}.corrupt`)).toBe('{not-json')
  })
})
