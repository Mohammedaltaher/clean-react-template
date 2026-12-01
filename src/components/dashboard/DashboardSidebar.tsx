import { useTranslation } from 'react-i18next'
import { Link, NavLink } from 'react-router-dom'
import { LayoutDashboard, LogOut, User } from 'lucide-react'
import {
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/Dialog'
import { useAuth } from '@/context/AuthContext'
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation'
import { cn } from '@/utils/cn'

interface DashboardSidebarProps {
  collapsed: boolean
  onNavigate: () => void
}

function SidebarContent({ collapsed, onNavigate }: DashboardSidebarProps) {
  const { t } = useTranslation()
  const { logout, user } = useAuth()
  const navigation = useDashboardNavigation()
  const row =
    'flex min-h-9 items-center gap-2 rounded-lg px-2 text-sm font-medium transition-colors'
  const name = user?.fullName || user?.name

  return (
    <>
      <Link
        to="/dashboard"
        onClick={onNavigate}
        className={cn(
          row,
          'mb-5 text-deep-navy',
          collapsed && 'justify-center px-0'
        )}
        title={t('common.appName')}
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-teal-blue text-white">
          <LayoutDashboard className="size-4" aria-hidden="true" />
        </span>
        <span className={collapsed ? 'sr-only' : 'truncate font-bold'}>
          {t('common.appName')}
        </span>
      </Link>
      <nav aria-label={t('dashboard.nav.workspace')} className="space-y-1">
        {!collapsed && (
          <p className="px-2 pb-1 text-xs font-semibold text-secondary-text">
            {t('dashboard.nav.workspace')}
          </p>
        )}
        {navigation.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end
            onClick={onNavigate}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              cn(
                row,
                collapsed && 'justify-center px-0',
                isActive
                  ? 'bg-teal-blue/10 font-bold text-teal-blue'
                  : 'text-deep-navy hover:bg-teal-blue/5'
              )
            }
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            <span className={collapsed ? 'sr-only' : undefined}>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto space-y-1 border-t pt-3">
        {!collapsed && (
          <div className="flex min-w-0 items-center gap-2 px-2 py-2">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-teal-blue/10 text-teal-blue">
              <User className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-deep-navy">
                {name}
              </p>
              <p className="truncate text-xs text-secondary-text" dir="auto">
                {user?.email}
              </p>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => {
            logout()
            onNavigate()
          }}
          title={collapsed ? t('dashboard.nav.logout') : undefined}
          className={cn(
            row,
            'w-full text-deep-navy hover:bg-teal-blue/5',
            collapsed && 'justify-center px-0'
          )}
        >
          <LogOut
            className="size-4 shrink-0 rtl:rotate-180"
            aria-hidden="true"
          />
          <span className={collapsed ? 'sr-only' : undefined}>
            {t('dashboard.nav.logout')}
          </span>
        </button>
      </div>
    </>
  )
}

export function DashboardSidebar({
  collapsed,
  onNavigate,
}: DashboardSidebarProps) {
  const { t, i18n } = useTranslation()

  return (
    <>
      <aside
        id="dashboard-sidebar"
        className={cn(
          'sticky top-0 hidden h-svh shrink-0 flex-col overflow-y-auto p-4 md:flex',
          collapsed ? 'w-14 px-2' : 'w-56 lg:w-64'
        )}
      >
        <SidebarContent collapsed={collapsed} onNavigate={onNavigate} />
      </aside>
      <DialogContent
        dir={i18n.dir()}
        className="!inset-y-0 !start-0 !end-auto w-64 max-w-[calc(100vw-2rem)] !translate-none flex flex-col gap-0 overflow-y-auto rounded-none border-y-0 border-s-0 !animate-none px-4 pt-12 pb-4 md:hidden"
      >
        <DialogTitle className="sr-only">
          {t('dashboard.nav.workspace')}
        </DialogTitle>
        <DialogDescription className="sr-only">
          {t('dashboard.header.navigationDescription')}
        </DialogDescription>
        <SidebarContent collapsed={false} onNavigate={onNavigate} />
      </DialogContent>
    </>
  )
}
