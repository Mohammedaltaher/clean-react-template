import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Dialog } from '@/components/ui/Dialog'
import { DashboardHeader } from '@/components/dashboard/DashboardHeader'
import { DashboardSidebar } from '@/components/dashboard/DashboardSidebar'

export function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)')
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
      <div className="flex min-h-svh bg-soft-grey text-primary-text">
        <DashboardSidebar
          collapsed={collapsed}
          onNavigate={() => setMobileOpen(false)}
        />
        <div className="flex min-w-0 flex-1 flex-col bg-white md:my-2 md:me-2 md:rounded-xl md:border md:shadow-xs">
          <DashboardHeader
            collapsed={collapsed}
            onToggleSidebar={() => setCollapsed(!collapsed)}
          />
          <main
            id="dashboard-content"
            className="min-w-0 flex-1 px-4 py-6 md:px-6"
          >
            <Outlet />
          </main>
        </div>
      </div>
    </Dialog>
  )
}
