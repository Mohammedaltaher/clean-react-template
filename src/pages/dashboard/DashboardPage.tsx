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
  const { data, isLoading, isError, refetch } = useDashboardStats(
    user?.tenantId,
    { enabled: !isDemoMode }
  )
  const numbers = new Intl.NumberFormat(i18n.language)
  const currency = isDemoMode ? 'USD' : data?.revenue?.currency
  const formatMoney = currency
    ? new Intl.NumberFormat(i18n.language, { style: 'currency', currency })
    : numbers
  const stats = [
    {
      label: 'appointments',
      icon: CalendarDays,
      value: isDemoMode ? 138 : data?.overview.totalAppointmentsThisMonth,
      format: numbers,
    },
    {
      label: 'revenue',
      icon: CircleDollarSign,
      value: isDemoMode ? 8240 : data?.overview.totalRevenueThisMonth,
      format: formatMoney,
    },
    {
      label: 'clients',
      icon: Users,
      value: isDemoMode ? 64 : data?.overview.totalActiveClients,
      format: numbers,
    },
    {
      label: 'services',
      icon: LayoutGrid,
      value: isDemoMode ? 12 : data?.overview.totalActiveServices,
      format: numbers,
    },
  ] as const
  const periods = [
    {
      key: 'today',
      revenue: isDemoMode ? 380 : data?.overview.totalRevenueToday,
      appointments: isDemoMode ? 7 : data?.overview.totalAppointmentsToday,
    },
    {
      key: 'week',
      revenue: isDemoMode ? 2580 : data?.overview.totalRevenueThisWeek,
      appointments: isDemoMode ? 42 : data?.overview.totalAppointmentsThisWeek,
    },
    {
      key: 'month',
      revenue: isDemoMode ? 8240 : data?.overview.totalRevenueThisMonth,
      appointments: isDemoMode
        ? 138
        : data?.overview.totalAppointmentsThisMonth,
    },
  ] as const
  const revenueScale = Math.max(
    1,
    ...periods.map(period => Math.abs(period.revenue ?? 0))
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-deep-navy">
            {t('dashboard.dashboard.title')}
          </h1>
          <p className="text-sm text-secondary-text">
            {t('dashboard.dashboard.welcome')}, {user?.fullName || user?.name}
          </p>
        </div>
        {isDemoMode && (
          <Button asChild variant="outline" size="sm">
            <Link to="/sample">{t('landingPage.hero.sampleDashboard')}</Link>
          </Button>
        )}
      </div>

      {isLoading && <p role="status">{t('dashboard.dashboard.loading')}</p>}
      {isError && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-md bg-red-50 p-4 text-red-800"
        >
          {t('dashboard.dashboard.loadError')}
          <Button variant="outline" onClick={() => refetch()}>
            {t('dashboard.users.retry')}
          </Button>
        </div>
      )}

      {(isDemoMode || data) && (
        <>
          <section aria-labelledby="dashboard-overview" className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <h2
                id="dashboard-overview"
                className="rounded-lg bg-teal-blue/10 px-3 py-1.5 text-sm font-bold text-teal-blue"
              >
                {t('dashboard.dashboard.stats.overview')}
              </h2>
              {isDemoMode && (
                <span className="text-xs font-medium text-secondary-text">
                  {t('dashboard.dashboard.demo')}
                </span>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map(({ label, icon: Icon, value, format }) => (
                <Card
                  key={label}
                  className="flex min-h-32 flex-col justify-between rounded-xl"
                >
                  <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                    <CardTitle className="text-sm font-bold text-deep-navy">
                      {t(`dashboard.dashboard.metrics.${label}`)}
                    </CardTitle>
                    <Icon
                      aria-hidden="true"
                      className="size-4 shrink-0 text-teal-blue"
                    />
                  </CardHeader>
                  <CardContent className="text-2xl font-extrabold text-deep-navy tabular-nums">
                    {value === undefined ? '—' : format.format(value)}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
          <div className="grid gap-4 xl:grid-cols-7">
            <Card className="rounded-xl xl:col-span-4">
              <CardHeader>
                <CardTitle className="text-lg text-deep-navy">
                  {t('dashboard.dashboard.activity.revenue')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid grid-cols-3 gap-3">
                  {periods.map(({ key, revenue }) => (
                    <li
                      key={key}
                      className="flex min-w-0 flex-col items-center gap-2 text-center"
                    >
                      <div
                        className="flex h-32 w-full items-end justify-center rounded-lg bg-soft-grey px-2 pt-2"
                        aria-hidden="true"
                      >
                        {revenue !== undefined && (
                          <span
                            className="w-full max-w-16 rounded-t-md bg-teal-blue"
                            style={{
                              height: `${(Math.abs(revenue) / revenueScale) * 100}%`,
                            }}
                          />
                        )}
                      </div>
                      <span className="text-xs text-secondary-text sm:text-sm">
                        {t(`dashboard.dashboard.activity.${key}`)}
                      </span>
                      <span className="break-all text-sm font-bold text-deep-navy tabular-nums">
                        {revenue === undefined
                          ? '—'
                          : formatMoney.format(revenue)}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="rounded-xl xl:col-span-3">
              <CardHeader>
                <CardTitle className="text-lg text-deep-navy">
                  {t('dashboard.dashboard.activity.appointments')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="divide-y">
                  {periods.map(({ key, appointments }) => (
                    <div
                      key={key}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <dt className="flex items-center gap-2 text-sm font-semibold text-deep-navy">
                        <span className="grid size-8 place-items-center rounded-full bg-teal-blue/10 text-teal-blue">
                          <CalendarDays className="size-4" aria-hidden="true" />
                        </span>
                        {t(`dashboard.dashboard.activity.${key}`)}
                      </dt>
                      <dd className="font-bold text-deep-navy tabular-nums">
                        {appointments === undefined
                          ? '—'
                          : numbers.format(appointments)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}
