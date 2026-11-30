import { useState, type KeyboardEvent } from 'react'
import { Activity, CreditCard, DollarSign, Download, Users } from 'lucide-react'
import { cn } from '@/utils/cn'

const metrics = [
  {
    label: 'Total Revenue',
    value: '$45,231.89',
    change: '+20.1% from last month',
    icon: DollarSign,
  },
  {
    label: 'Subscriptions',
    value: '+2350',
    change: '+180.1% from last month',
    icon: Users,
  },
  {
    label: 'Sales',
    value: '+12,234',
    change: '+19% from last month',
    icon: CreditCard,
  },
  {
    label: 'Active Now',
    value: '+573',
    change: '+201 since last hour',
    icon: Activity,
  },
]

const revenue = [
  ['Jan', 5580],
  ['Feb', 5150],
  ['Mar', 5360],
  ['Apr', 4230],
  ['May', 4350],
  ['Jun', 4980],
  ['Jul', 5470],
  ['Aug', 5920],
  ['Sep', 5180],
  ['Oct', 3430],
  ['Nov', 3860],
  ['Dec', 1760],
] as const

const sales = [
  ['OM', 'Olivia Martin', 'olivia.martin@email.com', '+$1,999.00'],
  ['JL', 'Jackson Lee', 'jackson.lee@email.com', '+$39.00'],
  ['IN', 'Isabella Nguyen', 'isabella.nguyen@email.com', '+$299.00'],
  ['WK', 'William Kim', 'will@email.com', '+$99.00'],
  ['SD', 'Sofia Davis', 'sofia.davis@email.com', '+$39.00'],
] as const

const tabs = ['Overview', 'Analytics', 'Reports', 'Notifications'] as const
type DashboardTab = (typeof tabs)[number]

function RevenueChart({
  months = revenue,
}: {
  months?: readonly (typeof revenue)[number][]
}) {
  return (
    <div
      className="mt-7 grid grid-cols-[2.625rem_minmax(0,1fr)] gap-x-2"
      aria-label="Monthly revenue chart"
    >
      <div
        aria-hidden="true"
        className="relative h-[19.25rem] text-end text-xs text-(--sa-muted-fg)"
      >
        {[6000, 4500, 3000, 1500, 0].map((tick, index) => (
          <span
            key={tick}
            className="absolute end-0 -translate-y-1/2"
            style={{ top: `${index * 25}%` }}
          >
            ${tick}
          </span>
        ))}
      </div>
      <div className="flex h-[19.25rem] items-end gap-[2%]" dir="ltr">
        {months.map(([month, total]) => (
          <div
            key={month}
            title={`${month}: $${total.toLocaleString('en-US')}`}
            className="min-w-0 flex-1 rounded-t-sm bg-(--sa-primary)"
            style={{ height: `${total / 60}%` }}
            aria-hidden="true"
          />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="col-start-2 flex gap-[2%] pt-1 text-center text-xs text-(--sa-muted-fg)"
        dir="ltr"
      >
        {months.map(([month], index) => (
          <span
            key={month}
            className={cn(
              'min-w-0 flex-1',
              months.length > 6 && index % 2 === 0 && 'max-sm:invisible'
            )}
          >
            {month}
          </span>
        ))}
      </div>
      <table className="sr-only">
        <caption>Monthly revenue in US dollars</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Revenue</th>
          </tr>
        </thead>
        <tbody>
          {months.map(([month, total]) => (
            <tr key={month}>
              <th scope="row">{month}</th>
              <td>{total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function RecentSales() {
  return (
    <section
      id="orders"
      className="sample-card scroll-mt-20"
      aria-labelledby="sales-title"
    >
      <h2 id="sales-title" className="text-base font-bold">
        Recent Sales
      </h2>
      <p className="sample-muted">You made 265 sales this month.</p>
      <ul className="mt-5 space-y-7">
        {sales.map(([initials, name, email, amount]) => (
          <li key={email} className="flex min-w-0 items-center gap-4">
            <span
              className="grid size-9 shrink-0 place-items-center rounded-full bg-(--sa-muted) text-base"
              aria-hidden="true"
            >
              {initials}
            </span>
            <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-2">
              <div className="min-w-0 leading-[21px]">
                <p className="font-bold">{name}</p>
                <p className="sample-muted break-all">{email}</p>
              </div>
              <span className="whitespace-nowrap text-base font-bold" dir="ltr">
                {amount}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Overview() {
  const [tab, setTab] = useState<DashboardTab>('Overview')
  const [range, setRange] = useState('year')
  const [unread, setUnread] = useState(true)
  const months =
    tab === 'Analytics' && range === 'half' ? revenue.slice(6) : revenue

  function downloadRevenue() {
    const rows = [
      'Month,Revenue (USD)',
      ...months.map(month => month.join(',')),
    ]
    const url = URL.createObjectURL(
      new Blob([rows.join('\r\n')], { type: 'text/csv;charset=utf-8' })
    )
    const link = document.createElement('a')
    link.href = url
    link.download = months.length === 6 ? 'revenue-jul-dec.csv' : 'revenue.csv'
    document.body.append(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  function changeTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
    const movement = event.key === 'ArrowRight' ? (rtl ? -1 : 1) : rtl ? 1 : -1
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? tabs.length - 1
          : (tabs.length + index + movement) % tabs.length
    if (!['Home', 'End', 'ArrowRight', 'ArrowLeft'].includes(event.key)) return
    event.preventDefault()
    event.currentTarget.parentElement?.querySelectorAll('button')[next]?.focus()
    setTab(tabs[next])
  }

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <h1 className="sample-title">Dashboard</h1>
        <button
          type="button"
          data-variant="primary"
          className="sample-button min-w-[99px]"
          onClick={downloadRevenue}
        >
          Download
        </button>
      </div>
      <div className="mt-3 max-w-full overflow-x-auto pb-1">
        <div
          role="tablist"
          aria-label="Dashboard views"
          className="inline-flex h-9 rounded-xl bg-(--sa-muted) p-1"
        >
          {tabs.map((name, index) => (
            <button
              key={name}
              type="button"
              role="tab"
              id={`dashboard-tab-${name}`}
              aria-controls="dashboard-view"
              aria-selected={tab === name}
              tabIndex={tab === name ? 0 : -1}
              onClick={() => setTab(name)}
              onKeyDown={event => changeTab(event, index)}
              className={cn(
                'rounded-lg border border-transparent px-2.5 text-[15px] font-medium whitespace-nowrap',
                tab === name
                  ? 'border-(--sa-border) bg-(--sa-field) shadow-xs'
                  : 'sample-muted hover:text-(--sa-fg)'
              )}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div
        id="dashboard-view"
        role="tabpanel"
        aria-labelledby={`dashboard-tab-${tab}`}
        className="mt-7 space-y-4"
      >
        {tab === 'Overview' && (
          <>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {metrics.map(({ label, value, change, icon: Icon }) => (
                <div
                  key={label}
                  className="sample-card flex min-h-[150px] flex-col justify-between"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-bold">{label}</h2>
                    <Icon aria-hidden="true" className="sample-muted size-4" />
                  </div>
                  <div>
                    <p className="text-[26px] leading-tight font-extrabold tabular-nums">
                      {value}
                    </p>
                    <p className="sample-muted text-xs">{change}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="grid gap-4 xl:grid-cols-7">
              <section
                id="revenue"
                className="sample-card min-h-[446px] scroll-mt-20 xl:col-span-4"
                aria-labelledby="overview-title"
              >
                <h2 id="overview-title" className="text-base font-bold">
                  Overview
                </h2>
                <RevenueChart />
              </section>
              <div className="grid xl:col-span-3">
                <RecentSales />
              </div>
            </div>
          </>
        )}
        {tab === 'Analytics' && (
          <section className="sample-card">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-bold">Revenue Analytics</h2>
                <p className="sample-muted">Monthly revenue in US dollars.</p>
              </div>
              <select
                className="sample-field !w-auto"
                aria-label="Revenue date range"
                value={range}
                onChange={event => setRange(event.target.value)}
              >
                <option value="year">Full year</option>
                <option value="half">Jul–Dec</option>
              </select>
            </div>
            <RevenueChart months={months} />
          </section>
        )}
        {tab === 'Reports' && (
          <section className="sample-card">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-bold">Revenue report</h2>
                <p className="sample-muted">
                  Monthly totals for the sample workspace.
                </p>
              </div>
              <button
                type="button"
                data-variant="outline"
                className="sample-button"
                onClick={downloadRevenue}
              >
                <Download /> Export CSV
              </button>
            </div>
            <table className="sample-table mt-4">
              <thead>
                <tr>
                  <th scope="col">Month</th>
                  <th scope="col">Revenue (USD)</th>
                </tr>
              </thead>
              <tbody>
                {revenue.map(([month, total]) => (
                  <tr key={month}>
                    <td>{month}</td>
                    <td>${total.toLocaleString('en-US')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}
        {tab === 'Notifications' && (
          <section className="sample-card">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-bold">Notifications</h2>
              <button
                type="button"
                data-variant="outline"
                className="sample-button"
                disabled={!unread}
                onClick={() => setUnread(false)}
              >
                Mark as read
              </button>
            </div>
            <p className="sample-muted mt-3" role="status">
              {unread
                ? 'The monthly revenue report is ready.'
                : 'You are all caught up.'}
            </p>
          </section>
        )}
      </div>
    </>
  )
}
