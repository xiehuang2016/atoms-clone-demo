import { expect, test } from '@playwright/test'

test('skip link moves focus to the main content', async ({ page }) => {
  await page.goto('/atoms-clone-demo/')
  const skipLink = page.getByRole('link', { name: 'Skip to content' })
  await expect(
    page.getByRole('heading', { name: 'Turn ideas into products that sell' }).first(),
  ).toBeVisible()
  await page.keyboard.press('Tab')

  await expect(skipLink).toBeFocused()
  await expect(skipLink).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
})

test('navigation supports keyboard focus and Escape', async ({ page }) => {
  await page.goto('/atoms-clone-demo/')
  await expect(
    page.getByRole('heading', { name: 'Turn ideas into products that sell' }).first(),
  ).toBeVisible()
  for (let index = 0; index < 4; index += 1) {
    await page.keyboard.press('Tab')
  }
  const productButton = page.getByRole('button', { name: 'Product' })
  await expect(productButton).toBeFocused()
  const outlineStyle = await productButton.evaluate((element) => getComputedStyle(element).outlineStyle)
  expect(outlineStyle).not.toBe('none')
  await page.keyboard.press('Enter')
  await expect(productButton).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(productButton).toHaveAttribute('aria-expanded', 'false')
  await expect(productButton).toBeFocused()

  await productButton.click()
  await expect(productButton).toHaveAttribute('aria-expanded', 'true')
  await page.mouse.click(20, 400)
  await expect(productButton).toHaveAttribute('aria-expanded', 'false')
})

// 首页关键交互：下拉菜单、锚点跳转、价格切换、FAQ 与移动菜单。
test('homepage interactions are functional', async ({ page }) => {
  await page.goto('/atoms-clone-demo/')

  const productButton = page.getByRole('button', { name: 'Product' })
  await productButton.click()
  await expect(productButton).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('link', { name: 'AI Agents', exact: true }).first()).toBeVisible()

  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'Pricing' })
    .click()
  await expect(page).toHaveURL(/#pricing$/)
  await expect(page.locator('#pricing')).toBeInViewport()
  const pricingTop = await page.locator('#pricing').evaluate((element) => element.getBoundingClientRect().top)
  expect(pricingTop).toBeGreaterThanOrEqual(64)

  await page.getByRole('button', { name: 'Monthly' }).click()
  await expect(page.getByRole('button', { name: 'Monthly' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByText('$20', { exact: true })).toBeVisible()

  const secondQuestion = page.getByRole('button', { name: 'What can I build with Atoms?' })
  await secondQuestion.click()
  await expect(secondQuestion).toHaveAttribute('aria-expanded', 'true')

  await expect(page.getByText('Product of the Week')).toBeVisible()

  await page.getByRole('button', { name: 'Show next success story' }).click()
  await expect(page.getByText('Windfall Creamery', { exact: true })).toBeVisible()
})

test('mobile menu closes after navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/atoms-clone-demo/')

  const menuButton = page.getByRole('button', { name: 'Open menu' })
  await menuButton.click()
  await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true')

  await page.getByRole('banner').getByRole('link', { name: 'Use Cases', exact: true }).click()
  await expect(page).toHaveURL(/\/usecases$/)
  await expect(page.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false')
})

test('mobile menu closes on Escape and returns focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/atoms-clone-demo/')
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.keyboard.press('Escape')

  const menuButton = page.getByRole('button', { name: 'Open menu' })
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  await expect(menuButton).toBeFocused()
})

test('builder validation focuses and describes the first field', async ({ page }) => {
  await page.goto('/atoms-clone-demo/builder')
  await page.getByRole('button', { name: 'Submit task' }).click()

  const projectName = page.getByLabel('Project name')
  await expect(projectName).toBeFocused()
  await expect(projectName).toHaveAttribute('aria-invalid', 'true')
  await expect(projectName).toHaveAttribute('aria-describedby', 'project-name-error')
  await expect(page.locator('#project-name-error')).toContainText('Project name is required')

  await projectName.fill('Accessible project')
  await page
    .getByLabel('Prompt')
    .fill('Build a clear project workspace that helps a small team review product ideas.')
  await page.getByRole('button', { name: 'Submit task' }).click()
  await expect(page.getByRole('checkbox', { name: 'Researcher' })).toBeFocused()
  await expect(page.getByRole('group', { name: 'Agents' })).toHaveAttribute(
    'aria-describedby',
    'project-agents-error',
  )
})

test('saved projects can be viewed and reopened in the builder', async ({ page }) => {
  await page.goto('/atoms-clone-demo/builder')
  await page.getByLabel('Project name').fill('Reusable product brief')
  await page
    .getByLabel('Prompt')
    .fill('Build a focused product planning workspace for small teams that need to review ideas quickly.')
  await page.getByRole('checkbox', { name: 'Architect' }).check()
  await page.getByRole('button', { name: 'Submit task' }).click()
  await expect(page.getByText('Status: generated')).toBeVisible()
  await page.getByRole('button', { name: 'Save project' }).click()
  await expect(page.getByText(/^Project saved at/)).toBeVisible()

  await page.goto('/atoms-clone-demo/builder/history')
  await expect(page.getByRole('heading', { name: 'Reusable product brief' })).toBeVisible()
  await page.getByRole('link', { name: 'View Reusable product brief details' }).click()
  await expect(page).toHaveURL(/\/builder\/history\/project-/)
  await expect(page.getByRole('heading', { name: 'Reusable product brief', level: 1 })).toBeVisible()

  await page.getByRole('link', { name: 'Open in builder' }).click()
  await expect(page).toHaveURL(/\/builder\?project=project-/)
  await expect(page.getByLabel('Project name')).toHaveValue('Reusable product brief')
  await expect(page.getByText('Status: generated')).toBeVisible()
})

test('use case remix prefills the builder', async ({ page }) => {
  await page.goto('/atoms-clone-demo/usecases')
  await page.getByRole('link', { name: 'Remix', exact: true }).first().click()

  await expect(page).toHaveURL(/\/builder\?/)
  await expect(page.getByLabel('Project name')).toHaveValue('AI App Builder')
  await expect(page.getByLabel('Prompt')).toHaveValue(/Create a ai app builder/i)
  await expect(page.getByRole('checkbox', { name: 'Engineer' })).toBeChecked()
})
