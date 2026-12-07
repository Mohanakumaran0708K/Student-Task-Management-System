import { API_ROOT } from './apiConfig.js'

export class ApiError extends Error {
  constructor(message, { status = 0, kind = 'http', details = null, cause = null } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.kind = kind
    this.details = details
    this.errors = details && typeof details === 'object' ? details.errors ?? null : null

    if (cause) {
      this.cause = cause
    }
  }
}

async function readResponseBody(response) {
  if (response.status === 204 || response.status === 205) {
    return null
  }

  const text = await response.text()
  if (!text) {
    return null
  }

  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

function getErrorMessage(body, status) {
  if (typeof body === 'string' && body.trim()) {
    return body
  }

  if (body && typeof body === 'object') {
    return body.detail || body.title || body.message || `The request failed with status ${status}.`
  }

  return `The request failed with status ${status}.`
}

function getErrorKind(status) {
  switch (status) {
    case 400:
      return 'validation'
    case 404:
      return 'not-found'
    case 409:
      return 'conflict'
    default:
      return 'http'
  }
}

export async function apiRequest(path, { method = 'GET', body, headers = {}, signal } = {}) {
  const normalizedPath = String(path).replace(/^\/+/, '')
  const url = `${API_ROOT}/${normalizedPath}`
  const requestHeaders = {
    Accept: 'application/json',
    ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
    ...headers,
  }

  let response
  try {
    response = await fetch(url, {
      method,
      headers: requestHeaders,
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
      signal,
    })
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw error
    }

    throw new ApiError('Unable to reach the Student Task Management API.', {
      kind: 'network',
      cause: error,
    })
  }

  const responseBody = await readResponseBody(response)
  if (!response.ok) {
    throw new ApiError(getErrorMessage(responseBody, response.status), {
      status: response.status,
      kind: getErrorKind(response.status),
      details: responseBody,
    })
  }

  return responseBody
}
