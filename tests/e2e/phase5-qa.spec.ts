import { expect, test, type Download, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'

const screenshotsDir = 'reports/evidence/phase5/screenshots'
const comparisonsDir = 'reports/evidence/phase5/comparisons'

async function readDownload(download: Download): Promise<unknown> {
  const downloadPath = await download.path()
  if (!downloadPath) throw new Error('Playwright did not expose the downloaded file path.')
  return JSON.parse(await readFile(downloadPath, 'utf8')) as unknown
}

async function revealWholePage(page: Page) {
  const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight)
  const viewportHeight = page.viewportSize()?.height ?? 900

  for (let offset = 0; offset < pageHeight; offset += Math.floor(viewportHeight * 0.75)) {
    await page.evaluate((top) => window.scrollTo(0, top), offset)
    await page.waitForTimeout(40)
  }

  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(250)
}

async function expectNoHorizontalOverflow(page: Page) {
  const layout = await page.evaluate(() => ({
    viewportWidth: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }))

  expect(layout.scrollWidth, JSON.stringify(layout)).toBeLessThanOrEqual(layout.viewportWidth)
}

test('public routes render and the primary CTA reaches Builder', async ({ page }) => {
  const consoleErrors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') {
      consoleErrors.push(`${message.text()} @ ${message.location().url}`)
    }
  })

  await page.goto('/atoms-clone-demo/')
  await expect(
    page.getByRole('heading', { name: 'Turn ideas into products that sell' }).first(),
  ).toBeVisible()
  await page.getByRole('link', { name: 'Start building', exact: true }).first().click()
  await expect(page).toHaveURL(/\/builder$/)
  await expect(page.getByRole('heading', { name: 'AI Application Builder workbench' })).toBeVisible()
  await expect(page.getByText('Mock API · Local demo data')).toBeVisible()

  // Builder 首次访问会启动 MSW；等待 Worker 接管后再连续跳转，避免导航被激活过程取消。
  await page.evaluate(async () => {
    if ('serviceWorker' in navigator) {
      await navigator.serviceWorker.ready
    }
  })

  for (const route of [
    '/atoms-clone-demo/ai-agents',
    '/atoms-clone-demo/usecases',
    '/atoms-clone-demo/usecases/ai-app-builder',
    '/atoms-clone-demo/usecases/ai-website-builder',
    '/atoms-clone-demo/builder/history',
  ]) {
    // 每个直接路径使用独立页面，避免同一帧内残留导航与 MSW 接管相互打断。
    const routePage = await page.context().newPage()
    await routePage.goto(route)
    await expect(routePage.getByRole('heading', { level: 1 })).toBeVisible()
    await routePage.close()
  }

  expect(consoleErrors).toEqual([])

  const missingPage = await page.context().newPage()
  await missingPage.goto('/atoms-clone-demo/missing-page')
  await expect(missingPage.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await missingPage.close()
})

test('Builder covers project type, build mode and generated execution records', async ({ page }) => {
  test.setTimeout(45_000)
  await page.goto('/atoms-clone-demo/builder')

  await page.getByLabel('Project name').fill('Phase 5 builder flow')
  await page
    .getByLabel('Prompt')
    .fill('Build a production web app that helps a small product team review launch decisions.')
  await page.getByRole('button', { name: 'App', exact: true }).click()
  await page.getByRole('button', { name: 'Production', exact: true }).click()
  await page.getByRole('checkbox', { name: 'Architect' }).check()
  await page.getByRole('checkbox', { name: 'Engineer' }).check()

  await expect(page.getByRole('button', { name: 'App', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('button', { name: 'Production', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )

  await page.getByRole('button', { name: 'Submit task' }).click()
  await expect(page.getByText('Status: generated')).toBeVisible({ timeout: 15_000 })
  await expect(page.getByTestId('generated-app-preview')).toBeVisible()
  await page.getByRole('tab', { name: 'Build details' }).click()
  await expect(page.getByText(/4 execution records$/)).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Build details' })).toBeVisible()
  await expect(page.getByRole('progressbar', { name: 'Agent execution progress' })).toHaveAttribute(
    'aria-valuenow',
    '100',
  )
})

test('saved project survives reload, exports valid JSON and cascades on delete', async ({ page }) => {
  test.setTimeout(60_000)
  const projectName = 'Phase 5 persistence project'

  await page.goto('/atoms-clone-demo/builder')
  await page.getByLabel('Project name').fill(projectName)
  await page
    .getByLabel('Prompt')
    .fill('Build a durable project workspace that supports review, export and clean removal.')
  await page.getByRole('checkbox', { name: 'Researcher' }).check()
  await page.getByRole('button', { name: 'Submit task' }).click()
  await expect(page.getByText('Status: generated')).toBeVisible({ timeout: 15_000 })
  await page.getByRole('button', { name: 'Save project' }).click()
  await expect(page.getByText(/^Project saved at/)).toBeVisible()

  await page.reload()
  await page.goto('/atoms-clone-demo/builder/history')
  await expect(page.getByRole('heading', { name: projectName })).toBeVisible()

  await page.goto('/atoms-clone-demo/builder')
  const databaseDownloadPromise = page.waitForEvent('download')
  await page.getByLabel('Demo data').getByRole('button', { name: 'Export JSON' }).click()
  const databaseDownload = await databaseDownloadPromise
  const database = (await readDownload(databaseDownload)) as {
    code?: unknown
    version?: number
    projects?: Array<{ id: string; name: string }>
    tasks?: Array<{ projectId: string }>
    executions?: Array<{ projectId: string }>
    history?: Array<{ projectId: string }>
  }
  const savedProject = database.projects?.find((project) => project.name === projectName)
  expect(database.code).toBeUndefined()
  expect(database.version).toBe(1)
  expect(savedProject).toBeDefined()
  if (!savedProject) throw new Error('Exported database did not contain the saved project.')
  expect(database.tasks?.some((task) => task.projectId === savedProject.id)).toBe(true)
  expect(database.executions?.some((execution) => execution.projectId === savedProject.id)).toBe(true)
  expect(database.history?.some((entry) => entry.projectId === savedProject.id)).toBe(true)

  await page.goto('/atoms-clone-demo/builder/history')
  const projectCard = page.locator('li').filter({ hasText: projectName })
  const projectDownloadPromise = page.waitForEvent('download')
  await projectCard.getByRole('button', { name: 'Export JSON' }).click()
  const projectDownload = await projectDownloadPromise
  const exportedProject = (await readDownload(projectDownload)) as {
    code?: unknown
    id?: string
    name?: string
    prompt?: string
    result?: unknown
  }
  expect(exportedProject).toMatchObject({
    id: savedProject.id,
    name: projectName,
  })
  expect(exportedProject.code).toBeUndefined()
  expect(exportedProject.prompt).toContain('durable project workspace')
  expect(exportedProject.result).not.toBeNull()

  page.once('dialog', (dialog) => void dialog.accept())
  await projectCard.getByRole('button', { name: `Delete ${projectName}` }).click()
  await expect(page.getByRole('heading', { name: projectName })).toBeHidden()

  const remainingState = await page.evaluate(() => {
    const raw = window.localStorage.getItem('atoms-clone.api-database.v1')
    return raw ? JSON.parse(raw) : null
  })
  expect(remainingState.projects.some((project: { id: string }) => project.id === savedProject.id)).toBe(
    false,
  )
  expect(remainingState.tasks.some((task: { projectId: string }) => task.projectId === savedProject.id)).toBe(
    false,
  )
  expect(
    remainingState.executions.some(
      (execution: { projectId: string }) => execution.projectId === savedProject.id,
    ),
  ).toBe(false)
  expect(
    remainingState.history.some((entry: { projectId: string }) => entry.projectId === savedProject.id),
  ).toBe(false)

  await page.goto(`/atoms-clone-demo/builder/history/${savedProject.id}`)
  await expect(page.getByRole('heading', { name: 'Project not found' })).toBeVisible()
})

for (const viewport of [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'desktop-1280', width: 1280, height: 800 },
  { name: 'mobile-390', width: 390, height: 844 },
]) {
  test(`Phase 5 homepage visual evidence at ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height })
    await page.goto('/atoms-clone-demo/')

    const heading = page.getByRole('heading', { name: 'Turn ideas into products that sell' }).first()
    await expect(heading).toBeVisible()
    await expect(page.getByRole('banner')).toBeVisible()
    await expectNoHorizontalOverflow(page)

    const metrics = await heading.evaluate((element) => {
      const headingStyle = getComputedStyle(element)
      const section = element.closest('section')
      const gradientLayer = section?.querySelector<HTMLElement>('[aria-hidden="true"]')
      const rect = element.getBoundingClientRect()
      return {
        fontFamily: headingStyle.fontFamily,
        fontSize: headingStyle.fontSize,
        lineHeight: headingStyle.lineHeight,
        headingLeft: Math.round(rect.left),
        headingRight: Math.round(rect.right),
        viewportWidth: window.innerWidth,
        gradient: gradientLayer ? getComputedStyle(gradientLayer).backgroundImage : '',
      }
    })

    expect(metrics.fontFamily).toContain('IBM Plex Sans')
    expect(metrics.headingLeft).toBeGreaterThanOrEqual(0)
    expect(metrics.headingRight).toBeLessThanOrEqual(metrics.viewportWidth)
    expect(metrics.gradient).toContain('radial-gradient')

    await revealWholePage(page)
    await page.screenshot({
      path: `${screenshotsDir}/home-${viewport.name}.png`,
      fullPage: true,
    })

    let referenceImage: string
    try {
      referenceImage = await readFile(
        `reports/evidence/phase2/screenshots/home-${viewport.name}.png`,
        'base64',
      )
    } catch (error) {
      // 截图证据按本地生成策略不入库，CI 中缺少基准图时只验证当前实现。
      const errorCode =
        typeof error === 'object' && error !== null && 'code' in error ? error.code : undefined
      if (errorCode === 'ENOENT') {
        test.info().annotations.push({
          type: 'notice',
          description:
            'Reference screenshot is not committed; implementation screenshot was captured without a fold comparison.',
        })
        return
      }
      throw error
    }
    const implementationImage = await readFile(`${screenshotsDir}/home-${viewport.name}.png`, 'base64')
    await page.setViewportSize({ width: viewport.width * 2 + 8, height: viewport.height })
    await page.setContent(`
      <style>
        * { box-sizing: border-box; }
        body {
          display: flex;
          gap: 8px;
          margin: 0;
          overflow: hidden;
          background: #111;
        }
        .frame {
          width: ${viewport.width}px;
          height: ${viewport.height}px;
          overflow: hidden;
          flex: none;
        }
        img {
          display: block;
          width: ${viewport.width}px;
          height: auto;
        }
      </style>
      <div class="frame"><img alt="Official Atoms reference" src="data:image/png;base64,${referenceImage}" /></div>
      <div class="frame"><img alt="Phase 5 implementation" src="data:image/png;base64,${implementationImage}" /></div>
    `)
    await page.waitForFunction(() =>
      [...document.images].every((image) => image.complete && image.naturalWidth > 0),
    )
    await page.screenshot({
      path: `${comparisonsDir}/home-${viewport.name}-fold-compare.png`,
      fullPage: false,
    })
  })
}

for (const viewport of [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'mobile-390', width: 390, height: 844 },
]) {
  test(`Phase 5 Builder and history evidence at ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height })

    await page.goto('/atoms-clone-demo/builder')
    await expect(page.getByRole('heading', { name: 'AI Application Builder workbench' })).toBeVisible()
    await expect(page.getByRole('checkbox', { name: 'Researcher' })).toBeVisible()
    await expectNoHorizontalOverflow(page)
    await page.screenshot({
      path: `${screenshotsDir}/builder-${viewport.name}.png`,
      fullPage: true,
    })

    await page.goto('/atoms-clone-demo/builder/history')
    await expect(page.getByRole('heading', { name: 'Project history' })).toBeVisible()
    await expect(page.getByText('View details').first()).toBeVisible()
    await expectNoHorizontalOverflow(page)
    await revealWholePage(page)
    await page.screenshot({
      path: `${screenshotsDir}/history-${viewport.name}.png`,
      fullPage: true,
    })
  })
}
