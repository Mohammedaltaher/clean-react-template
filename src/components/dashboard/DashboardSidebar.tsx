import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  User,
  LogOut,
  X,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { isDemoMode } from '@/services/api'

interface DashboardSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export const DashboardSidebar = ({ isOpen, onClose }: DashboardSidebarProps) => {
  const { t, i18n } = useTranslation()
  const { logout, user } = useAuth()
  const isRtl = i18n.language === 'ar'

  const navItems = [
    {
      icon: LayoutDashboard,
      label: t('dashboard.nav.dashboard'),
      path: '/dashboard',
    },
    {
      icon: Users,
      label: t('dashboard.nav.users'),
      path: '/dashboard/users',
    },
  ].filter(item => item.path !== '/dashboard/users' || !isDemoMode || user?.role !== 'Staff')

  const bottomNavItems = [
   
    {
      icon: User,
      label: t('dashboard.nav.profile'),
      path: '/dashboard/profile',
    },
  ]

  const handleLogout = () => {
    logout()
    onClose()
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 z-50 h-full w-64 border-r bg-white transition-transform duration-300 lg:sticky lg:translate-x-0
          ${isRtl ? 'right-0' : 'left-0'}
          ${isOpen ? 'translate-x-0' : isRtl ? 'translate-x-full' : '-translate-x-full'}
        `}
        style={{ top: 0, height: '100vh' }}
      >
        {/* Sidebar Header */}
        <div className="flex h-16 items-center justify-between border-b px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#009688]">
              <LayoutDashboard className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#1A237E]">{t('common.appName')}</span>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-[#F5F5F5] lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5 text-[#616161]" />
          </button>
        </div>

        {/* Sidebar Content */}
        <div className="flex h-[calc(100vh-4rem)] flex-col">
          {/* Main Navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto p-4">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/dashboard'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#009688] text-white'
                        : 'text-[#616161] hover:bg-[#F5F5F5] hover:text-[#1A237E]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-[#616161]'}`} />
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              )
            })}
          </nav>

          {/* Bottom Navigation */}
          <div className="border-t p-4">
            <div className="space-y-1">
              {bottomNavItems.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#009688] text-white'
                          : 'text-[#616161] hover:bg-[#F5F5F5] hover:text-[#1A237E]'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-[#616161]'}`} />
                        <span>{item.label}</span>
                      </>
                    )}
                  </NavLink>
                )
              })}
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#616161] transition-colors hover:bg-[#F5F5F5] hover:text-[#1A237E]"
              >
                <LogOut className="h-5 w-5 text-[#616161]" />
                <span>{t('dashboard.nav.logout')}</span>
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
