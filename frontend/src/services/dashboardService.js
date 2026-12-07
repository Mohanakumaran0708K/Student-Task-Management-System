import { apiRequest } from './api.js'

export function getDashboardStats(options = {}) {
  return apiRequest('dashboard/stats', options)
}
