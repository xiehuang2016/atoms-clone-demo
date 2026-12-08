import type { ApiConfig, ApiFailure, ApiMode } from '../../types/api'
import { createApiFailure } from './response'

type ApiEnvironment = {
  VITE_API_MODE?: string
  VITE_API_BASE_URL?: string
}

function normalizeBaseUrl(value: string | undefined): string {
  return (value ?? '').trim().replace(/\/+$/, '')
}

function modeError(message: string): ApiFailure {
  return createApiFailure('API_MODE_ERROR', message)
}

// 环境配置只读取公开构建变量，不允许在仓库内保存服务密钥。
export function resolveApiConfig(
  env: ApiEnvironment = import.meta.env as unknown as ApiEnvironment,
): ApiConfig {
  const requestedMode = env.VITE_API_MODE?.trim() || 'mock'
  const baseUrl = normalizeBaseUrl(env.VITE_API_BASE_URL)

  if (requestedMode !== 'mock' && requestedMode !== 'real') {
    return {
      mode: 'real',
      baseUrl,
      source: 'real',
      error: modeError('VITE_API_MODE must be either "mock" or "real".'),
    }
  }

  if (requestedMode === 'real' && !baseUrl) {
    return {
      mode: 'real',
      baseUrl: '',
      source: 'real',
      error: modeError('VITE_API_BASE_URL is required when API mode is "real".'),
    }
  }

  return {
    mode: requestedMode,
    baseUrl,
    source: requestedMode,
    error: null,
  }
}

export function createApiConfig(mode: ApiMode, baseUrl = ''): ApiConfig {
  return resolveApiConfig({
    VITE_API_MODE: mode,
    VITE_API_BASE_URL: baseUrl,
  })
}
