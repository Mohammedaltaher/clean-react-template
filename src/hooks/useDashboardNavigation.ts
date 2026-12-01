import { useTranslation } from 'react-i18next'
import { LayoutDashboard, User, Users } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { isDemoMode } from '@/services/api'

export function useDashboardNavigation() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const canManageUsers = !isDemoMode || user?.role !== 'Staff'

  return [
    {
      path: '/dashboard',
      label: t('dashboard.nav.dashboard'),
      icon: LayoutDashboard,
    },
    ...(canManageUsers
      ? [
          {
            path: '/dashboard/users',
            label: t('dashboard.nav.users'),
            icon: Users,
          },
        ]
      : []),
    {
      path: '/dashboard/profile',
      label: t('dashboard.nav.profile'),
      icon: User,
    },
  ]
}
