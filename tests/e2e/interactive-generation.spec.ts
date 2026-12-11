import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'

async function submitBuilderProject(
  page: import('@playwright/test').Page,
  input: { name: string; prompt: string; app?: boolean },
) {
  await page.goto('/atoms-clone-demo/builder')
  await page.getByLabel('Project name').fill(input.name)
  await page.getByLabel('Prompt').fill(input.prompt)
  if (input.app !== false) {
    await page.getByRole('button', { name: 'App', exact: true }).click()
  }
  await page.getByRole('checkbox', { name: 'Engineer' }).check()
  await page.getByRole('button', { name: 'Submit task' }).click()
  await expect(page.getByText('Status: generated')).toBeVisible({ timeout: 10_000 })
  await expect(page.getByTestId('generated-app-preview')).toBeVisible()
}

test('Todo prompt generates an operable persistent task app', async ({ page }) => {
  await submitBuilderProject(page, {
    name: 'Phase two launch tasks',
    prompt:
      '创建一个待办事项应用，支持添加任务、标记完成、筛选全部或已完成任务、删除任务，并在刷新后恢复数据。',
  })

  await expect(page.getByText('Local template preview')).toBeVisible()
  await page.getByLabel('Add a task').fill('Write launch note')
  await page.getByRole('button', { name: 'Add task' }).click()
  await page.getByLabel('Add a task').fill('Book review')
  await page.getByRole('button', { name: 'Add task' }).click()
  await page.getByRole('button', { name: 'Mark Write launch note as complete' }).click()

  await page.getByRole('button', { name: 'Completed' }).click()
  await expect(page.getByText('Write launch note')).toBeVisible()
  await expect(page.getByText('Book review')).not.toBeVisible()

  await page.getByRole('button', { name: 'Save project' }).click()
  await expect(page.getByText(/^Project saved at/)).toBeVisible()

  await page.goto('/atoms-clone-demo/builder/history')
  const projectCard = page.locator('li').filter({ hasText: 'Phase two launch tasks' })
  const downloadPromise = page.waitForEvent('download')
  await projectCard.getByRole('button', { name: 'Export JSON' }).click()
  const download = await downloadPromise
  const downloadPath = await download.path()
  if (!downloadPath) throw new Error('Todo project export did not create a local download.')
  const exportedProject = JSON.parse(await readFile(downloadPath, 'utf8')) as {
    name: string
    result?: { app?: { kind?: string } }
  }
  expect(exportedProject.name).toBe('Phase two launch tasks')
  expect(exportedProject?.result?.app?.kind).toBe('todo')

  await page.getByRole('link', { name: 'View Phase two launch tasks details' }).click()
  await expect(page.getByText('Write launch note')).toBeVisible()
  await expect(page.getByText('Book review')).toBeVisible()

  await page.reload()
  await page.getByRole('button', { name: 'Completed' }).click()
  await expect(page.getByText('Write launch note')).toBeVisible()
  await page.getByRole('button', { name: 'Delete Write launch note' }).click()
  await expect(page.getByText('Write launch note')).not.toBeVisible()
})

test('2048 prompt generates a keyboard-playable game with score and restart', async ({ page }) => {
  await submitBuilderProject(page, {
    name: 'Tile Lab',
    prompt:
      'Build a playable 2048 game with arrow-key moves, tile merging, score tracking, restart and Game Over detection.',
  })

  const board = page.getByRole('grid', { name: '2048 game board' })
  await expect(board).toBeVisible()
  await expect(page.getByTestId('game-2048-score')).toContainText(/^\d+$/)

  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowLeft')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowUp')
  await expect(page.getByText(/Moves: [1-9]\d*/)).toBeVisible()

  await page.getByRole('button', { name: 'Restart' }).click()
  await expect(page.getByText('Moves: 0')).toBeVisible()
  await expect(page.getByTestId('game-2048-score')).toHaveText('0')
})

test('expense report revisions keep records and recalculate filtered totals', async ({ page }) => {
  await submitBuilderProject(page, {
    name: 'Interview expense report',
    prompt:
      'Create an expense report app with expense categories and a visible total. Keep records after refresh.',
  })

  await page.getByLabel('Description').fill('Client lunch')
  await page.getByLabel('Category').selectOption('Meals')
  await page.getByLabel('Amount').fill('12.50')
  await page.getByRole('button', { name: 'Add expense' }).click()

  await page.getByLabel('Description').fill('Rail ticket')
  await page.getByLabel('Category').selectOption('Travel')
  await page.getByLabel('Amount').fill('30.25')
  await page.getByRole('button', { name: 'Add expense' }).click()

  await expect(page.getByTestId('expense-report-total')).toHaveText('$42.75')
  await expect(page.getByText('Client lunch')).toBeVisible()
  await expect(page.getByText('Rail ticket')).toBeVisible()

  await page.getByLabel('Project name').fill('Interview expense report saved')
  await page.getByRole('button', { name: 'Save project' }).click()
  await expect(page.getByText(/^Project saved at/)).toBeVisible()
  await expect(
    page
      .getByTestId('generated-app-preview')
      .getByRole('heading', { name: 'Interview expense report saved' }),
  ).toBeVisible()

  await page.goto('/atoms-clone-demo/builder/history')
  const savedCard = page.locator('li').filter({ hasText: 'Interview expense report saved' })
  await expect(savedCard).toBeVisible()
  await savedCard.getByRole('link', { name: 'Open Interview expense report saved in builder' }).click()
  await expect(page.getByRole('button', { name: 'Generate revision' })).toBeVisible()

  const projectUrl = page.url()
  await page.getByLabel('Project name').fill('Interview expense report revised')
  await page
    .getByLabel('Prompt')
    .fill(
      'Add a category filter to the expense report. When the category changes, recalculate the visible total. Keep records after refresh.',
    )
  await page.getByRole('button', { name: 'Generate revision' }).click()
  await expect(page.getByText('Status: generated')).toBeVisible({ timeout: 15_000 })
  expect(page.url()).toBe(projectUrl)

  await expect(page.getByRole('button', { name: 'Meals' })).toBeVisible()
  await page.getByRole('button', { name: 'Travel' }).click()
  await expect(page.getByTestId('expense-report-total')).toHaveText('$30.25')
  await expect(page.getByText('Rail ticket')).toBeVisible()
  await expect(page.getByText('Client lunch')).not.toBeVisible()

  await page.getByRole('button', { name: 'Meals' }).click()
  await expect(page.getByTestId('expense-report-total')).toHaveText('$12.50')
  await expect(page.getByText('Client lunch')).toBeVisible()

  await page.getByRole('button', { name: 'All' }).click()
  await expect(page.getByTestId('expense-report-total')).toHaveText('$42.75')
  await page.reload()
  await expect(page.getByText('Status: generated')).toBeVisible({ timeout: 15_000 })
  await expect(page.getByText('Client lunch')).toBeVisible()
  await expect(page.getByText('Rail ticket')).toBeVisible()
  await expect(page.getByTestId('expense-report-total')).toHaveText('$42.75')

  await page.goto('/atoms-clone-demo/builder/history')
  await expect(
    page.getByRole('heading', { name: 'Interview expense report revised', exact: true }),
  ).toHaveCount(1)
})

test('builder history block links to recent project details and the full history page', async ({ page }) => {
  await page.goto('/atoms-clone-demo/builder')
  await expect(page.getByRole('heading', { name: 'Recent project history' })).toBeVisible()
  await expect(page.getByRole('link', { name: /View all history/i })).toHaveAttribute(
    'href',
    '/atoms-clone-demo/builder/history',
  )

  await page.getByLabel('Project name').fill('History block project')
  await page
    .getByLabel('Prompt')
    .fill('Create an expense report with categories and a visible total. Keep records after refresh.')
  await page.getByRole('button', { name: 'App', exact: true }).click()
  await page.getByRole('checkbox', { name: 'Engineer' }).check()
  await page.getByRole('button', { name: 'Submit task' }).click()
  await expect(page.getByText('Status: generated')).toBeVisible({ timeout: 15_000 })

  const historyItem = page
    .getByRole('region', { name: 'Recent project history' })
    .locator('li')
    .filter({ hasText: 'History block project' })
  await expect(historyItem).toBeVisible()
  await expect(historyItem.getByText('Current')).toBeVisible()

  await historyItem.getByRole('link', { name: 'View details for History block project' }).click()
  await expect(page.getByRole('heading', { name: 'History block project', level: 1 })).toBeVisible()

  await page.getByRole('link', { name: 'Back to history' }).click()
  await expect(page.getByRole('heading', { name: 'Project history', exact: true })).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'History block project', exact: true, level: 2 }),
  ).toBeVisible()
})

test('unmatched prompts state the template limitation instead of claiming a custom app', async ({ page }) => {
  await submitBuilderProject(page, {
    name: 'Repair service landing',
    prompt:
      'Create a focused launch page for a neighborhood repair service with clear contact details and local proof.',
    app: false,
  })

  await expect(page.getByText('No specialized app template matched this brief.')).toBeVisible()
  await page.getByRole('tab', { name: 'Build details' }).click()
  await expect(page.getByText('No specialized app template matched')).toBeVisible()
  await expect(page.getByText('Generic landing concept')).not.toBeVisible()
})
