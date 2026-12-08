import { chromium } from '@playwright/test'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const screenshotsDir = path.join(root, 'reports/evidence/phase2/screenshots')
const dataDir = path.join(root, 'reports/evidence/phase2/data')
await mkdir(screenshotsDir, { recursive: true })
await mkdir(dataDir, { recursive: true })

const targets = [
  { url: 'https://atoms.dev/', slug: 'home', viewports: ['desktop-1440', 'desktop-1280', 'mobile-390'] },
  { url: 'https://atoms.dev/about', slug: 'about', viewports: ['desktop-1440'] },
  { url: 'https://atoms.dev/ai-agents', slug: 'ai-agents', viewports: ['desktop-1440'] },
  { url: 'https://atoms.dev/usecases', slug: 'usecases', viewports: ['desktop-1440'] },
  {
    url: 'https://atoms.dev/usecases/ai-app-builder',
    slug: 'usecases-ai-app-builder',
    viewports: ['desktop-1440'],
  },
  {
    url: 'https://atoms.dev/usecases/ai-website-builder',
    slug: 'usecases-ai-website-builder',
    viewports: ['desktop-1440'],
  },
]

const viewportSizes = {
  'desktop-1440': { width: 1440, height: 900 },
  'desktop-1280': { width: 1280, height: 800 },
  'mobile-390': { width: 390, height: 844 },
}

function cleanText(el) {
  return (el?.innerText ?? '').replace(/\s+/g, ' ').trim()
}

async function inspectPage(browser, target, viewportName) {
  const viewport = viewportSizes[viewportName]
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 })
  const startedAt = new Date().toISOString()
  const response = await page.goto(target.url, { waitUntil: 'load', timeout: 60000 })
  const screenshotPath = path.join(screenshotsDir, `${target.slug}-${viewportName}.png`)
  await page.screenshot({ path: screenshotPath, fullPage: true })
  const data = await page.evaluate(() => {
    const text = (el) => (el?.innerText ?? '').replace(/\s+/g, ' ').trim()
    const bbox = (el) => {
      const r = el.getBoundingClientRect()
      return {
        x: Math.round(r.x),
        y: Math.round(r.y),
        width: Math.round(r.width),
        height: Math.round(r.height),
      }
    }
    const linkInfo = [...document.querySelectorAll('a[href]')].map((a) => ({
      text: text(a).slice(0, 160),
      href: a.href,
      inHeader: Boolean(a.closest('header')),
      inFooter: Boolean(a.closest('footer')),
      inMain: Boolean(a.closest('main')),
      bbox: bbox(a),
    }))
    const buttonInfo = [...document.querySelectorAll('button,[role="button"]')].map((b) => ({
      text: text(b).slice(0, 160),
      ariaLabel: b.getAttribute('aria-label'),
      type: b.getAttribute('type'),
      bbox: bbox(b),
    }))
    const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5')].map((h) => ({
      tag: h.tagName.toLowerCase(),
      text: text(h).slice(0, 300),
      bbox: bbox(h),
    }))
    const sections = [...document.querySelectorAll('section,[data-section]')].map((s) => ({
      tag: s.tagName.toLowerCase(),
      id: s.id,
      className: typeof s.className === 'string' ? s.className.slice(0, 240) : '',
      text: text(s).slice(0, 1200),
      bbox: bbox(s),
    }))
    const bodyStyle = getComputedStyle(document.body)
    const h1 = document.querySelector('h1')
    const h1Style = h1 ? getComputedStyle(h1) : null
    const paragraph = document.querySelector('main p, p')
    const paragraphStyle = paragraph ? getComputedStyle(paragraph) : null
    const button = document.querySelector('button, a[class*="button"], a[class*="btn"], [role="button"]')
    const buttonStyle = button ? getComputedStyle(button) : null
    return {
      title: document.title,
      lang: document.documentElement.lang,
      metaDescription: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? null,
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? null,
      bodyStyle: {
        fontFamily: bodyStyle.fontFamily,
        fontSize: bodyStyle.fontSize,
        lineHeight: bodyStyle.lineHeight,
        color: bodyStyle.color,
        backgroundColor: bodyStyle.backgroundColor,
      },
      h1Style: h1Style
        ? {
            fontFamily: h1Style.fontFamily,
            fontSize: h1Style.fontSize,
            lineHeight: h1Style.lineHeight,
            fontWeight: h1Style.fontWeight,
            color: h1Style.color,
            letterSpacing: h1Style.letterSpacing,
          }
        : null,
      paragraphStyle: paragraphStyle
        ? {
            fontFamily: paragraphStyle.fontFamily,
            fontSize: paragraphStyle.fontSize,
            lineHeight: paragraphStyle.lineHeight,
            fontWeight: paragraphStyle.fontWeight,
            color: paragraphStyle.color,
          }
        : null,
      buttonStyle: buttonStyle
        ? {
            backgroundColor: buttonStyle.backgroundColor,
            color: buttonStyle.color,
            borderRadius: buttonStyle.borderRadius,
            padding: buttonStyle.padding,
            boxShadow: buttonStyle.boxShadow,
          }
        : null,
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight,
        scrollWidth: document.documentElement.scrollWidth,
        scrollHeight: document.documentElement.scrollHeight,
      },
      links: linkInfo,
      buttons: buttonInfo,
      headings,
      sections,
    }
  })
  await page.close()
  return {
    requestedUrl: target.url,
    slug: target.slug,
    viewportName,
    startedAt,
    httpStatus: response?.status() ?? null,
    screenshot: path.relative(root, screenshotPath),
    ...data,
  }
}

const browser = await chromium.launch({ headless: true })
const results = []
for (const target of targets) {
  for (const viewportName of target.viewports) {
    try {
      results.push(await inspectPage(browser, target, viewportName))
    } catch (error) {
      results.push({
        requestedUrl: target.url,
        slug: target.slug,
        viewportName,
        error: error instanceof Error ? error.message : String(error),
      })
    }
  }
}
await browser.close()
await writeFile(path.join(dataDir, 'phase2-site-audit.json'), JSON.stringify(results, null, 2) + '\n', 'utf8')
console.log(`Collected ${results.length} page snapshots.`)
for (const result of results) {
  console.log(
    `${result.viewportName}\t${result.httpStatus ?? 'ERR'}\t${result.slug}\t${result.title ?? result.error}`,
  )
}
