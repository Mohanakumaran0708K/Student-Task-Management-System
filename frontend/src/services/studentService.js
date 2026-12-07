import { apiRequest } from './api.js'

export function getStudents(options = {}) {
  return apiRequest('students', options)
}

export function getStudentById(id, options = {}) {
  return apiRequest(`students/${encodeURIComponent(id)}`, options)
}

export function createStudent(student, options = {}) {
  return apiRequest('students', { ...options, method: 'POST', body: student })
}

export function updateStudent(id, student, options = {}) {
  return apiRequest(`students/${encodeURIComponent(id)}`, { ...options, method: 'PUT', body: student })
}

export function deleteStudent(id, options = {}) {
  return apiRequest(`students/${encodeURIComponent(id)}`, { ...options, method: 'DELETE' })
}
