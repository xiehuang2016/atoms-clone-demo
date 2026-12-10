import { expect, test } from '@playwright/test'

// E2E 烟囱测试：确认首页、核心导航与 Builder 表单可用。
test('application smoke test', async ({ page }) => {
  await page.goto('/atoms-clone-demo/')
  await expect(
    page.getByRole('heading', { name: 'Turn ideas into products that sell' }).first(),
  ).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible()
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#232324')
  await expect(page.getByRole('button', { name: 'Submit task' })).toBeHidden()
})

test('builder can submit a mock project', async ({ page }) => {
  await page.goto('/atoms-clone-demo/builder')

  await page.getByLabel('Project name').fill('Coffee landing page')
  await page
    .getByLabel('Prompt')
    .fill('Build a landing page for a specialty coffee subscription aimed at busy remote workers.')
  await page.getByRole('button', { name: 'Web' }).click()
  await page.getByRole('checkbox', { name: 'Engineer' }).check()
  await page.getByRole('button', { name: 'Submit task' }).click()

  await expect(page.getByText('Status: generated')).toBeVisible()
  await expect(page.getByTestId('generated-app-preview')).toBeVisible()
  await expect(page.getByText('No specialized app template matched this brief.')).toBeVisible()
})
