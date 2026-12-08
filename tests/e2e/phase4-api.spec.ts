import { expect, test, type Page } from '@playwright/test'
import { createServer } from 'node:http'

const screenshotsDir = 'reports/evidence/phase4/screenshots'

async function expectNoHorizontalOverflow(page: Page) {
  const layout = await page.evaluate(() => ({
    viewportWidth: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }))

  expect(layout.scrollWidth, JSON.stringify(layout)).toBeLessThanOrEqual(layout.viewportWidth)
}

test('Builder exposes its API data source and supports direct route loading', async ({ page }) => {
  await page.goto('/atoms-clone-demo/builder')

  await expect(page.getByRole('heading', { name: 'AI Application Builder workbench' })).toBeVisible()
  const sourcePanel = page.getByRole('region', { name: 'API source' })
  await expect(sourcePanel.getByRole('status')).toHaveText('Mock API · Local demo data')
  await expect(page.getByRole('status').filter({ hasText: 'Loading agents…' })).toBeHidden()
  await expect(page.getByRole('checkbox', { name: 'Researcher' })).toBeVisible()

  await page.reload()
  await expect(page.getByRole('region', { name: 'API source' }).getByRole('status')).toHaveText(
    'Mock API · Local demo data',
  )
  await expect(page.getByRole('checkbox', { name: 'Researcher' })).toBeVisible()
})

test('switching to Real mode reloads Builder data from the selected source', async ({ page }) => {
  const apiServer = createServer((request, response) => {
    if (request.url !== '/api/agents') {
      response.writeHead(404).end()
      return
    }

    response.writeHead(200, {
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json',
    })
    response.end(
      JSON.stringify({
        code: 'SUCCESS',
        message: 'success',
        data: [
          {
            id: 'remote-agent',
            name: 'Remote Agent',
            role: 'Remote',
            description: 'Loaded from the selected Real API.',
            capabilities: ['Remote data'],
          },
        ],
        timestamp: Date.now(),
      }),
    )
  })
  await new Promise<void>((resolve) => apiServer.listen(0, '127.0.0.1', resolve))

  try {
    const address = apiServer.address()
    if (!address || typeof address === 'string') throw new Error('Real API test server did not start.')

    await page.goto('/atoms-clone-demo/builder')
    const sourcePanel = page.getByRole('region', { name: 'API source' })
    await expect(page.getByRole('checkbox', { name: 'Researcher' })).toBeVisible()
    await sourcePanel.getByRole('button', { name: 'Real', exact: true }).click()
    await sourcePanel.getByLabel('Real API base URL').fill(`http://127.0.0.1:${address.port}`)
    await sourcePanel.getByRole('button', { name: 'Apply API mode' }).click()

    await expect(sourcePanel.getByRole('status')).toHaveText('Real API · Remote backend')
    await expect(page.getByRole('checkbox', { name: 'Remote Agent' })).toBeVisible()
  } finally {
    await new Promise<void>((resolve, reject) => {
      apiServer.close((error) => (error ? reject(error) : resolve()))
    })
  }
})

test('history renders the API-backed empty state', async ({ page }) => {
  await page.addInitScript(() => {
    window.localStorage.setItem(
      'atoms-clone.api-database.v1',
      JSON.stringify({
        version: 1,
        projects: [],
        tasks: [],
        executions: [],
        history: [],
      }),
    )
  })

  await page.goto('/atoms-clone-demo/builder/history')
  await expect(page.getByRole('heading', { name: 'Project history' })).toBeVisible()
  await expect(page.getByText('No saved projects yet')).toBeVisible()
  await expect(page.getByText('Mock API · Local demo data', { exact: true })).toBeVisible()
})

test('missing project detail exposes a clear not-found state', async ({ page }) => {
  await page.goto('/atoms-clone-demo/builder/history/missing-project')

  await expect(page.getByRole('heading', { name: 'Project not found' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Back to project history' })).toBeVisible()
})

test('Builder and history remain usable at the 390px breakpoint', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })

  await page.goto('/atoms-clone-demo/builder')
  await expect(page.getByRole('heading', { name: 'AI Application Builder workbench' })).toBeVisible()
  await expectNoHorizontalOverflow(page)
  await page.screenshot({
    path: `${screenshotsDir}/builder-mobile-390.png`,
    fullPage: true,
  })

  await page.goto('/atoms-clone-demo/builder/history')
  await expect(page.getByRole('heading', { name: 'Project history' })).toBeVisible()
  await expect(page.getByText('View details').first()).toBeVisible()
  await expectNoHorizontalOverflow(page)
  await page.screenshot({
    path: `${screenshotsDir}/history-mobile-390.png`,
    fullPage: true,
  })
})
