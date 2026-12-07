import { apiRequest } from './api.js'

export function getTasks({ search, status, priority, ...options } = {}) {
  const query = new URLSearchParams()

  if (typeof search === 'string' && search.trim()) {
    query.set('search', search.trim())
  }
  if (status) {
    query.set('status', status)
  }
  if (priority) {
    query.set('priority', priority)
  }

  const queryString = query.toString()
  return apiRequest(`tasks${queryString ? `?${queryString}` : ''}`, options)
}

export function getTaskById(id, options = {}) {
  return apiRequest(`tasks/${encodeURIComponent(id)}`, options)
}

export function getTasksByStudent(studentId, options = {}) {
  return apiRequest(`tasks/student/${encodeURIComponent(studentId)}`, options)
}

export function createTask(task, options = {}) {
  return apiRequest('tasks', { ...options, method: 'POST', body: task })
}

export function updateTask(id, task, options = {}) {
  return apiRequest(`tasks/${encodeURIComponent(id)}`, { ...options, method: 'PUT', body: task })
}

export function deleteTask(id, options = {}) {
  return apiRequest(`tasks/${encodeURIComponent(id)}`, { ...options, method: 'DELETE' })
}

export function completeTask(id, options = {}) {
  return apiRequest(`tasks/${encodeURIComponent(id)}/complete`, { ...options, method: 'PATCH' })
}
