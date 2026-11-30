import axios from 'axios'
import { storage } from '@/utils/storage'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.trim()
export const isDemoMode = !API_BASE_URL

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use(
  config => {
    const token = storage.getToken()
    if (token && !isDemoMode && !token.startsWith('demo:') && !token.startsWith('mock-jwt-token-')) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401 && error.config?.headers?.Authorization) {
      storage.removeToken()
      storage.removeUser()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)
