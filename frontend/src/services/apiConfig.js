const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim()

// ASP.NET Core's recommended local development URL when no launch profile is configured.
export const API_BASE_URL = (configuredBaseUrl || 'http://localhost:5000').replace(/\/+$/, '')
export const API_ROOT = `${API_BASE_URL}/api`
