import type { ApiConfig, ApiMode, ApiRuntimeState } from '../../types/api'
import { createApiConfig, resolveApiConfig } from './config'
import { abortPendingApiRequests } from './request-registry'

type RuntimeListener = (state: ApiRuntimeState) => void
type MockWorker = {
  start: (options?: {
    onUnhandledRequest?: 'bypass' | 'warn' | 'error'
    serviceWorker?: { url?: string }
  }) => Promise<unknown>
  stop: () => void
}

let runtimeConfig: ApiConfig = resolveApiConfig()
let runtimeStatus: ApiRuntimeState['status'] = runtimeConfig.error ? 'error' : 'idle'
let mockWorker: MockWorker | null = null
let mockWorkerStarted = false
const listeners = new Set<RuntimeListener>()

function runtimeState(): ApiRuntimeState {
  return {
    ...runtimeConfig,
    status: runtimeStatus,
  }
}

function notifyListeners(): void {
  const state = runtimeState()
  for (const listener of listeners) {
    listener(state)
  }
}

export function getApiConfig(): ApiConfig {
  return { ...runtimeConfig }
}

export function getApiRuntimeState(): ApiRuntimeState {
  return runtimeState()
}

export function subscribeApiRuntime(listener: RuntimeListener): () => void {
  listeners.add(listener)
  listener(runtimeState())
  return () => listeners.delete(listener)
}

async function stopMockWorker(): Promise<void> {
  if (mockWorker && mockWorkerStarted) {
    mockWorker.stop()
  }
  mockWorkerStarted = false
}

async function startMockWorker(): Promise<void> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return
  }

  if (!mockWorker) {
    const module = await import('../../mocks/api/browser')
    mockWorker = module.worker as MockWorker
  }

  if (!mockWorkerStarted) {
    await mockWorker.start({
      onUnhandledRequest: 'bypass',
      serviceWorker: {
        url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
      },
    })
    mockWorkerStarted = true
  }
}

function updateRuntimeConfig(config: ApiConfig): void {
  const changed =
    runtimeConfig.mode !== config.mode ||
    runtimeConfig.baseUrl !== config.baseUrl ||
    runtimeConfig.error?.code !== config.error?.code

  runtimeConfig = config
  runtimeStatus = config.error ? 'error' : 'idle'

  if (changed) {
    abortPendingApiRequests()
    notifyListeners()
  }
}

export function configureApiRuntime(mode: ApiMode, baseUrl = ''): ApiRuntimeState {
  updateRuntimeConfig(createApiConfig(mode, baseUrl))
  return runtimeState()
}

// 运行时切换必须重新初始化工人：Mock 启动 MSW，Real 停止 MSW 并校验 Base URL。
export async function switchApiRuntime(mode: ApiMode, baseUrl = ''): Promise<ApiRuntimeState> {
  return initializeApiRuntime(createApiConfig(mode, baseUrl))
}

// 应用启动时可调用；Real 缺少地址时停留在明确错误状态，不回退 Mock。
export async function initializeApiRuntime(config: ApiConfig = resolveApiConfig()): Promise<ApiRuntimeState> {
  updateRuntimeConfig(config)

  if (config.error) {
    await stopMockWorker()
    runtimeStatus = 'error'
    notifyListeners()
    return runtimeState()
  }

  runtimeStatus = 'starting'
  notifyListeners()

  try {
    if (config.mode === 'mock') {
      await startMockWorker()
    } else {
      await stopMockWorker()
    }
    runtimeStatus = 'ready'
  } catch {
    runtimeStatus = 'error'
    runtimeConfig = createApiConfig('mock', '')
    runtimeConfig.error = {
      code: 'API_MODE_ERROR',
      message: 'Mock API worker failed to start.',
      data: null,
      timestamp: Date.now(),
    }
  }

  notifyListeners()
  return runtimeState()
}

export async function stopApiRuntime(): Promise<void> {
  abortPendingApiRequests()
  await stopMockWorker()
  runtimeStatus = 'idle'
  notifyListeners()
}
