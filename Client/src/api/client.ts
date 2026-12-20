import type { ApiError } from '../types/booking'

type RequestOptions = Omit<RequestInit, 'body' | 'method'> & {
  method?: 'GET' | 'POST'
  body?: unknown
  idempotencyKey?: string
}

export class ApiRequestError extends Error {
  readonly status: number
  readonly payload: ApiError | unknown

  constructor(status: number, payload: ApiError | unknown) {
    super(typeof payload === 'object' && payload !== null && 'message' in payload && typeof payload.message === 'string'
      ? payload.message
      : `Request failed with HTTP ${status}`)
    this.status = status
    this.payload = payload
    this.name = 'ApiRequestError'
  }
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<{ status: number; data: T }> {
  const headers = new Headers(options.headers)
  if (options.body !== undefined) headers.set('Content-Type', 'application/json')
  if (options.method === 'POST') headers.set('Idempotency-Key', options.idempotencyKey ?? crypto.randomUUID())
  const response = await fetch(path, {
    ...options,
    method: options.method ?? 'GET',
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  })
  const text = await response.text()
  let payload: unknown
  try {
    payload = text ? JSON.parse(text) : undefined
  } catch {
    payload = text
  }
  if (!response.ok) throw new ApiRequestError(response.status, payload)
  return { status: response.status, data: payload as T }
}
