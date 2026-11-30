import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { CalendarDays, CircleDollarSign, LayoutGrid, Users } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { useAuth } from '@/context/AuthContext'
import { useDashboardStats } from '@/hooks/useDashboard'
import { isDemoMode } from '@/services/api'

export function DashboardPage() {
  const { t, i18n } = useTranslation()
  const { user } = useAuth()
  const { data, isLoading, isError, refetch } = useDashboardStats(user?.tenantId, { enabled: !isDemoMode })
  const numbers = new Intl.NumberFormat(i18n.language)
  const currency = isDemoMode ? 'USD' : data?.revenue.currency
  const formatMoney = currency ? new Intl.NumberFormat(i18n.language, { style: 'currency', currency }) : numbers
  const stats = [
    { label: 'appointments', icon: CalendarDays, value: isDemoMode ? 138 : data?.overview.totalAppointmentsThisMonth, format: numbers },
    { label: 'revenue', icon: CircleDollarSign, value: isDemoMode ? 8240 : data?.overview.totalRevenueThisMonth, format: formatMoney },
    { label: 'clients', icon: Users, value: isDemoMode ? 64 : data?.overview.totalActiveClients, format: numbers },
    { label: 'services', icon: LayoutGrid, value: isDemoMode ? 12 : data?.overview.totalActiveServices, format: numbers },
  ] as const

  return (
    <div className="space-y-6">
      <div>
        {isDemoMode && <p className="mb-1 text-xs font-semibold text-teal-blue">{t('dashboard.dashboard.demo')}</p>}
        <h1 className="text-2xl font-bold text-deep-navy sm:text-3xl">{t('dashboard.dashboard.title')}</h1>
        <p className="text-sm text-muted-foreground">{t('dashboard.dashboard.welcome')}, {user?.fullName}</p>
      </div>

      {isLoading && <p role="status">{t('dashboard.dashboard.loading')}</p>}
      {isError && (
        <div role="alert" className="flex items-center gap-3 rounded-md bg-red-50 p-4 text-red-800">
          {t('dashboard.dashboard.loadError')}
          <Button variant="outline" onClick={() => refetch()}>{t('dashboard.users.retry')}</Button>
        </div>
      )}

      {(isDemoMode || data) && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map(({ label, icon: Icon, value, format }) => (
            <Card key={label}>
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t(`dashboard.dashboard.metrics.${label}`)}</CardTitle>
                <Icon aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent className="text-2xl font-bold tabular-nums">{value === undefined ? '—' : format.format(value)}</CardContent>
            </Card>
          ))}
        </div>
      )}

      {isDemoMode && (
        <Button asChild variant="outline"><Link to="/sample">{t('landingPage.hero.sampleDashboard')}</Link></Button>
      )}
    </div>
  )
}
