import type { ApiErrorCode, ApiFailure, ApiSuccess } from '../../types/api'

// API 响应工厂集中维护时间戳、消息与错误数据形状。
export function createApiSuccess<TData>(
  data: TData,
  message = 'success',
  timestamp = Date.now(),
): ApiSuccess<TData> {
  return {
    code: 'SUCCESS',
    message,
    data,
    timestamp,
  }
}

export function createApiFailure(code: ApiErrorCode, message: string, timestamp = Date.now()): ApiFailure {
  return {
    code,
    message,
    data: null,
    timestamp,
  }
}

export function normalizeErrorCode(status: number): ApiErrorCode {
  if (status === 400 || status === 422) return 'VALIDATION_ERROR'
  if (status === 404) return 'NOT_FOUND'
  if (status === 409) return 'CONFLICT'
  return 'INTERNAL_ERROR'
}
