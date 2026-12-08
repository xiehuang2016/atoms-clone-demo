import { expect, test, type Page } from '@playwright/test'

const screenshotsDir = 'reports/evidence/phase3.2/screenshots'

const viewports = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'desktop-1280', width: 1280, height: 800 },
  { name: 'mobile-390', width: 390, height: 844 },
]

const corePages = [
  { slug: 'ai-agents', path: '/atoms-clone-demo/ai-agents' },
  { slug: 'usecases', path: '/atoms-clone-demo/usecases' },
  { slug: 'usecases-ai-app-builder', path: '/atoms-clone-demo/usecases/ai-app-builder' },
  {
    slug: 'usecases-ai-website-builder',
    path: '/atoms-clone-demo/usecases/ai-website-builder',
  },
]

// 逐屏滚动以触发 whileInView 动画，否则 fullPage 截图会把未进入视口的模块记录为透明。
async function revealWholePage(page: Page) {
  const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight)
  const viewportHeight = page.viewportSize()?.height ?? 900

  for (let offset = 0; offset < pageHeight; offset += Math.floor(viewportHeight * 0.75)) {
    await page.evaluate((top) => window.scrollTo(0, top), offset)
    await page.waitForTimeout(60)
  }

  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(300)
}

// Phase 3 视觉证据：使用固定视口采集首页与 Builder 全页截图。
for (const viewport of viewports) {
  test(`capture homepage at ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height })
    await page.goto('/atoms-clone-demo/')

    await expect(
      page.getByRole('heading', { name: 'Turn ideas into products that sell' }).first(),
    ).toBeVisible()
    await expect(page.getByRole('heading', { name: 'What can Atoms build?' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Pricing', exact: true })).toBeVisible()

    const layout = await page.evaluate(() => {
      const widestElements = [...document.querySelectorAll<HTMLElement>('body *')]
        .map((element) => {
          const rect = element.getBoundingClientRect()
          return {
            tag: element.tagName.toLowerCase(),
            className: typeof element.className === 'string' ? element.className.slice(0, 180) : '',
            text: element.textContent?.replace(/\s+/g, ' ').trim().slice(0, 80),
            left: Math.round(rect.left),
            right: Math.round(rect.right),
          }
        })
        .sort((left, right) => right.right - left.right)
        .slice(0, 12)

      return {
        viewportWidth: window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        widestElements,
      }
    })
    expect(layout.scrollWidth, JSON.stringify(layout, null, 2)).toBeLessThanOrEqual(layout.viewportWidth)

    await revealWholePage(page)
    await page.screenshot({
      path: `${screenshotsDir}/home-${viewport.name}.png`,
      fullPage: true,
    })
  })
}

test('capture builder workbench at desktop-1440', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/atoms-clone-demo/builder')
  await expect(page.getByRole('heading', { name: 'AI Application Builder workbench' })).toBeVisible()

  await page.screenshot({
    path: `${screenshotsDir}/builder-desktop-1440.png`,
    fullPage: true,
  })
})

test('capture core product pages at desktop-1440', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })

  for (const target of corePages) {
    await page.goto(target.path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await revealWholePage(page)
    await page.screenshot({
      path: `${screenshotsDir}/${target.slug}-desktop-1440.png`,
      fullPage: true,
    })
  }
})

test('capture saved project history and detail at desktop-1440', async ({ page }) => {
  test.setTimeout(60_000)
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/atoms-clone-demo/builder')
  await page.getByLabel('Project name').fill('Atlas workspace')
  await page
    .getByLabel('Prompt')
    .fill(
      'Build a focused project workspace for small teams that need to turn research notes into a clear launch plan.',
    )
  await page.getByRole('checkbox', { name: 'Engineer' }).check()
  await page.getByRole('button', { name: 'Submit task' }).click()
  await expect(page.getByText('Status: generated')).toBeVisible()
  await page.getByRole('button', { name: 'Save project' }).click()

  await page.goto('/atoms-clone-demo/builder/history')
  await revealWholePage(page)
  await page.screenshot({
    path: `${screenshotsDir}/project-history-desktop-1440.png`,
    fullPage: true,
  })

  await page.getByRole('link', { name: 'View Atlas workspace details' }).click()
  await revealWholePage(page)
  await page.screenshot({
    path: `${screenshotsDir}/project-detail-desktop-1440.png`,
    fullPage: true,
  })
})
