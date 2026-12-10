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
