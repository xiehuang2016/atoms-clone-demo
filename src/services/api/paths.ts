function normalizeBasePath(baseUrl: string): string {
  const trimmed = baseUrl.trim()
  if (!trimmed || trimmed === '/') return ''

  return `/${trimmed.replace(/^\/+|\/+$/g, '')}`
}

// Mock API 必须与 MSW Worker 共存于应用 base path，否则子路径部署时无法被 Worker 拦截。
export function mockApiPath(path: string, baseUrl = import.meta.env.BASE_URL): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return `${normalizeBasePath(baseUrl)}${normalizedPath}`
}
