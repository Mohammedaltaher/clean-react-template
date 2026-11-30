import { useEffect, useState, type FormEvent } from 'react'
import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom'
import { Close as PopoverClose } from '@radix-ui/react-popover'
import {
  AudioWaveform,
  Bug,
  ChevronRight,
  ChevronsUpDown,
  CircleHelp,
  Command,
  GalleryVerticalEnd,
  Menu,
  Moon,
  PanelLeft,
  Search,
  Settings,
  ShieldCheck,
  Sun,
  type LucideIcon,
} from 'lucide-react'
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
import { cn } from '@/utils/cn'
import { Overview } from './sample/Overview'
import { WorkspaceTable } from './sample/WorkspaceTable'
import { AppearanceFields, SettingsPage } from './sample/Settings'
import {
  AppsPage,
  ChatsPage,
  ErrorExample,
  HelpPage,
} from './sample/OtherPages'
import {
  defaultAppearance,
  initialProfile,
  mainLinks,
  searchLinks,
  settingsLinks,
  useSampleStorage,
  type Appearance,
  type Theme,
} from './sample/model'
import './sample/sample.css'

const workspaces = [
  { name: 'Shadcn Admin', description: 'Vite + ShadcnUI', icon: Command },
  { name: 'Acme Inc', description: 'Enterprise', icon: GalleryVerticalEnd },
  { name: 'Acme Corp.', description: 'Startup', icon: AudioWaveform },
] as const

const topLinks = [
  ['Overview', '/sample'],
  ['Customers', '/sample/users'],
  ['Products', '/sample/apps'],
  ['Settings', '/sample/settings'],
] as const

const errorLinks = [
  ['Unauthorized', '401'],
  ['Forbidden', '403'],
  ['Not Found', '404'],
  ['Internal Server Error', '500'],
  ['Maintenance Error', '503'],
] as const

function Avatar({ name }: { name: string }) {
  return (
    <span
      className="grid size-8 shrink-0 place-items-center rounded-full bg-(--sa-muted) font-bold"
      aria-hidden="true"
    >
      {name === initialProfile.username ? 'SA' : name.slice(0, 2).toUpperCase()}
    </span>
  )
}

function NavGroup({
  title,
  icon: Icon,
  children,
  active,
}: {
  title: string
  icon: LucideIcon
  children: React.ReactNode
  active?: boolean
}) {
  return (
    <details key={String(!!active)} open={active} className="sample-nav-group">
      <summary className="sample-nav-link cursor-pointer" title={title}>
        <Icon />
        <span className="sample-nav-label flex-1">{title}</span>
        <ChevronRight className="sample-nav-label group-chevron" />
      </summary>
      <div className="sample-nav-submenu my-0.5 ms-3.5 space-y-1 border-s border-(--sa-border) ps-2.5">
        {children}
      </div>
    </details>
  )
}

function MenuLinks({
  links,
}: {
  links: readonly (readonly [string, string])[]
}) {
  return links.map(([label, to]) => (
    <PopoverClose asChild key={to}>
      <Link to={to} className="sample-nav-link">
        {label}
      </Link>
    </PopoverClose>
  ))
}

export function SampleDashboardPage() {
  const [appearance, setAppearance] = useSampleStorage(
    'appearance',
    defaultAppearance
  )
  const [profile, setProfile] = useSampleStorage('profile', initialProfile)
  const [unread, setUnread] = useSampleStorage('unread-chats', [
    'Alex John',
    'Taylor Grande',
    'John Doe',
  ])
  const [workspace, setWorkspace] = useSampleStorage('workspace', 0)
  const [systemDark, setSystemDark] = useState(
    () => matchMedia('(prefers-color-scheme: dark)').matches
  )
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [configurationOpen, setConfigurationOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const section = useParams()['*']?.replace(/\/$/, '') ?? ''
  const path = section ? '/sample/' + section : '/sample'
  const isOverview = section === ''
  const inSettings = settingsLinks.some(link => link.to === path)
  const theme =
    appearance.theme === 'System'
      ? systemDark
        ? 'dark'
        : 'light'
      : appearance.theme.toLowerCase()
  const portalTheme = { dir: appearance.direction, 'data-theme': theme }
  const activeWorkspace = workspaces[workspace] ?? workspaces[0]
  const WorkspaceIcon = activeWorkspace.icon
  const matches = searchLinks.filter(entry =>
    entry.label.toLowerCase().includes(query.trim().toLowerCase())
  )

  function changeSearch(open: boolean) {
    setSearchOpen(open)
    if (!open) setQuery('')
  }

  useEffect(() => {
    const originalTitle = document.title
    document.title = 'Shadcn Admin'
    const media = matchMedia('(prefers-color-scheme: dark)')
    const onAppearanceChange = (event: MediaQueryListEvent) =>
      setSystemDark(event.matches)
    const onShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    media.addEventListener('change', onAppearanceChange)
    window.addEventListener('keydown', onShortcut)
    return () => {
      document.title = originalTitle
      media.removeEventListener('change', onAppearanceChange)
      window.removeEventListener('keydown', onShortcut)
    }
  }, [])

  useEffect(() => {
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [location.hash, location.pathname])

  function handleSearch(event: FormEvent) {
    event.preventDefault()
    if (matches[0]) {
      navigate(matches[0].to)
      changeSearch(false)
    }
  }

  function changeTheme(next: Theme) {
    setAppearance({ ...appearance, theme: next })
  }

  function navigationItems() {
    return (
      <>
        <Popover>
          <PopoverTrigger asChild>
            <button
              className="sample-nav-link !min-h-12"
              aria-label="Switch workspace"
              title="Switch workspace"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-(--sa-primary) text-(--sa-primary-fg)">
                <WorkspaceIcon />
              </span>
              <span className="sample-nav-label min-w-0 flex-1 leading-tight">
                <strong className="block truncate">
                  {activeWorkspace.name}
                </strong>
                <span className="block truncate text-xs">
                  {activeWorkspace.description}
                </span>
              </span>
              <ChevronsUpDown className="sample-nav-label !size-3.5" />
            </button>
          </PopoverTrigger>
          <PopoverContent
            {...portalTheme}
            className="sample-theme sample-portal w-56 p-1"
            align="start"
          >
            {workspaces.map(({ name, icon: Icon }, index) => (
              <PopoverClose asChild key={name}>
                <button
                  className="sample-nav-link"
                  data-active={workspace === index}
                  onClick={() => setWorkspace(index)}
                >
                  <Icon /> {name}
                </button>
              </PopoverClose>
            ))}
          </PopoverContent>
        </Popover>
        <nav className="space-y-7" aria-label="Workspace">
          <div className="space-y-1">
            <p className="sample-nav-label sample-muted px-2 pb-1 text-xs">
              General
            </p>
            {mainLinks.map(({ label, to, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end
                className="sample-nav-link"
                title={label}
                data-active={isOverview && to === '/sample' ? true : undefined}
                onClick={() => setMobileOpen(false)}
              >
                <Icon />
                <span className="sample-nav-label">{label}</span>
                {label === 'Chats' && unread.length > 0 && (
                  <span
                    className="sample-nav-label grid min-w-[1.125rem] place-items-center rounded-full bg-(--sa-primary) text-xs text-(--sa-primary-fg)"
                    aria-label={`${unread.length} unread`}
                  >
                    {unread.length}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
          <div className="space-y-1">
            <p className="sample-nav-label sample-muted px-2 pb-1 text-xs">
              Pages
            </p>
            <NavGroup title="Auth" icon={ShieldCheck}>
              <Link
                to="/login"
                className="sample-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="sample-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                Sign Up
              </Link>
            </NavGroup>
            <NavGroup
              title="Errors"
              icon={Bug}
              active={section.startsWith('errors/')}
            >
              {errorLinks.map(([label, code]) => (
                <NavLink
                  key={code}
                  to={'/sample/errors/' + code}
                  className="sample-nav-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {label}
                </NavLink>
              ))}
            </NavGroup>
          </div>
          <div className="space-y-1">
            <p className="sample-nav-label sample-muted px-2 pb-1 text-xs">
              Other
            </p>
            <NavGroup title="Settings" icon={Settings} active={inSettings}>
              {settingsLinks.map(({ label, to, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end
                  className="sample-nav-link"
                  onClick={() => setMobileOpen(false)}
                >
                  <Icon />
                  {label}
                </NavLink>
              ))}
            </NavGroup>
            <NavLink
              to="/sample/help"
              className="sample-nav-link"
              title="Help Center"
              onClick={() => setMobileOpen(false)}
            >
              <CircleHelp />
              <span className="sample-nav-label">Help Center</span>
            </NavLink>
          </div>
        </nav>
        <div className="mt-auto grid gap-2">
          <Link
            to="/"
            className="sample-nav-link sample-nav-label sample-muted"
          >
            Back to template
          </Link>
          <Popover>
            <PopoverTrigger asChild>
              <button
                className="sample-nav-link"
                aria-label="Workspace account"
                title="Workspace account"
              >
                <Avatar name={profile.username} />
                <span className="sample-nav-label min-w-0 flex-1 leading-tight">
                  <strong className="block truncate">{profile.username}</strong>
                  <span className="block truncate text-xs">
                    {profile.email}
                  </span>
                </span>
                <ChevronsUpDown className="sample-nav-label !size-3.5" />
              </button>
            </PopoverTrigger>
            <PopoverContent
              {...portalTheme}
              align="start"
              side="top"
              className="sample-theme sample-portal w-48 p-1"
            >
              <MenuLinks links={topLinks.slice(3)} />
              <PopoverClose asChild>
                <Link to="/" className="sample-nav-link">
                  Back to template
                </Link>
              </PopoverClose>
            </PopoverContent>
          </Popover>
        </div>
      </>
    )
  }

  let content
  if (isOverview) content = <Overview />
  else if (section === 'tasks' || section === 'users')
    content = (
      <WorkspaceTable
        key={section}
        kind={section}
        theme={theme}
        direction={appearance.direction}
      />
    )
  else if (section === 'apps') content = <AppsPage />
  else if (section === 'chats')
    content = (
      <ChatsPage
        theme={theme}
        direction={appearance.direction}
        unread={unread}
        onRead={name =>
          setUnread(previous => previous.filter(contact => contact !== name))
        }
      />
    )
  else if (inSettings)
    content = (
      <SettingsPage
        panel={path}
        profile={profile}
        onSave={setProfile}
        appearance={appearance}
        changeAppearance={setAppearance}
      />
    )
  else if (section === 'help') content = <HelpPage />
  else
    content = (
      <ErrorExample
        code={section.startsWith('errors/') ? section.split('/')[1] : '404'}
      />
    )

  return (
    <div className="sample-theme sample-page" {...portalTheme} lang="en">
      <a
        href="#sample-main"
        className="sr-only start-0 top-0 z-50 !m-0 rounded border bg-(--sa-bg) p-2 focus:not-sr-only focus:fixed focus:start-2 focus:top-2"
      >
        Skip to Main
      </a>
      <aside
        className="sample-sidebar"
        data-collapsed={appearance.sidebar === 'Collapsed'}
      >
        {navigationItems()}
      </aside>
      <div className="sample-inset">
        <header className="sample-header">
          <button
            className="sample-button !size-7 !min-h-7 max-md:hidden!"
            type="button"
            data-size="icon"
            data-variant="outline"
            aria-label="Toggle Sidebar"
            aria-expanded={appearance.sidebar === 'Expanded'}
            onClick={() =>
              setAppearance({
                ...appearance,
                sidebar:
                  appearance.sidebar === 'Expanded' ? 'Collapsed' : 'Expanded',
              } satisfies Appearance)
            }
          >
            <PanelLeft className="sample-direction-icon" />
          </button>
          <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
            <DialogTrigger asChild>
              <button
                type="button"
                className="sample-button md:hidden!"
                data-size="icon"
                data-variant="outline"
                aria-label="Toggle Sidebar"
              >
                <PanelLeft className="sample-direction-icon" />
              </button>
            </DialogTrigger>
            <DialogContent
              {...portalTheme}
              className="sample-theme sample-portal sample-drawer"
            >
              <DialogTitle className="sr-only">
                Workspace navigation
              </DialogTitle>
              <DialogDescription className="sr-only">
                Choose a section to open.
              </DialogDescription>
              {navigationItems()}
            </DialogContent>
          </Dialog>
          <span
            aria-hidden="true"
            className="h-6 shrink-0 border-s border-(--sa-border)"
          />
          {isOverview && (
            <>
              <nav
                aria-label="Dashboard shortcuts"
                className="hidden items-center gap-6 md:flex"
              >
                {topLinks.map(([label, to]) => (
                  <NavLink
                    end
                    key={to}
                    className={({ isActive }) =>
                      cn(
                        'font-bold',
                        !isActive && 'sample-muted hover:text-(--sa-fg)'
                      )
                    }
                    to={to}
                  >
                    {label}
                  </NavLink>
                ))}
              </nav>
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    className="sample-button md:hidden!"
                    data-size="icon"
                    data-variant="outline"
                    aria-label="Toggle navigation menu"
                  >
                    <Menu />
                  </button>
                </PopoverTrigger>
                <PopoverContent
                  {...portalTheme}
                  className="sample-theme sample-portal w-44 p-1"
                  align="start"
                >
                  <MenuLinks links={topLinks} />
                </PopoverContent>
              </Popover>
            </>
          )}
          <Dialog open={searchOpen} onOpenChange={changeSearch}>
            <DialogTrigger asChild>
              <button
                type="button"
                data-size="small"
                data-variant="outline"
                className={cn(
                  'sample-button min-w-0 flex-1 !justify-start gap-2 md:w-64 md:flex-none',
                  isOverview ? 'md:ms-auto' : 'md:me-auto'
                )}
                aria-label="Search dashboard"
              >
                <Search className="sample-muted" />
                <span className="sample-muted">Search</span>
                <kbd className="sample-muted ms-auto hidden rounded-sm border border-(--sa-border) bg-(--sa-muted) px-1 text-xs lg:inline">
                  ⌘ K
                </kbd>
              </button>
            </DialogTrigger>
            <DialogContent
              {...portalTheme}
              className="sample-theme sample-portal w-[calc(100%-2rem)]"
            >
              <DialogTitle>Search dashboard</DialogTitle>
              <DialogDescription className="sample-muted">
                Jump to a page in this workspace.
              </DialogDescription>
              <form className="grid gap-3" onSubmit={handleSearch}>
                <input
                  className="sample-field"
                  aria-label="Find a page"
                  placeholder="Search for a page…"
                  value={query}
                  onChange={event => setQuery(event.target.value)}
                />
                <div className="max-h-72 overflow-y-auto">
                  {matches.map(({ label, icon: Icon, to }) => (
                    <Link
                      to={to}
                      key={to}
                      className="sample-nav-link"
                      onClick={() => changeSearch(false)}
                    >
                      <Icon />
                      {label}
                    </Link>
                  ))}
                  {!matches.length && (
                    <p className="sample-muted p-2" role="status">
                      No matching pages.
                    </p>
                  )}
                </div>
              </form>
            </DialogContent>
          </Dialog>
          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                className="sample-button"
                data-size="icon"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Moon /> : <Sun />}
              </button>
            </PopoverTrigger>
            <PopoverContent
              {...portalTheme}
              align="end"
              className="sample-theme sample-portal w-32 p-1"
            >
              {(['Light', 'Dark', 'System'] as const).map(option => (
                <PopoverClose asChild key={option}>
                  <button
                    className="sample-nav-link"
                    aria-pressed={appearance.theme === option}
                    onClick={() => changeTheme(option)}
                  >
                    {option}
                  </button>
                </PopoverClose>
              ))}
            </PopoverContent>
          </Popover>
          <Dialog open={configurationOpen} onOpenChange={setConfigurationOpen}>
            <DialogTrigger asChild>
              <button
                type="button"
                className="sample-button"
                data-size="icon"
                aria-label="Open layout settings"
              >
                <Settings />
              </button>
            </DialogTrigger>
            <DialogContent
              {...portalTheme}
              className="sample-theme sample-portal sample-drawer sample-drawer-end"
            >
              <DialogTitle>Layout Settings</DialogTitle>
              <DialogDescription className="sample-muted">
                Adjust the theme and layout for this workspace.
              </DialogDescription>
              <AppearanceFields value={appearance} onChange={setAppearance} />
              <button
                className="sample-button self-start"
                data-variant="outline"
                onClick={() => setAppearance(defaultAppearance)}
              >
                Reset to defaults
              </button>
            </DialogContent>
          </Dialog>
          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                className="rounded-full"
                aria-label="Profile menu"
              >
                <Avatar name={profile.username} />
              </button>
            </PopoverTrigger>
            <PopoverContent
              {...portalTheme}
              align="end"
              className="sample-theme sample-portal w-52 p-1"
            >
              <MenuLinks
                links={[
                  ['Profile', '/sample/settings'],
                  ['Appearance', '/sample/settings/appearance'],
                  ['Back to template', '/'],
                ]}
              />
            </PopoverContent>
          </Popover>
        </header>
        <main id="sample-main" className="sample-main" tabIndex={-1}>
          {content}
        </main>
      </div>
    </div>
  )
}
