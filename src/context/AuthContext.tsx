import React, { createContext, useContext, useState, useEffect } from 'react'
import { storage } from '@/utils/storage'
import { User, LoginRequest } from '@/services/userService'
import { useLogin } from '@/hooks/useAuth'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (credentials: LoginRequest) => Promise<void>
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

  useEffect(() => {
    const initAuth = async () => {
      const token = storage.getToken()
      const savedUser = storage.getUser()

      if (token && savedUser) {
        try {
          setUser(JSON.parse(savedUser))
        } catch (error) {
          console.error('Failed to parse user:', error)
          storage.removeToken()
          storage.removeUser()
        }
      }
      setIsLoading(false)
    }

    initAuth()
  }, [])

  const login = async (credentials: LoginRequest) => {
    try {
      // API call commented out - allowing login without API check
      // const response = await loginMutation.mutateAsync(credentials)
      // storage.setToken(response.token)

      // Mock response for development - bypass API
      const mockToken = 'mock-jwt-token-' + Date.now()
      storage.setToken(mockToken)

      // Create mock user from credentials
      const user: User = {
        id: 'mock-user-id',
        email: credentials.email,
        name: credentials.email.split('@')[0], // Use email prefix as name
        createdAt: new Date().toISOString(),
        fullName: credentials.email.split('@')[0],
        isActive: true,
        tenantId: 'mock-tenant-id',
        role: 'BusinessOwner',
      }

      storage.setUser(JSON.stringify(user))
      setUser(user)
    } catch (error) {
      throw error
    }
  }

  const logout = () => {
    storage.removeToken()
    storage.removeUser()
    setUser(null)
    loginMutation.reset() // Reset login mutation state
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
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
