import { delay, HttpResponse } from 'msw'
import type { z } from 'zod'
import type { ApiErrorCode } from '../../types/api'
import { createApiFailure, createApiSuccess, normalizeErrorCode } from '../../services/api/response'
import { firstValidationMessage } from '../../services/api/schemas'

function getMockDelayMs(): number {
  const rawDelay = import.meta.env.VITE_MOCK_API_DELAY_MS
  const parsed = Number(rawDelay ?? 0)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
}

export async function applyMockDelay(): Promise<void> {
  const delayMs = getMockDelayMs()
  if (delayMs > 0) {
    await delay(delayMs)
  }
}

export function successResponse<TData>(data: TData, status = 200): Response {
  return HttpResponse.json(createApiSuccess(data), { status })
}

export function failureResponse(code: ApiErrorCode, message: string, status?: number): Response {
  return HttpResponse.json(createApiFailure(code, message), {
    status: status ?? defaultHttpStatus(code),
  })
}

function defaultHttpStatus(code: ApiErrorCode): number {
  if (code === 'VALIDATION_ERROR') return 400
  if (code === 'NOT_FOUND') return 404
  if (code === 'CONFLICT') return 409
  if (code === 'API_MODE_ERROR') return 503
  if (code === 'NETWORK_ERROR') return 502
  if (code === 'INVALID_RESPONSE') return 502
  return 500
}

export async function readJsonBody<TData>(
  request: Request,
  schema: z.ZodType<TData>,
): Promise<{ success: true; data: TData } | { success: false; response: Response }> {
  try {
    const body: unknown = await request.json()
    const parsed = schema.safeParse(body)

    if (!parsed.success) {
      return {
        success: false,
        response: failureResponse('VALIDATION_ERROR', firstValidationMessage(parsed.error)),
      }
    }

    return { success: true, data: parsed.data }
  } catch {
    return {
      success: false,
      response: failureResponse('VALIDATION_ERROR', 'Request body must be valid JSON.'),
    }
  }
}

export async function runHandler(operation: () => Promise<Response> | Response): Promise<Response> {
  try {
    await applyMockDelay()
    return await operation()
  } catch (error) {
    const status =
      typeof error === 'object' && error !== null && 'status' in error && typeof error.status === 'number'
        ? error.status
        : 500
    const code = normalizeErrorCode(status)
    return failureResponse(
      code,
      error instanceof Error && code === 'INTERNAL_ERROR'
        ? 'The mock API could not complete the request.'
        : error instanceof Error
          ? error.message
          : 'The mock API could not complete the request.',
    )
  }
}
