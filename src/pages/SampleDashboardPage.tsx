import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  CircleDollarSign,
  LayoutDashboard,
  Menu,
  Search,
  ShoppingBag,
  Users,
  Wallet,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/Dialog'
import { cn } from '@/utils/cn'

const sections = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'revenue', label: 'Revenue', icon: BarChart3 },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
]

const revenue = [
  ['Jan', 18500, 13200],
  ['Feb', 23000, 15700],
  ['Mar', 21100, 16800],
  ['Apr', 28500, 19200],
  ['May', 26000, 21200],
  ['Jun', 33000, 23700],
  ['Jul', 30700, 22900],
  ['Aug', 35900, 26900],
  ['Sep', 34500, 25200],
  ['Oct', 40400, 31000],
  ['Nov', 38800, 29100],
  ['Dec', 46300, 33800],
] as const

const orders = [
  {
    id: '1048',
    name: 'Mia Chen',
    initials: 'MC',
    color: 'bg-violet-100 text-violet-700',
    date: 'Dec 31, 2025',
    amount: 249,
    status: 'Paid',
  },
  {
    id: '1047',
    name: 'Noah Williams',
    initials: 'NW',
    color: 'bg-sky-100 text-sky-700',
    date: 'Dec 30, 2025',
    amount: 129,
    status: 'Paid',
  },
  {
    id: '1046',
    name: 'Amira Hassan',
    initials: 'AH',
    color: 'bg-rose-100 text-rose-700',
    date: 'Dec 30, 2025',
    amount: 89,
    status: 'Pending',
  },
  {
    id: '1045',
    name: 'Leo Martinez',
    initials: 'LM',
    color: 'bg-orange-100 text-orange-800',
    date: 'Dec 29, 2025',
    amount: 319,
    status: 'Refunded',
  },
]

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})
const totalRevenue = revenue.reduce((sum, [, current]) => sum + current, 0)
const priorRevenue = revenue.reduce((sum, [, , prior]) => sum + prior, 0)
const totalOrders = 4829
const priorOrders = 4463
const totalCustomers = 2406
const priorCustomers = 2137

function growth(current: number, prior: number) {
  return `+${((current / prior - 1) * 100).toFixed(1)}%`
}

const metrics = [
  {
    label: 'Total revenue',
    value: currency.format(totalRevenue),
    icon: CircleDollarSign,
    change: growth(totalRevenue, priorRevenue),
  },
  {
    label: 'Orders',
    value: totalOrders.toLocaleString('en-US'),
    icon: ShoppingBag,
    change: growth(totalOrders, priorOrders),
  },
  {
    label: 'Customers',
    value: totalCustomers.toLocaleString('en-US'),
    icon: Users,
    change: growth(totalCustomers, priorCustomers),
  },
  {
    label: 'Avg. order value',
    value: currency.format(totalRevenue / totalOrders),
    icon: Wallet,
    change: growth(totalRevenue / totalOrders, priorRevenue / priorOrders),
  },
]

const statusColors: Record<string, string> = {
  Paid: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
  Pending: 'bg-orange-50 text-orange-800 ring-orange-600/20',
  Refunded: 'bg-slate-100 text-slate-600 ring-slate-500/20',
}

export function SampleDashboardPage() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [range, setRange] = useState('year')
  const selected = location.hash.slice(1) || 'overview'
  const searchResults = sections.filter(({ label }) =>
    label.toLowerCase().includes(query.trim().toLowerCase())
  )
  const visibleRevenue = range === 'year' ? revenue : revenue.slice(6)

  useEffect(() => {
    const openSearch = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', openSearch)
    return () => window.removeEventListener('keydown', openSearch)
  }, [])

  useEffect(() => {
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [location.hash])

  function changeSearch(open: boolean) {
    setSearchOpen(open)
    if (!open) setQuery('')
  }

  function exportRevenue() {
    const rows = [
      'Month,2025 revenue (USD),2024 revenue (USD)',
      ...visibleRevenue.map(row => row.join(',')),
    ]
    const url = URL.createObjectURL(
      new Blob([rows.join('\r\n')], { type: 'text/csv;charset=utf-8' })
    )
    const link = document.createElement('a')
    link.href = url
    link.download =
      range === 'year' ? 'revenue-2025.csv' : 'revenue-2025-jul-dec.csv'
    document.body.append(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const navigation = (
    <nav aria-label="Workspace" className="space-y-1">
      {sections.map(({ id, label, icon: Icon }) => (
        <Link
          key={id}
          to={`#${id}`}
          aria-current={selected === id ? 'location' : undefined}
          onClick={() => setMenuOpen(false)}
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium',
            selected === id
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          )}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
          {label}
        </Link>
      ))}
    </nav>
  )

  return (
    <div
      dir="ltr"
      lang="en"
      className="min-h-screen bg-slate-50/80 font-sans text-slate-950"
    >
      <div className="flex">
        <aside className="sticky top-0 hidden h-screen w-56 shrink-0 flex-col border-r border-slate-200 bg-white px-4 py-5 lg:flex">
          <div className="mb-10 flex items-center gap-3 px-2">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-indigo-600 text-white">
              <BarChart3 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold leading-tight">Northstar</p>
              <p className="mt-0.5 text-xs text-slate-500">Store workspace</p>
            </div>
          </div>
          <p className="mb-2 px-3 text-xs font-semibold text-slate-500">
            Workspace
          </p>
          {navigation}
          <Link
            to="/"
            className="mt-auto flex items-center gap-3 rounded-lg border-t border-slate-200 px-3 py-3 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to template
          </Link>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
            <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8">
              <div className="flex items-center gap-2.5">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
                  aria-expanded={menuOpen}
                  aria-controls="sample-mobile-nav"
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="h-9 w-9 hover:bg-slate-100 hover:text-slate-950 lg:hidden"
                >
                  {menuOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </Button>
                <span className="text-sm font-semibold">Northstar</span>
                <span aria-hidden="true" className="text-slate-300">
                  /
                </span>
                <span className="text-sm text-slate-500">Sample data</span>
              </div>
              <Dialog open={searchOpen} onOpenChange={changeSearch}>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    aria-label="Search dashboard"
                    className="gap-2 border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                  >
                    <Search className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Search</span>
                    <kbd className="ml-3 hidden rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] sm:inline">
                      Ctrl / ⌘ K
                    </kbd>
                  </Button>
                </DialogTrigger>
                <DialogContent
                  dir="ltr"
                  lang="en"
                  className="w-[calc(100%-2rem)] font-sans text-slate-950"
                >
                  <DialogTitle>Search dashboard</DialogTitle>
                  <DialogDescription>
                    Jump to a section of this dashboard.
                  </DialogDescription>
                  <input
                    aria-label="Find a section"
                    placeholder="Find a section…"
                    value={query}
                    onChange={event => setQuery(event.target.value)}
                    className="rounded-md border border-slate-200 px-3 py-2 text-sm focus-visible:outline-indigo-600"
                  />
                  <div className="grid gap-1">
                    {searchResults.map(({ id, label, icon: Icon }) => (
                      <Link
                        key={id}
                        to={`#${id}`}
                        onClick={() => changeSearch(false)}
                        className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-indigo-50"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        {label}
                      </Link>
                    ))}
                    {!searchResults.length && (
                      <p role="status" className="py-2 text-sm text-slate-500">
                        No matching sections.
                      </p>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            <div
              id="sample-mobile-nav"
              hidden={!menuOpen}
              className="border-t border-slate-200 p-4 lg:hidden"
            >
              {navigation}
              <Link
                to="/"
                className="mt-3 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to template
              </Link>
            </div>
          </header>

          <main
            id="overview"
            className="mx-auto max-w-[1440px] scroll-mt-16 space-y-6 px-4 py-7 sm:px-8 sm:py-8"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">
                  Store overview
                </h1>
                <p className="mt-1.5 text-sm text-slate-500">
                  2025 store performance and recent orders.
                </p>
              </div>
              <Button
                onClick={exportRevenue}
                className="gap-2 bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:ring-indigo-600"
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                Export revenue
              </Button>
            </div>

            <section
              aria-label="2025 key metrics"
              className="grid gap-4 min-[380px]:grid-cols-2 xl:grid-cols-4"
            >
              {metrics.map(({ label, value, icon: Icon, change }) => (
                <Card
                  key={label}
                  className="rounded-xl border-slate-200 bg-white p-4 text-slate-950 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-medium text-slate-600">
                      {label}
                    </h2>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-indigo-50 text-indigo-600">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums">
                    {value}
                  </p>
                  <p className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-0.5 rounded-md bg-emerald-50 px-1.5 py-0.5 font-semibold text-emerald-700">
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      {change}
                    </span>
                    vs. 2024
                  </p>
                </Card>
              ))}
            </section>

            <Card
              id="revenue"
              className="scroll-mt-20 rounded-xl border-slate-200 bg-white p-4 text-slate-950 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold tracking-tight">
                    Revenue over time
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Monthly revenue in USD
                  </p>
                </div>
                <div className="relative">
                  <select
                    aria-label="Revenue date range"
                    value={range}
                    onChange={event => setRange(event.target.value)}
                    className="h-9 appearance-none rounded-md border border-slate-200 bg-white pl-3 pr-8 text-sm font-medium focus-visible:outline-indigo-600"
                  >
                    <option value="year">Full year</option>
                    <option value="half">Jul–Dec</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-2.5 top-2.5 h-4 w-4 text-slate-500"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <div className="mt-5 flex items-center gap-4 text-xs text-slate-600">
                <span className="flex items-center gap-2">
                  <i className="h-2.5 w-2.5 rounded-sm bg-indigo-600" />
                  2025
                </span>
                <span className="flex items-center gap-2">
                  <i className="h-2.5 w-2.5 rounded-sm bg-indigo-200" />
                  2024
                </span>
              </div>
              <div className="mt-5 grid grid-cols-[2.5rem_1fr] gap-x-1 sm:gap-x-2">
                <div
                  aria-hidden="true"
                  className="relative h-44 text-xs text-slate-500 sm:h-52"
                >
                  {[50, 40, 30, 20, 10, 0].map((value, index) => (
                    <span
                      key={value}
                      className="absolute right-1 -translate-y-1/2"
                      style={{ top: `${index * 20}%` }}
                    >
                      ${value}k
                    </span>
                  ))}
                </div>
                <div className="relative h-44 sm:h-52">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex flex-col justify-between"
                  >
                    {[50, 40, 30, 20, 10, 0].map(value => (
                      <div key={value} className="border-t border-slate-100" />
                    ))}
                  </div>
                  <div className="relative flex h-full">
                    {visibleRevenue.map(([month, current, prior]) => (
                      <div
                        key={month}
                        title={`${month} — 2025: ${currency.format(current)} · 2024: ${currency.format(prior)}`}
                        aria-hidden="true"
                        className="flex min-w-0 flex-1 items-end justify-center gap-[12%]"
                      >
                        <div
                          className="w-[35%] max-w-7 rounded-t-sm bg-indigo-600"
                          style={{ height: `${current / 500}%` }}
                        />
                        <div
                          className="w-[35%] max-w-7 rounded-t-sm bg-indigo-200"
                          style={{ height: `${prior / 500}%` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="col-start-2 mt-2 flex text-center text-[10px] text-slate-500 sm:text-xs"
                >
                  {visibleRevenue.map(([month], index) => (
                    <span key={month} className="min-w-0 flex-1">
                      <span
                        className={
                          range === 'year' && index % 2 !== 0
                            ? 'max-[359px]:invisible'
                            : undefined
                        }
                      >
                        {month}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
              <table className="sr-only">
                <caption>Monthly revenue in USD</caption>
                <thead>
                  <tr>
                    <th scope="col">Month</th>
                    <th scope="col">2025</th>
                    <th scope="col">2024</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleRevenue.map(([month, current, prior]) => (
                    <tr key={month}>
                      <th scope="row">{month}</th>
                      <td>{currency.format(current)}</td>
                      <td>{currency.format(prior)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>

            <Card
              id="orders"
              className="scroll-mt-20 rounded-xl border-slate-200 bg-white text-slate-950"
            >
              <div className="px-4 py-5 sm:px-6">
                <h2
                  id="sample-orders-heading"
                  className="text-lg font-semibold tracking-tight"
                >
                  Recent orders
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  The latest orders from the sample store.
                </p>
              </div>
              <div
                role="region"
                aria-labelledby="sample-orders-heading"
                tabIndex={0}
                className="overflow-x-auto rounded-b-xl focus-visible:outline-indigo-600"
              >
                <table
                  aria-labelledby="sample-orders-heading"
                  className="w-full min-w-[560px] text-left text-sm"
                >
                  <thead className="border-y border-slate-200 bg-slate-50 text-xs text-slate-600">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-medium sm:px-6">
                        Customer
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Order
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Date
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Status
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-3 text-right font-medium sm:px-6"
                      >
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {orders.map(order => (
                      <tr key={order.id}>
                        <th
                          scope="row"
                          className="px-4 py-3 font-medium sm:px-6"
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              aria-hidden="true"
                              className={cn(
                                'grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-semibold',
                                order.color
                              )}
                            >
                              {order.initials}
                            </span>
                            <span className="whitespace-nowrap">
                              {order.name}
                            </span>
                          </div>
                        </th>
                        <td className="px-4 py-3 text-slate-500">
                          #{order.id}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-500">
                          {order.date}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={cn(
                              'rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset',
                              statusColors[order.status]
                            )}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right font-medium tabular-nums sm:px-6">
                          {currency.format(order.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </main>
        </div>
      </div>
    </div>
  )
}
