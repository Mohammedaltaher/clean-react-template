import { Navigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { Loading } from './Loading'
import { isDemoMode } from '@/services/api'

interface ProtectedRouteProps {
  children: React.ReactNode
  demoAdminOnly?: boolean
}

export const ProtectedRoute = ({ children, demoAdminOnly }: ProtectedRouteProps) => {
  const { isAuthenticated, isLoading, user } = useAuth()

  if (isLoading) {
    return <Loading />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (demoAdminOnly && isDemoMode && user?.role === 'Staff') {
    return <Navigate to="/dashboard" replace />
  }

  return <>{children}</>
}
