import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, NavLink } from 'react-router-dom'
import { Close as PopoverClose } from '@radix-ui/react-popover'
import { Globe, LogOut, PanelLeft, Search, User } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/Dialog'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/Popover'
import { Input } from '@/components/ui/Input'
import { useAuth } from '@/context/AuthContext'
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation'
import { cn } from '@/utils/cn'

interface DashboardHeaderProps {
  collapsed: boolean
  onToggleSidebar: () => void
}

const iconButton =
  'grid size-8 shrink-0 place-items-center rounded-lg border text-deep-navy hover:bg-soft-grey focus-visible:outline-2 focus-visible:outline-teal-blue'
const action =
  'flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm text-deep-navy hover:bg-soft-grey'

export function DashboardHeader({
  collapsed,
  onToggleSidebar,
}: DashboardHeaderProps) {
  const { t, i18n } = useTranslation()
  const { user, logout } = useAuth()
  const navigation = useDashboardNavigation()
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const matches = navigation.filter(item =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  )
  const name = user?.fullName || user?.name

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  function changeSearch(open: boolean) {
    setSearchOpen(open)
    if (!open) setQuery('')
  }

  return (
    <header className="sticky top-0 z-30 rounded-[inherit] bg-white/95 backdrop-blur-sm">
      <div className="flex h-16 items-center gap-3 px-4 md:px-6">
        <button
          type="button"
          aria-controls="dashboard-sidebar"
          aria-expanded={!collapsed}
          aria-label={t('dashboard.header.menu')}
          onClick={onToggleSidebar}
          className={cn(iconButton, 'hidden md:grid')}
        >
          <PanelLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
        </button>
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={t('dashboard.header.menu')}
            className={cn(iconButton, 'md:hidden')}
          >
            <PanelLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
          </button>
        </DialogTrigger>
        <span
          className="hidden h-6 shrink-0 border-s lg:block"
          aria-hidden="true"
        />
        <nav
          aria-label={t('dashboard.header.shortcuts')}
          className="hidden items-center gap-5 lg:flex"
        >
          {navigation.map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              end
              className={({ isActive }) =>
                cn(
                  'whitespace-nowrap text-sm font-semibold hover:text-teal-blue',
                  isActive ? 'text-deep-navy' : 'text-secondary-text'
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="ms-auto flex min-w-0 items-center gap-2 sm:gap-3">
          <Dialog open={searchOpen} onOpenChange={changeSearch}>
            <DialogTrigger asChild>
              <button
                type="button"
                aria-label={t('dashboard.header.search')}
                className="flex h-8 items-center gap-2 rounded-lg border bg-soft-grey px-2 text-sm text-secondary-text hover:bg-white focus-visible:outline-2 focus-visible:outline-teal-blue sm:w-48"
              >
                <Search className="size-4 shrink-0" aria-hidden="true" />
                <span>{t('dashboard.header.search')}</span>
                <kbd
                  className="ms-auto hidden rounded border bg-white px-1 text-xs sm:block"
                  dir="ltr"
                >
                  Ctrl K
                </kbd>
              </button>
            </DialogTrigger>
            <DialogContent dir={i18n.dir()} className="w-[calc(100%-2rem)]">
              <DialogTitle className="text-deep-navy">
                {t('dashboard.header.search')}
              </DialogTitle>
              <DialogDescription>
                {t('dashboard.header.searchDescription')}
              </DialogDescription>
              <Input
                aria-label={t('dashboard.header.search')}
                autoFocus
                value={query}
                onChange={event => setQuery(event.target.value)}
              />
              <div>
                {matches.map(({ path, label, icon: Icon }) => (
                  <Link
                    key={path}
                    to={path}
                    onClick={() => changeSearch(false)}
                    className={action}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                  </Link>
                ))}
                {!matches.length && (
                  <p role="status" className="px-2 text-sm text-secondary-text">
                    {t('dashboard.header.noResults')}
                  </p>
                )}
              </div>
            </DialogContent>
          </Dialog>
          <button
            type="button"
            aria-label={t('dashboard.header.language')}
            onClick={() =>
              void i18n.changeLanguage(i18n.dir() === 'rtl' ? 'en' : 'ar')
            }
            className="flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-deep-navy hover:bg-soft-grey focus-visible:outline-2 focus-visible:outline-teal-blue"
          >
            <Globe className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">
              {i18n.dir() === 'rtl' ? 'English' : 'العربية'}
            </span>
          </button>
          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                aria-label={t('dashboard.header.profile')}
                title={name}
                className="grid size-8 shrink-0 place-items-center rounded-full bg-teal-blue text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-blue"
              >
                <User className="size-4" aria-hidden="true" />
              </button>
            </PopoverTrigger>
            <PopoverContent align="end" dir={i18n.dir()} className="w-56 p-1.5">
              <div className="mb-1 border-b px-2 py-2">
                <p className="truncate text-sm font-bold text-deep-navy">
                  {name}
                </p>
                <p className="truncate text-xs text-secondary-text" dir="auto">
                  {user?.email}
                </p>
              </div>
              <PopoverClose asChild>
                <Link to="/dashboard/profile" className={action}>
                  <User className="size-4" aria-hidden="true" />
                  {t('dashboard.nav.profile')}
                </Link>
              </PopoverClose>
              <PopoverClose asChild>
                <button type="button" onClick={logout} className={action}>
                  <LogOut
                    className="size-4 rtl:rotate-180"
                    aria-hidden="true"
                  />
                  {t('dashboard.nav.logout')}
                </button>
              </PopoverClose>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </header>
  )
}
