import { access, readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(projectRoot, 'dist')
const basePath = normalizeBasePath(process.env.PAGES_BASE_PATH ?? '/atoms-clone-demo/')

function normalizeBasePath(value) {
  const trimmed = value.trim().replace(/^\/+|\/+$/g, '')
  return trimmed ? `/${trimmed}/` : '/'
}

function fail(message) {
  throw new Error(`Pages bundle verification failed: ${message}`)
}

function extractReferences(html) {
  return [...html.matchAll(/\b(?:src|href)="([^"]+)"/g)].map((match) => match[1])
}

function localReferences(html) {
  return extractReferences(html).filter((reference) => {
    if (!reference || reference.startsWith('#') || reference.startsWith('//')) return false
    return !/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(reference)
  })
}

function resolveBundlePath(reference) {
  const pathname = decodeURIComponent(reference.split(/[?#]/, 1)[0])
  if (!pathname.startsWith(basePath)) {
    fail(`${reference} is outside the configured base path ${basePath}`)
  }
  return path.join(distDir, pathname.slice(basePath.length))
}

async function main() {
  const indexPath = path.join(distDir, 'index.html')
  const fallbackPath = path.join(distDir, '404.html')
  const noJekyllPath = path.join(distDir, '.nojekyll')
  const workerPath = path.join(distDir, 'mockServiceWorker.js')

  const indexHtml = await readFile(indexPath, 'utf8')
  const fallbackHtml = await readFile(fallbackPath, 'utf8')

  if (!indexHtml.includes('<div id="root"></div>')) {
    fail('dist/index.html does not contain the React root element.')
  }
  if (indexHtml.includes('/src/main.tsx')) {
    fail('dist/index.html still references the Vite development entry.')
  }
  if (indexHtml !== fallbackHtml) {
    fail('dist/404.html must be an exact copy of dist/index.html.')
  }

  const refs = localReferences(indexHtml)
  if (!refs.some((reference) => /\/assets\/.+-[A-Za-z0-9_-]{8,}\.js(?:[?#].*)?$/.test(reference))) {
    fail('No content-hashed JavaScript entry was found in dist/index.html.')
  }
  if (!refs.some((reference) => /\/assets\/.+-[A-Za-z0-9_-]{8,}\.css(?:[?#].*)?$/.test(reference))) {
    fail('No content-hashed CSS entry was found in dist/index.html.')
  }

  for (const reference of refs) {
    const filePath = resolveBundlePath(reference)
    const fileStats = await stat(filePath)
    if (!fileStats.isFile() || fileStats.size === 0) {
      fail(`${reference} is missing or empty in dist.`)
    }
  }

  await access(noJekyllPath)
  await access(workerPath)

  console.log(`Pages bundle verified: base=${basePath}, assets=${refs.length}, fallback and worker present.`)
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
})
