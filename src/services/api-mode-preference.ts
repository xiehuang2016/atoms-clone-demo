import type { ApiConfig, ApiMode } from '../types/api'
import { createApiConfig, resolveApiConfig } from './api/config'

const API_MODE_STORAGE_KEY = 'atoms-clone.api-mode.v1'

type ApiModePreference = {
  mode: ApiMode
  baseUrl: string
}

function getStorage(): Storage | null {
  if (typeof window === 'undefined') return null

  try {
    return window.localStorage
  } catch {
    return null
  }
}

// API 模式偏好与业务 Mock Database 分离，避免模式配置污染 Demo 数据。
export function readApiModePreference(): ApiModePreference | null {
  const storage = getStorage()
  if (!storage) return null

  try {
    const raw = storage.getItem(API_MODE_STORAGE_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'mode' in parsed &&
      (parsed.mode === 'mock' || parsed.mode === 'real') &&
      'baseUrl' in parsed &&
      typeof parsed.baseUrl === 'string'
    ) {
      return { mode: parsed.mode, baseUrl: parsed.baseUrl }
    }
  } catch {
    return null
  }

  return null
}

export function saveApiModePreference(preference: ApiModePreference): void {
  try {
    getStorage()?.setItem(API_MODE_STORAGE_KEY, JSON.stringify(preference))
  } catch {
    // 存储不可用时仍允许当前页面内完成模式切换。
  }
}

export function getInitialApiConfig(): ApiConfig {
  const preference = readApiModePreference()
  return preference ? createApiConfig(preference.mode, preference.baseUrl) : resolveApiConfig()
}

export { API_MODE_STORAGE_KEY }
