import { api, isDemoMode } from './api'
import { demoUsers } from './demoUsers'

export interface User {
  id: string
  email: string
  fullName: string
  name?:string
  phoneNumber?: string
  tenantId: string
  role: string
  isActive: boolean
  lastLoginAt?: string
  createdAt: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
  userId: string
  email: string
  fullName: string
  role: string
  tenantId: string
}

export interface RegisterRequest extends LoginRequest {
  fullName: string
}

export interface CreateUserRequest {
  tenantId: string
  fullName: string
  email: string
  password: string
  phoneNumber?: string
  role: string
}

export interface UpdateUserRequest {
  id: string
  fullName: string
  email: string
  phoneNumber?: string
  role: string
  isActive: boolean
}

export interface UpdateUserProfileRequest {
  id: string
  fullName: string
  email: string
  phoneNumber?: string
}

export const userService = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    if (isDemoMode) return demoUsers.login(credentials)
    const response = await api.post<LoginResponse>('/users/login', credentials)
    return response.data
  },

  register: async (data: RegisterRequest): Promise<LoginResponse> => {
    if (isDemoMode) return demoUsers.register(data)
    const response = await api.post<LoginResponse>('/users/register', data)
    return response.data
  },
  getCurrentUser: async (userId: string): Promise<User> => {
    if (isDemoMode) return demoUsers.get(userId)
    const response = await api.get<User>(`/users/${userId}`)
    return response.data
  },

  getUsersByTenant: async (tenantId: string): Promise<User[]> => {
    if (isDemoMode) return demoUsers.list(tenantId)
    const response = await api.get<User[]>(`/users/tenant/${tenantId}`)
    return response.data
  },

  createUser: async (data: CreateUserRequest): Promise<User> => {
    if (isDemoMode) return demoUsers.create(data)
    const response = await api.post<User>('/users', data)
    return response.data
  },

  updateUser: async (id: string, data: UpdateUserRequest): Promise<User> => {
    if (isDemoMode) return demoUsers.update(id, data)
    const response = await api.put<User>(`/users/${id}`, { ...data, id })
    return response.data
  },

  deleteUser: async (id: string): Promise<void> => {
    if (isDemoMode) return demoUsers.remove(id)
    await api.delete(`/users/${id}`)
  },

  updateUserProfile: async (id: string, data: UpdateUserProfileRequest): Promise<User> => {
    if (isDemoMode) return demoUsers.update(id, data)
    const response = await api.put<User>(`/users/${id}`, { ...data, id })
    return response.data
  },
}
