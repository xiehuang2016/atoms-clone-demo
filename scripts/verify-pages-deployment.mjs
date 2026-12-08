const rawPagesUrl = process.env.PAGES_URL?.trim()
const attempts = Number(process.env.PAGES_VERIFY_ATTEMPTS ?? 12)
const retryDelayMs = Number(process.env.PAGES_VERIFY_DELAY_MS ?? 5_000)

function normalizePagesUrl(value) {
  return value.endsWith('/') ? value : `${value}/`
}

function fail(message) {
  throw new Error(`Published Pages verification failed: ${message}`)
}

function sleep(duration) {
  return new Promise((resolve) => setTimeout(resolve, duration))
}

function extractReferences(html) {
  return [...html.matchAll(/\b(?:src|href)="([^"]+)"/g)].map((match) => match[1])
}

async function requestWithRetry(url, isValid, label) {
  let lastError = null

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(url, { cache: 'no-store' })
      const body = await response.text()
      if (isValid(response, body)) return { response, body }
      lastError = new Error(`${label} returned HTTP ${response.status}.`)
    } catch (error) {
      lastError = error
    }

    if (attempt < attempts) await sleep(retryDelayMs)
  }

  throw lastError ?? new Error(`${label} could not be verified.`)
}

async function main() {
  if (!rawPagesUrl) fail('PAGES_URL is required.')

  const baseUrl = normalizePagesUrl(rawPagesUrl)
  const { body: homeHtml } = await requestWithRetry(
    baseUrl,
    (response, body) => response.ok && body.includes('<div id="root"></div>'),
    'home page',
  )

  const localRefs = extractReferences(homeHtml).filter((reference) => {
    if (!reference || reference.startsWith('#') || reference.startsWith('//')) return false
    return !/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(reference)
  })
  if (localRefs.length === 0) fail('The home page does not reference any local assets.')

  for (const reference of localRefs) {
    const assetUrl = new URL(reference, baseUrl)
    await requestWithRetry(
      assetUrl,
      (response, body) => response.ok && body.length > 0,
      `asset ${assetUrl.pathname}`,
    )
  }

  const entryScript = localRefs.find((reference) => /\/assets\/.+\.js(?:[?#].*)?$/.test(reference))
  if (!entryScript) fail('The home page does not reference a JavaScript entry.')

  const deepRouteUrl = new URL('ai-agents', baseUrl)
  await requestWithRetry(
    deepRouteUrl,
    (response, body) =>
      (response.status === 200 || response.status === 404) &&
      body.includes('<div id="root"></div>') &&
      body.includes(entryScript),
    'SPA deep-route fallback',
  )

  const fallbackUrl = new URL('404.html', baseUrl)
  await requestWithRetry(
    fallbackUrl,
    (response, body) => response.ok && body.includes('<div id="root"></div>') && body.includes(entryScript),
    '404.html fallback',
  )

  console.log(`Published Pages verified: ${baseUrl}`)
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
})
