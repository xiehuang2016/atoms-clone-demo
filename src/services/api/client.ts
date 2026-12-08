import { z } from 'zod'
import type { ApiResponse } from '../../types/api'
import { apiEnvelopeSchema } from './schemas'
import { createApiFailure, createApiSuccess, normalizeErrorCode } from './response'
import { getApiConfig } from './runtime'
import { registerApiRequest } from './request-registry'
import { mockApiPath } from './paths'

export const DEFAULT_API_TIMEOUT_MS = 15_000

export type ApiRequestOptions<TData> = Omit<RequestInit, 'signal'> & {
  schema?: z.ZodType<TData>
  signal?: AbortSignal
  timeoutMs?: number
}

export function resolveRequestUrl(path: string, config = getApiConfig()): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`

  if (config.mode === 'mock') {
    return mockApiPath(normalizedPath)
  }

  if (config.baseUrl.endsWith('/api') && normalizedPath.startsWith('/api/')) {
    return `${config.baseUrl}${normalizedPath.slice(4)}`
  }

  return `${config.baseUrl}${normalizedPath}`
}

async function parseResponse<TData>(
  response: Response,
  schema: z.ZodType<TData> | undefined,
): Promise<ApiResponse<TData>> {
  let body: unknown

  try {
    const rawBody = await response.text()
    body = rawBody ? JSON.parse(rawBody) : null
  } catch {
    return createApiFailure(
      response.ok ? 'INVALID_RESPONSE' : normalizeErrorCode(response.status),
      'API response was not valid JSON.',
    )
  }

  const envelope = apiEnvelopeSchema.safeParse(body)
  if (!envelope.success) {
    return createApiFailure(
      response.ok ? 'INVALID_RESPONSE' : normalizeErrorCode(response.status),
      response.ok
        ? 'API response did not match the unified response contract.'
        : response.statusText || 'Request failed.',
    )
  }

  if (envelope.data.code !== 'SUCCESS') {
    return {
      code: envelope.data.code,
      message: envelope.data.message,
      data: null,
      timestamp: envelope.data.timestamp,
    }
  }

  if (!response.ok) {
    return createApiFailure(normalizeErrorCode(response.status), response.statusText || 'Request failed.')
  }

  if (!schema) {
    return createApiSuccess(envelope.data.data as TData, envelope.data.message, envelope.data.timestamp)
  }

  const dataResult = schema.safeParse(envelope.data.data)
  if (!dataResult.success) {
    return createApiFailure('INVALID_RESPONSE', 'API response data did not match the expected schema.')
  }

  return createApiSuccess(dataResult.data, envelope.data.message, envelope.data.timestamp)
}

// 所有领域 Service 的唯一 HTTP 入口，集中处理 URL、Header、错误和响应校验。
export async function apiRequest<TData>(
  path: string,
  options: ApiRequestOptions<TData> = {},
): Promise<ApiResponse<TData>> {
  const config = getApiConfig()
  if (config.error) {
    return config.error
  }

  const { schema, timeoutMs = DEFAULT_API_TIMEOUT_MS, signal: externalSignal, ...requestInit } = options
  const controller = new AbortController()
  const unregister = registerApiRequest(controller)
  let abortCause: 'runtime' | 'external' | 'timeout' | null = null
  const markRuntimeAbort = () => {
    abortCause ??= 'runtime'
  }
  controller.signal.addEventListener('abort', markRuntimeAbort, { once: true })
  const abortWithCause = (cause: NonNullable<typeof abortCause>) => {
    if (abortCause) return
    abortCause = cause
    controller.abort()
  }
  const abortFromExternalSignal = () => {
    abortWithCause('external')
  }
  if (externalSignal?.aborted) {
    abortWithCause('external')
  } else {
    externalSignal?.addEventListener('abort', abortFromExternalSignal, { once: true })
  }

  const timeoutId =
    Number.isFinite(timeoutMs) && timeoutMs > 0
      ? setTimeout(() => abortWithCause('timeout'), timeoutMs)
      : null

  const headers = new Headers(requestInit.headers)
  headers.set('Accept', 'application/json')
  if (requestInit.body !== undefined && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  try {
    const response = await fetch(resolveRequestUrl(path), {
      ...requestInit,
      headers,
      signal: controller.signal,
    })
    return await parseResponse(response, schema)
  } catch {
    if (abortCause === 'runtime') {
      return createApiFailure('API_MODE_ERROR', 'Request was cancelled because the API runtime changed.')
    }
    if (abortCause === 'timeout') {
      return createApiFailure('NETWORK_ERROR', 'Request timed out.')
    }
    if (abortCause === 'external') {
      return createApiFailure('NETWORK_ERROR', 'Request was cancelled by the caller.')
    }
    return createApiFailure('NETWORK_ERROR', 'Network request failed.')
  } finally {
    if (timeoutId) clearTimeout(timeoutId)
    controller.signal.removeEventListener('abort', markRuntimeAbort)
    externalSignal?.removeEventListener('abort', abortFromExternalSignal)
    unregister()
  }
}
