import React, { createContext, useContext, useState, useEffect } from 'react'
import { storage } from '@/utils/storage'
import { userService, type User, type LoginRequest, type LoginResponse, type RegisterRequest } from '@/services/userService'
import { useLogin } from '@/hooks/useAuth'
import { isDemoMode } from '@/services/api'
import { useQueryClient } from '@tanstack/react-query'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (credentials: LoginRequest) => Promise<void>
  register: (data: RegisterRequest) => Promise<void>
  syncProfile: (profile: User) => void
  logout: () => void
  loginError: Error | null
  loginIsLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Use React Query for login mutation
  const loginMutation = useLogin()
  const queryClient = useQueryClient()

  useEffect(() => {
    const initAuth = () => {
      const token = storage.getToken()
      const savedUser = storage.getUser()

      if (token && savedUser && !token.startsWith('mock-jwt-token-') && token.startsWith('demo:') === isDemoMode) {
        try {
          setUser(JSON.parse(savedUser))
        } catch (error) {
          console.error('Failed to parse user:', error)
          storage.removeToken()
          storage.removeUser()
        }
      } else if (token || savedUser) {
        storage.removeToken()
        storage.removeUser()
      }
      setIsLoading(false)
    }

    initAuth()
  }, [])

  const startSession = async ({ token, userId }: LoginResponse) => {
    queryClient.clear()
    try {
      storage.setToken(token)
      const profile = await userService.getCurrentUser(userId)
      storage.setUser(JSON.stringify(profile))
      queryClient.setQueryData(['current-user', profile.id], profile)
      setUser(profile)
    } catch (error) {
      storage.removeToken()
      storage.removeUser()
      throw error
    }
  }

  const login = async (credentials: LoginRequest) => startSession(await loginMutation.mutateAsync(credentials))
  const register = async (data: RegisterRequest) => startSession(await userService.register(data))
  const syncProfile = (profile: User) => {
    if (profile.id !== user?.id || !storage.getToken()) return
    storage.setUser(JSON.stringify(profile))
    setUser(profile)
  }

  const logout = () => {
    storage.removeToken()
    storage.removeUser()
    setUser(null)
    loginMutation.reset()
    queryClient.clear()
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        syncProfile,
        logout,
        loginError: loginMutation.error,
        loginIsLoading: loginMutation.isPending,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
